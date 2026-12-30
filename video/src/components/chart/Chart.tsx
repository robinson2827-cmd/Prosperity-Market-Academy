// The reusable candlestick chart. A scene config chooses a dataset, how the candles are revealed,
// and which teaching layers to draw on top. Every label comes from src/data (computed from the
// candles), so the picture always matches the prices.
import React from 'react';
import { C, sans } from '../../brand/theme.ts';
import { analyze, type Analysis } from '../../data/analyze.ts';
import { intrabar, clockLabel, type Candle } from '../../data/candles.ts';
import { wickThroughs, openingRange, equalSwings, sweeps, zoneFromBase, type Pivot } from '../../data/structure.ts';
import { volumeProfile } from '../../data/profile.ts';
import { checkStop, targetAt, positionSize, type ContractId, type Side } from '../../data/risk.ts';
import { appear, pop, pulse, clamp01, fmtPrice } from '../../engine/anim.ts';
import { useCue, useScene, useT, type Box } from '../../engine/context.tsx';
import type { Cue } from '../../engine/timeline.ts';

export type RevealStep = { count: number | 'all' | 'choch' | 'bos' | 'breakout'; at: Cue; until?: Cue; forming?: boolean };
export type ChartProps = {
  data: string;
  view?: [number, number];
  reveal?: RevealStep[];
  layers?: any[];
  /** Hide the price axis (for small panels). */
  compact?: boolean;
  timeAxis?: boolean;
  /** Seconds at which the whole chart fades in (used by Split). */
  enter?: number;
};

type Geo = {
  a: Analysis; box: Box; v0: number; v1: number; slot: number; bw: number;
  x: (i: number) => number; y: (p: number) => number; s: number; plot: Box; vertical?: boolean;
};

const PER_CANDLE = 0.085, FORMING = 1.3;

/** How many candles are showing at time t (fractional: the last one is still forming). */
function revealedAt(t: number, a: Analysis, steps: RevealStep[] | undefined, cue: ReturnType<typeof useCue>) {
  const n = a.candles.length;
  if (!steps?.length) return { count: n, forming: false };
  const resolve = (c: RevealStep['count']) => {
    if (c === 'all') return n;
    if (c === 'choch') return (a.breaks.find(b => b.type === 'CHoCH')?.i ?? n - 1) + 1;
    if (c === 'bos') return (a.breaks.find(b => b.type === 'BOS')?.i ?? n - 1) + 1;
    return Math.min(n, c as number);
  };
  let count = 0, forming = false, prev = 0;
  for (const st of steps) {
    const target = resolve(st.count);
    const start = cue(st.at);
    const dur = st.until !== undefined ? Math.max(0.2, cue(st.until) - start) : (target - prev) * (st.forming ? FORMING : PER_CANDLE);
    if (t < start) break;
    const x = clamp01((t - start) / Math.max(dur, 0.001));
    count = prev + (target - prev) * x;
    forming = !!st.forming && x < 1;
    prev = target;
  }
  return { count, forming };
}

export const Chart: React.FC<ChartProps & { box: Box }> = ({ data, view, reveal, layers = [], box, compact, timeAxis = true, enter }) => {
  const { cfg, layout } = useScene();
  const t = useT();
  const cue = useCue();
  const a = analyze(data, cfg.datasets ?? {});
  const v0 = view?.[0] ?? 0, v1 = Math.min(view?.[1] ?? a.candles.length - 1, a.candles.length - 1);
  const win = a.candles.slice(v0, v1 + 1);
  const extra = layers.flatMap(l => (l.type === 'risk' ? riskPrices(l) : l.type === 'indicator' ? indicatorSeries(a.candles, l).slice(v0, v1 + 1) : []));
  let lo = Math.min(...win.map(c => c.l), ...extra), hi = Math.max(...win.map(c => c.h), ...extra);
  const pad = (hi - lo) * (compact ? 0.22 : 0.16);
  // Volume bars sit in the bottom of the plot, so leave them room below the candles.
  const volRoom = layers.some(l => l.type === 'volume') ? (hi - lo) * 0.3 : 0;
  lo -= pad + volRoom; hi += pad;
  const s = layout.s * (compact ? 0.82 : 1);
  const axisW = compact ? 0 : 118 * s;
  const plot = { x: box.x + 28 * s, y: box.y + 26 * s, w: box.w - axisW - 40 * s, h: box.h - (timeAxis ? 70 : 34) * s };
  // A volume profile takes the right-hand part of the plot; the candles share the rest.
  const prof = layers.find(l => l.type === 'profile');
  const profW = prof ? plot.w * (prof.width ?? 0.24) : 0;
  const slot = (plot.w - profW) / (v1 - v0 + 1);
  const g: Geo = {
    a, box, v0, v1, slot, bw: Math.max(3, slot * 0.6), s, plot, vertical: layout.vertical,
    x: i => plot.x + (i - v0 + 0.5) * slot,
    y: p => plot.y + ((hi - p) / (hi - lo)) * plot.h,
  };
  const { count, forming } = revealedAt(t, a, reveal, cue);
  const shown = Math.floor(count);
  const op = enter === undefined ? 1 : appear(t, enter, 0.5);

  // Price grid: round steps of 1, 2, 2.5 or 5 x 10^n.
  const raw = (hi - lo) / 6, mag = 10 ** Math.floor(Math.log10(raw));
  const stepP = [1, 2, 2.5, 5, 10].map(m => m * mag).find(m => m >= raw)!;
  const gridPrices: number[] = [];
  for (let p = Math.ceil(lo / stepP) * stepP; p <= hi; p += stepP) gridPrices.push(p);
  const every = Math.max(1, Math.round((v1 - v0 + 1) / (layout.vertical ? 4 : 7)));

  return (
    <svg width={layout.W} height={layout.H} style={{ position: 'absolute', left: 0, top: 0, opacity: op }}>
      <rect x={box.x} y={box.y} width={box.w} height={box.h} rx={22 * s} fill={C.panel} stroke={C.panelEdge} />
      <defs><clipPath id={`clip-${data}-${box.x}-${box.y}`}><rect x={plot.x - slot} y={box.y} width={box.x + box.w - plot.x + slot} height={box.h} /></clipPath></defs>
      {gridPrices.map(p => (
        <g key={p}>
          <line x1={plot.x} x2={plot.x + plot.w} y1={g.y(p)} y2={g.y(p)} stroke={C.grid} />
          {!compact && <text x={plot.x + plot.w + 18 * s} y={g.y(p) + 8 * s} fill={C.faint} fontFamily={sans} fontSize={22 * s}>{fmtPrice(p)}</text>}
        </g>
      ))}
      {timeAxis && Array.from({ length: v1 - v0 + 1 }, (_, k) => v0 + k).filter(i => (i - v0) % every === 0).map(i => (
        <text key={i} x={g.x(i)} y={box.y + box.h - 24 * s} fill={C.faint} fontFamily={sans} fontSize={20 * s} textAnchor="middle">
          {clockLabel(a.startMinutes + i * a.minutesPerCandle)}
        </text>
      ))}
      <g clipPath={`url(#clip-${data}-${box.x}-${box.y})`}>
        {layers.filter(l => ['zones', 'openingRange', 'risk', 'highlight', 'volume', 'profile'].includes(l.type)).map((l, k) => <Layer key={k} l={l} g={g} shown={shown} t={t} cue={cue} back />)}
        {a.candles.map((c, i) => {
          if (i < v0 || i > v1 || i > shown) return null;
          if (i === shown) {
            const frac = count - shown;
            if (frac <= 0.001) return null;
            return <CandleShape key={i} c={intrabar(c, forming ? frac : Math.min(1, frac * 1.6))} g={g} i={i} live={forming} t={t} />;
          }
          return <CandleShape key={i} c={c} g={g} i={i} />;
        })}
        {layers.map((l, k) => <Layer key={k} l={l} g={g} shown={count >= a.candles.length - 0.001 ? a.candles.length : shown} t={t} cue={cue} />)}
      </g>
    </svg>
  );
};

const CandleShape: React.FC<{ c: Candle; g: Geo; i: number; live?: boolean; t?: number }> = ({ c, g, i, live, t = 0 }) => {
  const up = c.c >= c.o;
  const col = up ? C.emeraldBright : C.copper;
  const x = g.x(i), top = g.y(Math.max(c.o, c.c)), bot = g.y(Math.min(c.o, c.c));
  const sw = Math.max(2, 2.6 * g.s);
  return (
    <g>
      <line x1={x} x2={x} y1={g.y(c.h)} y2={top} stroke={col} strokeWidth={sw} />
      <line x1={x} x2={x} y1={bot} y2={g.y(c.l)} stroke={col} strokeWidth={sw} />
      {/* Up candles are hollow and down candles are solid, so they differ by shape as well as colour. */}
      <rect x={x - g.bw / 2} y={top} width={g.bw} height={Math.max(2, bot - top)} fill={up ? C.panel : col} stroke={col} strokeWidth={sw} rx={2} />
      {live && <circle cx={x + g.bw / 2 + 12 * g.s} cy={g.y(c.c)} r={7 * g.s} fill={C.gold} opacity={0.6 + 0.4 * Math.sin(t * 9)} />}
    </g>
  );
};

const LABEL_TEXT: Record<string, string> = { HH: 'HH', HL: 'HL', LH: 'LH', LL: 'LL', EH: 'EH', EL: 'EL', SH: '', SL: '' };
const labelColour = (l: string) => (l === 'HH' || l === 'HL' ? C.emeraldBright : l === 'LH' || l === 'LL' ? C.copper : C.gold);

function Tag({ x, y, text, colour, s, op = 1, scale = 1, fill = C.black, size = 26 }: { x: number; y: number; text: string; colour: string; s: number; op?: number; scale?: number; fill?: string; size?: number }) {
  const fs = size * s, w = text.length * fs * 0.62 + 26 * s, h = fs + 18 * s;
  return (
    <g opacity={op} transform={`translate(${x},${y}) scale(${scale})`}>
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={h / 2} fill={fill} stroke={colour} strokeWidth={2.5 * s} />
      <text x={0} y={fs * 0.36} fill={colour} fontFamily={sans} fontWeight={800} fontSize={fs} textAnchor="middle" letterSpacing={0.5}>{text}</text>
    </g>
  );
}

function Note({ x, y, text, s, op = 1, colour = C.cream, anchor = 'middle', size = 26 }: { x: number; y: number; text: string; s: number; op?: number; colour?: string; anchor?: 'start' | 'middle' | 'end'; size?: number }) {
  const fs = size * s, w = text.length * fs * 0.53 + 34 * s, h = fs + 24 * s;
  const left = anchor === 'middle' ? x - w / 2 : anchor === 'end' ? x - w : x;
  return (
    <g opacity={op}>
      <rect x={left} y={y - h / 2} width={w} height={h} rx={12 * s} fill="rgba(16,16,16,0.9)" stroke={colour} strokeOpacity={0.55} strokeWidth={2 * s} />
      <text x={left + w / 2} y={y + fs * 0.35} fill={colour} fontFamily={sans} fontWeight={600} fontSize={fs} textAnchor="middle">{text}</text>
    </g>
  );
}

/** An indicator line, one value per candle. VWAP is cumulative (typical price × volume) ÷ volume,
 *  optionally carrying a session that began earlier (`prior`: [average price, volume]); EMA and SMA
 *  average the closes over `period` candles. */
function indicatorSeries(c: Candle[], l: any): number[] {
  const out: number[] = [];
  if (l.kind === 'vwap') {
    let pv = l.prior ? l.prior[0] * l.prior[1] : 0, vol = l.prior ? l.prior[1] : 0;
    for (const k of c) { pv += ((k.h + k.l + k.c) / 3) * k.v; vol += k.v; out.push(pv / vol); }
  } else if (l.kind === 'ema') {
    const a = 2 / ((l.period ?? 9) + 1);
    c.forEach((k, i) => out.push(i === 0 ? (l.seed ?? k.c) : a * k.c + (1 - a) * out[i - 1]));
  } else {
    const n = l.period ?? 10;
    c.forEach((_, i) => { const w = c.slice(Math.max(0, i - n + 1), i + 1); out.push(w.reduce((s, k) => s + k.c, 0) / w.length); });
  }
  return out;
}

/** A risk target is an R multiple, or `{ price, text }` for a target at a level (a swing high, a session low). */
type RiskTarget = number | { price: number; text?: string };
function targetPrice(l: any, r: RiskTarget): number {
  return typeof r === 'number' ? targetAt(l.side ?? 'long', l.entry, l.stop, r) : r.price;
}
function targetLabel(l: any, r: RiskTarget): string {
  if (typeof r === 'number') return `${r}R target ${fmtPrice(targetPrice(l, r))}`;
  const R = Math.abs(r.price - l.entry) / Math.abs(l.entry - l.stop);
  return r.text ?? `Target ${fmtPrice(r.price)} (${R.toFixed(1)}R)`;
}
function riskPrices(l: any): number[] {
  return [l.entry, l.stop, ...(l.targets ?? [2]).map((r: RiskTarget) => targetPrice(l, r))];
}

type LayerProps = { l: any; g: Geo; shown: number; t: number; cue: ReturnType<typeof useCue>; back?: boolean };
const Layer: React.FC<LayerProps> = p => {
  const { l, back } = p;
  if (l.type === 'structure' && !back) return <StructureLayer {...p} />;
  if (l.type === 'levels' && !back) return <LevelsLayer {...p} />;
  if (l.type === 'zones') return <ZonesLayer {...p} />;
  if (l.type === 'openingRange') return <OpeningRangeLayer {...p} />;
  if (l.type === 'sweep' && !back) return <SweepLayer {...p} />;
  if (l.type === 'risk') return <RiskLayer {...p} />;
  if (l.type === 'highlight' && back) return <HighlightLayer {...p} />;
  if (l.type === 'marker' && !back) return <MarkerLayer {...p} />;
  if (l.type === 'indicator' && !back) return <IndicatorLayer {...p} />;
  if (l.type === 'volume' && back) return <VolumeLayer {...p} />;
  if (l.type === 'profile') return <ProfileLayer {...p} />;
  return null;
};

/** Swing points, HH/HL/LH/LL labels, zigzag, trend badge, key level, wick noise and breaks. */
const StructureLayer: React.FC<LayerProps> = ({ l, g, shown, t, cue }) => {
  const { a, s } = g;
  const visible = (p: Pivot) => p.i >= g.v0 && p.i <= g.v1 && (p.confirmedAt !== null ? shown > p.confirmedAt : shown >= a.candles.length);
  const piv = a.pivots.filter(visible);
  const inOnly = (p: Pivot) => !l.labels?.only || (p.i >= l.labels.only[0] && p.i <= l.labels.only[1]);
  const off = 40 * s;
  const py = (p: Pivot) => g.y(p.price) + (p.type === 'H' ? -off : off);
  const els: React.ReactNode[] = [];
  const focusSet = l.focus ? new Set(a.pivots.filter(p => l.focus.labels?.includes(p.label) || l.focus.pivots?.includes(a.pivots.indexOf(p))).map(p => p.i)) : null;
  const focusT = l.focus ? cue(l.focus.at) : Infinity;
  const dim = (p: Pivot) => (focusSet && t >= focusT && !focusSet.has(p.i) ? 1 - 0.6 * appear(t, focusT) : 1);

  if (l.zigzag !== undefined) {
    const z0 = cue(l.zigzag);
    const pts = piv.map(p => [g.x(p.i), g.y(p.price)]);
    // Extend to the latest candle's extreme while candles are still being revealed.
    if (shown < a.candles.length && shown > 0 && piv.length) {
      const last = piv[piv.length - 1];
      const tail = a.candles.slice(last.i + 1, shown);
      if (tail.length) {
        const ext = last.type === 'L' ? tail.reduce((m, c, k) => (c.h > m.p ? { p: c.h, i: last.i + 1 + k } : m), { p: -Infinity, i: 0 })
          : tail.reduce((m, c, k) => (c.l < m.p ? { p: c.l, i: last.i + 1 + k } : m), { p: Infinity, i: 0 });
        pts.push([g.x(ext.i), g.y(ext.p)]);
      }
    }
    let len = 0;
    for (let k = 1; k < pts.length; k++) len += Math.hypot(pts[k][0] - pts[k - 1][0], pts[k][1] - pts[k - 1][1]);
    const drawn = clamp01((t - z0) / 1.4);
    if (t >= z0 && pts.length > 1)
      els.push(<polyline key="zz" points={pts.map(q => q.join(',')).join(' ')} fill="none" stroke={C.gold} strokeWidth={3.2 * s} strokeLinejoin="round"
        opacity={l.zigzagOpacity ?? 0.85} strokeDasharray={len} strokeDashoffset={len * (1 - drawn)} />);
  }
  if (l.connect) {
    const c0 = cue(l.connect.at);
    const ps = piv.filter(p => l.connect.labels.includes(p.label));
    if (ps.length > 1 && t >= c0) {
      const x1 = g.x(ps[0].i), y1 = g.y(ps[0].price), x2 = g.x(ps[ps.length - 1].i), y2 = g.y(ps[ps.length - 1].price);
      const k = clamp01((t - c0) / 1.2);
      els.push(<line key="cn" x1={x1} y1={y1} x2={x1 + (x2 - x1) * k} y2={y1 + (y2 - y1) * k} stroke={C.emeraldBright} strokeWidth={5 * s} strokeLinecap="round" opacity={0.9} />);
      if (l.connect.text) els.push(<Note key="cnt" x={x2 + 20 * s} y={y2 + 80 * s} text={l.connect.text} s={s} op={appear(t, c0 + 1)} colour={C.emeraldBright} anchor="end" />);
    }
  }
  if (l.steps !== undefined) {
    // A broad arrow from the first swing to the last, showing the direction of the structure.
    const s0 = cue(l.steps);
    if (piv.length > 1 && t >= s0) {
      const p0 = piv[0], p1 = piv[piv.length - 1];
      const x1 = g.x(p0.i), y1 = g.y(p0.price), x2 = g.x(p1.i), y2 = g.y(p1.price);
      const k = clamp01((t - s0) / 1.1);
      const ex = x1 + (x2 - x1) * k, ey = y1 + (y2 - y1) * k;
      const ang = Math.atan2(ey - y1, ex - x1), hl = 34 * s;
      const col = a.trend === 'bearish' ? C.copper : C.emeraldBright;
      els.push(<g key="st" opacity={0.85}>
        <line x1={x1} y1={y1} x2={ex} y2={ey} stroke={col} strokeWidth={9 * s} strokeLinecap="round" opacity={0.55} />
        {k > 0.05 && <path d={`M${ex},${ey} L${ex - hl * Math.cos(ang - 0.45)},${ey - hl * Math.sin(ang - 0.45)} L${ex - hl * Math.cos(ang + 0.45)},${ey - hl * Math.sin(ang + 0.45)} Z`} fill={col} />}
      </g>);
    }
  }
  if (l.keyLevel) {
    const k0 = cue(l.keyLevel.at);
    const br = a.breaks.find(b => b.type === 'CHoCH');
    const lvlPivot = br ? a.pivots.find(p => p.i === br.pivot) : [...piv].reverse().find(p => p.label === 'HL');
    if (lvlPivot && t >= k0) {
      const y = g.y(lvlPivot.price), x0 = g.x(lvlPivot.i);
      const k = clamp01((t - k0) / 0.8);
      els.push(<line key="kl" x1={x0} x2={x0 + (g.plot.x + g.plot.w - x0) * k} y1={y} y2={y} stroke={C.gold} strokeWidth={3 * s} strokeDasharray={`${14 * s} ${10 * s}`} />);
      const ax = g.plot.x + g.plot.w + 8 * s, aw = 104 * s, ah = 40 * s;
      els.push(<g key="klt" opacity={appear(t, k0 + 0.5)}><rect x={ax} y={y - ah / 2} width={aw} height={ah} rx={8 * s} fill={C.gold} />
        <text x={ax + aw / 2} y={y + 8 * s} fill={C.black} fontFamily={sans} fontWeight={800} fontSize={22 * s} textAnchor="middle">{fmtPrice(lvlPivot.price)}</text></g>);
    }
  }
  if (l.wicks) {
    const w0 = cue(l.wicks.at);
    const br = a.breaks.find(b => b.type === 'CHoCH');
    if (br && t >= w0) {
      const lv = br.level;
      const side = br.dir === 'down' ? 'below' : 'above';
      for (const i of wickThroughs(a.candles, lv, side, br.pivot + 1, br.i - 1)) {
        if (i > shown - 1) continue;
        const c = a.candles[i];
        const yy = g.y(side === 'below' ? c.l : c.h);
        const pp = pulse(t, w0, 1.1);
        els.push(<circle key={`w${i}`} cx={g.x(i)} cy={yy} r={(22 + 6 * pp) * s} fill="none" stroke={C.cream} strokeWidth={3 * s} opacity={appear(t, w0)} />);
        els.push(<Note key={`wt${i}`} x={g.x(i)} y={yy + (side === 'below' ? 78 : -78) * s} text={l.wicks.text ?? 'Wick, not a close'} s={s} op={appear(t, w0 + 0.3)} />);
      }
    }
  }
  if (l.breaks) {
    const b0 = cue(l.breaks.at);
    for (const b of a.breaks.filter(b => !l.breaks.types || l.breaks.types.includes(b.type))) {
      if (b.i > shown - 1 || t < b0) continue;
      const y = g.y(b.level), x1 = g.x(b.pivot), x2 = g.x(b.i);
      const k = appear(t, b0, 0.6);
      els.push(<line key={`b${b.i}`} x1={x1} x2={x1 + (x2 - x1 + g.slot) * k} y1={y} y2={y} stroke={C.gold} strokeWidth={4 * s} />);
      els.push(<Tag key={`bt${b.i}`} x={x2 + g.slot * 1.4} y={y + (b.dir === 'down' ? 52 : -52) * s} text={l.breaks.text ?? b.type} colour={C.gold} s={s} op={k} scale={0.6 + 0.4 * pop(t, b0 + 0.2)} size={30} />);
    }
  }
  // Dots and labels on top.
  for (const [k, p] of piv.entries()) {
    const dotAt = l.dots?.[p.type];
    if (dotAt !== undefined) {
      const d0 = cue(dotAt) + k * 0.07;
      if (t >= d0) els.push(<circle key={`d${p.i}`} cx={g.x(p.i)} cy={g.y(p.price)} r={9 * s * pop(t, d0)} fill={C.gold} stroke={C.black} strokeWidth={3 * s} opacity={dim(p)} />);
    }
  }
  if (l.labels) {
    const from = cue(l.labels.from);
    const list = piv.filter(p => LABEL_TEXT[p.label] && inOnly(p));
    const to = l.labels.to !== undefined ? cue(l.labels.to) : from + list.length * 0.12;
    list.forEach((p, k) => {
      const at = list.length > 1 ? from + ((to - from) * k) / (list.length - 1) : from;
      if (t < at) return;
      const focused = focusSet?.has(p.i) && t >= focusT;
      const pp = focused ? pulse(t, focusT, 1.3) : 0;
      els.push(<Tag key={`l${p.i}`} x={g.x(p.i)} y={py(p)} text={LABEL_TEXT[p.label]} colour={labelColour(p.label)} s={s} op={dim(p)} scale={pop(t, at) * (1 + 0.14 * pp)} />);
    });
  }
  if (l.callouts) for (const c of l.callouts) {
    const p = a.pivots[c.pivot];
    if (!p || !visible(p)) continue;
    const c0 = cue(c.at);
    if (t < c0) continue;
    const y = g.y(p.price) + (p.type === 'H' ? -96 : 96) * s;
    els.push(<line key={`cl${c.pivot}`} x1={g.x(p.i)} x2={g.x(p.i)} y1={g.y(p.price) + (p.type === 'H' ? -14 : 14) * s} y2={y + (p.type === 'H' ? 22 : -22) * s} stroke={C.cream} strokeWidth={2.5 * s} opacity={appear(t, c0)} />);
    els.push(<Note key={`ct${c.pivot}`} x={g.x(p.i)} y={y} text={c.text} s={s} op={appear(t, c0)} size={30} />);
  }
  if (l.trend !== undefined && a.trend !== 'unclear') {
    const tr0 = cue(l.trend);
    const text = l.trendText ?? { bullish: 'Bullish structure ↑', bearish: 'Bearish structure ↓', range: 'Range ↔' }[a.trend];
    const col = a.trend === 'bullish' ? C.emeraldBright : a.trend === 'bearish' ? C.copper : C.gold;
    if (t >= tr0) els.push(<Tag key="tr" x={g.plot.x + 190 * s} y={g.plot.y + 34 * s} text={text} colour={col} s={s} scale={pop(t, tr0)} size={30} />);
  }
  return <g>{els}</g>;
};

/** Horizontal levels: support, resistance or a range's edges, with the candles that touched them. */
const LevelsLayer: React.FC<LayerProps> = ({ l, g, t, cue, shown }) => {
  const { a, s } = g;
  return (
    <g>
      {l.levels.map((lv: any, k: number) => {
        const price = lv.price === 'rangeHigh' ? a.range.high : lv.price === 'rangeLow' ? a.range.low : Number(lv.price);
        const t0 = cue(lv.at);
        if (t < t0) return null;
        // `until` fades a level out on its own cue.
        const gone = lv.until !== undefined ? appear(t, cue(lv.until), 0.4) : 0;
        if (gone >= 1) return null;
        // `relabel` renames a level on cue (role reversal: old resistance becomes support).
        const re = lv.relabel && t >= cue(lv.relabel.at) ? lv.relabel : null;
        const role = re?.role ?? lv.role ?? '';
        // `vlabel` is a shorter label for vertical video.
        const label = re?.label ?? (g.vertical && lv.vlabel !== undefined ? lv.vlabel : lv.label);
        const y = g.y(price), kk = clamp01((t - t0) / 0.8);
        const isHigh = lv.price === 'rangeHigh' || role === 'resistance';
        const col = lv.colour ?? (isHigh ? C.copper : C.emeraldBright);
        // `band` (in price) draws the level as a zone rather than a thin line.
        const bandH = lv.band ? Math.abs(g.y(price - lv.band / 2) - g.y(price + lv.band / 2)) : 14 * s;
        const hits = a.pivots.filter(p => p.i < shown && Math.abs(p.price - price) <= a.threshold * 0.4);
        return (
          <g key={k} opacity={1 - gone}>
            <rect x={g.plot.x} y={y - bandH / 2} width={g.plot.w * kk} height={bandH} fill={col} opacity={lv.band ? 0.2 : 0.16} />
            <line x1={g.plot.x} x2={g.plot.x + g.plot.w * kk} y1={y} y2={y} stroke={col} strokeWidth={3.5 * s} />
            {hits.map((p, j) => <circle key={j} cx={g.x(p.i)} cy={g.y(p.price)} r={16 * s * pop(t, t0 + 0.5 + j * 0.15)} fill="none" stroke={col} strokeWidth={3 * s} />)}
            {label && <Note key={label} x={g.plot.x + 16 * s} y={y + (isHigh ? -1 : 1) * (bandH / 2 + 34 * s)} text={label} s={s} anchor="start" colour={col} op={appear(t, re ? cue(lv.relabel.at) : t0 + 0.4)} />}
          </g>
        );
      })}
    </g>
  );
};

/** Supply and demand zones drawn from their base candles. */
const ZonesLayer: React.FC<LayerProps> = ({ l, g, t, cue, shown }) => {
  const { a, s } = g;
  return (
    <g>
      {l.zones.map((zc: any, k: number) => {
        const z = zoneFromBase(a.candles, zc.base[0], zc.base[1], zc.leg ?? 3);
        const t0 = cue(zc.at);
        if (t < t0 || shown <= zc.base[1]) return null;
        const col = z.kind === 'demand' ? C.emeraldBright : C.copper;
        const x0 = g.x(z.from) - g.slot / 2, y0 = g.y(Math.max(z.proximal, z.distal)), y1 = g.y(Math.min(z.proximal, z.distal));
        const w = (g.plot.x + g.plot.w - x0) * clamp01((t - t0) / 0.9);
        const name = { RBR: 'rally-base-rally', DBR: 'drop-base-rally', RBD: 'rally-base-drop', DBD: 'drop-base-drop' }[z.formation];
        // `vlabel` is a shorter label for vertical video.
        const zlabel: string | undefined = g.vertical && zc.vlabel !== undefined ? zc.vlabel : zc.label;
        return (
          <g key={k}>
            <rect x={x0} y={y0} width={w} height={y1 - y0} fill={col} opacity={0.17} />
            <line x1={x0} x2={x0 + w} y1={g.y(z.proximal)} y2={g.y(z.proximal)} stroke={col} strokeWidth={3 * s} />
            <line x1={x0} x2={x0 + w} y1={g.y(z.distal)} y2={g.y(z.distal)} stroke={col} strokeWidth={2 * s} strokeDasharray={`${10 * s} ${8 * s}`} />
            {/* An empty label hides the note, for scenes whose markers name the zone. */}
            {zlabel !== '' && <Note x={x0 + 12 * s} y={z.kind === 'demand' ? y1 + 44 * s : y0 - 44 * s} anchor="start" s={s} colour={col} op={appear(t, t0 + 0.5)}
              text={zlabel ?? `${z.kind === 'demand' ? 'Demand' : 'Supply'} zone (${z.formation}: ${name})`} />}
            {zc.linesAt !== undefined && t >= cue(zc.linesAt) && (() => {
              // Name the two lines: proximal (nearer the current price, at the base's bodies) and
              // distal (farther away, at the base's extreme wick).
              const ex = g.plot.x + g.plot.w - 12 * s, d = z.kind === 'demand';
              const t1 = cue(zc.linesAt);
              const prox = `Proximal line: ${d ? 'highest' : 'lowest'} body in the base`;
              const dist = `Distal line: ${d ? 'lowest' : 'highest'} wick in the base`;
              return <>
                <Note x={ex} y={g.y(z.proximal) + (d ? -34 : 34) * s} anchor="end" s={s} colour={col} op={appear(t, t1)} text={prox} />
                <Note x={ex} y={g.y(z.distal) + (d ? 34 : -34) * s} anchor="end" s={s} colour={col} op={appear(t, t1 + 0.7)} text={dist} />
              </>;
            })()}
          </g>
        );
      })}
    </g>
  );
};

/** The opening range box, its extended edges and the first close outside it. */
const OpeningRangeLayer: React.FC<LayerProps> = ({ l, g, t, cue, shown, back }) => {
  const { a, s } = g;
  const or = openingRange(a.candles, l.bars);
  const t0 = cue(l.at);
  if (t < t0 || shown < l.bars) return null;
  // `lowAt` draws the low line on its own cue (default: with the high).
  const tl = l.lowAt !== undefined ? cue(l.lowAt) : t0, kl = clamp01((t - tl) / 0.8);
  const x0 = g.x(0) - g.slot / 2, x1 = g.x(l.bars - 1) + g.slot / 2;
  const yH = g.y(or.high), yL = g.y(or.low);
  const k = clamp01((t - t0) / 0.8);
  if (back) return <rect x={x0} y={yH} width={(x1 - x0) * k} height={yL - yH} fill={C.goldSoft} stroke={C.gold} strokeWidth={2 * s} />;
  const bo = or.breakout && l.breakoutAt !== undefined && shown > or.breakout.i && t >= cue(l.breakoutAt) ? or.breakout : null;
  return (
    <g>
      <line x1={x1} x2={x1 + (g.plot.x + g.plot.w - x1) * k} y1={yH} y2={yH} stroke={C.gold} strokeWidth={2.5 * s} strokeDasharray={`${12 * s} ${9 * s}`} />
      {t >= tl && <line x1={x1} x2={x1 + (g.plot.x + g.plot.w - x1) * kl} y1={yL} y2={yL} stroke={C.gold} strokeWidth={2.5 * s} strokeDasharray={`${12 * s} ${9 * s}`} />}
      {l.labels !== false && <Note x={x1 + 12 * s} y={yH - 38 * s} anchor="start" s={s} colour={C.gold} op={appear(t, t0 + 0.4)} text={`${l.highText ?? 'Opening range high'} ${fmtPrice(or.high)}`} />}
      {t >= tl && l.labels !== false && <Note x={x1 + 12 * s} y={yL + 38 * s} anchor="start" s={s} colour={C.gold} op={appear(t, tl + 0.4)} text={`${l.lowText ?? 'Opening range low'} ${fmtPrice(or.low)}`} />}
      {bo && <g>
        <circle cx={g.x(bo.i)} cy={g.y(a.candles[bo.i].c)} r={18 * s * pop(t, cue(l.breakoutAt))} fill="none" stroke={C.cream} strokeWidth={3 * s} />
        <Note x={g.x(bo.i)} y={g.y(a.candles[bo.i].c) + (bo.dir === 'up' ? -70 : 70) * s} s={s} op={appear(t, cue(l.breakoutAt) + 0.2)}
          text={l.breakoutText ?? `First close ${bo.dir === 'up' ? 'above' : 'below'} the range`} />
      </g>}
    </g>
  );
};

/** Equal highs or lows (where stop orders cluster), and the candle that sweeps them. */
const SweepLayer: React.FC<LayerProps> = ({ l, g, t, cue, shown }) => {
  const { a, s } = g;
  const side: 'above' | 'below' = l.side ?? 'above';
  const eq = typeof l.level === 'number' ? { level: l.level, pivots: [] as Pivot[] } : equalSwings(a.pivots, side === 'above' ? 'H' : 'L', l.tolerance ?? a.threshold * 0.3);
  if (!eq) return null;
  const t0 = cue(l.at);
  if (t < t0) return null;
  const y = g.y(eq.level);
  const from = eq.pivots.length ? Math.max(...eq.pivots.map(p => p.i)) + 1 : 0;
  const sw = sweeps(a.candles, eq.level, side, from).find(x => x.i < shown);
  const k = clamp01((t - t0) / 0.8);
  const dir = side === 'above' ? -1 : 1;
  return (
    <g>
      <line x1={g.plot.x} x2={g.plot.x + g.plot.w * k} y1={y} y2={y} stroke={C.gold} strokeWidth={3 * s} strokeDasharray={`${6 * s} ${8 * s}`} />
      {eq.pivots.map((p, j) => <circle key={j} cx={g.x(p.i)} cy={g.y(p.price)} r={15 * s * pop(t, t0 + 0.3 + j * 0.15)} fill="none" stroke={C.gold} strokeWidth={3 * s} />)}
      {[0.18, 0.3, 0.42].map((f, j) => <text key={j} x={g.plot.x + g.plot.w * f} y={y + dir * 30 * s} fill={C.gold} opacity={appear(t, t0 + 0.6 + j * 0.12)} fontFamily={sans} fontWeight={800} fontSize={24 * s} textAnchor="middle">stops</text>)}
      <Note x={g.plot.x + 16 * s} y={y + dir * 80 * s} anchor="start" s={s} colour={C.gold} op={appear(t, t0 + 0.5)} text={l.text ?? `Equal ${side === 'above' ? 'highs' : 'lows'}: liquidity rests ${side} them`} />
      {sw && l.sweepAt !== undefined && t >= cue(l.sweepAt) && <g>
        <circle cx={g.x(sw.i)} cy={g.y(sw.extreme)} r={22 * s * pop(t, cue(l.sweepAt))} fill="none" stroke={C.cream} strokeWidth={3 * s} />
        <Note x={g.x(sw.i)} y={g.y(sw.extreme) + dir * 70 * s} s={s} op={appear(t, cue(l.sweepAt) + 0.2)} text={l.sweepText ?? `Sweep: wick ${side}, close back ${side === 'above' ? 'below' : 'above'}`} />
      </g>}
    </g>
  );
};

/** Entry, stop and R-multiple targets, with an optional position size. */
const RiskLayer: React.FC<LayerProps> = ({ l, g, t, cue, back }) => {
  const { s } = g;
  const side: Side = l.side ?? 'long';
  checkStop(side, l.entry, l.stop);
  const t0 = cue(l.at);
  if (t < t0) return null;
  const x0 = g.x(l.from ?? g.v0) - g.slot / 2, x1 = g.plot.x + g.plot.w;
  const k = clamp01((t - t0) / 0.7);
  const w = (x1 - x0) * k;
  // `targets: []` draws only the entry and the stop.
  const targets: RiskTarget[] = l.targets ?? [2];
  const dist = (r: RiskTarget) => Math.abs(targetPrice(l, r) - l.entry);
  const far = targets.length ? targetPrice(l, targets.reduce((a, b) => (dist(b) > dist(a) ? b : a))) : l.entry;
  // `stopAt` and `targetsAt` add the stop and the targets on their own cues (default: all at once).
  const ts = l.stopAt !== undefined ? cue(l.stopAt) : t0, tt = l.targetsAt !== undefined ? cue(l.targetsAt) : t0;
  const ws = (x1 - x0) * clamp01((t - ts) / 0.7), wt = (x1 - x0) * clamp01((t - tt) / 0.7);
  if (back) return (
    <g>
      {t >= ts && <rect x={x0} y={Math.min(g.y(l.entry), g.y(l.stop))} width={ws} height={Math.abs(g.y(l.entry) - g.y(l.stop))} fill={C.copperSoft} />}
      {t >= tt && targets.length > 0 && <rect x={x0} y={Math.min(g.y(l.entry), g.y(far))} width={wt} height={Math.abs(g.y(l.entry) - g.y(far))} fill={C.emeraldSoft} />}
    </g>
  );
  const size = l.contract ? positionSize(l.contract as ContractId, l.riskDollars, l.entry, l.stop) : null;
  const line = (p: number, col: string, label: string, dash?: boolean, from = t0, ww = w) => t < from ? null : (
    <g key={label}>
      <line x1={x0} x2={x0 + ww} y1={g.y(p)} y2={g.y(p)} stroke={col} strokeWidth={3 * s} strokeDasharray={dash ? `${12 * s} ${8 * s}` : undefined} />
      <Note x={x1 - 8 * s} y={g.y(p) - 30 * s} anchor="end" s={s} colour={col} op={appear(t, from + 0.4)} text={label} size={24} />
    </g>
  );
  // A risk box in the right half of the plot puts its sizing note against the right edge, so it is not cut off,
  // and, when it has targets, halfway to the farthest one, clear of the stop and target labels.
  const rightHalf = x0 > g.plot.x + g.plot.w / 2;
  return (
    <g>
      {line(l.entry, C.cream, `${l.entryText ?? 'Entry'} ${fmtPrice(l.entry)}`)}
      {line(l.stop, C.copper, `Stop ${fmtPrice(l.stop)} (−1R)`, false, ts, ws)}
      {targets.map(r => line(targetPrice(l, r), C.emeraldBright, targetLabel(l, r), true, tt, wt))}
      {size && t >= Math.max(ts, tt) && <Note x={rightHalf ? g.plot.x + g.plot.w - 16 * s : x0 + 16 * s} y={rightHalf && targets.length > 0 ? g.y((l.entry + far) / 2) : g.plot.y + (rightHalf ? 80 : 40) * s} anchor={rightHalf ? 'end' : 'start'} s={s} colour={C.gold} op={appear(t, Math.max(ts, tt) + 0.8)}
        text={`$${l.riskDollars} risk ÷ $${Number.isInteger(size.perContract) ? size.perContract : size.perContract.toFixed(2)} a ${l.contract} contract = ${size.contracts} contracts`} />}
    </g>
  );
};

/** An indicator line (VWAP, EMA or SMA) over the candles shown, labelled at its right end. */
const IndicatorLayer: React.FC<LayerProps> = ({ l, g, t, cue, shown }) => {
  const t0 = cue(l.at);
  if (t < t0) return null;
  const a = appear(t, t0, 0.5) * (l.until !== undefined ? 1 - appear(t, cue(l.until), 0.5) : 1);
  if (a <= 0) return null;
  const ser = indicatorSeries(g.a.candles, l);
  const last = Math.min(shown, g.a.candles.length) - 1;
  const idx = Array.from({ length: Math.max(0, last - g.v0 + 1) }, (_, k) => g.v0 + k);
  if (idx.length < 2) return null;
  const col = l.colour ?? (l.kind === 'vwap' ? C.gold : C.muted);
  const end = idx[idx.length - 1];
  return (
    <g opacity={a}>
      <polyline points={idx.map(i => `${g.x(i)},${g.y(ser[i])}`).join(' ')} fill="none" stroke={col} strokeWidth={3 * g.s} strokeDasharray={l.dashed ? `${10 * g.s} ${7 * g.s}` : undefined} strokeLinejoin="round" />
      {l.label && <Note x={g.x(end) + 14 * g.s} y={g.y(ser[end]) + (l.labelBelow ? 34 : -34) * g.s} anchor="end" s={g.s} colour={col} text={l.label} size={22} />}
    </g>
  );
};

/** Volume bars along the bottom of the plot. `focus` highlights one candle's bar with a note. */
const VolumeLayer: React.FC<LayerProps> = ({ l, g, t, cue, shown }) => {
  const t0 = cue(l.at);
  if (t < t0) return null;
  const cs = g.a.candles, max = Math.max(...cs.slice(g.v0, g.v1 + 1).map(c => c.v));
  const H = g.plot.h * 0.2, base = g.plot.y + g.plot.h;
  const fa = l.focus ? cue(l.focus.at) : Infinity;
  const bars = [];
  for (let i = g.v0; i <= Math.min(g.v1, shown - 1); i++) {
    const h = (cs[i].v / max) * H * clamp01((t - t0) / 0.6), on = l.focus && i === l.focus.i && t >= fa;
    bars.push(<rect key={i} x={g.x(i) - g.bw / 2} y={base - h} width={g.bw} height={h} fill={on ? C.gold : C.muted} opacity={on ? 0.95 : 0.4} rx={2} />);
  }
  const f = l.focus && t >= fa && l.focus.i < shown ? l.focus : null;
  // `until` fades the bars out (for example, as they turn into a volume profile).
  const op = appear(t, t0, 0.4) * (l.until !== undefined ? 1 - appear(t, cue(l.until), 0.6) : 1);
  if (op <= 0) return null;
  return (
    <g opacity={op}>
      <text x={g.plot.x + 8 * g.s} y={base - H - 10 * g.s} fill={C.faint} fontFamily={sans} fontSize={20 * g.s}>{l.label ?? 'Volume'}</text>
      {bars}
      {f && <Note x={g.x(f.i)} y={base - H - 46 * g.s} s={g.s} colour={C.gold} op={appear(t, fa + 0.2)} text={f.text ?? 'Higher volume'} />}
    </g>
  );
};

/**
 * Volume by price beside the candles (data/profile.ts). `from`/`to` pick the candles it measures;
 * `build` grows it with the candles shown. `pocAt` lights the point of control, `vaAt` shades the
 * value area and draws VAH, POC and VAL across the chart; `nodes` label prices by the bars.
 */
// Bars and the value-area band draw behind the candles; lines and notes draw in front of them.
const ProfileLayer: React.FC<LayerProps> = ({ l, g, t, cue, shown, back }) => {
  const t0 = cue(l.at);
  if (t < t0) return null;
  const from = l.from ?? 0, to = Math.min(l.to ?? g.a.candles.length - 1, l.build ? shown - 1 : Infinity);
  if (to < from) return null;
  const P = volumeProfile(g.a.candles.slice(from, to + 1), l.bin ?? 1);
  const { s } = g, W = g.plot.w * (l.width ?? 0.24), x0 = g.plot.x + g.plot.w - W + 14 * s, bw = W - 24 * s;
  const mx = Math.max(...P.bins.map(b => b.v)) || 1, grow = clamp01((t - t0) / 0.8);
  const pa = l.pocAt !== undefined ? cue(l.pocAt) : Infinity, va = l.vaAt !== undefined ? cue(l.vaAt) : Infinity;
  const bin = l.bin ?? 1;
  if (back) return (
    <g>
      {t >= va && <rect x={g.plot.x} y={g.y(P.vah)} width={g.plot.w} height={g.y(P.val) - g.y(P.vah)} fill={C.emeraldSoft} opacity={appear(t, va, 0.6) * 0.55} />}
      {P.bins.map((b, i) => {
        const y1 = g.y(b.p + bin), y2 = g.y(b.p), poc = i === P.pocBin && t >= pa, inVA = t >= va && b.p >= P.val && b.p < P.vah;
        return <rect key={i} x={x0} y={y1 + 1} width={(b.v / mx) * bw * grow} height={Math.max(1, y2 - y1 - 2)} rx={2}
          fill={poc ? C.gold : inVA ? C.emeraldBright : C.muted} opacity={poc ? 1 : inVA ? 0.75 : 0.5} />;
      })}
    </g>
  );
  return (
    <g>
      {t >= va && ([[P.vah, 'VAH'], [P.poc, 'POC'], [P.val, 'VAL']] as [number, string][]).map(([p, name], k) => (
        <g key={name} opacity={appear(t, va + 0.3 + k * 0.25)}>
          <line x1={g.plot.x} x2={x0 - 8 * s} y1={g.y(p)} y2={g.y(p)} stroke={name === 'POC' ? C.gold : C.emeraldBright} strokeWidth={2.5 * s} strokeDasharray={`${10 * s} ${8 * s}`} />
          <Note x={x0 - 16 * s} y={g.y(p) + (name === 'VAL' ? 30 : -30) * s} anchor="end" s={s} colour={name === 'POC' ? C.gold : C.emeraldBright} op={1} text={`${name} ${fmtPrice(p)}`} size={22} />
        </g>
      ))}
      {t >= pa && t < va && <Note x={x0 - 16 * s} y={g.y(P.poc)} anchor="end" s={s} colour={C.gold} op={appear(t, pa + 0.2)} text={l.pocText ?? `POC ${fmtPrice(P.poc)}: most volume`} />}
      {(l.nodes ?? []).map((n: any, k: number) => t >= cue(n.at) && (
        <Note key={k} x={x0 - 16 * s} y={g.y(n.price)} anchor="end" s={s} colour={n.tone === 'copper' ? C.copper : n.tone === 'gold' ? C.gold : C.cream} op={appear(t, cue(n.at))} text={g.vertical && n.vtext !== undefined ? n.vtext : n.text} />
      ))}
    </g>
  );
};

const HighlightLayer: React.FC<LayerProps> = ({ l, g, t, cue }) => {
  const t0 = cue(l.at);
  if (t < t0) return null;
  const [i0, i1] = l.candles;
  const x0 = g.x(i0) - g.slot / 2, x1 = g.x(i1) + g.slot / 2;
  // `vtext` is a shorter label for vertical video.
  const text = g.vertical && l.vtext !== undefined ? l.vtext : l.text;
  return (
    <g opacity={appear(t, t0)}>
      <rect x={x0} y={g.plot.y} width={x1 - x0} height={g.plot.h} fill={C.goldSoft} stroke={C.gold} strokeWidth={2 * g.s} strokeDasharray={`${10 * g.s} ${8 * g.s}`} rx={10 * g.s} />
      {text && <text x={(x0 + x1) / 2} y={g.plot.y + g.plot.h - 16 * g.s} fill={C.gold} fontFamily={sans} fontWeight={700} fontSize={24 * g.s} textAnchor="middle">{text}</text>}
    </g>
  );
};

const MarkerLayer: React.FC<LayerProps> = ({ l, g, t, cue, shown }) => {
  const t0 = cue(l.at);
  if (t < t0 || l.i >= shown) return null;
  const c = g.a.candles[l.i];
  const above = l.side !== 'below';
  const y = above ? g.y(c.h) - 70 * g.s : g.y(c.l) + 70 * g.s;
  // `vtext` is a shorter label for vertical video, where candles sit closer together.
  const text = l.vtext !== undefined && g.vertical ? l.vtext : l.text;
  // `anchor: 'start'` puts the note's left edge at the candle, for candles near the left edge.
  const x = l.anchor === 'start' ? g.x(l.i) - g.bw / 2 : l.anchor === 'end' ? g.x(l.i) + g.bw / 2 : g.x(l.i);
  return <Note x={x} y={y} anchor={l.anchor ?? 'middle'} text={text} s={g.s} op={appear(t, t0)} colour={l.colour ?? C.cream} />;
};

