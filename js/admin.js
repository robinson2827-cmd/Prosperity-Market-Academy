/* Admin interface. Every change goes through Supabase with the admin's own sign-in; the database
   only accepts it from an account whose role is "admin" (row-level security), and records it in
   the audit log. Refunds and subscription cancellations go through the admin-billing function,
   which calls Stripe. Nothing here holds a secret key. */
(() => {
  const cfg = window.ACADEMY_CONFIG || {};
  const $ = s => document.querySelector(s), main = $('#main');
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  const usd = c => c == null ? '' : (c / 100).toLocaleString('en-US', { style: 'currency', currency: 'USD' });
  const dollars = c => c == null ? '' : (c / 100).toFixed(2);
  const cents = v => v === '' || v == null ? null : Math.round(parseFloat(v) * 100);
  const dt = s => s ? new Date(s).toLocaleString() : '';
  const toast = m => { const t = $('#toast'); t.textContent = m; t.classList.add('on'); clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove('on'), 3200); };
  if (!cfg.supabaseUrl || !cfg.supabaseAnonKey) { main.innerHTML = '<p>Fill in js/config.js with your Supabase project URL and anon key first (see docs/payments/SETUP.md).</p>'; return; }
  const sb = window.supabase.createClient(cfg.supabaseUrl, cfg.supabaseAnonKey, { auth: { flowType: 'pkce', persistSession: true } });
  const fnUrl = (cfg.functionsUrl || cfg.supabaseUrl + '/functions/v1').replace(/\/+$/, '');
  let session = null, D = {};
  const must = r => { if (r.error) throw new Error(r.error.message); return r.data; };
  async function run(fn, okMsg) { try { await fn(); if (okMsg) toast(okMsg); } catch (e) { toast('Not saved: ' + e.message); console.error(e); } }
  async function billing(body) {
    const r = await fetch(fnUrl + '/admin-billing', { method: 'POST', headers: { 'Content-Type': 'application/json', apikey: cfg.supabaseAnonKey, Authorization: 'Bearer ' + session.access_token }, body: JSON.stringify(body) });
    const j = await r.json().catch(() => ({})); if (!r.ok) throw new Error(j.error || r.statusText); return j;
  }

  const TABS = [['products', 'Products & prices'], ['bundles', 'Bundle contents'], ['courses', 'Course availability'], ['items', 'Free & Practice Lab items'],
    ['codes', 'Discount codes'], ['settings', 'Settings'], ['orders', 'Orders & refunds'], ['users', 'Users & access'], ['content', 'Content upload'], ['log', 'Audit log']];
  let tab = (location.hash.slice(1).split('?')[0]) || 'products'; if (!TABS.some(t => t[0] === tab)) tab = 'products';

  async function boot() {
    session = (await sb.auth.getSession()).data.session;
    if (!session) return signIn();
    const acc = must(await sb.rpc('my_access'));
    $('#who').innerHTML = `${esc(session.user.email)} · <a href="index.html" style="color:#d4af37">Site</a> · <button class="g b" id="out" style="color:#fff;border-color:#fff">Sign out</button>`;
    $('#out').onclick = async () => { await sb.auth.signOut(); location.reload(); };
    if (!acc.admin) { main.innerHTML = '<p class="bad">This account is not an administrator.</p><p class="hint">The first administrator is set once in the Supabase SQL editor (see docs/payments/SETUP.md, step 4). Being shown this page does not give access to anything: the database refuses admin changes from other accounts.</p>'; return; }
    const m = $('#mode'); m.hidden = false;
    m.textContent = cfg.testMode ? 'Stripe test mode: payments made through the site use test cards and move no money.' : 'Live mode is selected in js/config.js. Payments only go live once the live Stripe key and LIVE_PAYMENTS_APPROVED are set on the server.';
    if (!cfg.testMode) m.classList.add('live');
    nav(); show();
  }
  function signIn() {
    main.innerHTML = `<h1>Admin sign-in</h1><form id="f" class="card row"><label>Email<input name="e" type="email" required autocomplete="email"></label><label>Password<input name="p" type="password" required autocomplete="current-password"></label><button class="b">Sign in</button></form>`;
    $('#f').onsubmit = async e => { e.preventDefault(); const d = new FormData(e.target);
      const r = await sb.auth.signInWithPassword({ email: d.get('e'), password: d.get('p') }); if (r.error) return toast(r.error.message); boot(); };
  }
  function nav() {
    $('#tabs').innerHTML = TABS.map(([k, n]) => `<button data-tab="${k}"${k === tab ? ' aria-current="page"' : ''}>${n}</button>`).join('');
    $('#tabs').onclick = e => { const b = e.target.closest('[data-tab]'); if (!b) return; tab = b.dataset.tab; history.replaceState(null, '', '#' + tab); nav(); show(); };
  }
  async function show() { main.onclick = main.onchange = main.onsubmit = null; main.innerHTML = '<p>Loading…</p>'; try { await VIEWS[tab](); } catch (e) { main.innerHTML = `<p class="bad">${esc(e.message)}</p>`; } }
  async function loadCatalog() {
    const [p, pr, pc, c, m] = await Promise.all([sb.from('products').select('*').order('sort'), sb.from('prices').select('*').order('sort'),
      sb.from('product_courses').select('*'), sb.from('courses').select('*').order('sort'), sb.from('modules').select('*').order('course_id').order('n')]);
    D.products = must(p); D.prices = must(pr); D.pc = must(pc); D.courses = must(c); D.modules = must(m);
  }
  const val = (root, k) => { const el = root.querySelector(`[name="${k}"]`); return el.type === 'checkbox' ? el.checked : el.value; };
  const cb = (n, on) => `<input type="checkbox" name="${n}"${on ? ' checked' : ''}>`;
  const KINDS = { one_time: 'One payment', installment: 'Installment plan', monthly: 'Monthly subscription', annual: 'Annual subscription' };

  const VIEWS = {
    async products() {
      await loadCatalog();
      main.innerHTML = `<h1>Products & prices</h1><p class="hint">Prices are read from here at checkout, so a change applies to the next checkout with no code change. Orders already made keep the price they were made at. A price that has been used cannot be deleted: switch it off instead. Amounts are in US dollars; for an installment plan, enter the amount of each payment.</p>
      ${D.products.map(p => `<div class="card" data-p="${p.id}"><div class="row">
        <label>Id<input value="${esc(p.id)}" disabled size="16"></label><label>Type<input value="${p.kind}" disabled size="11"></label>
        <label>Name<input name="name" value="${esc(p.name)}" size="26"></label><label>Badge<input name="badge" value="${esc(p.badge)}" size="12" placeholder="e.g. Best value"></label>
        <label>Order<input type="number" name="sort" value="${p.sort}" style="width:70px"></label>
        <label>On sale ${cb('active', p.active)}</label>${p.kind === 'pass' || p.kind === 'bundle' ? `<label>All courses ${cb('all_courses', p.all_courses)}</label><label>Includes Practice Lab ${cb('includes_lab', p.includes_lab)}</label>` : ''}
        <button class="b" data-save-p>Save product</button></div>
        <label style="display:block;margin-top:8px">Description<textarea name="description">${esc(p.description)}</textarea></label>
        <div class="scroll"><table><thead><tr><th>Payment option</th><th>Amount ($)</th><th>Was ($)</th><th>Payments</th><th>Label</th><th>Order</th><th>On</th><th></th></tr></thead><tbody>
        ${D.prices.filter(x => x.product_id === p.id).map(x => `<tr data-pr="${x.id}"><td>${KINDS[x.kind]}</td><td><input type="number" step="0.01" min="0.5" name="amount" value="${dollars(x.amount_cents)}"></td>
          <td><input type="number" step="0.01" name="compare" value="${dollars(x.compare_at_cents)}"></td><td>${x.kind === 'installment' ? `<input type="number" name="inst" min="2" max="24" value="${x.installments}" style="width:60px"> <small class="muted">= ${usd(x.amount_cents * x.installments)}</small>` : '—'}</td>
          <td><input name="label" value="${esc(x.label)}" size="14"></td><td><input type="number" name="sort" value="${x.sort}" style="width:60px"></td><td>${cb('active', x.active)}</td>
          <td><button class="b" data-save-pr>Save</button></td></tr>`).join('')}
        <tr data-new="${p.id}"><td><select name="kind">${Object.entries(KINDS).filter(([k]) => p.kind === 'practice_lab' ? k === 'monthly' || k === 'annual' : k === 'one_time' || k === 'installment').map(([k, n]) => `<option value="${k}">${n}</option>`).join('')}</select></td>
          <td><input type="number" step="0.01" min="0.5" name="amount"></td><td><input type="number" step="0.01" name="compare"></td><td><input type="number" name="inst" min="2" max="24" placeholder="if a plan" style="width:80px"></td><td><input name="label" size="14"></td><td></td><td></td><td><button class="g b" data-add-pr>Add price</button></td></tr>
        </tbody></table></div></div>`).join('')}
      <h2>New product</h2><form class="card row" id="np"><label>Id (lowercase, dashes)<input name="id" required pattern="[a-z0-9\\-]+"></label><label>Type<select name="kind"><option value="course">Single course</option><option value="bundle">Bundle / pathway</option><option value="pass">Pass</option><option value="practice_lab">Practice Lab</option></select></label>
        <label>Name<input name="name" required></label><button class="b">Create (starts off sale)</button></form>`;
      main.onclick = e => {
        const card = e.target.closest('[data-p]'), tr = e.target.closest('tr');
        if (e.target.matches('[data-save-p]')) run(async () => must(await sb.from('products').update({
          name: val(card, 'name'), badge: val(card, 'badge') || null, sort: +val(card, 'sort'), active: val(card, 'active'), description: val(card, 'description'),
          ...(card.querySelector('[name=all_courses]') ? { all_courses: val(card, 'all_courses'), includes_lab: val(card, 'includes_lab') } : {}), updated_at: new Date().toISOString() }).eq('id', card.dataset.p)), 'Product saved');
        if (e.target.matches('[data-save-pr]')) run(async () => {
          const inst = tr.querySelector('[name=inst]');
          must(await sb.from('prices').update({ amount_cents: cents(val(tr, 'amount')), compare_at_cents: cents(val(tr, 'compare')), label: val(tr, 'label') || null, sort: +val(tr, 'sort'), active: val(tr, 'active'), ...(inst ? { installments: +inst.value } : {}) }).eq('id', tr.dataset.pr));
          VIEWS.products();
        }, 'Price saved');
        if (e.target.matches('[data-add-pr]')) run(async () => {
          const kind = val(tr, 'kind');
          must(await sb.from('prices').insert({ product_id: tr.dataset.new, kind, amount_cents: cents(val(tr, 'amount')), compare_at_cents: cents(val(tr, 'compare')), label: val(tr, 'label') || null, installments: kind === 'installment' ? +val(tr, 'inst') : null }));
          VIEWS.products();
        }, 'Price added');
      };
      $('#np').onsubmit = e => { e.preventDefault(); const d = new FormData(e.target); run(async () => { must(await sb.from('products').insert({ id: d.get('id'), kind: d.get('kind'), name: d.get('name') })); VIEWS.products(); }, 'Product created'); };
    },

    async bundles() {
      await loadCatalog();
      const list = D.products.filter(p => p.kind !== 'practice_lab');
      main.innerHTML = `<h1>Bundle contents</h1><p class="hint">Which courses each product unlocks. A product marked "All courses" (on the Products tab) unlocks every course, including ones added later, whatever is ticked here. Changing a bundle affects new purchases and also people who already bought it, because access is worked out from these links when a purchase is fulfilled. Existing owners keep what was granted to them.</p>
      <table><thead><tr><th>Product</th>${D.courses.map(c => `<th>${esc(c.name)}</th>`).join('')}</tr></thead><tbody>
      ${list.map(p => `<tr><td><b>${esc(p.name)}</b>${p.all_courses ? ' <small class="ok">all courses</small>' : ''}</td>${D.courses.map(c => `<td><input type="checkbox" data-pc="${p.id}|${c.id}"${D.pc.some(r => r.product_id === p.id && r.course_id === c.id) ? ' checked' : ''}${p.all_courses ? ' disabled' : ''}></td>`).join('')}</tr>`).join('')}</tbody></table>`;
      main.onchange = e => { const [p, c] = (e.target.dataset.pc || '').split('|'); if (!p) return;
        run(async () => must(e.target.checked ? await sb.from('product_courses').insert({ product_id: p, course_id: c }) : await sb.from('product_courses').delete().eq('product_id', p).eq('course_id', c)), 'Bundle updated'); };
    },

    async courses() {
      await loadCatalog();
      main.innerHTML = `<h1>Course availability</h1><p class="hint">A course that is not available cannot be bought, on its own or in a bundle that contains it. People who already have it keep access.</p>
      <table><thead><tr><th>Course</th><th>Modules</th><th>Available for purchase</th></tr></thead><tbody>${D.courses.map(c => `<tr><td>${esc(c.name)}</td><td>${D.modules.filter(m => m.course_id === c.id).length}</td><td><input type="checkbox" data-c="${c.id}"${c.available ? ' checked' : ''}></td></tr>`).join('')}</tbody></table>`;
      main.onchange = e => { const id = e.target.dataset.c; if (id) run(async () => must(await sb.from('courses').update({ available: e.target.checked }).eq('id', id)), 'Saved'); };
    },

    async items() {
      await loadCatalog();
      const [it, fr, lb] = await Promise.all([sb.from('content_items').select('module_id,kind,item_id,title'), sb.from('free_items').select('*'), sb.from('lab_items').select('*')]);
      const items = must(it), free = new Set(must(fr).map(r => `${r.module_id}|${r.kind}|${r.item_id}`)), lab = new Set(must(lb).map(r => `${r.module_id}|${r.kind}|${r.item_id}`));
      main.innerHTML = `<h1>Free & Practice Lab items</h1><p class="hint">"Free" items open to anyone with a free student account. "Practice Lab" labs and exercises also open to Practice Lab subscribers. Everything else opens only with the course. ${items.length ? '' : '<b class="bad">No content is uploaded yet: use the Content upload tab first.</b>'}</p>
      ${D.modules.map(m => { const mi = items.filter(i => i.module_id === m.id); if (!mi.length) return '';
        return `<h2>${esc(m.title)} <small class="muted">${m.id}</small></h2><table><thead><tr><th>Item</th><th>Type</th><th>Free</th><th>Practice Lab</th></tr></thead><tbody>${mi.map(i => { const k = `${i.module_id}|${i.kind}|${i.item_id}`;
          return `<tr><td>${esc(i.title)}</td><td>${i.kind}</td><td><input type="checkbox" data-f="${k}"${free.has(k) ? ' checked' : ''}></td><td>${i.kind === 'lesson' ? '' : `<input type="checkbox" data-l="${k}"${lab.has(k) ? ' checked' : ''}>`}</td></tr>`; }).join('')}</tbody></table>`; }).join('')}`;
      main.onchange = e => { const k = e.target.dataset.f || e.target.dataset.l; if (!k) return; const [module_id, kind, item_id] = k.split('|'), t = e.target.dataset.f ? 'free_items' : 'lab_items';
        run(async () => must(e.target.checked ? await sb.from(t).insert({ module_id, kind, item_id }) : await sb.from(t).delete().match({ module_id, kind, item_id })), 'Saved'); };
    },

    async codes() {
      await loadCatalog();
      const [c, r] = await Promise.all([sb.from('discount_codes').select('*').order('created_at'), sb.from('code_redemptions').select('code_id')]);
      const codes = must(c), used = must(r).reduce((a, x) => (a[x.code_id] = (a[x.code_id] || 0) + 1, a), {});
      const form = (x = {}) => `<form class="card" data-code="${x.id || ''}"><div class="row">
        <label>Code<input name="code" value="${esc(x.code)}" required pattern="[A-Z0-9_\\-]{3,32}" size="14" ${x.id ? 'readonly' : ''}></label>
        <label>Type<select name="kind"><option value="percent"${x.kind === 'percent' ? ' selected' : ''}>Percent off</option><option value="amount"${x.kind === 'amount' ? ' selected' : ''}>Amount off ($)</option></select></label>
        <label>Value<input type="number" step="0.01" name="value" value="${x.kind === 'amount' ? dollars(x.value) : x.value ?? ''}" required></label>
        <label>Starts<input type="datetime-local" name="starts" value="${x.starts_at ? x.starts_at.slice(0, 16) : ''}"></label><label>Ends<input type="datetime-local" name="ends" value="${x.ends_at ? x.ends_at.slice(0, 16) : ''}"></label>
        <label>Total uses<input type="number" name="max" value="${x.max_redemptions ?? ''}" placeholder="no limit"></label><label>Per person<input type="number" name="per" value="${x.per_user_limit ?? 1}" min="1"></label>
        <label>Founding member ${cb('founding', x.founding_member)}</label><label>Active ${cb('active', x.id ? x.active : true)}</label></div>
        <div class="row" style="margin-top:8px"><label>Description<input name="description" value="${esc(x.description)}" size="40"></label>
        <label>Only these products (none = all)<select name="applies" multiple size="4">${D.products.map(p => `<option value="${p.id}"${x.applies_to?.includes(p.id) ? ' selected' : ''}>${esc(p.name)}</option>`).join('')}</select></label>
        <label>Only these payment options (none = all)<select name="kinds" multiple size="4">${Object.entries(KINDS).map(([k, n]) => `<option value="${k}"${x.price_kinds?.includes(k) ? ' selected' : ''}>${n}</option>`).join('')}</select></label>
        <label>On subscriptions<select name="dur">${[['once', 'First payment only'], ['repeating', 'For some months'], ['forever', 'Every payment']].map(([k, n]) => `<option value="${k}"${x.sub_duration === k ? ' selected' : ''}>${n}</option>`).join('')}</select></label>
        <label>Months<input type="number" name="months" value="${x.sub_duration_months ?? ''}" min="1" max="36" style="width:70px"></label>
        <button class="b">${x.id ? 'Save' : 'Create code'}</button>${x.id ? ` <span class="muted">Used ${used[x.id] || 0} time(s)</span>` : ''}</div></form>`;
      main.innerHTML = `<h1>Discount codes</h1><p class="hint">Codes are checked on the server at checkout. Founding-member codes also mark the buyer as a founding member. A percent code on an installment plan reduces every payment; on a subscription it follows "On subscriptions". Upgrade credit for owned courses is automatic and needs no code. To end a code, untick Active or set an end date.</p>${codes.map(form).join('')}<h2>New code</h2>${form()}`;
      main.onsubmit = e => { e.preventDefault(); const f = e.target, sel = n => [...f.querySelector(`[name=${n}]`).selectedOptions].map(o => o.value), kind = val(f, 'kind');
        const row = { code: val(f, 'code').toUpperCase(), kind, value: kind === 'amount' ? cents(val(f, 'value')) : +val(f, 'value'), description: val(f, 'description'),
          starts_at: val(f, 'starts') ? new Date(val(f, 'starts')).toISOString() : null, ends_at: val(f, 'ends') ? new Date(val(f, 'ends')).toISOString() : null,
          max_redemptions: val(f, 'max') ? +val(f, 'max') : null, per_user_limit: +val(f, 'per') || 1, founding_member: val(f, 'founding'), active: val(f, 'active'),
          applies_to: sel('applies').length ? sel('applies') : null, price_kinds: sel('kinds').length ? sel('kinds') : null, sub_duration: val(f, 'dur'), sub_duration_months: val(f, 'dur') === 'repeating' ? +val(f, 'months') || 3 : null };
        run(async () => { must(f.dataset.code ? await sb.from('discount_codes').update(row).eq('id', f.dataset.code) : await sb.from('discount_codes').insert(row)); VIEWS.codes(); }, 'Code saved'); };
    },

    async settings() {
      const s = must(await sb.from('settings').select('*').order('key'));
      const help = { upgrade_credit_percent: 'Percent of what a learner paid for courses that counts towards a bundle or pass containing them (0 to 100).', subscription_grace_days: 'Days of access kept after a subscription period ends, while Stripe retries a payment.',
        installment_failed_policy: '"suspend" pauses access when a plan payment fails, until it is paid; "keep" leaves access open while Stripe retries.', support_email: 'Shown to learners for help and refunds.' };
      main.innerHTML = `<h1>Settings</h1><p class="hint">Values are JSON: numbers as they are, text in "double quotes".</p><table><tbody>${s.map(r => `<tr data-k="${esc(r.key)}"><td><b>${esc(r.key)}</b><br><small class="muted">${esc(help[r.key] || '')}</small></td><td><input name="v" value="${esc(JSON.stringify(r.value))}" size="30"></td><td><button class="b">Save</button></td></tr>`).join('')}</tbody></table>`;
      main.onclick = e => { const tr = e.target.closest('tr[data-k]'); if (!e.target.matches('button') || !tr) return;
        run(async () => { let v; try { v = JSON.parse(val(tr, 'v')); } catch { throw new Error('That is not valid JSON.'); } must(await sb.from('settings').update({ value: v }).eq('key', tr.dataset.k)); }, 'Setting saved'); };
    },

    async orders() {
      await loadCatalog();
      const q = new URLSearchParams(location.hash.split('?')[1] || '');
      let query = sb.from('orders').select('*').order('created_at', { ascending: false }).limit(200);
      if (q.get('user')) query = query.eq('user_id', q.get('user'));
      const [o, inv, subs, users] = await Promise.all([query, sb.from('invoice_payments').select('*'), sb.from('subscriptions').select('*'), sb.rpc('admin_list_users', { p_query: null })]);
      const orders = must(o).filter(x => x.status !== 'expired' || x.paid_cents), invs = must(inv), ss = must(subs), email = Object.fromEntries(must(users).map(u => [u.id, u.email]));
      const pname = id => D.products.find(p => p.id === id)?.name || id;
      main.innerHTML = `<h1>Orders & refunds</h1><p class="hint">A refund is sent to Stripe; access is removed when Stripe confirms the refund (a full refund removes the access that order gave and restores any upgrade credit it used). For installment plans and subscriptions, refund a specific payment. Cancelling a subscription stops future payments.</p>
      <div class="scroll"><table><thead><tr><th>Date</th><th>Buyer</th><th>Product</th><th>Option</th><th>Total</th><th>Paid</th><th>Refunded</th><th>Status</th><th>Actions</th></tr></thead><tbody>
      ${orders.map(x => { const sub = ss.find(s => s.order_id === x.id), oi = invs.filter(i => i.order_id === x.id);
        return `<tr data-o="${x.id}"><td>${dt(x.created_at)}</td><td>${esc(email[x.user_id] || x.user_id)}${x.buyer_confirmed_adult ? '' : ' <small class="muted">(adult not confirmed)</small>'}</td><td>${esc(pname(x.product_id))}</td>
          <td>${KINDS[x.price_kind]}${x.installments_total ? ` ×${x.installments_total}` : ''}${x.discount_cents ? `<br><small>code −${usd(x.discount_cents)}</small>` : ''}${x.credit_cents ? `<br><small>credit −${usd(x.credit_cents)}</small>` : ''}</td>
          <td>${usd(x.total_cents)}</td><td>${usd(x.paid_cents)}</td><td>${usd(x.refunded_cents)}</td><td>${x.status}${x.disputed ? ' <b class="bad">disputed</b>' : ''}${sub ? `<br><small>sub ${sub.status}${sub.cancel_at_period_end ? ', ends ' + dt(sub.current_period_end) : ''}</small>` : ''}</td>
          <td>${x.paid_cents > x.refunded_cents ? (x.price_kind === 'one_time' ? `<input type="number" step="0.01" name="amt" placeholder="${dollars(x.paid_cents - x.refunded_cents)}" style="width:90px"> <button class="d" data-refund>Refund</button>`
            : oi.filter(i => i.amount_cents > i.refunded_cents).map(i => `<div>${dt(i.paid_at)} ${usd(i.amount_cents)} <button class="d" data-refund data-inv="${esc(i.invoice_id)}">Refund</button></div>`).join('')) : ''}
          ${sub && !['canceled', 'incomplete_expired'].includes(sub.status) ? `<div><button class="g b" data-cancel="end">Cancel at period end</button> <button class="d" data-cancel="now">Cancel now</button></div>` : ''}</td></tr>`; }).join('')}</tbody></table></div>`;
      main.onclick = e => { const tr = e.target.closest('tr[data-o]'); if (!tr) return;
        if (e.target.matches('[data-refund]')) { const amt = tr.querySelector('[name=amt]')?.value, inv = e.target.dataset.inv;
          if (!confirm(`Refund ${amt ? '$' + amt : 'the full remaining amount'}${inv ? ' of this payment' : ''}? This sends the refund to Stripe and cannot be undone.`)) return;
          run(async () => { await billing({ action: 'refund', order_id: tr.dataset.o, invoice_id: inv, amount_cents: amt ? cents(amt) : undefined, request_id: Date.now() }); setTimeout(VIEWS.orders, 1500); }, 'Refund sent to Stripe; access updates when Stripe confirms'); }
        if (e.target.dataset.cancel) { const now = e.target.dataset.cancel === 'now';
          if (!confirm(now ? 'Cancel this subscription now? Access ends immediately and no more payments are taken.' : 'Cancel at the end of the current period?')) return;
          run(async () => { await billing({ action: 'cancel_subscription', order_id: tr.dataset.o, at_period_end: !now }); setTimeout(VIEWS.orders, 1500); }, 'Cancellation sent to Stripe'); }
      };
    },

    async users() {
      await loadCatalog();
      main.innerHTML = `<h1>Users & access</h1><p class="hint">Grant access by hand (for scholarships, staff or support), pause or remove access, and make someone an administrator. Every change is in the audit log.</p>
        <form class="row card" id="us"><label>Search by email<input name="q" size="30"></label><button class="b">Search</button></form><div id="ul"></div>`;
      const list = async q => {
        const us = must(await sb.rpc('admin_list_users', { p_query: q || null }));
        $('#ul').innerHTML = `<table><thead><tr><th>Email</th><th>Joined</th><th>Age group</th><th>Role</th><th></th></tr></thead><tbody>${us.map(u => `<tr><td>${esc(u.email)}${u.founding_member ? ' <small class="ok">founding</small>' : ''}</td><td>${dt(u.created_at)}</td><td>${u.age_group}</td><td>${u.role}</td><td><button class="g b" data-u="${u.id}" data-e="${esc(u.email)}" data-r="${u.role}">Open</button></td></tr>`).join('')}</tbody></table>`;
      };
      $('#us').onsubmit = e => { e.preventDefault(); list(new FormData(e.target).get('q')); };
      main.onclick = async e => { const b = e.target.closest('[data-u]'); if (b) openUser(b.dataset.u, b.dataset.e, b.dataset.r); };
      list();
    },

    async content() {
      const n = must(await sb.from('content_items').select('item_id', { count: 'exact', head: true }));
      main.innerHTML = `<h1>Content upload</h1><p class="hint">The protected lessons, labs and exercises live in the database, not in the public website files. After editing course content, run <code>node scripts/build-site.mjs</code>, then upload <code>dist/content-items.json</code> here. Existing items are replaced; free and Practice Lab settings are kept.</p>
        <div class="card row"><input type="file" id="file" accept=".json,application/json"><button class="b" id="up">Upload</button><span id="upst" class="muted"></span></div>`;
      $('#up').onclick = async () => {
        const f = $('#file').files[0]; if (!f) return toast('Choose dist/content-items.json first');
        let data; try { data = JSON.parse(await f.text()); } catch { return toast('That file is not valid JSON'); }
        const items = data.items || []; if (!items.length || !items.every(i => i.module_id && i.kind && i.item_id && typeof i.payload === 'string')) return toast('That is not a content-items.json file');
        $('#up').disabled = true;
        try { for (let i = 0; i < items.length; i += 25) { $('#upst').textContent = `Uploading ${Math.min(i + 25, items.length)} of ${items.length}…`;
            must(await sb.from('content_items').upsert(items.slice(i, i + 25).map(x => ({ module_id: x.module_id, kind: x.kind, item_id: x.item_id, title: x.title, payload: x.payload, updated_at: new Date().toISOString() })), { onConflict: 'module_id,kind,item_id' })); }
          $('#upst').textContent = `Done: ${items.length} items from the build of ${dt(data.built)}.`; }
        catch (e) { $('#upst').textContent = 'Stopped: ' + e.message; } finally { $('#up').disabled = false; }
      };
      void n;
    },

    async log() {
      const [a, w] = await Promise.all([sb.from('audit_log').select('*').order('at', { ascending: false }).limit(200), sb.from('webhook_events').select('id,type,received_at,processed_at,error').not('error', 'is', null).order('received_at', { ascending: false }).limit(50)]);
      const wh = must(w);
      main.innerHTML = `<h1>Audit log</h1>${wh.length ? `<h2 class="bad">Stripe events that failed</h2><p class="hint">Stripe retries these automatically for up to 3 days. An event that keeps failing needs a look; a fixed one shows a processed time.</p><table><tbody>${wh.map(x => `<tr><td>${dt(x.received_at)}</td><td>${esc(x.type)}</td><td>${esc(x.error)}</td><td>${x.processed_at ? '<span class="ok">processed ' + dt(x.processed_at) + '</span>' : ''}</td></tr>`).join('')}</tbody></table>` : ''}
        <table><thead><tr><th>When</th><th>Who</th><th>Action</th><th>What</th><th>Change</th></tr></thead><tbody>${must(a).map(x => `<tr><td>${dt(x.at)}</td><td><small>${esc(x.actor || 'system')}</small></td><td>${esc(x.action)}</td><td>${esc(x.table_name || '')} ${esc(x.row_key || '')}</td><td><small>${esc(diff(x.before, x.after))}</small></td></tr>`).join('')}</tbody></table>`;
    },
  };
  function diff(b, a) { if (!b || !a) return JSON.stringify(a || b || '').slice(0, 300); return Object.keys(a).filter(k => JSON.stringify(a[k]) !== JSON.stringify(b[k]) && k !== 'updated_at').map(k => `${k}: ${JSON.stringify(b[k])} → ${JSON.stringify(a[k])}`).join('; ').slice(0, 300); }

  async function openUser(id, email, role) {
    const ents = must(await sb.from('entitlements').select('*').eq('user_id', id).order('created_at', { ascending: false }));
    const box = document.createElement('div'); box.className = 'card';
    box.innerHTML = `<h2>${esc(email)}</h2><p><a href="#orders?user=${id}" id="uo">Their orders</a> · Role: <b>${role}</b> <button class="g b" id="role">${role === 'admin' ? 'Remove admin role' : 'Make administrator'}</button></p>
      <table><thead><tr><th>Access</th><th>Source</th><th>Status</th><th>Ends</th><th>Note</th><th></th></tr></thead><tbody>${ents.map(x => `<tr data-ent="${x.id}"><td>${x.scope === 'course' ? esc(D.courses.find(c => c.id === x.course_id)?.name || x.course_id) : x.scope === 'all' ? 'All courses' : 'Practice Lab'}</td><td>${x.source}</td><td>${x.status}</td><td>${x.ends_at ? dt(x.ends_at) : 'never'}</td><td>${esc(x.note || '')}</td>
        <td>${x.status !== 'active' ? '<button class="g b" data-st="active">Restore</button>' : '<button class="g b" data-st="suspended">Pause</button>'} ${x.status !== 'revoked' ? '<button class="d" data-st="revoked">Remove</button>' : ''}</td></tr>`).join('')}</tbody></table>
      <form class="row" id="gr"><label>Grant<select name="scope"><option value="course">One course</option><option value="all">All courses</option><option value="practice_lab">Practice Lab</option></select></label>
        <label>Course<select name="course">${D.courses.map(c => `<option value="${c.id}">${esc(c.name)}</option>`).join('')}</select></label><label>Ends (optional)<input type="date" name="ends"></label><label>Note<input name="note" placeholder="e.g. scholarship" size="20"></label><button class="b">Grant access</button></form>`;
    const old = $('#ucard'); if (old) old.remove(); box.id = 'ucard'; $('#ul').before(box);
    $('#uo').onclick = () => { tab = 'orders'; setTimeout(() => { nav(); show(); }); };
    $('#role').onclick = () => run(async () => { must(await sb.rpc('admin_set_role', { p_user: id, p_role: role === 'admin' ? 'student' : 'admin' })); openUser(id, email, role === 'admin' ? 'student' : 'admin'); }, 'Role changed');
    box.onclick = e => { const st = e.target.dataset.st, tr = e.target.closest('[data-ent]'); if (!st || !tr) return;
      const note = st === 'active' ? null : prompt('Reason (kept in the audit log):') ; if (st !== 'active' && note === null) return;
      run(async () => { must(await sb.rpc('admin_set_entitlement', { p_id: tr.dataset.ent, p_status: st, p_note: note })); openUser(id, email, role); }, 'Access updated'); };
    $('#gr').onsubmit = e => { e.preventDefault(); const d = new FormData(e.target);
      run(async () => { must(await sb.rpc('admin_grant', { p_user: id, p_scope: d.get('scope'), p_course: d.get('course'), p_ends: d.get('ends') ? new Date(d.get('ends') + 'T23:59:59').toISOString() : null, p_note: d.get('note') || null })); openUser(id, email, role); }, 'Access granted'); };
  }
  boot();
})();
