// One place that turns a dataset spec from a config into candles plus everything computed from
// them. Components and tests both call this, so what the tests check is what the video shows.
import { buildDataset, type DatasetSpec, type DatasetMeta, type Dataset } from './candles.ts';
import { zigzag, breaks, rangeLevels, trendOf, type Pivot, type Break } from './structure.ts';

export type DatasetConfig = DatasetSpec & DatasetMeta & {
  /** Smallest reversal (in points) that counts as a new swing. */
  swingThreshold?: number;
  /** Prices within this many points count as equal highs or lows. */
  equalTolerance?: number;
  expect?: Record<string, unknown>;
};
export type Analysis = Dataset & { pivots: Pivot[]; breaks: Break[]; range: ReturnType<typeof rangeLevels>; trend: ReturnType<typeof trendOf>; threshold: number };

const cache = new Map<string, Analysis>();

export function analyze(name: string, all: Record<string, DatasetConfig>): Analysis {
  const spec = all[name];
  if (!spec) throw new Error(`Unknown dataset "${name}". Datasets in this config: ${Object.keys(all).join(', ')}`);
  const id = JSON.stringify([name, spec, spec.kind === 'aggregate' ? all[spec.of as string] : null]);
  const hit = cache.get(id);
  if (hit) return hit;
  const d = buildDataset(spec, all);
  const range = Math.max(...d.candles.map(c => c.h)) - Math.min(...d.candles.map(c => c.l));
  const threshold = spec.swingThreshold ?? range * 0.15;
  const pivots = zigzag(d.candles, threshold, { tolerance: spec.equalTolerance });
  const res: Analysis = { ...d, pivots, breaks: breaks(d.candles, pivots), range: rangeLevels(pivots), trend: trendOf(pivots), threshold };
  cache.set(id, res);
  return res;
}
