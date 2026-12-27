// Server-side pricing. The browser only ever sends a price id and an optional code;
// every amount is computed here from database rows.

export type PriceKind = 'one_time' | 'monthly' | 'annual' | 'installment';

export interface Product { id: string; kind: 'course' | 'bundle' | 'pass' | 'practice_lab'; name: string; active: boolean; all_courses: boolean; includes_lab: boolean }
export interface Price { id: string; product_id: string; kind: PriceKind; amount_cents: number; currency: string; installments: number | null; active: boolean }
export interface DiscountCode {
  id: string; code: string; kind: 'percent' | 'amount'; value: number; applies_to: string[] | null; price_kinds: string[] | null;
  starts_at: string | null; ends_at: string | null; max_redemptions: number | null; per_user_limit: number;
  founding_member: boolean; sub_duration: 'once' | 'forever' | 'repeating'; sub_duration_months: number | null; active: boolean;
}
export interface Quote {
  ok: true; product_id: string; price_id: string; kind: PriceKind; currency: string;
  list_cents: number; discount_cents: number; credit_cents: number; total_cents: number;
  amount_due_cents: number; per_payment_cents: number; installments: number | null; recurring: boolean;
  code: string | null; code_id: string | null; credit_source_orders: string[]; free: boolean; notes: string[];
}
export interface QuoteError { ok: false; error: string }

export const MIN_CHARGE_CENTS = 50; // Stripe's minimum for USD

export function checkCode(code: DiscountCode | null, ctx: { product: Product; price: Price; now: Date; used_total: number; used_by_user: number }): string | null {
  if (!code || !code.active) return 'That code is not valid.';
  if (code.starts_at && new Date(code.starts_at) > ctx.now) return 'That code is not active yet.';
  if (code.ends_at && new Date(code.ends_at) <= ctx.now) return 'That code has expired.';
  if (code.applies_to?.length && !code.applies_to.includes(ctx.product.id)) return 'That code does not apply to this item.';
  if (code.price_kinds?.length && !code.price_kinds.includes(ctx.price.kind)) return 'That code does not apply to this payment option.';
  if (code.max_redemptions != null && ctx.used_total >= code.max_redemptions) return 'That code has been fully used.';
  if (ctx.used_by_user >= code.per_user_limit) return 'You have already used that code.';
  if (code.kind === 'amount' && ctx.price.currency !== 'usd') return 'Amount-off codes work only with US dollar prices.';
  return null;
}

export function quote(args: {
  product: Product; price: Price; code: DiscountCode | null; codeError: string | null;
  credit: { available_cents: number; orders: string[] } | null;
}): Quote | QuoteError {
  const { product, price, code } = args;
  if (!product.active || !price.active || price.product_id !== product.id) return { ok: false, error: 'That option is not available.' };
  if (args.codeError) return { ok: false, error: args.codeError };
  const notes: string[] = [];
  const recurring = price.kind === 'monthly' || price.kind === 'annual';
  const n = price.kind === 'installment' ? price.installments ?? 0 : 1;
  if (price.kind === 'installment' && n < 2) return { ok: false, error: 'That payment plan is not set up correctly.' };
  const list = price.amount_cents * n;

  let discount = 0;
  if (code) discount = code.kind === 'percent' ? Math.round((list * code.value) / 100) : Math.min(code.value, list);
  if (recurring && code) {
    // For subscriptions the discount is applied by Stripe to the invoice(s) the code covers.
    notes.push(code.sub_duration === 'once' ? 'The discount applies to the first payment.'
      : code.sub_duration === 'forever' ? 'The discount applies to every payment.'
      : `The discount applies for ${code.sub_duration_months} months.`);
  }

  let credit = 0, creditOrders: string[] = [];
  if (!recurring && args.credit && args.credit.available_cents > 0 && (product.kind === 'bundle' || product.kind === 'pass')) {
    credit = Math.min(args.credit.available_cents, list - discount);
    creditOrders = args.credit.orders;
    if (credit > 0) notes.push('Upgrade credit from courses you already bought is applied.');
  }

  let total = list - discount - credit;
  let due: number, per: number;
  if (recurring) {
    per = price.amount_cents;
    due = Math.max(0, price.amount_cents - (code ? (code.kind === 'percent' ? Math.round(price.amount_cents * code.value / 100) : Math.min(code.value, price.amount_cents)) : 0));
    total = due;
    if (due > 0 && due < MIN_CHARGE_CENTS) return { ok: false, error: 'That discount is too large for this subscription.' };
  } else if (price.kind === 'installment') {
    per = Math.ceil(total / n);
    if (total <= 0) return { ok: false, error: 'Choose the one-payment option: nothing is left to pay in installments.' };
    if (per < MIN_CHARGE_CENTS) return { ok: false, error: 'Choose the one-payment option for this amount.' };
    total = per * n;  // rounded up to whole cents per payment
    due = per;
  } else {
    if (total > 0 && total < MIN_CHARGE_CENTS) { notes.push('The small amount left is waived.'); credit += total; total = 0; }
    per = total; due = total;
  }
  return {
    ok: true, product_id: product.id, price_id: price.id, kind: price.kind, currency: price.currency,
    list_cents: list, discount_cents: recurring ? per - due : discount, credit_cents: credit,
    total_cents: total, amount_due_cents: due, per_payment_cents: per, installments: price.kind === 'installment' ? n : null,
    recurring, code: code?.code ?? null, code_id: code?.id ?? null, credit_source_orders: creditOrders,
    free: !recurring && price.kind === 'one_time' && total === 0, notes,
  };
}

// A Stripe coupon id that changes whenever the code's terms change, so an edited code never
// reuses an old coupon.
export function couponId(code: DiscountCode): string {
  const sig = [code.kind, code.value, code.sub_duration, code.sub_duration_months ?? ''].join('-');
  return `pma_${code.id.replace(/-/g, '').slice(0, 12)}_${sig}`.replace(/[^A-Za-z0-9_-]/g, '');
}
