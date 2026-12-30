// Local test harness: serves the payment functions and video-access at /functions/v1/<name> on port 8787,
// with the fake Stripe from fake_stripe.ts. For browser tests only. It adds one test-only route,
// /dev/pay?order=<id>, that plays the part of Stripe: it sends a signed "payment completed"
// webhook for that order. The real functions have no such route.
import Stripe from 'npm:stripe@23.4.0';
import { createClient } from 'npm:@supabase/supabase-js@2.121.0';
import { startFakeStripe } from './fake_stripe.ts';

const SERVICE = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZS1kZW1vIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImV4cCI6MTk4MzgxMjk5Nn0.EGIM96RAZx35lJzdJsyH-qQwv8Hdp7fsn3W0YpN81IU';
const WHSEC = 'whsec_local_test_secret';
Object.entries({ SUPABASE_URL: 'http://127.0.0.1:54321', SUPABASE_SERVICE_ROLE_KEY: SERVICE, STRIPE_SECRET_KEY: 'sk_test_local',
  STRIPE_MOCK_HOST: 'localhost', STRIPE_MOCK_PORT: '12200', STRIPE_WEBHOOK_SECRET: WHSEC, SITE_URL: Deno.env.get('SITE') ?? 'http://localhost:8080',
  BUNNY_LIBRARY_ID: '777', BUNNY_TOKEN_KEY: 'local-test-token-key' })
  .forEach(([k, v]) => Deno.env.set(k, v));

startFakeStripe(12200);
const fns: Record<string, (r: Request) => Promise<Response>> = {
  checkout: (await import('../../functions/checkout/handler.ts')).handler,
  'stripe-webhook': (await import('../../functions/stripe-webhook/handler.ts')).handler,
  'billing-portal': (await import('../../functions/billing-portal/handler.ts')).handler,
  'admin-billing': (await import('../../functions/admin-billing/handler.ts')).handler,
  'video-access': (await import('../../functions/video-access/handler.ts')).handler,
};
const db = createClient('http://127.0.0.1:54321', SERVICE, { auth: { persistSession: false } });
const signer = new Stripe('sk_test_local'), crypto = Stripe.createSubtleCryptoProvider();

Deno.serve({ port: 8787 }, async req => {
  const url = new URL(req.url);
  const m = url.pathname.match(/^\/functions\/v1\/([a-z-]+)$/);
  if (m && fns[m[1]]) return fns[m[1]](req);
  if (url.pathname === '/dev/pay') {
    const { data: o } = await db.from('orders').select('*').eq('id', url.searchParams.get('order')).single();
    if (!o) return new Response('no order', { status: 404 });
    const sub = o.price_kind === 'one_time' ? undefined : 'sub_dev_' + o.id.slice(0, 8);
    const send = async (type: string, object: unknown) => {
      const payload = JSON.stringify({ id: 'evt_dev_' + Math.random().toString(36).slice(2), object: 'event', type, livemode: false, created: Math.floor(Date.now() / 1000), data: { object } });
      const header = await signer.webhooks.generateTestHeaderStringAsync({ payload, secret: WHSEC, cryptoProvider: crypto });
      return (await fns['stripe-webhook'](new Request('http://x/', { method: 'POST', body: payload, headers: { 'stripe-signature': header } }))).text();
    };
    const out = [];
    if (sub) out.push(await send('invoice.paid', { id: 'in_dev_' + o.id.slice(0, 8), object: 'invoice', amount_paid: o.amount_due_cents, subscription: sub,
      subscription_details: { metadata: { order_id: o.id } }, payment_intent: 'pi_dev_in_' + o.id.slice(0, 8), lines: { data: [{ period: { end: Math.floor(Date.now() / 1000) + 2629800 } }] } }));
    out.push(await send('checkout.session.completed', { id: o.stripe_session_id, object: 'checkout.session', metadata: { order_id: o.id }, payment_status: 'paid',
      amount_total: o.amount_due_cents, currency: o.currency, payment_intent: sub ? null : 'pi_dev_' + o.id.slice(0, 8), subscription: sub, customer: o.stripe_customer_id }));
    return new Response(out.join('\n'));
  }
  return new Response('not found', { status: 404 });
});
