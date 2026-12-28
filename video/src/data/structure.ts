// Market-structure analysis on candles. Everything a chart labels is computed here, so the
// labels always match the prices on screen. Tests in structure.test.ts check the pilot's charts.
import type { Candle } from './candles.ts';

export type PivotType = 'H' | 'L';
export type Label = 'HH' | 'LH' | 'EH' | 'HL' | 'LL' | 'EL' | 'SH' | 'SL';
export type Pivot = {
  i: number; price: number; type: PivotType;
  /** Candle at which the swing was confirmed (price reversed far enough), or null for the latest,
   *  still-unconfirmed swing. */
  confirmedAt: number | null;
  label: Label;
};

/** Swing points by the zigzag method: a swing high is confirmed once price falls at least
 *  `threshold` below it, and a swing low once price rises at least `threshold` above it. */
export function zigzag(c: Candle[], threshold: number, opts: { includeLast?: boolean; tolerance?: number } = {}): Pivot[] {
  const includeLast = opts.includeLast ?? true;
  const raw: Omit<Pivot, 'label'>[] = [];
  if (c.length < 2) return [];
  let dir = 0, hiI = 0, loI = 0, ext = 0;
  for (let k = 1; k < c.length; k++) {
    if (dir === 0) {
      if (c[k].h > c[hiI].h) hiI = k;
      if (c[k].l < c[loI].l) loI = k;
      if (c[hiI].h - c[loI].l >= threshold) {
        if (hiI > loI) { raw.push({ i: loI, price: c[loI].l, type: 'L', confirmedAt: k }); dir = 1; ext = hiI; }
        else { raw.push({ i: hiI, price: c[hiI].h, type: 'H', confirmedAt: k }); dir = -1; ext = loI; }
      }
    } else if (dir === 1) {
      if (c[k].h > c[ext].h) ext = k;
      else if (c[ext].h - c[k].l >= threshold) { raw.push({ i: ext, price: c[ext].h, type: 'H', confirmedAt: k }); dir = -1; ext = k; }
    } else {
      if (c[k].l < c[ext].l) ext = k;
      else if (c[k].h - c[ext].l >= threshold) { raw.push({ i: ext, price: c[ext].l, type: 'L', confirmedAt: k }); dir = 1; ext = k; }
    }
  }
  if (includeLast && dir !== 0) raw.push({ i: ext, price: dir === 1 ? c[ext].h : c[ext].l, type: dir === 1 ? 'H' : 'L', confirmedAt: null });
  return label(raw, opts.tolerance ?? threshold * 0.15);
}

/** HH / LH / EH for highs and HL / LL / EL for lows, each compared with the previous swing of the
 *  same type. Prices within `tolerance` count as equal. The first high and low are SH and SL. */
export function label(pivots: Omit<Pivot, 'label'>[], tolerance: number): Pivot[] {
  let lastH: number | null = null, lastL: number | null = null;
  return pivots.map(p => {
    let lab: Label;
    if (p.type === 'H') {
      lab = lastH === null ? 'SH' : p.price > lastH + tolerance ? 'HH' : p.price < lastH - tolerance ? 'LH' : 'EH';
      lastH = p.price;
    } else {
      lab = lastL === null ? 'SL' : p.price > lastL + tolerance ? 'HL' : p.price < lastL - tolerance ? 'LL' : 'EL';
      lastL = p.price;
    }
    return { ...p, label: lab };
  });
}

export type Trend = 'bullish' | 'bearish' | 'range' | 'unclear';
/** The trend shown by the last swing high and last swing low. */
export function trendOf(pivots: Pivot[]): Trend {
  const h = [...pivots].reverse().find(p => p.type === 'H'), l = [...pivots].reverse().find(p => p.type === 'L');
  if (!h || !l) return 'unclear';
  if (h.label === 'HH' && l.label === 'HL') return 'bullish';
  if (h.label === 'LH' && l.label === 'LL') return 'bearish';
  if (h.label === 'EH' && l.label === 'EL') return 'range';
  return 'unclear';
}

export type Break = { i: number; type: 'BOS' | 'CHoCH'; dir: 'up' | 'down'; level: number; pivot: number };
/** Breaks of structure, judged on candle closes only (a wick through a level is not a break).
 *  Only swings already confirmed when the candle closes are used, so there is no hindsight.
 *  A close beyond the last swing in the trend's direction is a BOS; the first close beyond the
 *  last swing against the trend is a CHoCH, and the trend flips. */
export function breaks(c: Candle[], pivots: Pivot[]): Break[] {
  const out: Break[] = [];
  let trend = 0;
  const broken = new Set<number>();
  for (let k = 0; k < c.length; k++) {
    const known = pivots.filter(p => p.confirmedAt !== null && p.confirmedAt <= k && p.i < k);
    const h = [...known].reverse().find(p => p.type === 'H');
    const l = [...known].reverse().find(p => p.type === 'L');
    if (h && !broken.has(h.i) && c[k].c > h.price) {
      out.push({ i: k, type: trend === -1 ? 'CHoCH' : 'BOS', dir: 'up', level: h.price, pivot: h.i });
      broken.add(h.i); trend = 1;
    } else if (l && !broken.has(l.i) && c[k].c < l.price) {
      out.push({ i: k, type: trend === 1 ? 'CHoCH' : 'BOS', dir: 'down', level: l.price, pivot: l.i });
      broken.add(l.i); trend = -1;
    }
  }
  return out;
}

/** Candles whose wick went beyond a level but whose close came back to the other side. */
export function wickThroughs(c: Candle[], level: number, side: 'below' | 'above', from = 0, to = c.length - 1) {
  const out: number[] = [];
  for (let k = from; k <= to; k++)
    if (side === 'below' ? c[k].l < level && c[k].c >= level : c[k].h > level && c[k].c <= level) out.push(k);
  return out;
}

/** Range boundaries: the average of the swing highs and of the swing lows. */
export function rangeLevels(pivots: Pivot[]) {
  const avg = (xs: number[]) => xs.reduce((a, b) => a + b, 0) / xs.length;
  const hs = pivots.filter(p => p.type === 'H').map(p => p.price), ls = pivots.filter(p => p.type === 'L').map(p => p.price);
  return { high: avg(hs), low: avg(ls), touchesHigh: hs.length, touchesLow: ls.length };
}

/** Candles that touched a level (their range includes it, within `tolerance`). */
export function touches(c: Candle[], level: number, tolerance: number) {
  return c.map((x, i) => (x.l - tolerance <= level && x.h + tolerance >= level ? i : -1)).filter(i => i >= 0);
}

/** The opening range: high and low of the first `bars` candles, and the first candle after it
 *  that closes outside it. */
export function openingRange(c: Candle[], bars: number) {
  const g = c.slice(0, bars);
  const high = Math.max(...g.map(x => x.h)), low = Math.min(...g.map(x => x.l));
  let breakout: { i: number; dir: 'up' | 'down' } | null = null;
  for (let k = bars; k < c.length && !breakout; k++) {
    if (c[k].c > high) breakout = { i: k, dir: 'up' };
    else if (c[k].c < low) breakout = { i: k, dir: 'down' };
  }
  return { high, low, bars, breakout };
}

/** A liquidity sweep: a wick beyond a level (such as equal highs, where stop orders tend to
 *  sit) that closes back on the original side. */
export function sweeps(c: Candle[], level: number, side: 'above' | 'below', from = 0) {
  return wickThroughs(c, level, side, from).map(i => ({ i, extreme: side === 'above' ? c[i].h : c[i].l }));
}

/** Equal highs or lows: swings of one type whose prices are within `tolerance` of each other. */
export function equalSwings(pivots: Pivot[], type: PivotType, tolerance: number) {
  const ps = pivots.filter(p => p.type === type);
  for (let a = 0; a < ps.length; a++) {
    const group = ps.filter(p => Math.abs(p.price - ps[a].price) <= tolerance);
    if (group.length >= 2) return { level: type === 'H' ? Math.max(...group.map(p => p.price)) : Math.min(...group.map(p => p.price)), pivots: group };
  }
  return null;
}

export type Zone = { kind: 'demand' | 'supply'; formation: 'RBR' | 'DBR' | 'RBD' | 'DBD'; proximal: number; distal: number; from: number; to: number };
/** A supply or demand zone from its base candles [from, to]. The leg in and leg out are the
 *  `leg` candles either side. Demand (price left upwards): proximal line = highest body top of
 *  the base, distal line = lowest low. Supply (price left downwards): proximal = lowest body
 *  bottom, distal = highest high. */
export function zoneFromBase(c: Candle[], from: number, to: number, leg = 3): Zone {
  const base = c.slice(from, to + 1);
  const before = c[Math.max(0, from - leg)], after = c[Math.min(c.length - 1, to + leg)];
  const legIn = c[from].o - before.o >= 0 ? 'R' : 'D';
  const legOut = after.c - c[to].c >= 0 ? 'R' : 'D';
  const formation = `${legIn}B${legOut}` as Zone['formation'];
  if (legOut === 'R') {
    return { kind: 'demand', formation, from, to, proximal: Math.max(...base.map(x => Math.max(x.o, x.c))), distal: Math.min(...base.map(x => x.l)) };
  }
  return { kind: 'supply', formation, from, to, proximal: Math.min(...base.map(x => Math.min(x.o, x.c))), distal: Math.max(...base.map(x => x.h)) };
}
