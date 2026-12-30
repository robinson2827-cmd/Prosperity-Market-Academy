// Run with: npm test
// 1. Every dataset in every config is checked against its own "expect" block, so a chart can
//    never show labels that disagree with its narration.
// 2. The arithmetic helpers are checked against figures used in the scripts and against
//    exchange contract specifications.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { analyze, type DatasetConfig } from './analyze.ts';
import { wickThroughs, openingRange, zoneFromBase, sweeps, equalSwings, zigzag } from './structure.ts';
import { aggregate, fromSwings, intrabar } from './candles.ts';
import { growth, realReturn, purchasingPower, checkAllocation } from './finance.ts';
import { CONTRACTS, tickValue, positionSize, targetAt, rMultiple, expectancy } from './risk.ts';
import { validateConfig } from '../engine/validate.ts';
import { volumeProfile } from './profile.ts';

const dir = path.resolve(import.meta.dirname, '../../configs');
const configs = fs.readdirSync(dir).filter(f => f.endsWith('.json')).map(f => ({ f, cfg: JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8')) }));

for (const { f, cfg } of configs) {
  test(`${f}: config is valid`, () => {
    const problems = validateConfig(cfg);
    assert.deepEqual(problems, []);
  });
  const all = (cfg.datasets ?? {}) as Record<string, DatasetConfig>;
  for (const [name, spec] of Object.entries(all)) {
    test(`${f}: dataset "${name}" candles are well formed`, () => {
      const a = analyze(name, all);
      for (const [i, c] of a.candles.entries()) {
        assert.ok(c.h >= Math.max(c.o, c.c) && c.l <= Math.min(c.o, c.c), `candle ${i} high/low must contain open and close`);
        for (const x of [c.o, c.h, c.l, c.c]) assert.ok(Math.abs(Math.round(x / a.tick) * a.tick - x) < 1e-9, `candle ${i} price ${x} is not on the ${a.tick} tick`);
        if (i > 0 && spec.kind === 'swings') assert.equal(c.o, a.candles[i - 1].c, `candle ${i} must open at the previous close`);
      }
    });
    if (spec.kind === 'swings') test(`${f}: dataset "${name}" passes exactly through its swing points`, () => {
      const a = analyze(name, all);
      const piv = spec.pivots;
      for (let k = 0; k < piv.length; k++) {
        const [i, p] = piv[k];
        const isHigh = k + 1 < piv.length ? p > piv[k + 1][1] : p > piv[k - 1][1];
        assert.equal(isHigh ? a.candles[i].h : a.candles[i].l, p, `pivot ${k} at candle ${i}`);
      }
    });
    const ex = spec.expect as any;
    if (!ex) continue;
    test(`${f}: dataset "${name}" shows what the narration says`, () => {
      const a = analyze(name, all);
      if (ex.labels) assert.deepEqual(a.pivots.map(p => p.label), ex.labels);
      if (ex.trend) assert.equal(a.trend, ex.trend);
      if (ex.breaks) assert.deepEqual(a.breaks.map(b => `${b.type} ${b.dir}`), ex.breaks);
      if (ex.breakLevel !== undefined) assert.equal(a.breaks.find(b => b.type === 'CHoCH')!.level, ex.breakLevel);
      if (ex.wickThrough) {
        const choch = a.breaks.find(b => b.type === 'CHoCH')!;
        const w = wickThroughs(a.candles, ex.wickThrough.level, ex.wickThrough.side, a.pivots.find(p => p.i === choch.pivot)!.i + 1, choch.i - 1);
        assert.deepEqual(w, ex.wickThrough.candles);
      }
      if (ex.window) {
        const [from, to] = ex.window;
        assert.deepEqual(a.pivots.filter(p => p.i >= from && p.i <= to).map(p => p.label), ex.windowLabels);
      }
      if (ex.openingRange) {
        const or = openingRange(a.candles, ex.openingRange.bars);
        assert.equal(or.high, ex.openingRange.high); assert.equal(or.low, ex.openingRange.low);
        assert.equal(or.breakout?.dir, ex.openingRange.dir);
      }
      if (ex.sweep) {
        const eq = equalSwings(a.pivots, ex.sweep.side === 'above' ? 'H' : 'L', spec.equalTolerance ?? a.threshold * 0.3);
        assert.equal(eq?.level, ex.sweep.level, 'equal highs/lows level');
        const from = Math.max(...eq!.pivots.map(p => p.i)) + 1;
        assert.deepEqual(sweeps(a.candles, eq!.level, ex.sweep.side, from).map(x => x.i), ex.sweep.candles);
      }
      if (ex.zone) {
        const z = zoneFromBase(a.candles, ex.zone.base[0], ex.zone.base[1]);
        assert.equal(z.kind, ex.zone.kind); assert.equal(z.formation, ex.zone.formation);
      }
      if (ex.pivotAt) for (const [i, lab] of Object.entries(ex.pivotAt)) assert.equal(a.pivots.find(p => p.i === Number(i))?.label, lab, `pivot at candle ${i}`);
    });
  }
}

test('aggregate: open of first, highest high, lowest low, close of last (investor-7-v2 data)', () => {
  const four = [[50, 50.6, 49.8, 50.4], [50.4, 51.2, 50.3, 51], [51, 51.1, 50.2, 50.5], [50.5, 50.9, 50.1, 50.8]].map(([o, h, l, c]) => ({ o, h, l, c, v: 1 }));
  const [hour] = aggregate(four, 4);
  assert.deepEqual([hour.o, hour.h, hour.l, hour.c], [50, 51.2, 49.8, 50.8]);
});
test('intrabar: a forming candle starts at the open and finishes as the full candle', () => {
  const c = { o: 10, h: 12, l: 9, c: 11.5, v: 1 };
  assert.deepEqual(intrabar(c, 0), { ...c, h: 10, l: 10, c: 10 });
  assert.deepEqual(intrabar(c, 1), c);
});
test('generator rejects pivots that do not alternate', () => {
  assert.throws(() => fromSwings({ kind: 'swings', pivots: [[0, 10], [3, 12], [6, 14]] }));
});
test('opening range and first close outside it', () => {
  const c = [[10, 12, 9, 11], [11, 12.5, 10, 12], [12, 13, 11, 12.5], [12.5, 14, 12, 13.75]].map(([o, h, l, c]) => ({ o, h, l, c, v: 1 }));
  assert.deepEqual(openingRange(c, 3), { high: 13, low: 9, bars: 3, breakout: { i: 3, dir: 'up' } });
});
test('liquidity sweep: wick above equal highs, close back below', () => {
  const c = fromSwings({ kind: 'swings', seed: 2, pivots: [[0, 100], [4, 110], [8, 104], [12, 110.25], [16, 103], [19, 112], [24, 98]], overrides: { '19': { c: 109 } } });
  const piv = zigzag(c, 4, { tolerance: 0.5 });
  const eq = equalSwings(piv, 'H', 0.5)!;
  assert.equal(eq.level, 110.25);
  assert.ok(sweeps(c, eq.level, 'above', 13).some(s => s.i === 19));
});
test('zones: rally-base-rally makes demand; drop-base-drop makes supply', () => {
  const c = [[10, 10.5, 9.5, 10.4], [10.4, 11.5, 10.3, 11.4], [11.4, 12.6, 11.3, 12.5], [12.5, 12.8, 12.2, 12.4], [12.4, 12.7, 12.1, 12.6], [12.6, 14, 12.5, 13.9], [13.9, 15, 13.8, 14.9], [14.9, 16, 14.8, 15.9]]
    .map(([o, h, l, c]) => ({ o, h, l, c, v: 1 }));
  const z = zoneFromBase(c, 3, 4, 2);
  assert.equal(z.kind, 'demand'); assert.equal(z.formation, 'RBR');
  assert.equal(z.proximal, 12.6); assert.equal(z.distal, 12.1);
  const down = c.map(x => ({ o: 30 - x.o, h: 30 - x.l, l: 30 - x.h, c: 30 - x.c, v: 1 }));
  const s = zoneFromBase(down, 3, 4, 2);
  assert.equal(s.kind, 'supply'); assert.equal(s.formation, 'DBD');
  assert.equal(s.proximal, 30 - 12.6); assert.equal(s.distal, 30 - 12.1);
});

test('compounding matches investor-1-v2 (7% a year)', () => {
  const g = growth({ principal: 1000, rate: 0.07, years: 30 });
  assert.equal(g[1].value.toFixed(2), '1070.00');
  assert.equal(g[2].value.toFixed(2), '1144.90');
  assert.equal(Math.round(g[10].value), 1967);
  assert.equal(Math.round(g[20].value), 3870);
  assert.equal(Math.round(g[30].value), 7612);
});
test('inflation matches investor-1-v1 (3% for 10 years)', () => {
  assert.equal(Math.round(100 * 1.03 ** 10), 134);
  assert.equal(purchasingPower(100, 0.03, 10).toFixed(1), '74.4');
  assert.equal((realReturn(0.01, 0.03) * 100).toFixed(2), '-1.94');
});
test('allocations must add up to 100%', () => {
  assert.doesNotThrow(() => checkAllocation([{ label: 'Stocks', weight: 60 }, { label: 'Bonds', weight: 40 }]));
  assert.throws(() => checkAllocation([{ label: 'Stocks', weight: 60 }, { label: 'Bonds', weight: 30 }]));
});
test('contract specifications (CME): tick values', () => {
  assert.equal(tickValue('MES'), 1.25); assert.equal(tickValue('ES'), 12.5);
  assert.equal(tickValue('MNQ'), 0.5); assert.equal(tickValue('NQ'), 5);
  assert.equal(CONTRACTS.ES.pointValue / CONTRACTS.MES.pointValue, 10);
});
test('position sizing rounds down and never exceeds the risk limit', () => {
  // $250 risk, MES, 10-point stop = $50 a contract -> 5 contracts.
  assert.deepEqual(positionSize('MES', 250, 5040, 5030), { contracts: 5, perContract: 50, totalRisk: 250 });
  // 12-point stop = $60 a contract -> 4 contracts ($240), not 4.17.
  assert.equal(positionSize('MES', 250, 5040, 5028).contracts, 4);
  // ES, 10 points = $500: zero contracts fit a $250 limit.
  assert.equal(positionSize('ES', 250, 5040, 5030).contracts, 0);
});
test('R multiples', () => {
  assert.equal(targetAt('long', 5040, 5030, 2), 5060);
  assert.equal(targetAt('short', 5040, 5050, 3), 5010);
  assert.equal(rMultiple('long', 5040, 5030, 5055), 1.5);
  assert.equal(rMultiple('short', 5040, 5050, 5050), -1);
  assert.equal(expectancy(0.4, 2).toFixed(2), '0.20');
});

test('two savers: ten early years beat thirty later ones at 7%', async () => {
  const { saverPath } = await import('./finance.ts');
  const early = saverPath({ monthly: 200, rate: 0.07, start: 25, stop: 35, end: 65 });
  const late = saverPath({ monthly: 200, rate: 0.07, start: 35, stop: 65, end: 65, from: 25 });
  const a = early.at(-1)!, b = late.at(-1)!;
  assert.equal(a.paid, 24000);
  assert.equal(b.paid, 72000);
  assert.ok(a.value > b.value, `${a.value} should beat ${b.value}`);
});

test('volume profile matches the academy activities (Module 7 session: POC 5,045.50, value area 5,041 to 5,059)', () => {
  // The synthetic session and volumes the site's "Construct a volume profile" activity uses.
  const S: [number, number, number, number, number][] = [[5050, 5053, 5048.5, 5052.5, 1509], [5052.5, 5058, 5052, 5057.25, 1804], [5057.25, 5062, 5056, 5059.5, 1873], [5059.5, 5060.25, 5054, 5055, 1898], [5055, 5056, 5049.5, 5050.25, 1722], [5050.25, 5051, 5045, 5046, 1813], [5046, 5047, 5040, 5042.75, 1890], [5042.75, 5049, 5042.25, 5048.5, 1861], [5048.5, 5055.5, 5048, 5055, 1983], [5055, 5061, 5054.5, 5060.25, 1708], [5060.25, 5062.25, 5057.5, 5058, 1474], [5058, 5058.75, 5052, 5052.75, 1859], [5052.75, 5053.5, 5046.5, 5047.25, 1886], [5047.25, 5048, 5040.25, 5041.5, 1804], [5041.5, 5046.5, 5041, 5045.75, 1617], [5045.75, 5050, 5044.75, 5046.5, 1551], [5046.5, 5047, 5042, 5042.75, 1592], [5042.75, 5043.5, 5037.5, 5041.5, 3416], [5041.5, 5046, 5041, 5045.5, 1736], [5045.5, 5051.5, 5045, 5051, 2927], [5051, 5052, 5047.5, 5049, 1510], [5049, 5056, 5048.5, 5055.5, 1977], [5055.5, 5061.5, 5055, 5061, 1810], [5061, 5064.5, 5060, 5063.75, 1410], [5063.75, 5067, 5062.5, 5066.25, 1658], [5066.25, 5070.5, 5065.5, 5069.75, 1503], [5069.75, 5070.25, 5065, 5066, 1493], [5066, 5068, 5063.5, 5064, 1541]];
  const cs = S.map(([o, h, l, c, v]) => ({ o, h, l, c, v }));
  const P = volumeProfile(cs);
  assert.deepEqual([P.poc, P.val, P.vah], [5045.5, 5041, 5059]);
  const R = volumeProfile(cs.slice(17, 26)); // the rally only, as in "Choose the profile range"
  assert.deepEqual([R.poc, R.val, R.vah], [5049.5, 5037, 5059]);
  const inVA = P.bins.filter(b => b.p >= P.val && b.p < P.vah).reduce((a, b) => a + b.v, 0);
  assert.ok(inVA / P.tot >= 0.7 && inVA / P.tot < 0.8);
});
