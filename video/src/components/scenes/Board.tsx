// Board: a declarative diagram for explainer scenes. A config lists items (cards, chips that travel,
// arrows, bar comparisons, ownership grids, counters and step chains), each placed in fractions of
// the stage and revealed on narration cues. Vertical video can give its own positions (vx, vy).
// TugOfWar: buyers and sellers pulling a price flag, with headlines and an optional price record.
import React from 'react';
import { C, serif, sans } from '../../brand/theme.ts';
import { useScene, useT, useCue } from '../../engine/context.tsx';
import { appear, clamp01, easeInOut, lerp } from '../../engine/anim.ts';
import { iconPath } from '../../brand/icons.ts';
import { Rich } from './Explainers.tsx';
import type { Cue } from '../../engine/timeline.ts';

type Tone = 'emerald' | 'gold' | 'copper' | 'muted' | 'cream';
const TONE: Record<Tone, string> = { emerald: C.emeraldBright, gold: C.gold, copper: C.copper, muted: C.muted, cream: C.cream };
const toneOf = (t?: Tone) => TONE[t ?? 'emerald'];

type Pos = { x: number; y: number; vx?: number; vy?: number };
type Base = Pos & { id?: string; at?: Cue; until?: Cue; dimAt?: Cue; undimAt?: Cue; pulseAt?: Cue; moves?: [Cue, number, number, number?, number?][]; w?: number; vw?: number; tone?: Tone };
export type BoardItem = Base & (
  | { kind: 'card'; icon?: string; title?: string; text?: string; value?: string; strike?: Cue; changes?: [Cue, Partial<{ title: string; text: string; value: string; tone: Tone; icon: string }>][] }
  | { kind: 'chip'; icon?: string; text: string }
  | { kind: 'icon'; icon: string; size?: number; label?: string }
  | { kind: 'arrow'; to: [number, number]; vto?: [number, number]; label?: string; dashed?: boolean }
  | { kind: 'bars'; h?: number; vh?: number; max?: number; bars: { label: string; value: number; base?: number; show?: string; tone?: Tone; at?: Cue; ghost?: boolean }[] }
  | { kind: 'grid'; cols?: number; rows?: number; size?: number; vsize?: number; fills: { n: number; from?: number; tone?: Tone; at?: Cue; label?: string; fadeAt?: Cue }[]; scaleAt?: Cue; scaleTo?: number }
  | { kind: 'number'; from?: number; to: number; prefix?: string; suffix?: string; decimals?: number; dur?: number; label?: string; size?: number; steps?: [Cue, number][] }
  | { kind: 'steps'; vertical?: boolean; span?: number; steps: { icon: string; text: string; at?: Cue }[] }
  | { kind: 'text'; text: string; size?: number; serif?: boolean; align?: 'left' | 'center' }
);

function usePlace() {
  const { layout } = useScene();
  const t = useT();
  const cue = useCue();
  const st = layout.stage, v = layout.vertical;
  return (it: Base, fallbackAt: number) => {
    let x = v && it.vx !== undefined ? it.vx : it.x, y = v && it.vy !== undefined ? it.vy : it.y;
    for (const [c, mx, my, mvx, mvy] of it.moves ?? []) {
      const k = easeInOut((t - cue(c)) / 0.9);
      const tx = v && mvx !== undefined ? mvx : mx, ty = v && mvy !== undefined ? mvy : my;
      x = lerp(x, tx, k); y = lerp(y, ty, k);
    }
    const a = appear(t, cue(it.at, fallbackAt), 0.45) * (it.until !== undefined ? 1 - appear(t, cue(it.until), 0.35) : 1);
    const dim = it.dimAt !== undefined ? clamp01((t - cue(it.dimAt)) / 0.4) * (it.undimAt !== undefined ? 1 - clamp01((t - cue(it.undimAt)) / 0.4) : 1) : 0;
    const pulse = it.pulseAt !== undefined ? Math.max(0, Math.sin(clamp01((t - cue(it.pulseAt)) / 1.2) * Math.PI)) : 0;
    return { px: st.x + x * st.w, py: st.y + y * st.h, a, dim, pulse, t, cue };
  };
}

const IconDisc: React.FC<{ icon: string; d: number; colour: string; fill?: string }> = ({ icon, d, colour, fill = C.emerald }) => (
  <svg width={d} height={d} viewBox="0 0 40 40" style={{ flex: 'none', display: 'block' }}>
    <circle cx={20} cy={20} r={19} fill={fill} />
    <path d={iconPath(icon)} transform="translate(8 8) scale(0.6)" fill="none" stroke={colour} strokeWidth={3.4} strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const fmt = (n: number, d = 0) => n.toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d });

export const Board: React.FC<{ items: BoardItem[]; panel?: boolean }> = ({ items, panel = true }) => {
  const { layout } = useScene();
  const place = usePlace();
  const st = layout.stage, v = layout.vertical;
  // Diagram type and icons run larger than the layout's base scale: a board has few words.
  const s = layout.s * (v ? 1.0 : 1.4), gs = layout.s * (v ? 0.9 : 1.15);
  const out: React.ReactNode[] = [];
  const svg: React.ReactNode[] = [];
  items.forEach((it, i) => {
    const { px, py, a, dim, pulse, t, cue } = place(it, 0.3 + i * 0.35);
    if (a <= 0.001) return;
    const op = a * (1 - dim * 0.7);
    const w = (v && it.vw !== undefined ? it.vw : it.w ?? (v ? 0.42 : 0.2)) * st.w;
    const glow = pulse ? `0 0 0 ${6 * pulse}px rgba(212,175,55,${0.5 * pulse})` : undefined;
    const box: React.CSSProperties = { position: 'absolute', left: px, top: py, transform: `translate(-50%, -50%) translateY(${(1 - a) * 16}px)`, opacity: op };
    switch (it.kind) {
      case 'card': {
        let { title, text, value, tone, icon } = it;
        for (const [c, ch] of it.changes ?? []) if (t >= cue(c)) ({ title = title, text = text, value = value, tone = tone, icon = icon } = { title, text, value, tone, icon, ...ch });
        const col = toneOf(tone);
        const struck = it.strike !== undefined ? clamp01((t - cue(it.strike)) / 0.4) : 0;
        out.push(
          <div key={i} style={{ ...box, width: w, background: '#121212', border: `2px solid ${col}`, borderRadius: 20 * s, padding: `${18 * s}px ${20 * s}px`, boxSizing: 'border-box', textAlign: 'center', boxShadow: glow }}>
            {icon && <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 10 * s }}><IconDisc icon={icon} d={66 * s} colour={tone === 'copper' ? C.cream : C.gold} fill={tone === 'copper' ? '#7a3b25' : C.emerald} /></div>}
            {title && <div style={{ fontFamily: sans, fontWeight: 800, fontSize: 32 * s, color: C.cream, lineHeight: 1.15 }}><Rich text={title} /></div>}
            {value && <div style={{ fontFamily: serif, fontWeight: 700, fontSize: 50 * s, color: col, lineHeight: 1.1, marginTop: 4 * s }}>{value}</div>}
            {text && <div style={{ fontFamily: sans, fontSize: 24 * s, color: C.muted, lineHeight: 1.25, marginTop: 6 * s }}><Rich text={text} colour={C.muted} /></div>}
            {struck > 0 && <div style={{ position: 'absolute', left: '8%', top: '50%', height: 5 * s, width: `${84 * struck}%`, background: C.copper, transform: 'rotate(-12deg)', borderRadius: 3 }} />}
          </div>);
        break;
      }
      case 'chip': {
        const col = toneOf(it.tone);
        out.push(
          <div key={i} style={{ ...box, display: 'flex', alignItems: 'center', gap: 12 * s, background: '#101010', border: `2px solid ${col}`, borderRadius: 999, padding: `${8 * s}px ${20 * s}px ${8 * s}px ${8 * s}px`, whiteSpace: 'nowrap', boxShadow: glow }}>
            {it.icon && <IconDisc icon={it.icon} d={46 * s} colour={C.gold} />}
            <span style={{ fontFamily: sans, fontWeight: 700, fontSize: 27 * s, color: C.cream }}><Rich text={it.text} /></span>
          </div>);
        break;
      }
      case 'icon': {
        const d = (it.size ?? 110) * s;
        out.push(
          <div key={i} style={{ ...box, textAlign: 'center' }}>
            <IconDisc icon={it.icon} d={d} colour={C.gold} />
            {it.label && <div style={{ fontFamily: sans, fontWeight: 700, fontSize: 26 * s, color: C.cream, marginTop: 10 * s, whiteSpace: 'nowrap' }}>{it.label}</div>}
          </div>);
        break;
      }
      case 'arrow': {
        const to = v && it.vto ? it.vto : it.to;
        const x2 = st.x + to[0] * st.w, y2 = st.y + to[1] * st.h;
        const k = easeInOut((t - cue(it.at, 0.3 + i * 0.35)) / 0.6);
        const ex = lerp(px, x2, k), ey = lerp(py, y2, k);
        const ang = Math.atan2(y2 - py, x2 - px), hl = 18 * s;
        const col = toneOf(it.tone ?? 'gold');
        svg.push(
          <g key={i} opacity={op}>
            <line x1={px} y1={py} x2={ex} y2={ey} stroke={col} strokeWidth={5 * s} strokeLinecap="round" strokeDasharray={it.dashed ? `${12 * s} ${10 * s}` : undefined} />
            {k > 0.95 && <path d={`M${ex} ${ey} L${ex - hl * Math.cos(ang - 0.45)} ${ey - hl * Math.sin(ang - 0.45)} M${ex} ${ey} L${ex - hl * Math.cos(ang + 0.45)} ${ey - hl * Math.sin(ang + 0.45)}`} stroke={col} strokeWidth={5 * s} strokeLinecap="round" />}
            {it.label && <text x={(px + x2) / 2} y={(py + y2) / 2 - 16 * s} textAnchor="middle" fill={C.cream} fontFamily={sans} fontWeight={700} fontSize={24 * s} opacity={k}>{it.label}</text>}
          </g>);
        break;
      }
      case 'bars': {
        const h = (v && it.vh !== undefined ? it.vh : it.h ?? 0.55) * st.h;
        const max = it.max ?? Math.max(...it.bars.map(b => b.value));
        const n = it.bars.length, gap = w / n;
        out.push(
          <div key={i} style={{ ...box, width: w, height: h + 110 * s }}>
            {it.bars.map((b, j) => {
              const k = easeInOut((t - cue(b.at, 0.4 + j * 0.6)) / 0.9);
              const col = toneOf(b.tone ?? (j % 2 ? 'gold' : 'emerald'));
              const bh = Math.max(2, (b.value / max) * h * k);
              // Narrow vertical bars show thousands as "k" so neighbouring values don't run together.
              const shown = v ? (b.show ?? fmt(b.value)).replace(/,000\b/g, 'k') : (b.show ?? fmt(b.value));
              // A floating bar (a waterfall step) starts at `base` instead of zero.
              const bb = ((b.base ?? 0) / max) * h;
              return (
                <div key={j} style={{ position: 'absolute', left: j * gap + gap * 0.18, width: gap * 0.64, bottom: 64 * s, height: h + 40 * s }}>
                  <div style={{ position: 'absolute', bottom: bb, width: '100%', height: bh, background: b.ghost ? 'rgba(217,115,78,0.14)' : col, border: b.ghost ? `3px dashed ${col}` : undefined, boxSizing: 'border-box', borderRadius: `${10 * s}px ${10 * s}px 0 0`, opacity: b.ghost ? 0.85 : 1 }} />
                  <div style={{ position: 'absolute', bottom: bb + bh + 8 * s, left: '-30%', width: '160%', textAlign: 'center', whiteSpace: 'nowrap', fontFamily: serif, fontWeight: 700, fontSize: Math.min(38 * s, (gap * 0.98) / (Math.max(4, shown.length) * 0.56)), color: col, opacity: k }}>{shown}</div>
                  <div style={{ position: 'absolute', top: '100%', marginTop: 12 * s, width: '140%', left: '-20%', textAlign: 'center', fontFamily: sans, fontWeight: 600, fontSize: 23 * s, color: C.cream, lineHeight: 1.2, opacity: appear(t, cue(b.at, 0.4 + j * 0.6)) }}>{b.label}</div>
                </div>);
            })}
            <div style={{ position: 'absolute', left: 0, right: 0, bottom: 64 * s, height: 2, background: C.panelEdge }} />
          </div>);
        break;
      }
      case 'grid': {
        const cols = it.cols ?? 10, rows = it.rows ?? 10;
        const cell = ((v && it.vsize) || it.size || 40) * gs, g = 6 * gs;
        const sc = it.scaleAt !== undefined ? lerp(1, it.scaleTo ?? 1, easeInOut((t - cue(it.scaleAt)) / 0.9)) : 1;
        const colour = (idx: number) => {
          let c: string = '#2a2a2a', o = 1;
          for (const f of it.fills) {
            const from = f.from ?? 0;
            const k = clamp01((t - cue(f.at, 0.5)) / 0.8);
            if (idx >= from && idx < from + f.n && (idx - from) < Math.ceil(f.n * k)) {
              c = toneOf(f.tone);
              o = f.fadeAt !== undefined ? 1 - 0.75 * clamp01((t - cue(f.fadeAt)) / 0.6) : 1;
            }
          }
          return [c, o] as const;
        };
        const gw = cols * cell + (cols - 1) * g;
        out.push(
          <div key={i} style={{ ...box, width: gw, transform: `${box.transform} scale(${sc})` }}>
            <div style={{ display: 'grid', gridTemplateColumns: `repeat(${cols}, ${cell}px)`, gap: g, width: gw }}>
              {Array.from({ length: cols * rows }, (_, idx) => { const [c, o] = colour(idx); return <div key={idx} style={{ width: cell, height: cell, borderRadius: 6 * s, background: c, opacity: o }} />; })}
            </div>
            {it.fills.filter(f => f.label).map((f, j) => (
              <div key={j} style={{ marginTop: 14 * s, fontFamily: sans, fontWeight: 700, fontSize: 28 * s, color: toneOf(f.tone), textAlign: 'center', opacity: appear(t, cue(f.at, 0.5) + 0.5) * (f.fadeAt !== undefined ? 1 - 0.6 * clamp01((t - cue(f.fadeAt)) / 0.6) : 1) }}>{f.label}</div>
            ))}
          </div>);
        break;
      }
      case 'number': {
        let val: number;
        if (it.steps) { val = it.from ?? 0; for (const [c, n] of it.steps) { const k = easeInOut((t - cue(c)) / (it.dur ?? 0.8)); val = lerp(val, n, k); } }
        else { const k = easeInOut((t - cue(it.at, 0.3)) / (it.dur ?? 1.6)); val = lerp(it.from ?? 0, it.to, k); }
        out.push(
          <div key={i} style={{ ...box, textAlign: 'center', whiteSpace: 'nowrap' }}>
            <div style={{ fontFamily: serif, fontWeight: 700, fontSize: (it.size ?? 96) * s, color: toneOf(it.tone ?? 'gold'), lineHeight: 1 }}>{it.prefix ?? ''}{fmt(val, it.decimals ?? 0)}{it.suffix ?? ''}</div>
            {it.label && <div style={{ fontFamily: sans, fontWeight: 600, fontSize: 28 * s, color: C.cream, marginTop: 12 * s }}><Rich text={it.label} /></div>}
          </div>);
        break;
      }
      case 'steps': {
        const vert = it.vertical ?? v;
        const n = it.steps.length;
        const span = vert ? st.h * (it.span ?? 0.8) : st.w * (it.span ?? 0.86);
        out.push(
          <div key={i} style={{ ...box, width: vert ? w : span, height: vert ? span : undefined, display: 'flex', flexDirection: vert ? 'column' : 'row', justifyContent: 'space-between', alignItems: vert ? 'flex-start' : 'flex-start' }}>
            {it.steps.map((sp, j) => {
              const k = appear(t, cue(sp.at, 0.4 + j * 0.7), 0.4);
              return (
                <div key={j} style={{ display: 'flex', flexDirection: vert ? 'row' : 'column', alignItems: 'center', gap: 14 * s, width: vert ? '100%' : span / n, opacity: k, transform: `translateY(${(1 - k) * 14}px)` }}>
                  <IconDisc icon={sp.icon} d={(vert ? 70 : 84) * s} colour={C.gold} />
                  <div style={{ fontFamily: sans, fontWeight: 700, fontSize: (vert ? 32 : 26) * s, color: C.cream, textAlign: vert ? 'left' : 'center', lineHeight: 1.2 }}><Rich text={sp.text} /></div>
                </div>);
            })}
          </div>);
        break;
      }
      case 'text': {
        out.push(
          <div key={i} style={{ ...box, width: w, textAlign: it.align ?? 'center', fontFamily: it.serif ? serif : sans, fontWeight: 700, fontSize: (it.size ?? 34) * s, color: toneOf(it.tone ?? 'cream'), lineHeight: 1.2 }}><Rich text={it.text} colour={toneOf(it.tone ?? 'cream')} /></div>);
        break;
      }
    }
  });
  return (
    <>
      {panel && <div style={{ position: 'absolute', left: st.x, top: st.y, width: st.w, height: st.h, background: C.panel, borderRadius: 22, border: `1px solid ${C.panelEdge}` }} />}
      <svg width={layout.W} height={layout.H} style={{ position: 'absolute', inset: 0 }}>{svg}</svg>
      {out}
    </>
  );
};

const Person: React.FC<{ x: number; y: number; r: number; fill: string; op?: number; lean?: number }> = ({ x, y, r, fill, op = 1, lean = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${lean})`} opacity={op}>
    <circle cy={-r * 2.3} r={r * 0.8} fill={fill} />
    <path d={`M${-r * 1.15} 0 C${-r * 1.15} ${-r * 1.5} ${-r * 0.7} ${-r * 1.4} 0 ${-r * 1.4} C${r * 0.7} ${-r * 1.4} ${r * 1.15} ${-r * 1.5} ${r * 1.15} 0 Z`} fill={fill} />
  </g>
);

/** A tug-of-war: the flag shows the price, team sizes show eagerness, headlines arrive on cue. With
 *  `recordAt`, a line chart of the flag's positions draws above the field (an illustrative record). */
export const TugOfWar: React.FC<{
  start?: number; prices: [Cue, number][]; teams?: [Cue, number, number][]; wobbleAt?: Cue; wobbleUntil?: Cue;
  headlines?: { text: string; at: Cue; until?: Cue; side: 'buyers' | 'sellers' }[]; recordAt?: Cue; record?: number[]; min?: number; max?: number;
}> = ({ start = 50, prices, teams = [], wobbleAt, wobbleUntil, headlines = [], recordAt, record, min = 47, max = 53 }) => {
  const { layout } = useScene();
  const t = useT();
  const cue = useCue();
  const st = layout.stage, s = layout.s, v = layout.vertical;
  const priceAt = (tt: number) => {
    let p = start;
    for (const [c, n] of prices) p = lerp(p, n, easeInOut((tt - cue(c)) / 1.3));
    if (wobbleAt !== undefined && tt > cue(wobbleAt) && (wobbleUntil === undefined || tt < cue(wobbleUntil))) p += Math.sin((tt - cue(wobbleAt)) * 3.2) * 0.35;
    return p;
  };
  let nb = 4, ns = 4;
  for (const [c, b, sl] of teams) if (t >= cue(c)) { nb = b; ns = sl; }
  const p = priceAt(t);
  const fieldY = st.y + st.h * (recordAt !== undefined ? 0.78 : 0.7);
  const cx = st.x + st.w / 2;
  const span = st.w * (v ? 0.3 : 0.22), mid = (min + max) / 2;
  const xOf = (n: number) => cx + ((n - mid) / ((max - min) / 2)) * span;
  const fx = xOf(p);
  const r = (v ? 17 : 19) * s;
  const team = (n: number, side: -1 | 1, fill: string) => Array.from({ length: 8 }, (_, i) => {
    const show = appear(t, 0.1 + i * 0.05) * (i < n ? 1 : 0);
    // Buyers stand on the right and pull the flag up (rightward); sellers on the left pull it down.
    // Teams hold the rope ends and lean with the flag, so they stay on the field.
    const x = cx + side * (span * 0.5 + i * r * 2.4) + (fx - cx) * 0.6;
    return <Person key={i} x={x} y={fieldY - 4 * s} r={r} fill={fill} op={show} lean={side * 10} />;
  });
  const rec = recordAt !== undefined ? clamp01((t - cue(recordAt)) / 2.5) : 0;
  const chart = { x: st.x + st.w * 0.12, y: st.y + 90 * s, w: st.w * 0.76, h: st.h * 0.3 };
  const N = 90, first = 0.2, last = Math.max(first + 0.1, t);
  const series = record ?? Array.from({ length: N }, (_, i) => priceAt(first + (last - first) * (i / (N - 1))));
  const shown = Math.max(2, Math.ceil(series.length * rec));
  const pts = series.slice(0, shown).map((v, i) => `${chart.x + (i / (series.length - 1)) * chart.w},${chart.y + chart.h - ((v - min) / (max - min)) * chart.h}`).join(' ');
  return (
    <svg width={layout.W} height={layout.H} style={{ position: 'absolute', inset: 0 }}>
      <rect x={st.x} y={st.y} width={st.w} height={st.h} rx={22} fill={C.panel} stroke={C.panelEdge} />
      <rect x={st.x + 30 * s} y={fieldY} width={st.w - 60 * s} height={st.y + st.h - fieldY - 30 * s} rx={14 * s} fill="#1d2b24" />
      {/* price scale under the field */}
      {[min, mid, max].map(n => {
        const x = xOf(n);
        return <text key={n} x={x} y={fieldY + 46 * s} textAnchor="middle" fill={C.muted} fontFamily={sans} fontSize={22 * s}>${n}</text>;
      })}
      <line x1={cx - span} x2={cx + span} y1={fieldY + 16 * s} y2={fieldY + 16 * s} stroke={C.panelEdge} strokeWidth={3} />
      <line x1={st.x + 40 * s} x2={st.x + st.w - 40 * s} y1={fieldY - 40 * s} y2={fieldY - 40 * s} stroke="#c9b48a" strokeWidth={7 * s} strokeLinecap="round" />
      {team(ns, -1, C.copper)}
      {team(nb, 1, C.emeraldBright)}
      <text x={st.x + 60 * s} y={fieldY + 46 * s} fill={C.copper} fontFamily={sans} fontWeight={700} fontSize={28 * s}>Sellers</text>
      <text x={st.x + st.w - 60 * s} y={fieldY + 46 * s} textAnchor="end" fill={C.emeraldBright} fontFamily={sans} fontWeight={700} fontSize={28 * s}>Buyers</text>
      <g transform={`translate(${fx} ${fieldY - 40 * s})`}>
        <line y1={0} y2={-150 * s} stroke={C.cream} strokeWidth={5 * s} />
        <path d={`M0 ${-150 * s} L${92 * s} ${-128 * s} L0 ${-106 * s} Z`} fill={C.gold} />
        <text x={0} y={-166 * s} textAnchor="middle" fill={C.cream} fontFamily={serif} fontWeight={700} fontSize={46 * s}>${p.toFixed(2)}</text>
      </g>
      {headlines.map((h, i) => {
        const a = appear(t, cue(h.at), 0.4) * (h.until !== undefined ? 1 - appear(t, cue(h.until), 0.3) : 1);
        if (a <= 0) return null;
        const w = (v ? 820 : 640) * s, x = h.side === 'buyers' ? st.x + st.w - w - 50 * s : st.x + 50 * s;
        return (
          <g key={i} opacity={a} transform={`translate(${x} ${st.y + (v ? 70 : 60) * s + (1 - a) * -20})`}>
            <rect width={w} height={96 * s} rx={10 * s} fill={C.cream} />
            <text x={22 * s} y={30 * s} fill="#5a5144" fontFamily={sans} fontWeight={700} fontSize={18 * s} letterSpacing="0.15em">MADE-UP HEADLINE</text>
            <text x={22 * s} y={72 * s} fill="#161616" fontFamily={serif} fontWeight={700} fontSize={34 * s}>{h.text}</text>
          </g>);
      })}
      {rec > 0 && (
        <g>
          <rect x={chart.x - 24 * s} y={chart.y - 50 * s} width={chart.w + 48 * s} height={chart.h + 74 * s} rx={14 * s} fill="#101010" stroke={C.panelEdge} />
          <text x={chart.x} y={chart.y - 16 * s} fill={C.muted} fontFamily={sans} fontSize={22 * s}>The flag's positions over time (illustrative)</text>
          <polyline points={pts} fill="none" stroke={C.gold} strokeWidth={4 * s} strokeLinejoin="round" />
        </g>
      )}
    </svg>
  );
};
