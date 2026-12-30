// Synthetic candle data, generated from a handful of swing points.
//
// A config describes the shape of the market ("start at 5,000, rise to 5,012 by candle 6, pull
// back to 5,005 by candle 10 ...") and this module turns it into realistic OHLC candles that pass
// exactly through those swing points, never poke beyond them between pivots, and land on the
// instrument's tick size. All labels drawn on a chart (HH, HL, BOS, ranges, zones) are then
// computed from the candles by structure.ts, never typed in by hand.
import { rng } from './rng.ts';

export type Candle = { o: number; h: number; l: number; c: number; v: number };

export type SwingSpec = {
  kind: 'swings';
  /** [candle index, price] pairs. The first must be index 0. Each is a swing high or low. */
  pivots: [number, number][];
  seed?: number;
  /** Price increment, e.g. 0.25 for MES and ES. Defaults to 0.25. */
  tick?: number;
  /** Close-to-close noise, as a fraction of the average move per candle. Defaults to 0.55. */
  noise?: number;
  /** Wick size, as a fraction of the average move per candle. Defaults to 0.45. */
  wick?: number;
  /** Replace individual candles after generation: { "31": { "l": 5008, "c": 5014 } }. */
  overrides?: Record<string, Partial<Candle>>;
};
/** Explicit candles: [open, high, low, close] or [open, high, low, close, volume]. */
export type ExplicitSpec = { kind: 'candles'; candles: ([number, number, number, number] | [number, number, number, number, number])[]; tick?: number };
export type AggregateSpec = { kind: 'aggregate'; of: DatasetSpec | string; n: number };
export type DatasetSpec = SwingSpec | ExplicitSpec | AggregateSpec;

export type Dataset = { candles: Candle[]; tick: number; minutesPerCandle: number; startMinutes: number };
export type DatasetMeta = { minutesPerCandle?: number; start?: string };

const roundTo = (x: number, tick: number) => Math.round(x / tick) * tick;
const fix = (x: number) => Number(x.toFixed(6));

export function fromSwings(spec: SwingSpec): Candle[] {
  const tick = spec.tick ?? 0.25;
  const piv = [...spec.pivots].sort((a, b) => a[0] - b[0]);
  if (!piv.length || piv[0][0] !== 0) throw new Error('The first pivot must be at candle 0.');
  for (let i = 1; i < piv.length; i++) {
    if (piv[i][0] <= piv[i - 1][0]) throw new Error('Pivot indexes must increase.');
    if (i > 1 && Math.sign(piv[i][1] - piv[i - 1][1]) === Math.sign(piv[i - 1][1] - piv[i - 2][1]))
      throw new Error(`Pivots must alternate between highs and lows (check pivot ${i - 1}).`);
  }
  const n = piv[piv.length - 1][0] + 1;
  const rand = rng(spec.seed ?? 1);
  const steps = piv.slice(1).map((p, i) => Math.abs(p[1] - piv[i][1]) / (p[0] - piv[i][0]));
  const step = steps.reduce((a, b) => a + b, 0) / steps.length;
  const noise = (spec.noise ?? 0.55) * step;
  const wickSize = (spec.wick ?? 0.45) * step;

  // Which segment each candle belongs to, and whether it is a pivot (+1 high, -1 low).
  const seg = new Array<number>(n);
  const pivotAt = new Map<number, number>();
  piv.forEach(([i, p], k) => {
    const prev = piv[k - 1]?.[1], next = piv[k + 1]?.[1];
    const ref = prev ?? next!;
    pivotAt.set(i, p > ref ? 1 : -1);
  });
  for (let k = 0; k < piv.length - 1; k++) for (let i = piv[k][0]; i < piv[k + 1][0]; i++) seg[i] = k;
  seg[n - 1] = piv.length - 2;

  const path = (x: number) => {
    if (x <= 0) return piv[0][1];
    if (x >= n - 1) return piv[piv.length - 1][1];
    let k = 0;
    while (piv[k + 1][0] < x) k++;
    const [i0, p0] = piv[k], [i1, p1] = piv[k + 1];
    return p0 + (p1 - p0) * (x - i0) / (i1 - i0);
  };
  // Price limits for each candle, so that every pivot stays the extreme of its swing.
  // body: where the open and close may sit; wick: where the high and low may reach.
  const pivotPrice = new Map(piv.map(([i, p]) => [i, p]));
  const limits = (i: number) => {
    const pv = pivotAt.get(i);
    const segs = new Set([seg[i], pv !== undefined ? seg[i] - 1 : seg[i]].filter(s => s >= 0 && s < piv.length - 1));
    let lo = -Infinity, hi = Infinity;
    for (const s of segs) {
      lo = Math.max(lo, Math.min(piv[s][1], piv[s + 1][1]));
      hi = Math.min(hi, Math.max(piv[s][1], piv[s + 1][1]));
    }
    const p = pivotPrice.get(i)!;
    if (pv === 1) return { body: [lo + tick, p - tick], wick: [lo + tick, p] };
    if (pv === -1) return { body: [p + tick, hi - tick], wick: [p, hi - tick] };
    return { body: [lo + tick, hi - tick], wick: [lo + tick, hi - tick] };
  };
  const L = Array.from({ length: n }, (_, i) => limits(i));

  // Half-point prices: hp[k] is the close of candle k - 1 and the open of candle k.
  const hp: number[] = [];
  for (let k = 0; k <= n; k++) {
    let x: number;
    if (k === 0) x = piv[0][1] + (pivotAt.get(0) === 1 ? -1 : 1) * step * 0.4;
    else if (k === n) x = piv[piv.length - 1][1] + (pivotAt.get(n - 1) === 1 ? -1 : 1) * step * 0.35;
    else x = path(k - 0.5) + (rand() * 2 - 1) * noise;
    let lo = -Infinity, hi = Infinity;
    for (const i of [k - 1, k]) if (i >= 0 && i < n) { lo = Math.max(lo, L[i].body[0]); hi = Math.min(hi, L[i].body[1]); }
    hp.push(Math.min(hi, Math.max(lo, roundTo(x, tick))));
  }

  const out: Candle[] = [];
  for (let i = 0; i < n; i++) {
    const o = hp[i], c = hp[i + 1];
    const [lo, hi] = L[i].wick;
    const pv = pivotAt.get(i);
    let h = Math.max(o, c) + rand() * wickSize;
    let l = Math.min(o, c) - rand() * wickSize;
    if (pv === 1) h = pivotPrice.get(i)!;
    if (pv === -1) l = pivotPrice.get(i)!;
    h = Math.min(hi, roundTo(h, tick));
    l = Math.max(lo, roundTo(l, tick));
    h = Math.max(h, o, c); l = Math.min(l, o, c);
    const v = Math.round(800 + rand() * 600 + (Math.abs(c - o) / step) * 500);
    out.push({ o: fix(o), h: fix(h), l: fix(l), c: fix(c), v });
  }
  for (const [k, ov] of Object.entries(spec.overrides ?? {})) {
    const i = Number(k);
    if (!out[i]) throw new Error(`Override for candle ${k}, but there are only ${n} candles.`);
    const cdl = { ...out[i], ...ov };
    cdl.h = Math.max(cdl.h, cdl.o, cdl.c); cdl.l = Math.min(cdl.l, cdl.o, cdl.c);
    out[i] = cdl;
    if (out[i + 1] && ov.c !== undefined) {
      const nx = { ...out[i + 1], o: cdl.c };
      nx.h = Math.max(nx.h, nx.o); nx.l = Math.min(nx.l, nx.o);
      out[i + 1] = nx;
    }
  }
  return out;
}

/** Combine every n candles into one longer-timeframe candle (open of the first, highest high,
 *  lowest low, close of the last, total volume). */
export function aggregate(candles: Candle[], n: number): Candle[] {
  const out: Candle[] = [];
  for (let i = 0; i < candles.length; i += n) {
    const g = candles.slice(i, i + n);
    out.push({
      o: g[0].o, c: g[g.length - 1].c,
      h: Math.max(...g.map(x => x.h)), l: Math.min(...g.map(x => x.l)),
      v: g.reduce((a, x) => a + x.v, 0),
    });
  }
  return out;
}

export function parseClock(s?: string) {
  if (!s) return 9 * 60 + 30;
  const m = s.match(/^(\d{1,2}):(\d{2})$/);
  if (!m) throw new Error(`Times look like "9:30", not "${s}".`);
  return Number(m[1]) * 60 + Number(m[2]);
}

export function buildDataset(spec: DatasetSpec, all: Record<string, DatasetSpec & DatasetMeta> = {}, meta: DatasetMeta = {}): Dataset {
  const m = { ...(spec as DatasetMeta), ...meta };
  if (spec.kind === 'aggregate') {
    const base = typeof spec.of === 'string' ? all[spec.of] : spec.of;
    if (!base) throw new Error(`Unknown dataset "${spec.of}".`);
    const d = buildDataset(base, all);
    return { candles: aggregate(d.candles, spec.n), tick: d.tick, minutesPerCandle: d.minutesPerCandle * spec.n, startMinutes: d.startMinutes };
  }
  const candles = spec.kind === 'swings'
    ? fromSwings(spec)
    : spec.candles.map(([o, h, l, c, v]) => ({ o, h, l, c, v: v ?? 1000 }));
  return { candles, tick: spec.tick ?? 0.25, minutesPerCandle: m.minutesPerCandle ?? 5, startMinutes: parseClock(m.start) };
}

export function clockLabel(minutes: number) {
  const h = Math.floor(minutes / 60) % 24, mm = minutes % 60;
  const h12 = ((h + 11) % 12) + 1;
  return `${h12}:${String(mm).padStart(2, '0')}`;
}

/** The price path inside one candle, for animating a candle as it forms: open, then the side
 *  furthest from the close, then the other extreme, then the close. s runs from 0 to 1. */
export function intrabar(c: Candle, s: number) {
  const up = c.c >= c.o;
  const pts = up ? [c.o, c.l, c.h, c.c] : [c.o, c.h, c.l, c.c];
  const legs = [Math.abs(pts[1] - pts[0]), Math.abs(pts[2] - pts[1]), Math.abs(pts[3] - pts[2])];
  const total = legs.reduce((a, b) => a + b, 0) || 1;
  let d = Math.max(0, Math.min(1, s)) * total;
  let price = pts[3], hi = Math.max(c.o), lo = Math.min(c.o);
  for (let k = 0; k < 3; k++) {
    if (d <= legs[k]) { price = pts[k] + (pts[k + 1] - pts[k]) * (legs[k] ? d / legs[k] : 1); break; }
    d -= legs[k];
  }
  // High and low reached so far.
  const seen = [c.o];
  let rem = Math.max(0, Math.min(1, s)) * total;
  for (let k = 0; k < 3 && rem > 0; k++) {
    const f = legs[k] ? Math.min(1, rem / legs[k]) : 1;
    seen.push(pts[k] + (pts[k + 1] - pts[k]) * f);
    rem -= legs[k];
  }
  hi = Math.max(...seen); lo = Math.min(...seen);
  return { o: c.o, h: hi, l: lo, c: price, v: c.v };
}
