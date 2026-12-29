// Investing arithmetic used by the compound-growth and allocation components. The tests check
// these against the numbers already used in the scripts (for example 1.07^10 = 1.967).

/** Value at the end of each year, with an annual return and an optional monthly contribution
 *  added at the end of each month (monthly compounding of the yearly rate). */
export function growth(opts: { principal: number; rate: number; years: number; monthly?: number }) {
  const { principal, rate, years, monthly = 0 } = opts;
  const out = [{ year: 0, value: principal, contributed: principal }];
  if (!monthly) {
    for (let y = 1; y <= years; y++) out.push({ year: y, value: principal * (1 + rate) ** y, contributed: principal });
    return out;
  }
  const m = (1 + rate) ** (1 / 12) - 1;
  let v = principal, paid = principal;
  for (let y = 1; y <= years; y++) {
    for (let k = 0; k < 12; k++) { v = v * (1 + m) + monthly; paid += monthly; }
    out.push({ year: y, value: v, contributed: paid });
  }
  return out;
}

/** Real (after-inflation) return: (1 + nominal) / (1 + inflation) - 1. */
export const realReturn = (nominal: number, inflation: number) => (1 + nominal) / (1 + inflation) - 1;

/** What a sum buys after `years` of inflation, in today's money. */
export const purchasingPower = (amount: number, inflation: number, years: number) => amount / (1 + inflation) ** years;

export type Slice = { label: string; weight: number; expectedReturn?: number };
/** Checks that allocation weights add up to 100% (to within 0.01%). */
export function checkAllocation(slices: Slice[]) {
  const total = slices.reduce((a, s) => a + s.weight, 0);
  if (Math.abs(total - 100) > 0.01) throw new Error(`Allocation weights add up to ${total}%, not 100%.`);
  return slices;
}
/** Weighted average of illustrative expected returns. */
export const blendedReturn = (slices: Slice[]) => slices.reduce((a, s) => a + s.weight / 100 * (s.expectedReturn ?? 0), 0);

export const usd = (x: number, cents = false) =>
  (x < 0 ? '-' : '') + '$' + Math.abs(x).toLocaleString('en-US', { minimumFractionDigits: cents ? 2 : 0, maximumFractionDigits: cents ? 2 : 0 });

/** A saver who pays `monthly` from age `start` up to (not including) age `stop`, and leaves the
 *  money invested until `end`. Monthly compounding at the equivalent of `rate` a year, as in growth().
 *  Returns the value at each whole age from `from` to `end`. */
export function saverPath(opts: { monthly: number; rate: number; start: number; stop: number; end: number; from?: number }) {
  const { monthly, rate, start, stop, end, from = start } = opts;
  const m = (1 + rate) ** (1 / 12) - 1;
  let v = 0, paid = 0;
  const out: { age: number; value: number; paid: number }[] = [];
  for (let age = from; age <= end; age++) {
    out.push({ age, value: v, paid });
    if (age === end) break;
    for (let k = 0; k < 12; k++) { v *= 1 + m; if (age >= start && age < stop) { v += monthly; paid += monthly; } }
  }
  return out;
}

/** Value of `start` after a sequence of yearly returns, year by year (index 0 = the start). */
export const pathOf = (start: number, returns: number[]) => returns.reduce((a, r) => [...a, a[a.length - 1] * (1 + r)], [start]);
/** The steady yearly rate that gives the same end value as a sequence of returns. */
export const steadyRate = (returns: number[]) => returns.reduce((a, r) => a * (1 + r), 1) ** (1 / returns.length) - 1;
