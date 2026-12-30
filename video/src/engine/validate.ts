// Checks a video config before narration or rendering, and explains each problem in plain words.
import { estimateTiming, resolveCue, normalizeConfig, type VideoConfig } from './timeline.ts';
import { analyze } from '../data/analyze.ts';

export const SCENE_COMPONENTS = ['CharacterScene', 'Imbalance', 'TwoSavers', 'RealReturns', 'Chart', 'Split', 'Bullets', 'TitleCard', 'CandleAnatomy', 'CompoundGrowth', 'PortfolioAllocation', 'PositionSize', 'Screenshot', 'Board', 'TugOfWar', 'CandleBuild', 'CandleMerge', 'CycleWave', 'MarketLine', 'Demo'] as const;
export const LAYER_TYPES = ['structure', 'levels', 'zones', 'openingRange', 'sweep', 'risk', 'highlight', 'marker', 'indicator', 'volume', 'profile'] as const;
/** Property names whose values are cues (a time in seconds, or a phrase from the narration). */
const CUE_KEYS = new Set(['at', 'until', 'from', 'to', 'zigzag', 'trend', 'steps', 'dimAt', 'undimAt', 'pulseAt', 'strike', 'scaleAt', 'fadeAt', 'recordAt', 'wobbleAt', 'wobbleUntil', 'surgeAt', 'totalsAt', 'dipAt', 'bodyAt', 'wicksAt', 'typeAt', 'downAt', 'mergeAt', 'open', 'high', 'low', 'close', 'relabel', 'draw', 'futureAt', 'closedAt', 'lowAt', 'stopAt', 'targetsAt', 'breakoutAt', 'pocAt', 'vaAt']);
/** Property names whose values are lists of [cue, ...values]. */
const TRACK_KEYS = new Set(['moves', 'changes', 'prices', 'teams', 'steps', 'path', 'reveal', 'focus', 'captions', 'textSteps', 'titleSteps']);

export function validateConfig(cfg: VideoConfig): string[] {
  const problems: string[] = [];
  normalizeConfig(cfg);
  if (!/^[a-z0-9-]+$/.test(cfg.key || '')) problems.push('key must use lower-case letters, numbers and dashes.');
  if (!cfg.title) problems.push('title is missing.');
  if (!Array.isArray(cfg.scenes) || !cfg.scenes.length) return [...problems, 'scenes is empty.'];
  const timing = estimateTiming(cfg);
  const ids = new Set<string>();
  for (const sc of cfg.scenes) {
    const where = `scene "${sc.id}"`;
    if (ids.has(sc.id)) problems.push(`${where}: the id is used twice.`);
    ids.add(sc.id);
    if (!(SCENE_COMPONENTS as readonly string[]).includes(sc.component)) problems.push(`${where}: unknown component "${sc.component}". Use one of ${SCENE_COMPONENTS.join(', ')}.`);
    const t = timing.scenes[sc.id];
    const cue = (v: any, path: string) => {
      if (typeof v === 'number') return;
      try { resolveCue(v, t); } catch (e) { problems.push(`${where} ${path}: ${(e as Error).message}`); }
    };
    if (Array.isArray(sc.onScreen)) sc.onScreen.forEach((o, i) => cue(o.at, `onScreen[${i}].at`));
    const walk = (v: any, path: string) => {
      if (Array.isArray(v)) return v.forEach((x, i) => walk(x, `${path}[${i}]`));
      if (!v || typeof v !== 'object') return;
      for (const [k, x] of Object.entries(v)) {
        const p = `${path}.${k}`;
        if (CUE_KEYS.has(k) && (typeof x === 'string' || typeof x === 'number' || (x && typeof x === 'object' && ('after' in x || 'plus' in x)))) cue(x, p);
        else if (k === 'timer' && Array.isArray(x)) x.forEach((e: any, i: number) => cue(e, `${p}[${i}]`));
        else if (TRACK_KEYS.has(k) && Array.isArray(x) && x.every(e => Array.isArray(e))) x.forEach((e: any, i: number) => cue(e[0], `${p}[${i}]`));
        else if ((k === 'dots' || k === 'phases') && x && typeof x === 'object') for (const [d, y] of Object.entries(x)) cue(y, `${p}.${d}`);
        else if (k === 'data' && typeof x === 'string') {
          if (!cfg.datasets?.[x]) problems.push(`${where} ${p}: unknown dataset "${x}".`);
          else try { analyze(x, cfg.datasets); } catch (e) { problems.push(`${where} ${p}: ${(e as Error).message}`); }
        } else if (k === 'type' && path.includes('layers') && !(LAYER_TYPES as readonly string[]).includes(x as string)) problems.push(`${where} ${p}: unknown layer "${x}".`);
        else walk(x, p);
      }
    };
    walk(sc.props ?? {}, 'props');
    // Character tracks: [cue, value] pairs in the cast and the host.
    const tracks = (o: any, path: string) => { for (const k of ['poses', 'expressions', 'turns', 'gaze']) (o?.[k] ?? []).forEach((e: any, i: number) => cue(e[0], `${path}.${k}[${i}]`)); };
    (sc.props?.cast ?? []).forEach((c: any, i: number) => { tracks(c, `props.cast[${i}]`); if (c.enter !== undefined) cue(c.enter, `props.cast[${i}].enter`); });
    if (sc.host) tracks(sc.host, 'host');
    for (const l of sc.lines ?? []) if (!l.who || !l.text) problems.push(`${where}: every line needs "who" and "text".`);
  }
  return problems;
}
