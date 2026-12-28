// A small stand-in for the Stripe API, for local tests only.
// Every request is first sent to stripe-mock (Stripe's official mock server, which validates parameters
// against Stripe's OpenAPI spec). If stripe-mock rejects it, that error is returned. Otherwise this fake
// answers with stateful, realistic objects (unique ids, real totals) so the academy's checks can run.

type Obj = Record<string, any>;
export const calls: { method: string; path: string; body: Obj }[] = [];
const store = { n: 0, coupons: new Map<string, Obj>(), sessions: new Map<string, Obj>(), subs: new Map<string, Obj>(), invoicePI: new Map<string, string>() };
const id = (p: string) => `${p}_test_${(++store.n).toString().padStart(6, '0')}`;

function parseForm(text: string): Obj {
  const out: Obj = {};
  for (const [k, v] of new URLSearchParams(text)) {
    const parts = k.replace(/\]/g, '').split('[');
    let cur: any = out;
    parts.forEach((p, i) => {
      const last = i === parts.length - 1;
      const nextIsIndex = !last && /^\d+$/.test(parts[i + 1]);
      if (last) cur[p] = v; else cur = cur[p] ??= nextIsIndex ? [] : {};
    });
  }
  return out;
}
const err = (status: number, message: string, code = 'resource_missing') =>
  Response.json({ error: { type: 'invalid_request_error', code, message } }, { status });

export function setInvoicePaymentIntent(invoice: string, pi: string) { store.invoicePI.set(invoice, pi); }
export function addSubscription(sub: Obj) { store.subs.set(sub.id, sub); }

export function startFakeStripe(port: number, mockUrl = 'http://localhost:12111') {
  return Deno.serve({ port, onListen() {} }, async (req) => {
    const url = new URL(req.url);
    const text = req.method === 'GET' || req.method === 'DELETE' ? '' : await req.text();
    const body = parseForm(text);
    const path = url.pathname;
    calls.push({ method: req.method, path, body });

    // 1. validate with stripe-mock (skipped for reads of our own state)
    const isOwnRead = req.method === 'GET' && /^\/v1\/(coupons|subscriptions)\//.test(path);
    if (!isOwnRead) {
      const headers: Record<string, string> = { Authorization: 'Bearer sk_test_123' };
      if (text) headers['Content-Type'] = 'application/x-www-form-urlencoded';
      const m = await fetch(mockUrl + path + url.search, { method: req.method, headers, body: text || undefined });
      if (m.status >= 400) return new Response(await m.text(), { status: m.status, headers: { 'Content-Type': 'application/json' } });
      await m.body?.cancel();
    }

    // 2. answer with stateful objects
    let r: RegExpMatchArray | null;
    if (req.method === 'POST' && path === '/v1/customers') return Response.json({ id: id('cus'), object: 'customer', email: body.email, metadata: body.metadata ?? {} });
    if ((r = path.match(/^\/v1\/coupons\/(.+)$/)) && req.method === 'GET') {
      const c = store.coupons.get(decodeURIComponent(r[1]));
      return c ? Response.json(c) : err(404, 'No such coupon');
    }
    if (req.method === 'POST' && path === '/v1/coupons') {
      const c = { object: 'coupon', ...body, percent_off: body.percent_off ? Number(body.percent_off) : null, amount_off: body.amount_off ? Number(body.amount_off) : null };
      store.coupons.set(body.id, c); return Response.json(c);
    }
    if (req.method === 'POST' && path === '/v1/checkout/sessions') {
      let total = 0;
      for (const li of body.line_items ?? []) total += Number(li.price_data.unit_amount) * Number(li.quantity ?? 1);
      const coupon = body.discounts?.[0]?.coupon ? store.coupons.get(body.discounts[0].coupon) : null;
      if (coupon?.percent_off) total -= Math.round(total * coupon.percent_off / 100);
      if (coupon?.amount_off) total -= Math.min(total, coupon.amount_off);
      const s = { id: id('cs'), object: 'checkout.session', url: '', amount_total: total, currency: body.line_items[0].price_data.currency,
        mode: body.mode, metadata: body.metadata ?? {}, customer: body.customer, client_reference_id: body.client_reference_id,
        payment_status: 'unpaid', status: 'open', subscription_data: body.subscription_data };
      s.url = `https://checkout.stripe.test/c/pay/${s.id}`;
      store.sessions.set(s.id, s); return Response.json(s);
    }
    if ((r = path.match(/^\/v1\/checkout\/sessions\/(.+)\/expire$/))) { const s = store.sessions.get(r[1]); if (s) s.status = 'expired'; return Response.json(s ?? {}); }
    if ((r = path.match(/^\/v1\/subscriptions\/([^/]+)$/))) {
      const s = store.subs.get(r[1]) ?? { id: r[1], object: 'subscription', status: 'active', metadata: {} };
      if (req.method === 'DELETE') s.status = 'canceled';
      if (req.method === 'POST' && body.cancel_at_period_end) s.cancel_at_period_end = body.cancel_at_period_end === 'true';
      store.subs.set(s.id, s); return Response.json(s);
    }
    if (req.method === 'POST' && path === '/v1/refunds') return Response.json({ id: id('re'), object: 'refund', status: 'succeeded', amount: Number(body.amount), payment_intent: body.payment_intent });
    if (req.method === 'POST' && path === '/v1/billing_portal/sessions') return Response.json({ id: id('bps'), object: 'billing_portal.session', url: 'https://billing.stripe.test/p/session' });
    if (req.method === 'GET' && path === '/v1/invoice_payments') {
      const pi = store.invoicePI.get(url.searchParams.get('invoice') ?? '');
      return Response.json({ object: 'list', data: pi ? [{ object: 'invoice_payment', payment: { type: 'payment_intent', payment_intent: pi } }] : [] });
    }
    return err(404, `fake Stripe does not implement ${req.method} ${path}`);
  });
}
