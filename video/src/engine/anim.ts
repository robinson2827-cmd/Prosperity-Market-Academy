// Small animation helpers. t and at are in seconds.
export const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
export const easeOut = (x: number) => 1 - (1 - clamp01(x)) ** 3;
export const easeInOut = (x: number) => { const v = clamp01(x); return v < 0.5 ? 4 * v * v * v : 1 - (-2 * v + 2) ** 3 / 2; };
/** 0 before `at`, rising to 1 over `dur` seconds. */
export const appear = (t: number, at: number, dur = 0.45) => easeOut((t - at) / dur);
/** A soft overshoot for markers that pop in. */
export const pop = (t: number, at: number, dur = 0.4) => {
  const x = clamp01((t - at) / dur);
  if (x <= 0) return 0;
  const c = 1.9;
  return 1 + (c + 1) * (x - 1) ** 3 + c * (x - 1) ** 2;
};
export const pulse = (t: number, at: number, period = 1.4) => (t < at ? 0 : 0.5 - 0.5 * Math.cos(((t - at) / period) * Math.PI * 2));
export const lerp = (a: number, b: number, x: number) => a + (b - a) * x;

export const fmtPrice = (p: number) => p.toLocaleString('en-US', { minimumFractionDigits: Number.isInteger(p) ? 0 : 2, maximumFractionDigits: 2 });

/** Splits "**Bold:** rest" into styled runs. */
export function runs(text: string) {
  return text.split(/(\*\*[^*]+\*\*)/).filter(Boolean).map(s => (s.startsWith('**') ? { b: true, s: s.slice(2, -2) } : { b: false, s }));
}
