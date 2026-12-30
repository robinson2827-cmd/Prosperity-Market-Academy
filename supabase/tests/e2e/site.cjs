// Browser test of the public site against a LOCAL Supabase and the local function server.
// See docs/payments/TESTING.md. Run: node supabase/tests/e2e/site.cjs
// Expects: the built site (dist/site with a local js/config.js) on :8080, the source folder on :8081,
// and supabase/tests/functions/dev_server.ts on :8787.
const { chromium } = require('playwright');
const SITE = process.env.SITE || 'http://localhost:8080', SRC = process.env.SRC || 'http://localhost:8081', DEV = 'http://127.0.0.1:8787';
const SERVICE = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZS1kZW1vIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImV4cCI6MTk4MzgxMjk5Nn0.EGIM96RAZx35lJzdJsyH-qQwv8Hdp7fsn3W0YpN81IU';
const SHOTS = process.env.SHOTS;
let pass = 0, fail = 0;
const ok = (c, msg) => { if (c) { pass++; console.log('PASS', msg); } else { fail++; console.log('FAIL', msg); } };
const rest = (path, init = {}) => fetch('http://127.0.0.1:54321/rest/v1/' + path, { ...init, headers: { apikey: SERVICE, Authorization: 'Bearer ' + SERVICE, 'Content-Type': 'application/json', ...(init.headers || {}) } }).then(r => r.text()).then(t => t ? JSON.parse(t) : null);

(async () => {
  const browser = await chromium.launch();
  const errors = [];
  const newPage = async () => { const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 } }); const p = await ctx.newPage();
    p.on('pageerror', e => errors.push(e.message)); p.on('console', m => { if (m.type() === 'error' && !/Failed to load resource/.test(m.text())) errors.push(m.text()); }); return p; };
  const shot = async (p, n) => SHOTS && await p.waitForTimeout(800) === undefined && p.screenshot({ path: `${SHOTS}/${n}.png`, fullPage: false });
  const text = p => p.locator('#main').innerText();

  // 1. the source folder with no settings: preview mode, everything open
  let p = await newPage();
  await p.goto(SRC + '/#trader-4'); await p.waitForSelector('.steps');
  ok(!(await p.locator('.steps').innerText()).includes('locked'), 'preview copy: nothing locked');
  ok(!(await p.locator('#nav').innerText()).includes('Plans'), 'preview copy: no Plans tab');

  // 2. public site, signed out
  p = await newPage();
  await p.goto(SITE + '/#home'); await p.waitForSelector('.crest');
  ok((await text(p)).includes('Create a free account'), 'signed out: daily challenge asks for a free account');
  await p.goto(SITE + '/#investor-1'); await p.waitForSelector('.steps');
  ok((await p.locator('.steps').innerText()).includes('free with an account'), 'signed out: intro lessons marked free with an account');
  await p.locator('.steps button').nth(1).click();
  ok((await text(p)).includes('Create a free account or sign in'), 'signed out: free lesson asks to sign in');
  const leaked = await p.evaluate(() => Object.values(LESSONS).some(l => l.body) || Object.keys(LABS).length > 0);
  ok(!leaked, 'signed out: no lesson text or lab code in the page');
  await p.goto(SITE + '/#pricing'); await p.waitForSelector('.plans');
  ok((await text(p)).includes('Stripe test mode'), 'plans: test-mode notice shown');
  ok((await text(p)).includes('The Strategic Trader') && (await text(p)).includes('$79'), 'plans: prices from the database');
  await shot(p, '01-plans');

  // 3. sign up (13 to 17): free lessons open, paid locked, cannot buy alone
  const teenEmail = `teen${Date.now()}@test.local`;
  await p.goto(SITE + '/#account'); await p.click('[data-m=signup]');
  await p.check('input[value=u13]'); ok(await p.isVisible('#u13'), 'sign-up: under-13 message');
  await p.check('input[value="13-17"]'); await p.fill('input[name=email]', teenEmail); await p.fill('input[name=password]', 'teen-password-1');
  await p.click('#authf .btn'); await p.waitForSelector('#hist');
  ok((await text(p)).includes('13 to 17'), 'sign-up: age group recorded');
  await p.goto(SITE + '/#investor-1'); await p.waitForSelector('.steps');
  await p.locator('.steps button').nth(1).click();
  ok((await text(p)).includes('Check your understanding'), 'free account: intro lesson opens');
  await p.goto(SITE + '/#trader-4'); await p.waitForSelector('.steps');
  await p.locator('.steps button').nth(1).click();
  ok((await text(p)).includes('part of the full'), 'free account: paid lesson locked');
  await shot(p, '02-locked');
  // try reading protected content straight from the database with this account
  const sneak = await p.evaluate(async () => (await ACCESS.sb.from('content_items').select('item_id').eq('module_id', 'trader-4')).data.length);
  ok(sneak === 0, 'free account: direct database read of paid content returns nothing');
  const tamper = await p.evaluate(async () => { const r = await ACCESS.sb.from('entitlements').insert({ user_id: ACCESS.user().id, scope: 'all', source: 'admin' }); return !!r.error; });
  ok(tamper, 'free account: cannot grant itself access');

  // 3b. hosted course videos. Two test Bunny ids go into the database, and the site is served a
  // videos.js that lists both as hosted; the Bunny player is replaced by a stand-in page.
  const VIDS = { 'investor-1-v2': 'e2e-free-guid', 'trader-6-v1': 'e2e-paid-guid' };
  for (const [id, b] of Object.entries(VIDS)) await rest(`videos?id=eq.${id}`, { method: 'PATCH', body: JSON.stringify({ bunny_id: b }) });
  const hostVideos = async q => {
    await q.route('**/js/content/videos.js', async r => { const res = await r.fetch(); const b = await res.text();
      r.fulfill({ response: res, body: b.replace('const VIDEOS={', `const VIDEOS={${Object.keys(VIDS).map(k => `'${k}':{bunny:true},`).join('')}`) }); });
    await q.route('https://player.mediadelivery.net/**', r => r.fulfill({ status: 200, contentType: 'text/html', body: '<p>Bunny player (test stand-in)</p>' }));
  };
  const openVideo = async (q, mod, title) => { await q.goto(SITE + '/#' + mod); await q.waitForSelector('.steps');
    await q.locator('.steps button', { hasText: title }).click(); };
  await hostVideos(p); await p.reload();
  await openVideo(p, 'investor-1', 'How compounding works');
  const frame = await p.waitForSelector('iframe.vid', { timeout: 8000 }).then(e => e.getAttribute('src'), () => '');
  ok(/^https:\/\/player\.mediadelivery\.net\/embed\/777\/e2e-free-guid\?token=[0-9a-f]{64}&expires=\d+$/.test(frame), 'free account: free video plays from a signed, expiring link');
  await p.click('.vidtr summary');
  ok((await text(p)).length > 1500 && await p.isVisible('.vidtr p'), 'free account: the video transcript opens');
  await shot(p, '02b-video');
  await openVideo(p, 'trader-6', 'complete long ORB setup');
  ok((await text(p)).includes('part of the full') && !(await p.$('iframe.vid')), 'free account: paid video locked, no player');
  const sneakVid = await p.evaluate(async () => { const r = await ACCESS.fn('video-access', { video: 'trader-6-v1' }).then(() => 'opened', e => e.message);
    const t = (await ACCESS.sb.from('videos').select('bunny_id,transcript')).data; return [r, t.length]; });
  ok(sneakVid[0] !== 'opened' && sneakVid[1] === 0, 'free account: asking the server directly for a paid video is refused');
  const out = await newPage(); await hostVideos(out);
  await openVideo(out, 'investor-1', 'How compounding works');
  ok((await text(out)).includes('is free. Create a free student account'), 'signed out: free video asks for a free account');
  await out.context().close();
  await p.evaluate(() => { localStorage.setItem('ticker-academy-v1', JSON.stringify({ xp: 99999, paid: true, courses: ['trader'] })); });
  await p.reload(); await p.waitForSelector('.steps'); await p.locator('.steps button').nth(1).click();
  ok((await text(p)).includes('part of the full'), 'free account: editing local storage unlocks nothing');

  // 4. buy The Strategic Trader with the founding-member code
  await p.goto(SITE + '/#pricing'); await p.waitForSelector('.plans');
  await p.click('#p-course-trader .pchoice'); await p.waitForSelector('.sum');
  await p.fill('#code', 'founding25'); await p.click('#codef .btn'); await p.waitForSelector('.sum >> text=FOUNDING25');
  ok((await p.locator('.sum').innerText()).includes('$59.25'), 'checkout: code applied by the server ($79 less 25%)');
  await shot(p, '03-checkout');
  await p.click('[data-act=buy]'); await p.waitForSelector('.err');
  ok((await p.locator('.err').innerText()).includes('adult'), 'checkout: needs adult confirmation');
  await p.route('https://checkout.stripe.test/**', r => r.fulfill({ status: 200, contentType: 'text/html', body: '<h1>Stripe Checkout (test stand-in)</h1>' }));
  await p.check('#adult'); await p.click('[data-act=buy]'); await p.waitForURL(/checkout\.stripe\.test/);
  ok(true, 'checkout: sent to Stripe Checkout');
  const [order] = await rest(`orders?select=*&stripe_session_id=not.is.null&order=created_at.desc&limit=1`);
  ok(order.amount_due_cents === 5925 && order.status === 'pending', 'order: pending at $59.25 until Stripe confirms');
  // back on the site before the webhook: still locked
  await p.goto(`${SITE}/#trader-4`); await p.waitForSelector('.steps'); await p.locator('.steps button').nth(1).click();
  ok((await text(p)).includes('part of the full'), 'before payment is confirmed: still locked');
  // Stripe confirms (signed webhook), then the learner returns to the success page
  await p.goto(`${SITE}/#account?checkout=success&order=${order.id}`);
  setTimeout(() => fetch(`${DEV}/dev/pay?order=${order.id}`), 1200);
  await p.waitForSelector('#cosuccess >> text=confirmed', { timeout: 15000 });
  ok(true, 'account: success page waits for the server and confirms');
  ok((await text(p)).includes('The Strategic Trader') && (await text(p)).includes('$59.25'), 'account: purchase history');
  ok((await p.locator('#accp').innerText()).includes('The Strategic Trader'), 'account: access list shows the new course');
  await shot(p, '04-account');
  await p.goto(SITE + '/#trader-4'); await p.waitForSelector('.steps');
  ok(!(await p.locator('.steps').innerText()).includes('locked'), 'after payment: Strategic Trader module open');
  await p.locator('.steps button').nth(1).click();
  ok((await text(p)).includes('Check your understanding'), 'after payment: paid lesson opens');
  await openVideo(p, 'trader-6', 'complete long ORB setup');
  ok(/\/embed\/777\/e2e-paid-guid\?/.test(await p.waitForSelector('iframe.vid', { timeout: 8000 }).then(e => e.getAttribute('src'), () => '')), 'after payment: the course video plays');
  await p.goto(SITE + '/#analyst-4'); await p.waitForSelector('.steps');
  ok((await p.locator('.steps').innerText()).includes('locked'), 'after payment: other courses still locked');
  await p.goto(SITE + '/#pricing'); await p.waitForSelector('.plans');
  ok((await p.locator('#p-course-trader').innerText()).includes('You have this'), 'plans: owned course marked');
  await p.click('#p-trader-pathway .pchoice'); await p.waitForSelector('.sum');
  ok((await p.locator('.sum').innerText()).includes('Upgrade credit'), 'plans: upgrade credit offered on the Trader Pathway');

  // 5. admin: change a price; the plans page and the server quote follow
  const adminEmail = `admin${Date.now()}@test.local`;
  const a = await newPage();
  await a.goto(SITE + '/#account'); await a.click('[data-m=signup]'); await a.check('input[value="18+"]');
  await a.fill('input[name=email]', adminEmail); await a.fill('input[name=password]', 'admin-password-1'); await a.click('#authf .btn'); await a.waitForSelector('#hist');
  await a.goto(SITE + '/admin.html'); await a.waitForSelector('#main >> text=not an administrator');
  ok(true, 'admin page: refused for a non-admin');
  const users = await fetch('http://127.0.0.1:54321/auth/v1/admin/users?per_page=200', { headers: { apikey: SERVICE, Authorization: 'Bearer ' + SERVICE } }).then(r => r.json());
  const adminId = users.users.find(x => x.email === adminEmail).id;
  await rest(`profiles?id=eq.${adminId}`, { method: 'PATCH', body: JSON.stringify({ role: 'admin' }) });
  await a.reload(); await a.waitForSelector('[data-p=course-analyst]');
  ok((await a.locator('#mode').innerText()).includes('test mode'), 'admin: test-mode notice');
  await shot(a, '05-admin-products');
  await a.fill('[data-p=course-analyst] tr[data-pr] input[name=amount]', '89.00');
  await a.click('[data-p=course-analyst] tr[data-pr] [data-save-pr]'); await a.waitForSelector('#toast.on');
  await p.goto(SITE + '/#pricing'); await p.reload(); await p.waitForSelector('.plans');
  ok((await p.locator('#p-course-analyst').innerText()).includes('$89'), 'admin price change shows on the plans page');
  await p.click('#p-course-analyst .pchoice'); await p.waitForSelector('.sum');
  ok((await p.locator('.sum').innerText()).includes('$89'), 'admin price change used by the server quote');
  // admin: create a code
  await a.click('[data-tab=codes]'); await a.waitForSelector('form[data-code=""]');
  const f = a.locator('form[data-code=""]');
  await f.locator('[name=code]').fill('SPRING20'); await f.locator('[name=value]').fill('20'); await f.locator('button').click(); await a.waitForSelector('form[data-code]:not([data-code=""]) [value=SPRING20]');
  await p.fill('#code', 'SPRING20'); await p.click('#codef .btn'); await p.waitForSelector('.sum >> text=SPRING20');
  ok((await p.locator('.sum').innerText()).includes('$71.20'), 'admin-created code works at checkout');
  // admin: bundle contents, course availability, users, orders, refund
  await a.click('[data-tab=bundles]'); await a.waitForSelector('[data-pc]'); ok(await a.locator('[data-pc]').count() > 10, 'admin: bundle contents grid');
  await a.click('[data-tab=courses]'); await a.waitForSelector('[data-c=analyst]');
  await a.uncheck('[data-c=analyst]'); await a.waitForSelector('#toast.on');
  await p.reload(); await p.waitForSelector('.plans'); await p.click('#p-course-analyst .pchoice'); await p.waitForSelector('#checkout .err');
  ok(/not available|cannot be bought/i.test(await p.locator('#checkout .err').innerText()), 'admin: unavailable course cannot be bought');
  await a.check('[data-c=analyst]');
  await a.click('[data-tab=users]'); await a.waitForSelector('#ul table');
  await a.fill('#us input', teenEmail); await a.click('#us .b'); await a.waitForSelector(`#ul >> text=${teenEmail}`);
  await a.click('#ul [data-u]'); await a.waitForSelector('#ucard');
  ok((await a.locator('#ucard').innerText()).includes('The Strategic Trader'), 'admin: sees the learner\'s access');
  await a.selectOption('#gr [name=scope]', 'practice_lab'); await a.fill('#gr [name=note]', 'scholarship'); await a.click('#gr .b');
  await a.waitForSelector('#ucard >> text=scholarship');
  await p.goto(SITE + '/#lab'); await p.waitForSelector('.mods');
  ok(await p.waitForFunction(() => !document.querySelector('#main').innerText.includes('Locked'), null, { timeout: 8000 }).then(() => true, () => false), 'admin grant: Practice Lab opens for the learner');
  await a.click('[data-tab=orders]'); await a.waitForSelector('[data-refund]');
  a.on('dialog', d => d.accept());
  await a.click(`tr[data-o="${order.id}"] [data-refund]`); await a.waitForSelector('#toast.on');
  const [o2] = await rest(`orders?id=eq.${order.id}&select=status,refunded_cents`);
  ok(o2.status === 'paid', 'refund: access stays until Stripe confirms the refund');
  await a.click('[data-tab=log]'); await a.waitForSelector('table');
  ok((await a.locator('#main').innerText()).includes('refund'), 'audit log records the refund request');
  await shot(a, '06-admin-log');

  for (const id of Object.keys(VIDS)) await rest(`videos?id=eq.${id}`, { method: 'PATCH', body: JSON.stringify({ bunny_id: null }) });
  ok(errors.length === 0, 'no script errors' + (errors.length ? ': ' + errors.slice(0, 5).join(' | ') : ''));
  await browser.close();
  console.log(`\n${pass} passed, ${fail} failed`);
  process.exit(fail ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
