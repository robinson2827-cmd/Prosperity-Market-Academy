// CycleWave: the business cycle as one illustrative wave, its four phases labelled on cue.
// MarketLine: a made-up market line that draws on cue, with marks and an optional "sat out in cash"
// line. Both can lay Board items over the top (`items`), placed in fractions of the stage as usual.
import React from 'react';
import { C, serif, sans } from '../../brand/theme.ts';
import { useScene, useT, useCue } from '../../engine/context.tsx';
import { appear, clamp01, easeInOut, lerp } from '../../engine/anim.ts';
import type { Cue } from '../../engine/timeline.ts';
import { Board, type BoardItem } from './Board.tsx';

type Phase = 'expansion' | 'peak' | 'contraction' | 'trough';
const PHASES: { id: Phase; x: number; name: string; tone: string }[] = [
  { id: 'expansion', x: 0.125, name: 'Expansion', tone: C.emeraldBright },
  { id: 'peak', x: 0.25, name: 'Peak', tone: C.gold },
  { id: 'contraction', x: 0.5, name: 'Contraction', tone: C.copper },
  { id: 'trough', x: 0.75, name: 'Trough', tone: C.gold },
];

/** One cycle of a wave (with a dashed, unknown future), phases labelled at their cues. */
export const CycleWave: React.FC<{
  at?: Cue; draw?: Cue; phases?: Partial<Record<Phase, Cue>>; notes?: Partial<Record<Phase, string>>; focus?: [Cue, Phase | null][];
  futureAt?: Cue; items?: BoardItem[];
}> = ({ at, draw, phases = {}, notes = {}, focus = [], futureAt, items }) => {
  const { layout } = useScene();
  const t = useT();
  const cue = useCue();
  const st = layout.stage, s = layout.s, v = layout.vertical;
  const pl = { x: st.x + 70 * s, w: st.w - 140 * s, y: st.y + st.h * (v ? 0.2 : 0.3), h: st.h * (v ? 0.34 : 0.42) };
  const cycles = 1.25, known = 1.0;
  const X = (c: number) => pl.x + (c / cycles) * pl.w;
  const Y = (c: number) => pl.y + pl.h / 2 - Math.sin(c * Math.PI * 2) * pl.h / 2;
  const t0 = cue(at, 0.2), t1 = cue(draw, t0 + 2.4);
  const k = easeInOut((t - t0) / Math.max(0.4, t1 - t0));
  const pts = (a: number, b: number) => { const o: string[] = []; for (let c = a; c <= b + 1e-9; c += 0.005) o.push(`${X(c)},${Y(c)}`); return o.join(' '); };
  let active: Phase | null = null;
  for (const [c, ph] of focus) if (t >= cue(c)) active = ph;
  const fut = futureAt !== undefined ? appear(t, cue(futureAt)) : 0;
  return (
    <>
      <svg width={layout.W} height={layout.H} style={{ position: 'absolute', inset: 0 }}>
        <rect x={st.x} y={st.y} width={st.w} height={st.h} rx={22} fill={C.panel} stroke={C.panelEdge} />
        <line x1={pl.x} x2={pl.x + pl.w} y1={pl.y + pl.h / 2} y2={pl.y + pl.h / 2} stroke={C.cream} opacity={0.08} strokeWidth={2} />
        <text x={X(0.6)} y={pl.y + pl.h / 2 - 14 * s} fill={C.muted} fontFamily={sans} fontSize={22 * s}>Long-run trend</text>
        <polyline points={pts(0, known * k)} fill="none" stroke={C.cream} strokeWidth={6 * s} strokeLinecap="round" strokeLinejoin="round" />
        {active && (() => {
          const i = PHASES.findIndex(p => p.id === active);
          const a = [0, 0.2, 0.3, 0.7][i], b = [0.2, 0.3, 0.7, 0.8][i];
          return <polyline points={pts(a, b)} fill="none" stroke={PHASES[i].tone} strokeWidth={14 * s} strokeLinecap="round" opacity={0.9} />;
        })()}
        <g opacity={fut}>
          <polyline points={pts(known, cycles)} fill="none" stroke={C.cream} strokeWidth={5 * s} strokeDasharray={`${12 * s} ${12 * s}`} opacity={0.5} />
          {[1.07, 1.16, 1.24].map((c, j) => <text key={j} x={X(c)} y={Y(c) - 40 * s - j * 14 * s} fill={C.gold} fontFamily={serif} fontWeight={700} fontSize={56 * s} textAnchor="middle">?</text>)}
        </g>
        {PHASES.map(p => {
          const c = phases[p.id];
          if (c === undefined) return null;
          const a = appear(t, cue(c));
                    // Expansion sits below and right of the rising line, contraction above and right of the falling one.
          const ly = p.id === 'peak' ? Y(p.x) - 50 * s : p.id === 'trough' ? Y(p.x) + 70 * s : p.id === 'expansion' ? Y(p.x) + (v ? 96 : 60) * s : Y(p.x) - 40 * s;
          const lx = p.id === 'expansion' || p.id === 'contraction' ? X(p.x) + 36 * s : X(p.x);
          const anchor = p.id === 'expansion' || p.id === 'contraction' ? 'start' : 'middle';
          const dim = active && active !== p.id ? 0.45 : 1;
          return (
            <g key={p.id} opacity={a * dim} fontFamily={sans}>
              <circle cx={X(p.x)} cy={Y(p.x)} r={13 * s} fill={p.tone} stroke={C.panel} strokeWidth={4 * s} />
              <text x={lx} y={ly} fill={p.tone} fontWeight={800} fontSize={38 * s} textAnchor={anchor}>{p.name}</text>
              {notes[p.id] && <text x={lx} y={ly + (p.id === 'peak' ? -44 : 40) * s} fill={C.muted} fontWeight={600} fontSize={24 * s} textAnchor={anchor}>{notes[p.id]}</text>}
            </g>);
        })}
        <text x={st.x + st.w - 30 * s} y={st.y + st.h - 24 * s} fill={C.muted} fontFamily={sans} fontSize={22 * s} textAnchor="end">Illustrative. Real cycles are irregular in length and depth.</text>
      </svg>
      {items && <Board items={items} panel={false} />}
    </>
  );
};

type Mark = { i: number; text: string; at: Cue; tone?: 'emerald' | 'gold' | 'copper' | 'cream'; below?: boolean };
const TONE = { emerald: C.emeraldBright, gold: C.gold, copper: C.copper, cream: C.cream };

/** A made-up market line. `reveal` keyframes ([cue, index]) draw it; `marks` add labelled dots. With
 *  `cash`, a dashed line from index i stays flat at that level (someone who sold and waited). */
export const MarketLine: React.FC<{
  points: number[]; reveal: [Cue, number][]; marks?: Mark[]; cash?: { i: number; at: Cue; label: string }; second?: { points: number[]; label: string; at: Cue; offset?: number };
  label?: string; items?: BoardItem[]; band?: [number, number];
}> = ({ points, reveal, marks = [], cash, second, label, items, band }) => {
  const { layout } = useScene();
  const t = useT();
  const cue = useCue();
  const st = layout.stage, s = layout.s, v = layout.vertical;
  const n = points.length - 1;
  const all = [...points, ...(second?.points ?? [])];
  const lo = Math.min(...all) * 0.92, hi = Math.max(...all) * 1.05;
  const pl = { x: st.x + 60 * s, y: st.y + (band ? band[0] : v ? 0.12 : 0.14) * st.h, w: st.w - 120 * s, h: st.h * ((band ? band[1] - band[0] : v ? 0.62 : 0.72)) };
  const X = (i: number) => pl.x + (i / n) * pl.w, Y = (p: number) => pl.y + pl.h - ((p - lo) / (hi - lo)) * pl.h;
  let upto = 0;
  for (const [c, idx] of reveal) { const tc = cue(c); const prev = upto; upto = lerp(prev, idx, easeInOut((t - tc) / Math.max(0.6, Math.abs(idx - prev) * 0.09))); }
  const line = (arr: number[], to: number) => {
    const o: string[] = [];
    for (let i = 0; i <= Math.floor(to); i++) o.push(`${X(i)},${Y(arr[i])}`);
    const f = to - Math.floor(to);
    if (f > 0 && Math.floor(to) < arr.length - 1) { const i = Math.floor(to); o.push(`${X(to)},${Y(lerp(arr[i], arr[i + 1], f))}`); }
    return o.join(' ');
  };
  const sec = second ? appear(t, cue(second.at)) : 0;
  return (
    <>
      <svg width={layout.W} height={layout.H} style={{ position: 'absolute', inset: 0 }}>
        <rect x={st.x} y={st.y} width={st.w} height={st.h} rx={22} fill={C.panel} stroke={C.panelEdge} />
        {[0.25, 0.5, 0.75].map(f => <line key={f} x1={pl.x} x2={pl.x + pl.w} y1={pl.y + pl.h * f} y2={pl.y + pl.h * f} stroke={C.cream} opacity={0.05} />)}
        {label && <text x={pl.x} y={st.y + 46 * s} fill={C.muted} fontFamily={sans} fontWeight={700} fontSize={24 * s}>{label}</text>}
        {second && sec > 0 && <polyline points={line(second.points, Math.min(upto, second.points.length - 1))} fill="none" stroke={C.emeraldBright} strokeWidth={5 * s} opacity={sec} strokeLinejoin="round" />}
        <polyline points={line(points, upto)} fill="none" stroke={second && sec > 0 ? C.faint : C.cream} strokeWidth={6 * s} strokeLinejoin="round" strokeLinecap="round" />
        {cash && upto > cash.i && (() => {
          const a = appear(t, cue(cash.at));
          const x2 = X(Math.max(cash.i, upto));
          return (
            <g opacity={a}>
              <line x1={X(cash.i)} x2={x2} y1={Y(points[cash.i])} y2={Y(points[cash.i])} stroke={C.copper} strokeWidth={5 * s} strokeDasharray={`${12 * s} ${10 * s}`} />
              <text x={x2 - 10 * s} y={Y(points[cash.i]) - 20 * s} fill={C.copper} fontFamily={sans} fontWeight={700} fontSize={26 * s} textAnchor="end">{cash.label}</text>
            </g>);
        })()}
        {second && sec > 0 && <text x={X(Math.min(upto, second.points.length - 1))} y={Y(second.points[Math.min(Math.floor(upto), second.points.length - 1)]) - 26 * s} fill={C.emeraldBright} fontFamily={sans} fontWeight={800} fontSize={28 * s} textAnchor="end" opacity={sec}>{second.label}</text>}
        {marks.map((m, j) => {
          if (upto < m.i - 0.01) return null;
          const a = appear(t, cue(m.at));
          const col = TONE[m.tone ?? 'gold'];
          const x = X(m.i), y = Y(points[m.i]);
          const ty = m.below ? y + 56 * s : y - 34 * s;
          const anchor = m.i > n * 0.8 ? 'end' : m.i < n * 0.15 ? 'start' : 'middle';
          return (
            <g key={j} opacity={a} fontFamily={sans}>
              <circle cx={x} cy={y} r={14 * s} fill={col} stroke={C.panel} strokeWidth={4 * s} />
              <text x={x} y={ty} fill={col} fontWeight={800} fontSize={30 * s} textAnchor={anchor}>{m.text}</text>
            </g>);
        })}
      </svg>
      {items && <Board items={items} panel={false} />}
    </>
  );
};
