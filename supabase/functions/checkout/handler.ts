// POST { action: 'quote' | 'checkout', price_id, code?, confirm_adult? }
// Signed-in users only. Prices, discounts and credit are computed here, never taken from the browser.
import { handle, json, requireUser, stripe, siteUrl, HttpError } from '../_shared/common.ts';
import { quote, checkCode, couponId, DiscountCode, Price, Product } from '../_shared/pricing.ts';
import type { SupabaseClient } from 'npm:@supabase/supabase-js@2.121.0';

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

async function alreadyOwns(db: SupabaseClient, userId: string, product: Product): Promise<boolean> {
  if (product.kind === 'practice_lab') {
    const { data } = await db.rpc('has_lab', { p_uid: userId });
    return data === true;
  }
  const { data: ent } = await db.from('entitlements').select('scope,status,ends_at')
    .eq('user_id', userId).eq('scope', 'all').eq('status', 'active');
  const hasAll = (ent ?? []).some(e => !e.ends_at || new Date(e.ends_at) > new Date());
  if (product.all_courses) return hasAll;
  if (hasAll) return true;
  const { data: pcs } = await db.from('product_courses').select('course_id').eq('product_id', product.id);
  for (const pc of pcs ?? []) {
    const { data } = await db.rpc('has_course', { p_uid: userId, p_course: pc.course_id });
    if (data !== true) return false;
  }
  return (pcs ?? []).length > 0;
}

async function ensureCoupon(code: DiscountCode, currency: string): Promise<string> {
  const id = couponId(code);
  const s = stripe();
  try { await s.coupons.retrieve(id); return id; } catch (e) { if ((e as { statusCode?: number }).statusCode !== 404) throw e; }
  await s.coupons.create({
    id, name: code.code,
    ...(code.kind === 'percent' ? { percent_off: code.value } : { amount_off: code.value, currency }),
    duration: code.sub_duration,
    ...(code.sub_duration === 'repeating' ? { duration_in_months: code.sub_duration_months ?? 1 } : {}),
  });
  return id;
}

export const handler = handle(async (req) => {
  const { user, db } = await requireUser(req);
  const body = await req.json().catch(() => ({}));
  const action = body.action === 'quote' ? 'quote' : 'checkout';
  const priceId = String(body.price_id ?? '');
  if (!UUID.test(priceId)) throw new HttpError(400, 'Choose an option to buy.');
  const codeText = body.code ? String(body.code).trim().toUpperCase() : '';
  if (codeText && !/^[A-Z0-9_-]{3,32}$/.test(codeText)) throw new HttpError(400, 'That code is not valid.');

  const { data: price } = await db.from('prices').select('*').eq('id', priceId).maybeSingle<Price>();
  if (!price) throw new HttpError(404, 'That option is not available.');
  const { data: product } = await db.from('products').select('*').eq('id', price.product_id).maybeSingle<Product>();
  if (!product) throw new HttpError(404, 'That option is not available.');

  // Course availability: a product cannot be sold if any of its courses is switched off.
  const { data: pcs } = await db.from('product_courses').select('course_id').eq('product_id', product.id);
  const { data: off } = await db.from('courses').select('id').eq('available', false)
    .in('id', (pcs ?? []).map(r => r.course_id).concat(product.all_courses ? [] : ['-']));
  if ((off ?? []).length)
    throw new HttpError(409, 'This item is not available to buy right now.');
  if (await alreadyOwns(db, user.id, product)) throw new HttpError(409, 'You already have access to everything in this item.');

  let code: DiscountCode | null = null, codeError: string | null = null;
  if (codeText) {
    const { data } = await db.from('discount_codes').select('*').eq('code', codeText).maybeSingle<DiscountCode>();
    code = data;
    const { data: usage } = code ? await db.rpc('code_usage', { p_code: code.id, p_user: user.id }) : { data: null };
    codeError = checkCode(code, { product, price, now: new Date(), used_total: usage?.total ?? 0, used_by_user: usage?.by_user ?? 0 });
    if (codeError) code = null;
  }
  let credit = null;
  if ((product.kind === 'bundle' || product.kind === 'pass') && (price.kind === 'one_time' || price.kind === 'installment')) {
    const { data } = await db.rpc('upgrade_credit', { p_user: user.id, p_product: product.id });
    credit = data;
  }

  const q = quote({ product, price, code, codeError, credit });
  if (!q.ok) throw new HttpError(422, q.error);
  if (action === 'quote') return json(req, { quote: { ...q, product_name: product.name } });

  if (body.confirm_adult !== true)
    throw new HttpError(400, 'A parent, guardian or other adult (18 or older) must confirm and complete the purchase.');

  const { data: order, error: oe } = await db.from('orders').insert({
    user_id: user.id, product_id: product.id, price_id: price.id, price_kind: price.kind, currency: price.currency,
    list_cents: q.list_cents, discount_cents: q.discount_cents, credit_cents: q.credit_cents, total_cents: q.total_cents,
    amount_due_cents: q.amount_due_cents, installments_total: q.installments, code_id: q.code_id,
    credit_source_orders: q.credit_source_orders, buyer_confirmed_adult: true,
  }).select('id').single();
  if (oe || !order) throw oe ?? new Error('order insert failed');

  if (q.free) {
    const { error } = await db.rpc('fulfil_free_order', { p_order: order.id });
    if (error) throw error;
    return json(req, { fulfilled: true, order_id: order.id });
  }

  const s = stripe();
  const { data: profile } = await db.from('profiles').select('stripe_customer_id').eq('id', user.id).single();
  let customer = profile?.stripe_customer_id as string | null;
  if (!customer) {
    const c = await s.customers.create({ email: user.email, metadata: { user_id: user.id } }, { idempotencyKey: `customer-${user.id}` });
    customer = c.id;
    await db.from('profiles').update({ stripe_customer_id: customer }).eq('id', user.id);
  }

  const meta = { order_id: order.id, user_id: user.id, product_id: product.id };
  const site = siteUrl();
  const base = {
    customer, client_reference_id: user.id, metadata: meta,
    success_url: `${site}/#account?checkout=success&order=${order.id}`,
    cancel_url: `${site}/#pricing?checkout=cancelled`,
    expires_at: Math.floor(Date.now() / 1000) + 30 * 60,
  };
  let session;
  if (price.kind === 'one_time') {
    session = await s.checkout.sessions.create({
      ...base, mode: 'payment',
      line_items: [{ quantity: 1, price_data: { currency: price.currency, unit_amount: q.amount_due_cents, product_data: { name: product.name, metadata: { product_id: product.id } } } }],
      payment_intent_data: { metadata: meta, description: product.name },
    }, { idempotencyKey: `checkout-${order.id}` });
  } else if (price.kind === 'installment') {
    session = await s.checkout.sessions.create({
      ...base, mode: 'subscription',
      line_items: [{ quantity: 1, price_data: { currency: price.currency, unit_amount: q.per_payment_cents, recurring: { interval: 'month' },
        product_data: { name: `${product.name} (${q.installments} monthly payments)`, metadata: { product_id: product.id } } } }],
      subscription_data: { metadata: { ...meta, installments_total: String(q.installments) }, description: `${q.installments} monthly payments` },
    }, { idempotencyKey: `checkout-${order.id}` });
  } else {
    session = await s.checkout.sessions.create({
      ...base, mode: 'subscription',
      line_items: [{ quantity: 1, price_data: { currency: price.currency, unit_amount: price.amount_cents,
        recurring: { interval: price.kind === 'monthly' ? 'month' : 'year' }, product_data: { name: product.name, metadata: { product_id: product.id } } } }],
      ...(code ? { discounts: [{ coupon: await ensureCoupon(code, price.currency) }] } : {}),
      subscription_data: { metadata: meta },
    }, { idempotencyKey: `checkout-${order.id}` });
  }

  // Stripe's own total is what the webhook will report: it must match our quote (allowing 1 cent of rounding).
  if (session.amount_total == null || Math.abs(session.amount_total - q.amount_due_cents) > 1) {
    await s.checkout.sessions.expire(session.id).catch(() => {});
    await db.from('orders').update({ status: 'failed' }).eq('id', order.id);
    throw new Error(`Stripe total ${session.amount_total} does not match quote ${q.amount_due_cents}`);
  }
  await db.from('orders').update({ stripe_session_id: session.id, amount_due_cents: session.amount_total, stripe_customer_id: customer }).eq('id', order.id);
  return json(req, { url: session.url, order_id: order.id });
});
