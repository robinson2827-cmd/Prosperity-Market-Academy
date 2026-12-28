// Admin-only billing actions. Access changes follow from Stripe's webhook (charge.refunded,
// customer.subscription.*), so the database always matches what Stripe actually did.
//   { action: 'refund', order_id, amount_cents?, invoice_id? }
//   { action: 'cancel_subscription', order_id, at_period_end: boolean }
import { handle, json, requireAdmin, stripe, HttpError } from '../_shared/common.ts';

export const handler = handle(async (req) => {
  const { user, db } = await requireAdmin(req);
  const body = await req.json().catch(() => ({}));
  const { data: order } = await db.from('orders').select('*').eq('id', String(body.order_id ?? '')).maybeSingle();
  if (!order) throw new HttpError(404, 'Order not found.');
  const s = stripe();
  const log = (action: string, after: unknown) =>
    db.from('audit_log').insert({ actor: user.id, action, table_name: 'orders', row_key: order.id, after });

  if (body.action === 'refund') {
    let pi: string | null = order.stripe_payment_intent_id;
    let max = order.paid_cents - order.refunded_cents;
    if (order.price_kind !== 'one_time') {
      const { data: ip } = await db.from('invoice_payments').select('*').eq('order_id', order.id).eq('invoice_id', String(body.invoice_id ?? '')).maybeSingle();
      if (!ip) throw new HttpError(400, 'Choose which payment to refund.');
      pi = ip.payment_intent_id; max = ip.amount_cents - ip.refunded_cents;
    }
    if (!pi) throw new HttpError(400, 'This order has no Stripe payment to refund.');
    const amount = body.amount_cents == null ? max : Number(body.amount_cents);
    if (!Number.isInteger(amount) || amount <= 0 || amount > max) throw new HttpError(400, `Refund between $0.01 and ${(max / 100).toFixed(2)}.`);
    const r = await s.refunds.create({ payment_intent: pi, amount, metadata: { order_id: order.id, admin: user.id } },
      { idempotencyKey: `refund-${order.id}-${pi}-${amount}-${body.request_id ?? ''}` });
    await log('refund_requested', { refund: r.id, amount });
    return json(req, { refund: r.id, status: r.status, note: 'Access updates when Stripe confirms the refund, usually within seconds.' });
  }

  if (body.action === 'cancel_subscription') {
    if (!order.stripe_subscription_id) throw new HttpError(400, 'This order has no subscription.');
    const sub = body.at_period_end
      ? await s.subscriptions.update(order.stripe_subscription_id, { cancel_at_period_end: true })
      : await s.subscriptions.cancel(order.stripe_subscription_id, { prorate: false });
    await log(body.at_period_end ? 'subscription_cancel_at_period_end' : 'subscription_cancelled', { status: sub.status });
    return json(req, { status: sub.status });
  }
  throw new HttpError(400, 'Unknown action.');
});
