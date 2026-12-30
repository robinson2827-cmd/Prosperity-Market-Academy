import type { Candle } from './candles.ts';

export type Profile = { bins: { p: number; v: number }[]; tot: number; poc: number; vah: number; val: number; pocBin: number };

/**
 * Volume by price, the way the academy's activities build it: each candle's volume is spread
 * evenly over its high-to-low range in bins of `bin` points. The value area grows from the point
 * of control (the fullest bin) one bin at a time, towards the fuller neighbour, until it holds
 * `share` (70%) of the volume.
 */
export function volumeProfile(cs: Candle[], bin = 1, share = 0.7): Profile {
  const lo = Math.floor(Math.min(...cs.map(c => c.l)) / bin) * bin, hi = Math.ceil(Math.max(...cs.map(c => c.h)) / bin) * bin;
  const bins: { p: number; v: number }[] = [];
  for (let p = lo; p < hi - 1e-9; p += bin) bins.push({ p, v: 0 });
  for (const c of cs) {
    const n = c.h - c.l || 0.25;
    for (const b of bins) {
      const ov = Math.min(c.h, b.p + bin) - Math.max(c.l, b.p);
      if (ov > 0) b.v += (c.v * ov) / n;
    }
  }
  const tot = bins.reduce((a, b) => a + b.v, 0);
  const pocBin = bins.reduce((m, b, i) => (b.v > bins[m].v ? i : m), 0);
  let a = pocBin, z = pocBin, sum = bins[pocBin].v;
  while (sum < tot * share) {
    const up = z + 1 < bins.length ? bins[z + 1].v : -1, dn = a > 0 ? bins[a - 1].v : -1;
    if (up < 0 && dn < 0) break;
    if (up >= dn) { z++; sum += up; } else { a--; sum += dn; }
  }
  return { bins, tot, poc: bins[pocBin].p + bin / 2, vah: bins[z].p + bin, val: bins[a].p, pocBin };
}
