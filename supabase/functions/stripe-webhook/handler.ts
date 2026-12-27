// Stripe webhook. Every event is signature-checked, recorded once in webhook_events, and applied
// through the database functions in the migration. Returns 500 on failure so Stripe retries.
import Stripe from 'npm:stripe@23.4.0';
import { adminDb, cryptoProvider, env, liveApproved, stripe } from '../_shared/common.ts';
import type { SupabaseClient } from 'npm:@supabase/supabase-js@2.121.0';

type Obj = Record<string, any>; // Stripe objects vary between API versions; fields are read defensively.

async function rpc(db: SupabaseClient, fn: string, args: Obj): Promise<string> {
  const { data, error } = await db.rpc(fn, args);
  if (error) throw new Error(`${fn}: ${error.message}`);
  return String(data);
}
const ts = (s?: number | null) => (s ? new Date(s * 1000).toISOString() : null);

function invoiceSubscription(inv: Obj): { sub: string | null; meta: Obj } {
  const d = inv.parent?.subscription_details ?? inv.subscription_details ?? {};
  const sub = d.subscription ?? inv.subscription ?? null;
  return { sub: typeof sub === 'string' ? sub : sub?.id ?? null, meta: d.metadata ?? {} };
}
async function orderFor(db: SupabaseClient, meta: Obj, sub: string | null): Promise<string | null> {
  if (meta?.order_id) return meta.order_id;
  if (sub) {
    const { data } = await db.from('orders').select('id').eq('stripe_subscription_id', sub).maybeSingle();
    if (data) return data.id;
    const s = await stripe().subscriptions.retrieve(sub);
    return s.metadata?.order_id ?? null;
  }
  return null;
}
async function invoicePaymentIntent(inv: Obj): Promise<string | null> {
  if (inv.payment_intent) return typeof inv.payment_intent === 'string' ? inv.payment_intent : inv.payment_intent.id;
  try {
    const list = await (stripe() as any).invoicePayments.list({ invoice: inv.id, limit: 1 });
    const pi = list.data?.[0]?.payment?.payment_intent;
    return typeof pi === 'string' ? pi : pi?.id ?? null;
  } catch { return null; }
}

export async function processEvent(event: Stripe.Event, db: SupabaseClient): Promise<string> {
  const o = event.data.object as Obj;
  switch (event.type) {
    case 'checkout.session.completed':
    case 'checkout.session.async_payment_succeeded': {
      if (!o.metadata?.order_id) return 'ignored: no order';
      if (o.payment_status !== 'paid' && o.payment_status !== 'no_payment_required') return 'waiting for payment';
      const res = await rpc(db, 'fulfil_order', {
        p_order: o.metadata.order_id, p_session: o.id,
        p_payment_intent: typeof o.payment_intent === 'string' ? o.payment_intent : o.payment_intent?.id ?? null,
        p_subscription: typeof o.subscription === 'string' ? o.subscription : o.subscription?.id ?? null,
        p_customer: typeof o.customer === 'string' ? o.customer : o.customer?.id ?? null,
        p_amount_total: o.amount_total, p_currency: o.currency,
      });
      return res;
    }
    case 'checkout.session.async_payment_failed': {
      if (o.metadata?.order_id) await db.from('orders').update({ status: 'failed' }).eq('id', o.metadata.order_id).eq('status', 'pending');
      return 'payment failed';
    }
    case 'checkout.session.expired':
      return o.metadata?.order_id ? await rpc(db, 'expire_order', { p_order: o.metadata.order_id }) : 'ignored';

    case 'invoice.paid': {
      const { sub, meta } = invoiceSubscription(o);
      const order = await orderFor(db, meta, sub);
      if (!order) return 'ignored: not an academy subscription';
      if (!o.amount_paid) return 'ignored: nothing paid';
      const periodEnd = Math.max(0, ...((o.lines?.data ?? []) as Obj[]).map(l => l.period?.end ?? 0)) || o.period_end;
      const res = await rpc(db, 'record_invoice_payment', {
        p_order: order, p_invoice: o.id, p_payment_intent: await invoicePaymentIntent(o), p_amount: o.amount_paid, p_period_end: ts(periodEnd),
      });
      if (res === 'installments_complete' && sub) {
        await stripe().subscriptions.cancel(sub, { invoice_now: false, prorate: false });
        return 'installments complete; payment plan closed in Stripe';
      }
      return res;
    }
    case 'invoice.payment_failed': {
      const { sub, meta } = invoiceSubscription(o);
      const order = await orderFor(db, meta, sub);
      return order ? await rpc(db, 'record_invoice_failed', { p_order: order }) : 'ignored';
    }
    case 'customer.subscription.created':
    case 'customer.subscription.updated':
    case 'customer.subscription.deleted': {
      const order = await orderFor(db, o.metadata ?? {}, o.id);
      if (!order) return 'ignored: not an academy subscription';
      return await rpc(db, 'record_subscription', {
        p_order: order, p_subscription: o.id,
        p_status: event.type === 'customer.subscription.deleted' ? 'canceled' : o.status,
        p_period_end: ts(o.current_period_end ?? o.items?.data?.[0]?.current_period_end),
        p_cancel_at_period_end: !!o.cancel_at_period_end,
      });
    }
    case 'charge.refunded': {
      const pi = typeof o.payment_intent === 'string' ? o.payment_intent : o.payment_intent?.id;
      return pi ? await rpc(db, 'record_refund', { p_payment_intent: pi, p_refunded_total: o.amount_refunded }) : 'ignored';
    }
    case 'charge.dispute.created':
    case 'charge.dispute.closed': {
      const pi = typeof o.payment_intent === 'string' ? o.payment_intent : o.payment_intent?.id;
      if (!pi) return 'ignored';
      if (event.type === 'charge.dispute.created') return await rpc(db, 'record_dispute', { p_payment_intent: pi, p_open: true });
      return o.status === 'won' ? await rpc(db, 'record_dispute', { p_payment_intent: pi, p_open: false }) : 'dispute lost; access stays suspended';
    }
    default:
      return 'ignored';
  }
}

export async function handler(req: Request): Promise<Response> {
  if (req.method !== 'POST') return new Response('Method not allowed', { status: 405 });
  const sig = req.headers.get('stripe-signature');
  const raw = await req.text();
  let event: Stripe.Event;
  try {
    event = await stripe().webhooks.constructEventAsync(raw, sig ?? '', env('STRIPE_WEBHOOK_SECRET'), undefined, cryptoProvider);
  } catch (e) {
    console.warn('Rejected webhook:', (e as Error).message);
    return new Response('Invalid signature', { status: 400 });
  }
  if (event.livemode && !liveApproved()) {
    console.warn('Live-mode event refused while live payments are off:', event.id);
    return new Response('Live mode is not enabled', { status: 400 });
  }

  const db = adminDb();
  await db.from('webhook_events').upsert({ id: event.id, type: event.type, livemode: event.livemode }, { onConflict: 'id', ignoreDuplicates: true });
  const { data: seen } = await db.from('webhook_events').select('processed_at').eq('id', event.id).single();
  if (seen?.processed_at) return Response.json({ received: true, duplicate: true });

  try {
    const result = await processEvent(event, db);
    await db.from('webhook_events').update({ processed_at: new Date().toISOString(), error: null }).eq('id', event.id);
    return Response.json({ received: true, result });
  } catch (e) {
    const msg = (e as Error).message;
    console.error('Webhook processing failed', event.id, event.type, msg);
    await db.from('webhook_events').update({ error: msg.slice(0, 500) }).eq('id', event.id);
    return new Response('Processing failed; Stripe will retry', { status: 500 });
  }
}
