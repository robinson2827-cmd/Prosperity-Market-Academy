/* Plans, checkout, account, Practice Lab and locked-step views. Uses ACCESS (access.js) and the
   helpers in app.js. Showing a page here never grants access: the server decides. */
const KIND_LABEL = { one_time: 'One payment', installment: 'Payment plan', monthly: 'Monthly', annual: 'Annual' };
const STATUS_LABEL = { pending: 'Not completed', paid: 'Paid', active: 'Active', installments_active: 'Payment plan: in progress',
  installments_complete: 'Payment plan: paid in full', installments_defaulted: 'Payment plan: stopped', refunded: 'Refunded',
  partially_refunded: 'Partly refunded', failed: 'Payment failed', expired: 'Checkout not completed', cancelled: 'Cancelled', ended: 'Ended' };
const cName = id => (COURSES.find(c => c.id === id) || {}).name || id;
const dt = s => s ? new Date(s).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' }) : '';
let shop = { price: null, code: '', quote: null, err: '', busy: false };

function testBanner() {
  return ACCESS.cfg.testMode && ACCESS.configured ? `<p class="testmode" role="note"><b>Stripe test mode.</b> No real money moves. Use the test card 4242 4242 4242 4242 with any future date and any CVC.</p>` : '';
}
function notReady() {
  return `<div class="panel"><h2>Accounts and payments are not set up on this copy</h2><p>This copy of the academy has no account service connected, so everything is open to preview. On the public site, introductory lessons are free with an account and the rest of each course is unlocked by a purchase.</p></div>`;
}

/* ---------- locked step ---------- */
function lockedBody(m, st) {
  const free = st.k !== 'mastery' && st.k !== 'reflect' && ACCESS.isFree(m, st.k, st.id);
  const owned = ACCESS.ownsCourse(m.c.id), labItem = st.k === 'lab' && ACCESS.isLab(m, st.k, st.id);
  const what = st.k === 'mastery' ? 'The mastery check' : st.k === 'reflect' ? 'The reflection' : `“${esc(st.t)}”`;
  let msg, act;
  if (!ACCESS.info.signed_in) {
    msg = free ? `${what} is free. Create a free student account or sign in to open it.` : `${what} is part of the full course.`;
    act = `<a class="btn" href="#account">Create a free account or sign in</a> ${free ? '' : `<a class="btn ghost" href="#pricing?course=${m.c.id}">See the plans</a>`}`;
  } else if (owned || ACCESS.info.suspended) {
    msg = ACCESS.info.suspended ? 'Access to this course is paused because a payment-plan payment did not go through. Update your payment method and access returns as soon as the payment succeeds.'
      : 'You have access to this course, but this item could not be loaded. Reload the page; if it stays locked, contact support.';
    act = ACCESS.info.suspended ? `<button class="btn" data-act="portal">Update payment method</button>` : `<button class="btn" data-act="reload">Reload</button>`;
  } else {
    const offers = ACCESS.offersFor(m.c.id);
    msg = st.k === 'mastery' ? 'The mastery check covers every lesson in the module, so it opens with the full course.'
      : st.k === 'reflect' ? 'The reflection opens once a lesson or activity in this module is open to you.'
      : `${what} is part of the full ${esc(m.c.name)} course.`;
    if (labItem) msg += ' It is also included in the Practice Lab subscription.';
    act = `<a class="btn" href="#pricing?course=${m.c.id}">See the plans${offers.length ? ` from ${cents2usd(Math.min(...offers.flatMap(p => ACCESS.pricesFor(p.id).map(x => x.kind === 'installment' ? x.amount_cents * x.installments : x.amount_cents))))}` : ''}</a>`;
  }
  return `<p class="k">${st.s}</p><h2>${esc(st.t)}</h2><div class="paywall"><span class="lk" aria-hidden="true">\u{1F512}</span><p>${msg}</p><div class="acts">${act}</div>
    <p class="note">${ACCESS.freeCount(m) ? `${ACCESS.freeCount(m)} item${ACCESS.freeCount(m) > 1 ? 's' : ''} in this module ${ACCESS.freeCount(m) > 1 ? 'are' : 'is'} free with an account.` : 'Free lessons are in the first module of each course.'}</p></div>`;
}

/* ---------- plans ---------- */
function productCard(p) {
  const prices = ACCESS.pricesFor(p.id), cs = ACCESS.coursesOf(p);
  const owned = p.kind === 'practice_lab' ? ACCESS.info.lab : cs.length && cs.every(ACCESS.ownsCourse) && (!p.includes_lab || ACCESS.info.lab);
  return `<article class="plan${p.badge ? ' hl' : ''}" id="p-${p.id}">${p.badge ? `<span class="pbadge">${esc(p.badge)}</span>` : ''}
    <h3>${esc(p.name)}</h3><p>${esc(p.description)}</p>
    ${p.kind === 'practice_lab' ? '' : `<ul class="goals">${(p.all_courses ? ['Every course, including courses added later'] : cs.map(cName)).map(x => `<li>${esc(x)}</li>`).join('')}${p.includes_lab ? '<li>The Practice Lab simulators</li>' : ''}</ul>`}
    ${owned ? '<p class="own">You have this</p>' : prices.map(x => `<button class="pchoice${shop.price === x.id ? ' on' : ''}" data-act="pick" data-price="${x.id}">
      <span>${esc(x.label || KIND_LABEL[x.kind])}</span><b>${priceLine(x)}</b>${x.compare_at_cents ? `<s>${cents2usd(x.compare_at_cents)}</s>` : ''}
      ${x.kind === 'installment' ? `<small>${cents2usd(x.amount_cents * x.installments)} in total</small>` : ''}</button>`).join('')}
  </article>`;
}
function checkoutPanel() {
  const pr = ACCESS.cat.prices.find(x => x.id === shop.price); if (!pr) return '';
  const p = ACCESS.product(pr.product_id), q = shop.quote;
  const row = (k, v, cls = '') => `<tr class="${cls}"><th scope="row">${k}</th><td>${v}</td></tr>`;
  const plan = q && q.installments ? `${q.installments} monthly payments of ${cents2usd(q.per_payment_cents)}. The first is taken today; access opens with it. If a later payment fails, access pauses until it is paid.` : '';
  const recurring = q && q.recurring && !q.installments ? `Renews every ${pr.kind === 'monthly' ? 'month' : 'year'} at ${cents2usd(pr.amount_cents)} until you cancel. Cancel any time from your account; access lasts to the end of the period you paid for.` : '';
  return `<section class="panel checkout" id="checkout" aria-labelledby="co-h"><h2 id="co-h">${esc(p.name)} · ${esc(pr.label || KIND_LABEL[pr.kind])}</h2>
   ${!ACCESS.info.signed_in ? `<p>Sign in or create a free account first, so the purchase is linked to your learning account.</p><a class="btn" href="#account?next=pricing">Sign in or create an account</a>` : `
   <form id="codef" class="row"><label class="pf"><span>Discount or founding-member code</span><input id="code" autocomplete="off" value="${esc(shop.code)}" maxlength="32"></label><button class="btn ghost">Apply</button></form>
   ${shop.err ? `<p class="err" role="alert">${esc(shop.err)}</p>` : ''}
   ${q ? `<table class="sum">${row('Price', cents2usd(q.list_cents))}${q.discount_cents ? row(`Code ${esc(q.code)}`, '−' + cents2usd(q.discount_cents)) : ''}${q.credit_cents ? row('Upgrade credit for courses you own', '−' + cents2usd(q.credit_cents)) : ''}
     ${row(q.recurring ? 'Due today' : 'Total', `<b>${cents2usd(q.amount_due_cents)}</b>`, 'tot')}${q.installments ? row('Total over the plan', cents2usd(q.total_cents)) : ''}</table>
     ${plan || recurring ? `<p class="note">${plan || recurring}</p>` : ''}${q.notes.map(n => `<p class="note">${esc(n)}</p>`).join('')}
     <label class="ck"><input type="checkbox" id="adult"> I am 18 or older and I am making this purchase (a parent or guardian buying for a student counts).</label>
     <p class="note">Education only: no course can promise profit, and nothing here is financial advice. Payment is handled by Stripe; this site never sees your card number. Refund requests: ${ACCESS.cfg.supportEmail ? esc(ACCESS.cfg.supportEmail) : 'see the refund policy'}.</p>
     <button class="btn" data-act="buy" ${shop.busy ? 'disabled' : ''}>${q.free ? 'Get access' : 'Continue to secure checkout'}</button>` : `<p role="status">Working out your price…</p>`}`}
  </section>`;
}
function pricing() {
  if (!ACCESS.configured) return `<section class="band chead"><div class="wrap"><h1>Plans</h1></div></section><section class="band"><div class="wrap">${notReady()}</div></section>`;
  const params = new URLSearchParams(location.hash.split('?')[1] || '');
  const by = k => ACCESS.cat.products.filter(p => p.kind === k && ACCESS.pricesFor(p.id).length);
  const group = (h, sub, list) => list.length ? `<h2>${h}</h2><p class="k">${sub}</p><div class="plans">${list.map(productCard).join('')}</div>` : '';
  const course = params.get('course');
  return `<section class="band chead"><div class="wrap"><h1>Plans</h1><p>Start free. Buy one course, a pathway or everything. Prices are set by the academy and checked on our server at checkout.</p></div></section>
  <section class="band"><div class="wrap">${testBanner()}
   ${params.get('checkout') === 'cancelled' ? '<p class="note" role="status">Checkout was cancelled. You have not been charged.</p>' : ''}
   ${course ? `<p class="note">Showing plans that include <b>${esc(cName(course))}</b> first.</p>` : ''}
   <div class="plans"><article class="plan"><h3>Free student account</h3><p>The introductory lessons and activities in the first module of every course, the dictionary, and your progress, XP and badges.</p><p class="big0">$0</p>
    ${ACCESS.info.signed_in ? '<p class="own">You have this</p>' : '<a class="btn" href="#account">Create a free account</a>'}</article></div>
   ${group('Single courses', 'One course, yours to keep.', by('course').sort((a, b) => course ? (ACCESS.coursesOf(b).includes(course) - ACCESS.coursesOf(a).includes(course)) : 0))}
   ${group('Pathways', 'Courses bundled at a lower price. Courses you already own count towards the price.', by('bundle'))}
   ${group('All-Access Pass', 'Every course, including future ones, plus the Practice Lab.', by('pass'))}
   ${group('Practice Lab subscription', 'The trading and investing simulators with hypothetical money only. Cancel any time.', by('practice_lab'))}
   ${checkoutPanel()}
   <p class="note">Simulated practice only: no real money is traded, and no brokerage login is ever requested. Students under 18 need a parent or guardian to buy.</p>
  </div></section>`;
}
async function requote() {
  shop.quote = null; shop.err = ''; paintCheckout();
  if (!ACCESS.info.signed_in) return;
  try { shop.quote = (await ACCESS.quote(shop.price, shop.code)).quote; }
  catch (e) { shop.err = e.message; if (shop.code) { shop.code = ''; try { shop.quote = (await ACCESS.quote(shop.price)).quote; } catch (e2) { shop.err = e2.message; } } }
  paintCheckout();
}
function paintCheckout() {
  const old = $('#checkout'), html = checkoutPanel();
  if (old) old.outerHTML = html; else $('.plans:last-of-type')?.insertAdjacentHTML('afterend', html);
  $$('.pchoice').forEach(b => b.classList.toggle('on', b.dataset.price === shop.price));
  bindPricing();
}
function bindPricing() {
  $('#codef')?.addEventListener('submit', e => { e.preventDefault(); shop.code = $('#code').value.trim().toUpperCase(); requote(); });
}

/* ---------- account ---------- */
let authMode = 'signin', authMsg = '', hist = null;
function authForm() {
  const up = authMode === 'signup', reset = authMode === 'reset';
  return `<div class="panel auth"><div class="seg" role="tablist">${[['signin', 'Sign in'], ['signup', 'Create a free account']].map(([k, n]) => `<button role="tab" aria-selected="${authMode === k}" data-act="authmode" data-m="${k}">${n}</button>`).join('')}</div>
   <form id="authf">
    ${up ? `<fieldset class="pf"><legend>How old are you?</legend>
      <label class="ck"><input type="radio" name="age" value="18+" required> 18 or older</label>
      <label class="ck"><input type="radio" name="age" value="13-17"> 13 to 17</label>
      <label class="ck"><input type="radio" name="age" value="u13"> 12 or younger</label></fieldset>
      <p class="note" id="u13" hidden>Students 12 and younger need a parent or guardian to create and manage the account, using the parent's own email address.</p>
      <label class="pf"><span>First name or nickname (optional, shown only to you)</span><input name="name" maxlength="40" autocomplete="nickname"></label>` : ''}
    <label class="pf"><span>Email</span><input name="email" type="email" required autocomplete="email"></label>
    ${reset ? '' : `<label class="pf"><span>Password${up ? ' (at least 10 characters)' : ''}</span><input name="password" type="password" required minlength="${up ? 10 : 6}" autocomplete="${up ? 'new-password' : 'current-password'}"></label>`}
    ${up ? '<p class="note">Students 13 to 17 may use the free lessons and simulations. Purchases must be made by an adult. We never ask for brokerage logins.</p>' : ''}
    <button class="btn">${up ? 'Create account' : reset ? 'Send reset link' : 'Sign in'}</button>
    ${authMode === 'signin' ? '<button type="button" class="btn ghost sm" data-act="authmode" data-m="reset">Forgot your password?</button>' : ''}
   </form>${authMsg ? `<p class="note" role="status">${authMsg}</p>` : ''}</div>`;
}
function account() {
  if (!ACCESS.configured) return `<section class="band chead"><div class="wrap"><h1>Account</h1></div></section><section class="band"><div class="wrap">${notReady()}</div></section>`;
  const u = ACCESS.user(), params = new URLSearchParams(location.hash.split('?')[1] || '');
  if (!u) return `<section class="band chead"><div class="wrap"><h1>Your account</h1><p>A free account opens the introductory lessons and keeps your purchases in one place.</p></div></section><section class="band"><div class="wrap">${testBanner()}${authForm()}</div></section>`;
  const i = ACCESS.info;
  return `<section class="band chead"><div class="wrap"><h1>Your account</h1><p>Signed in as ${esc(u.email)}${i.founding_member ? ' · Founding member' : ''}</p></div></section>
  <section class="band"><div class="wrap">${testBanner()}
   ${params.get('checkout') === 'success' ? `<div class="panel ok" role="status" id="cosuccess"><b>Thank you.</b> <span>Confirming your payment with Stripe…</span></div>` : ''}
   ${i.suspended ? '<div class="panel warn" role="alert"><b>A payment-plan payment did not go through.</b> Access to that purchase is paused. <button class="btn sm" data-act="portal">Update payment method</button></div>' : ''}
   <div class="panel" id="accp">${accessHTML()}</div>
   <div class="panel" id="hist"><h2>Purchases and subscriptions</h2>${histHTML()}</div>
   <div class="acts"><button class="btn ghost" data-act="portal">Manage billing, receipts and cards</button>${i.admin ? '<a class="btn ghost" href="admin.html">Admin</a>' : ''}<button class="btn ghost" data-act="signout">Sign out</button></div>
  </div></section>`;
}
function accessHTML() {
  const i = ACCESS.info;
  const access = [i.admin && 'Administrator: every course', i.all && 'All courses', ...(i.all ? [] : (i.courses || []).map(cName)), i.lab && 'Practice Lab'].filter(Boolean);
  return `<h2>Your access</h2>${access.length ? `<ul class="goals">${access.map(a => `<li>${esc(a)}</li>`).join('')}</ul>` : '<p>Free account: introductory lessons and activities.</p><a class="btn" href="#pricing">See the plans</a>'}
    <p class="note">Age group: ${i.age_group === '13-17' ? '13 to 17' : '18 or older'}.</p>`;
}
function histHTML() {
  if (!hist) return '<p role="status">Loading…</p>';
  if (!hist.orders.length) return '<p>No purchases yet.</p>';
  const subOf = o => hist.subs.find(s => s.order_id === o.id);
  return `<div class="scroll"><table><thead><tr><th>Date</th><th>Item</th><th>Plan</th><th>Paid</th><th>Status</th></tr></thead><tbody>${hist.orders.filter(o => o.status !== 'expired' || o.paid_cents).map(o => {
    const s = subOf(o), p = ACCESS.product(o.product_id);
    const extra = s && s.status !== 'canceled' && o.price_kind !== 'installment' ? `<br><small>${s.cancel_at_period_end ? 'Ends' : 'Renews'} ${dt(s.current_period_end)}</small>` : '';
    return `<tr><td>${dt(o.created_at)}</td><td>${esc(p?.name || o.product_id)}</td><td>${KIND_LABEL[o.price_kind]}${o.installments_total ? ` (${o.installments_total})` : ''}</td>
      <td>${cents2usd(o.paid_cents)}${o.refunded_cents ? `<br><small>${cents2usd(o.refunded_cents)} refunded</small>` : ''}</td><td>${STATUS_LABEL[o.status] || o.status}${o.disputed ? ' · disputed' : ''}${extra}</td></tr>`;
  }).join('')}</tbody></table></div>`;
}
async function bindAccount() {
  const f = $('#authf');
  if (f) {
    f.addEventListener('change', e => { if (e.target.name === 'age') $('#u13').hidden = e.target.value !== 'u13'; });
    f.addEventListener('submit', async e => {
      e.preventDefault(); const d = new FormData(f), b = f.querySelector('.btn'); b.disabled = true;
      try {
        if (authMode === 'signup') {
          if (d.get('age') === 'u13') { authMsg = 'A parent or guardian needs to create this account with their own email address.'; return render(); }
          const r = await ACCESS.signUp(d.get('email'), d.get('password'), d.get('age'), d.get('name'));
          authMsg = r.session ? '' : 'Check your email for a link to confirm your account, then sign in.';
          if (!r.session) { authMode = 'signin'; return render(); }
        } else if (authMode === 'reset') { await ACCESS.resetPassword(d.get('email')); authMsg = 'If that email has an account, a reset link is on its way.'; authMode = 'signin'; return render(); }
        else await ACCESS.signIn(d.get('email'), d.get('password'));
        await ACCESS.refresh(); ACCESS.modsLoaded.clear(); authMsg = '';
        const next = new URLSearchParams(location.hash.split('?')[1] || '').get('next');
        if (next) location.hash = next; else render();
      } catch (err) { authMsg = esc(err.message); render(); } finally { b.disabled = false; }
    });
    return;
  }
  if (!ACCESS.user()) return;
  const success = new URLSearchParams(location.hash.split('?')[1] || '').get('checkout') === 'success';
  const order = new URLSearchParams(location.hash.split('?')[1] || '').get('order');
  for (let t = 0; t < (success ? 10 : 1); t++) {
    hist = await ACCESS.history().catch(() => ({ orders: [], subs: [], ents: [] }));
    const o = hist.orders.find(x => x.id === order);
    if (!success || (o && o.status !== 'pending')) break;
    await new Promise(r => setTimeout(r, 1500));
  }
  await ACCESS.refresh(); ACCESS.modsLoaded.clear();
  if (route() !== 'account') return;
  if ($('#hist')) $('#hist').innerHTML = '<h2>Purchases and subscriptions</h2>' + histHTML();
  if ($('#accp')) $('#accp').innerHTML = accessHTML();
  const ok = $('#cosuccess span');
  if (ok) { const o = hist.orders.find(x => x.id === order); ok.textContent = o && o.status !== 'pending' ? 'Your payment is confirmed and your access is open.' : 'Stripe has not confirmed the payment yet. This page updates when it does; you can also reload in a minute.'; }
}
function resetPage() {
  return `<section class="band"><div class="wrap"><div class="panel auth"><h1>Choose a new password</h1><form id="pwf"><label class="pf"><span>New password (at least 10 characters)</span><input type="password" name="pw" minlength="10" required autocomplete="new-password"></label><button class="btn">Save password</button></form><p class="note" id="pwmsg"></p></div></div></section>`;
}
document.addEventListener('submit', async e => {
  if (e.target.id !== 'pwf') return; e.preventDefault();
  try { await ACCESS.setPassword(new FormData(e.target).get('pw')); location.hash = 'account'; } catch (err) { $('#pwmsg').textContent = err.message; }
});

/* ---------- Practice Lab ---------- */
function labPage() {
  const items = MODS.flatMap(m => m.built.labs.filter(id => ACCESS.isLab(m, 'lab', id)).map(id => ({ m, id, t: LABINFO[id].t, b: LABINFO[id].brief }))
    .concat(m.built.ex.filter(id => ACCESS.isLab(m, 'ex', id)).map(id => ({ m, id, t: EXINFO[id].t, b: EXINFO[id].brief }))));
  const open = ACCESS.local || ACCESS.info.lab || ACCESS.info.all || ACCESS.info.admin;
  const lab = ACCESS.cat.products.find(p => p.kind === 'practice_lab');
  return `<section class="band chead"><div class="wrap"><h1>Practice Lab</h1><p>Replays, simulators and a practice workstation, all with hypothetical money. Nothing here connects to a real brokerage, and results in a simulator do not predict real results.</p></div></section>
  <section class="band"><div class="wrap">${testBanner()}
   ${open ? '' : `<div class="panel"><p>The Practice Lab is included with the All-Access Pass, or available on its own as a monthly or annual subscription.</p><a class="btn" href="#pricing${lab ? '' : ''}">See the plans</a></div>`}
   <div class="mods">${items.map(x => `<a class="mcard" href="#${x.m.id}" data-act="next" data-m="${x.m.id}" data-i="${steps(x.m).findIndex(s => s.id === x.id)}"><div class="mtop"><small>${x.m.c.n < 4 ? 'Course ' + x.m.c.n : 'Bonus course'} · Module ${x.m.n}</small>${open ? '' : '<span class="st plan">\u{1F512} Locked</span>'}</div><b>${esc(x.t)}</b><p>${x.b}</p></a>`).join('')}</div>
  </div></section>`;
}

/* ---------- actions ---------- */
document.addEventListener('click', async e => {
  const b = e.target.closest('[data-act]'); if (!b) return;
  const a = b.dataset.act;
  if (a === 'pick') { shop.price = b.dataset.price; shop.quote = null; requote().then(() => $('#checkout')?.scrollIntoView({ behavior: RM ? 'auto' : 'smooth', block: 'start' })); }
  if (a === 'buy') {
    if (!$('#adult')?.checked) { shop.err = 'Please confirm that an adult is making this purchase.'; return paintCheckout(); }
    shop.busy = true; paintCheckout();
    try { const r = await ACCESS.checkout(shop.price, shop.code); if (r.fulfilled) location.hash = `account?checkout=success&order=${r.order_id}`; }
    catch (err) { shop.err = err.message; } finally { shop.busy = false; if (route() === 'pricing') paintCheckout(); }
  }
  if (a === 'portal') { b.disabled = true; try { await ACCESS.portal(); } catch (err) { toast(esc(err.message)); b.disabled = false; } }
  if (a === 'signout') ACCESS.signOut();
  if (a === 'reload') location.reload();
  if (a === 'authmode') { authMode = b.dataset.m; authMsg = ''; render(); }
});
