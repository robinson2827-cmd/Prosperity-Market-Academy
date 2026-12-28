// End-to-end tests for the payment functions, against a LOCAL Supabase and a fake Stripe.
//   1. supabase start   2. docker run -p 12111:12111 stripe/stripe-mock   3. load content (see docs/payments/TESTING.md)
//   deno test -A supabase/tests/functions/flow_test.ts
import Stripe from 'npm:stripe@23.4.0';
import { createClient, SupabaseClient } from 'npm:@supabase/supabase-js@2.121.0';
import { assert, assertEquals } from 'jsr:@std/assert@1';
import { calls, startFakeStripe, setInvoicePaymentIntent } from './fake_stripe.ts';

const URL_ = 'http://127.0.0.1:54321';
const ANON = Deno.env.get('LOCAL_ANON_KEY') ?? 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZS1kZW1vIiwicm9sZSI6ImFub24iLCJleHAiOjE5ODM4MTI5OTZ9.CRXP1A7WOeoJeXxjNni43kdQwgnWNReilDMblYTn_I0';
const SERVICE = Deno.env.get('LOCAL_SERVICE_KEY') ?? 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZS1kZW1vIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImV4cCI6MTk4MzgxMjk5Nn0.EGIM96RAZx35lJzdJsyH-qQwv8Hdp7fsn3W0YpN81IU';
const WHSEC = 'whsec_local_test_secret';
const SITE = 'http://localhost:8080';
Object.entries({
  SUPABASE_URL: URL_, SUPABASE_SERVICE_ROLE_KEY: SERVICE, STRIPE_SECRET_KEY: 'sk_test_local', STRIPE_MOCK_HOST: 'localhost',
  STRIPE_MOCK_PORT: '12200', STRIPE_WEBHOOK_SECRET: WHSEC, SITE_URL: SITE,
}).forEach(([k, v]) => Deno.env.set(k, v));

const { handler: checkout } = await import('../../functions/checkout/handler.ts');
const { handler: webhook } = await import('../../functions/stripe-webhook/handler.ts');
const { handler: portal } = await import('../../functions/billing-portal/handler.ts');
const { handler: adminBilling } = await import('../../functions/admin-billing/handler.ts');
const { assertKeyAllowed } = await import('../../functions/_shared/common.ts');

const admin = createClient(URL_, SERVICE, { auth: { persistSession: false } });
const signer = new Stripe('sk_test_local');
const crypto = Stripe.createSubtleCryptoProvider();
let evn = 0;

async function newUser(tag: string, age = '18+') {
  const email = `${tag}-${Date.now()}@test.local`;
  const { data, error } = await admin.auth.admin.createUser({ email, password: 'test-password-123', email_confirm: true, user_metadata: { age_group: age } });
  if (error) throw error;
  const client = createClient(URL_, ANON, { auth: { persistSession: false } });
  const { data: s, error: e2 } = await client.auth.signInWithPassword({ email, password: 'test-password-123' });
  if (e2) throw e2;
  return { id: data.user!.id, token: s.session!.access_token, client };
}
async function call(h: (r: Request) => Promise<Response>, body: unknown, token?: string, origin = SITE) {
  const res = await h(new Request('http://localhost/fn', {
    method: 'POST', body: JSON.stringify(body),
    headers: { 'Content-Type': 'application/json', Origin: origin, ...(token ? { Authorization: `Bearer ${token}` } : {}) },
  }));
  return { status: res.status, body: await res.json().catch(() => null) };
}
async function sendEvent(type: string, object: Record<string, unknown>, opts: { id?: string; livemode?: boolean; badSig?: boolean } = {}) {
  const payload = JSON.stringify({ id: opts.id ?? `evt_test_${++evn}_${Date.now()}`, object: 'event', type, livemode: !!opts.livemode, created: Math.floor(Date.now() / 1000), data: { object } });
  const header = await signer.webhooks.generateTestHeaderStringAsync({ payload, secret: opts.badSig ? 'whsec_wrong' : WHSEC, cryptoProvider: crypto });
  const res = await webhook(new Request('http://localhost/wh', { method: 'POST', body: payload, headers: { 'stripe-signature': header } }));
  return { status: res.status, text: await res.text() };
}
const priceId = async (product: string, kind: string) =>
  (await admin.from('prices').select('id').eq('product_id', product).eq('kind', kind).single()).data!.id as string;
const order = async (id: string) => (await admin.from('orders').select('*').eq('id', id).single()).data!;
const access = async (c: SupabaseClient) => (await c.rpc('my_access')).data;
const items = async (c: SupabaseClient, mod: string) => (await c.from('content_items').select('item_id').eq('module_id', mod)).data!.length;

Deno.test('payments end to end', async (t) => {
  const server = startFakeStripe(12200);
  await admin.from('code_redemptions').delete().neq('id', '00000000-0000-0000-0000-000000000000');
  const buyer = await newUser('buyer');
  const teen = await newUser('teen', '13-17');
  const boss = await newUser('admin');
  await admin.from('profiles').update({ role: 'admin' }).eq('id', boss.id);
  const trader = await priceId('course-trader', 'one_time');

  await t.step('requests need a signed-in user and an allowed origin', async () => {
    assertEquals((await call(checkout, { action: 'quote', price_id: trader })).status, 401);
    assertEquals((await call(checkout, { action: 'quote', price_id: trader }, buyer.token, 'https://evil.example')).status, 403);
  });

  await t.step('quotes are computed on the server; browser amounts are ignored', async () => {
    const q = await call(checkout, { action: 'quote', price_id: trader, amount_cents: 1, unit_amount: 1 }, buyer.token);
    assertEquals(q.status, 200);
    assertEquals(q.body.quote.amount_due_cents, 7900);
    const d = await call(checkout, { action: 'quote', price_id: trader, code: 'founding25' }, buyer.token);
    assertEquals([d.body.quote.discount_cents, d.body.quote.amount_due_cents], [1975, 5925]);
    assertEquals((await call(checkout, { action: 'quote', price_id: trader, code: 'NOPE' }, buyer.token)).status, 422);
    assertEquals((await call(checkout, { action: 'quote', price_id: trader, code: 'WELCOME10' }, buyer.token)).body.error, 'That code is not valid.');
  });

  let order1 = '';
  await t.step('checkout needs adult confirmation and creates a validated Stripe session', async () => {
    assertEquals((await call(checkout, { price_id: trader, code: 'FOUNDING25' }, buyer.token)).status, 400);
    const r = await call(checkout, { price_id: trader, code: 'FOUNDING25', confirm_adult: true }, buyer.token);
    assertEquals(r.status, 200, JSON.stringify(r.body));
    assert(r.body.url.startsWith('https://checkout.stripe.test/'));
    order1 = r.body.order_id;
    const o = await order(order1);
    assertEquals([o.status, o.amount_due_cents, o.buyer_confirmed_adult], ['pending', 5925, true]);
    const sess = calls.filter(c => c.path === '/v1/checkout/sessions').at(-1)!.body;
    assertEquals(sess.mode, 'payment');
    assertEquals(sess.metadata.order_id, order1);
    assertEquals(await items(buyer.client, 'trader-6'), 0);
  });

  await t.step('webhooks with a bad signature are refused', async () => {
    const o = await order(order1);
    const r = await sendEvent('checkout.session.completed', { id: o.stripe_session_id, metadata: { order_id: order1 }, payment_status: 'paid', amount_total: 5925, currency: 'usd' }, { badSig: true });
    assertEquals(r.status, 400);
    assertEquals(await items(buyer.client, 'trader-6'), 0);
  });

  await t.step('a signed payment event opens the course, once', async () => {
    const o = await order(order1);
    const ev = { id: o.stripe_session_id, object: 'checkout.session', metadata: { order_id: order1 }, payment_status: 'paid', amount_total: 5925, currency: 'usd', payment_intent: 'pi_trader_1', customer: o.stripe_customer_id };
    const r = await sendEvent('checkout.session.completed', ev, { id: 'evt_dup_' + order1 });
    assertEquals(r.status, 200, r.text);
    assert(r.text.includes('fulfilled'));
    assert((await access(buyer.client)).courses.includes('trader'));
    assert(await items(buyer.client, 'trader-6') > 0);
    const again = await sendEvent('checkout.session.completed', ev, { id: 'evt_dup_' + order1 });
    assert(again.text.includes('duplicate'));
    const { count } = await admin.from('entitlements').select('*', { count: 'exact', head: true }).eq('order_id', order1);
    assertEquals(count, 1);
    assertEquals((await admin.from('profiles').select('founding_member').eq('id', buyer.id).single()).data!.founding_member, true);
  });

  await t.step('a code cannot be used twice by the same person, and a course cannot be bought twice', async () => {
    const analyst = await priceId('course-analyst', 'one_time');
    assertEquals((await call(checkout, { action: 'quote', price_id: analyst, code: 'FOUNDING25' }, buyer.token)).body.error, 'You have already used that code.');
    assertEquals((await call(checkout, { action: 'quote', price_id: trader }, buyer.token)).status, 409);
  });

  await t.step('a payment event whose amount does not match is not fulfilled, and is kept for retry', async () => {
    const analyst = await priceId('course-analyst', 'one_time');
    const r = await call(checkout, { price_id: analyst, confirm_adult: true }, buyer.token);
    const o = await order(r.body.order_id);
    const bad = await sendEvent('checkout.session.completed', { id: o.stripe_session_id, metadata: { order_id: o.id }, payment_status: 'paid', amount_total: 100, currency: 'usd', payment_intent: 'pi_x' });
    assertEquals(bad.status, 500);
    assertEquals((await order(o.id)).status, 'pending');
    assertEquals(await items(buyer.client, 'analyst-6'), 0);
    const { data: ev } = await admin.from('webhook_events').select('error,processed_at').like('error', '%does not match%').limit(1);
    assert(ev!.length === 1 && !ev![0].processed_at);
    const exp = await sendEvent('checkout.session.expired', { id: o.stripe_session_id, metadata: { order_id: o.id } });
    assertEquals(exp.status, 200);
    assertEquals((await order(o.id)).status, 'expired');
  });

  await t.step('upgrade credit: the trader course counts towards the Trader Pathway', async () => {
    const q = await call(checkout, { action: 'quote', price_id: await priceId('trader-pathway', 'one_time') }, buyer.token);
    assertEquals([q.body.quote.credit_cents, q.body.quote.amount_due_cents], [5925, 16900 - 5925]);
    const inst = await call(checkout, { action: 'quote', price_id: await priceId('trader-pathway', 'installment') }, buyer.token);
    assertEquals(inst.body.quote.per_payment_cents, Math.ceil((17700 - 5925) / 3));
  });

  await t.step('installment plan: access on the first payment, closed in Stripe after the last', async () => {
    const p = await priceId('all-access', 'installment');
    const r = await call(checkout, { price_id: p, confirm_adult: true }, teen.token);
    assertEquals(r.status, 200, JSON.stringify(r.body));
    const o = await order(r.body.order_id);
    const sess = calls.filter(c => c.path === '/v1/checkout/sessions').at(-1)!.body;
    assertEquals([sess.mode, sess.subscription_data.metadata.installments_total, sess.line_items[0].price_data.unit_amount], ['subscription', '4', '5900']);
    const sub = 'sub_inst_' + o.id.slice(0, 8);
    const inv = (n: number, newApi = false) => ({
      id: `in_${n}_${o.id.slice(0, 8)}`, object: 'invoice', amount_paid: 5900,
      ...(newApi ? { parent: { subscription_details: { subscription: sub, metadata: { order_id: o.id } } } } : { subscription: sub, subscription_details: { metadata: { order_id: o.id } }, payment_intent: `pi_in_${n}` }),
      lines: { data: [{ period: { end: Math.floor(Date.now() / 1000) + n * 2629800 } }] },
    });
    assertEquals((await sendEvent('invoice.paid', inv(1))).status, 200);
    assertEquals((await sendEvent('checkout.session.completed', { id: o.stripe_session_id, metadata: { order_id: o.id }, payment_status: 'paid', amount_total: 5900, currency: 'usd', subscription: sub, customer: 'cus_teen' })).status, 200);
    assert((await access(teen.client)).all);
    assert((await access(teen.client)).lab);
    assertEquals((await sendEvent('invoice.payment_failed', { id: 'in_fail', subscription: sub, subscription_details: { metadata: { order_id: o.id } } })).status, 200);
    assertEquals((await access(teen.client)).all, false, 'a missed installment suspends access');
    setInvoicePaymentIntent(inv(2, true).id, 'pi_in_2');
    for (const n of [2, 3]) assertEquals((await sendEvent('invoice.paid', inv(n, true))).status, 200);
    assert((await access(teen.client)).all, 'access returns once the payment goes through');
    const last = await sendEvent('invoice.paid', inv(4));
    assert(last.text.includes('installments complete'), last.text);
    assert(calls.some(c => c.method === 'DELETE' && c.path === `/v1/subscriptions/${sub}`), 'the plan is cancelled in Stripe after the last payment');
    await sendEvent('customer.subscription.deleted', { id: sub, object: 'subscription', status: 'canceled', metadata: { order_id: o.id } });
    const done = await order(o.id);
    assertEquals([done.status, done.paid_cents], ['installments_complete', 23600]);
    assert((await access(teen.client)).all, 'access stays after the plan is paid off');
    const { data: ip } = await admin.from('invoice_payments').select('payment_intent_id').eq('invoice_id', inv(2).id).single();
    assertEquals(ip!.payment_intent_id, 'pi_in_2', 'newer Stripe API shape: payment found through invoice payments');
    assertEquals((await call(checkout, { action: 'quote', price_id: await priceId('practice-lab', 'monthly') }, teen.token)).status, 409);
  });

  await t.step('Practice Lab subscription with a first-payment discount', async () => {
    await admin.from('discount_codes').update({ active: true }).eq('code', 'WELCOME10');
    const annual = await priceId('practice-lab', 'annual');
    assertEquals((await call(checkout, { action: 'quote', price_id: annual, code: 'WELCOME10' }, buyer.token)).body.error, 'That code does not apply to this payment option.');
    await admin.from('discount_codes').update({ price_kinds: null }).eq('code', 'WELCOME10');
    const r = await call(checkout, { price_id: annual, code: 'WELCOME10', confirm_adult: true }, buyer.token);
    assertEquals(r.status, 200, JSON.stringify(r.body));
    assert(calls.some(c => c.method === 'POST' && c.path === '/v1/coupons' && c.body.percent_off === '10' && c.body.duration === 'once'));
    const o = await order(r.body.order_id);
    assertEquals(o.amount_due_cents, 7110);
    const sub = 'sub_lab_' + o.id.slice(0, 8);
    await sendEvent('checkout.session.completed', { id: o.stripe_session_id, metadata: { order_id: o.id }, payment_status: 'paid', amount_total: 7110, currency: 'usd', subscription: sub });
    await sendEvent('customer.subscription.created', { id: sub, object: 'subscription', status: 'active', metadata: { order_id: o.id }, items: { data: [{ current_period_end: Math.floor(Date.now() / 1000) + 31557600 }] } });
    assert((await access(buyer.client)).lab);
    assert(await items(buyer.client, 'bonus-5') > 0, 'the trading simulator opens');
    const { data: lessons } = await buyer.client.from('content_items').select('item_id').eq('module_id', 'bonus-5').eq('kind', 'lesson');
    assertEquals(lessons!.length, 0, 'but not the bonus course lessons');
    await sendEvent('customer.subscription.deleted', { id: sub, object: 'subscription', status: 'canceled', metadata: { order_id: o.id } });
    assertEquals((await access(buyer.client)).lab, false);
    await admin.from('discount_codes').update({ active: false, price_kinds: ['one_time'] }).eq('code', 'WELCOME10');
  });

  await t.step('refunds: admins only, and access follows Stripe confirmation', async () => {
    assertEquals((await call(adminBilling, { action: 'refund', order_id: order1 }, buyer.token)).status, 403);
    const r = await call(adminBilling, { action: 'refund', order_id: order1 }, boss.token);
    assertEquals(r.status, 200, JSON.stringify(r.body));
    assert(calls.some(c => c.path === '/v1/refunds' && c.body.payment_intent === 'pi_trader_1' && c.body.amount === '5925'));
    assert(await items(buyer.client, 'trader-6') > 0, 'access stays until Stripe confirms');
    await sendEvent('charge.refunded', { id: 'ch_1', object: 'charge', payment_intent: 'pi_trader_1', amount_refunded: 5925 });
    assertEquals(await items(buyer.client, 'trader-6'), 0);
    assertEquals((await order(order1)).status, 'refunded');
  });

  await t.step('billing portal', async () => {
    const r = await call(portal, {}, buyer.token);
    assertEquals(r.status, 200);
    assert(r.body.url.startsWith('https://billing.stripe.test/'));
  });

  await t.step('course availability blocks new sales', async () => {
    await admin.from('courses').update({ available: false }).eq('id', 'analyst');
    assertEquals((await call(checkout, { action: 'quote', price_id: await priceId('course-analyst', 'one_time') }, buyer.token)).status, 409);
    await admin.from('courses').update({ available: true }).eq('id', 'analyst');
  });

  await t.step('live payments stay off until approved', async () => {
    let refused = false;
    try { assertKeyAllowed('sk_live_abc'); } catch (e) { refused = (e as Error).message.includes('turned off'); }
    assert(refused);
    const live = await sendEvent('checkout.session.completed', { id: 'cs_live', metadata: {} }, { livemode: true });
    assertEquals(live.status, 400);
    Deno.env.set('LIVE_PAYMENTS_APPROVED', 'yes');
    assertKeyAllowed('sk_live_abc');
    Deno.env.delete('LIVE_PAYMENTS_APPROVED');
  });

  await server.shutdown();
});
