// Concept graphics for character-led lessons: buyers against sellers (Imbalance), two savers who
// start at different ages (TwoSavers), and a smooth illustrative return against a bumpy one
// (RealReturns). Every number is computed in src/data/finance.ts.
import React from 'react';
import { C, serif, sans } from '../../brand/theme.ts';
import { useScene, useT, useCue } from '../../engine/context.tsx';
import { appear, clamp01, easeInOut, lerp } from '../../engine/anim.ts';
import { saverPath, pathOf, steadyRate, usd } from '../../data/finance.ts';
import type { Cue } from '../../engine/timeline.ts';

const Person: React.FC<{ x: number; y: number; r: number; fill: string; op?: number; dy?: number }> = ({ x, y, r, fill, op = 1, dy = 0 }) => (
  <g transform={`translate(${x} ${y + dy})`} opacity={op}>
    <circle cy={-r * 2.3} r={r * 0.8} fill={fill} />
    <path d={`M${-r * 1.15} 0 C${-r * 1.15} ${-r * 1.5} ${-r * 0.7} ${-r * 1.4} 0 ${-r * 1.4} C${r * 0.7} ${-r * 1.4} ${r * 1.15} ${-r * 1.5} ${r * 1.15} 0 Z`} fill={fill} />
  </g>
);

/** Buyers and sellers in balance (price barely moves), then buyers flood in and price climbs. */
export const Imbalance: React.FC<{ surgeAt: Cue; price?: number; rise?: number; at?: Cue }> = ({ surgeAt, price = 50, rise = 3.4, at }) => {
  const { layout } = useScene();
  const t = useT();
  const cue = useCue();
  const st = layout.stage, s = layout.s, v = layout.vertical;
  const t0 = cue(at, 0.2), ts = cue(surgeAt);
  const k = easeInOut((t - ts) / 2.4);
  const buyers = Math.round(lerp(5, 15, clamp01((t - ts) / 1.6)));
  const sellers = Math.round(lerp(5, 2, clamp01((t - ts) / 1.6)));
  // Price: a gentle wobble while balanced, then a fast climb.
  const p = price + Math.sin(t * 2.1) * 0.04 * (1 - k) + rise * k;
  const hist = Array.from({ length: 60 }, (_, i) => {
    const tt = t - (59 - i) * 0.08;
    const kk = easeInOut((tt - ts) / 2.4);
    return price + Math.sin(tt * 2.1) * 0.04 * (1 - kk) + rise * kk;
  });
  const cx = st.x + st.w / 2;
  const groundY = st.y + st.h * (v ? 0.86 : 0.84);
  const sideW = st.w * (v ? 0.42 : 0.3);
  const r = (v ? 22 : 26) * s;
  const crowd = (n: number, x0: number, fill: string, dir: number) => Array.from({ length: 15 }, (_, i) => {
    const row = Math.floor(i / 5), col = i % 5;
    const show = i < n ? 1 : 0;
    const x = x0 + dir * (col * r * 2.7 + (row % 2) * r * 1.3);
    const y = groundY - row * r * 3.2;
    const hop = i < n ? Math.max(0, Math.sin(t * 6 + i)) * (k > 0 && k < 1 ? 8 * s : 0) : 0;
    return <Person key={i} x={x} y={y} r={r} fill={fill} op={appear(t, t0 + i * 0.04) * show} dy={-hop} />;
  });
  const chart = { x: cx - (v ? 300 : 260) * s, y: st.y + (v ? 130 : 100) * s, w: (v ? 600 : 520) * s, h: (v ? 220 : 170) * s };
  const lo = price - 0.5, hi = price + rise + 0.5;
  const pts = hist.map((h, i) => `${chart.x + (i / 59) * chart.w},${chart.y + chart.h - ((h - lo) / (hi - lo)) * chart.h}`).join(' ');
  const up = k > 0.05;
  return (
    <svg width={layout.W} height={layout.H} style={{ position: 'absolute', inset: 0 }}>
      <rect x={st.x} y={st.y} width={st.w} height={st.h} rx={22} fill={C.panel} stroke={C.panelEdge} />
      <text x={st.x + st.w * 0.17} y={groundY + 60 * s} fill={C.emeraldBright} fontFamily={sans} fontWeight={700} fontSize={30 * s} textAnchor="middle">Buyers · {buyers}</text>
      <text x={st.x + st.w * 0.83} y={groundY + 60 * s} fill={C.copper} fontFamily={sans} fontWeight={700} fontSize={30 * s} textAnchor="middle">Sellers · {sellers}</text>
      {crowd(buyers, st.x + st.w * 0.17 - sideW * 0.38, C.emeraldBright, 1)}
      {crowd(sellers, st.x + st.w * 0.83 + sideW * 0.38, C.copper, -1)}
      <rect x={chart.x - 20 * s} y={chart.y - 90 * s} width={chart.w + 40 * s} height={chart.h + 110 * s} rx={16 * s} fill="#101010" stroke={C.panelEdge} />
      <text x={chart.x} y={chart.y - 36 * s} fill={C.muted} fontFamily={sans} fontSize={24 * s}>Price</text>
      <text x={chart.x + chart.w} y={chart.y - 30 * s} fill={up ? C.emeraldBright : C.cream} fontFamily={serif} fontWeight={700} fontSize={46 * s} textAnchor="end">${p.toFixed(2)}</text>
      <polyline points={pts} fill="none" stroke={up ? C.emeraldBright : C.cream} strokeWidth={4 * s} strokeLinejoin="round" opacity={appear(t, t0)} />
      <text x={cx} y={chart.y + chart.h + 56 * s} fill={C.gold} fontFamily={sans} fontWeight={700} fontSize={30 * s} textAnchor="middle" opacity={appear(t, ts + 0.6)}>More eager buyers than sellers: price moves fast</text>
      <text x={cx} y={chart.y + chart.h + 56 * s} fill={C.muted} fontFamily={sans} fontWeight={600} fontSize={28 * s} textAnchor="middle" opacity={appear(t, t0 + 0.4) * (1 - appear(t, ts + 0.2))}>Evenly matched: price barely moves</text>
    </svg>
  );
};

type Saver = { name: string; start: number; stop: number; colour?: 'gold' | 'emerald' };
/** Two savers paying the same monthly amount, starting at different ages, drawn as two growing
 *  lines from the first start age to `end`, with what each put in and ended with. */
export const TwoSavers: React.FC<{ monthly: number; rate: number; savers: [Saver, Saver]; end: number; at?: Cue; until?: Cue; totalsAt?: Cue }> = ({ monthly, rate, savers, end, at, until, totalsAt }) => {
  const { layout } = useScene();
  const t = useT();
  const cue = useCue();
  const st = layout.stage, s = layout.s, v = layout.vertical;
  const from = Math.min(...savers.map(x => x.start));
  const paths = savers.map(x => saverPath({ monthly, rate, start: x.start, stop: x.stop, end, from }));
  const max = Math.max(...paths.map(p => p.at(-1)!.value));
  const t0 = cue(at, 0.4), t1 = cue(until, t0 + 6), tt = cue(totalsAt, t1);
  const k = easeInOut((t - t0) / Math.max(0.5, t1 - t0));
  const pl = { x: st.x + (v ? 90 : 150) * s, y: st.y + (v ? 170 : 120) * s, w: st.w - (v ? 400 : 520) * s, h: st.h - (v ? 400 : 290) * s };
  const X = (age: number) => pl.x + ((age - from) / (end - from)) * pl.w;
  const Y = (val: number) => pl.y + pl.h - (val / max) * pl.h;
  const cols = savers.map(x => (x.colour === 'emerald' ? C.emeraldBright : C.gold));
  const ageNow = from + (end - from) * k;
  return (
    <svg width={layout.W} height={layout.H} style={{ position: 'absolute', inset: 0 }}>
      <rect x={st.x} y={st.y} width={st.w} height={st.h} rx={22} fill={C.panel} stroke={C.panelEdge} />
      {[0, 0.25, 0.5, 0.75, 1].map(f => <line key={f} x1={pl.x} x2={pl.x + pl.w} y1={pl.y + pl.h * (1 - f)} y2={pl.y + pl.h * (1 - f)} stroke={C.cream} opacity={0.06} />)}
      {[0, 0.5, 1].map(f => <text key={f} x={pl.x - 16 * s} y={pl.y + pl.h * (1 - f) + 8 * s} fill={C.muted} fontFamily={sans} fontSize={22 * s} textAnchor="end">{usd(max * f / 1000)}k</text>)}
      {savers.map((x, i) => (
        <g key={i} opacity={appear(t, t0 - 0.3 + i * 0.3)}>
          <rect x={X(x.start)} y={pl.y + pl.h + (14 + i * 22) * s} width={X(Math.min(x.stop, ageNow < x.start ? x.start : Math.min(ageNow, x.stop))) - X(x.start)} height={12 * s} rx={6 * s} fill={cols[i]} opacity={0.75} />
        </g>
      ))}
      {Array.from({ length: Math.floor((end - from) / 10) + 1 }, (_, j) => from + j * 10).map(a => <text key={a} x={X(a)} y={pl.y + pl.h + 90 * s} fill={C.muted} fontFamily={sans} fontSize={24 * s} textAnchor="middle">Age {a}</text>)}
      {paths.map((p, i) => {
        const pts = p.filter(q => q.age <= ageNow).map(q => `${X(q.age)},${Y(q.value)}`);
        const last = p.find(q => q.age >= ageNow) ?? p.at(-1)!;
        return (
          <g key={i}>
            <polyline points={pts.join(' ')} fill="none" stroke={cols[i]} strokeWidth={6 * s} strokeLinejoin="round" strokeLinecap="round" />
            {k > 0 && k < 1 && <circle cx={X(Math.min(ageNow, last.age))} cy={Y(p.filter(q => q.age <= ageNow).at(-1)?.value ?? 0)} r={9 * s} fill={cols[i]} />}
          </g>
        );
      })}
      {/* labels at the right */}
      {savers.map((x, i) => {
        const p = paths[i].at(-1)!;
        const ly = Y(p.value) + (i === 0 ? -10 : 70) * s;
        const op = appear(t, t1 - 0.2);
        const op2 = appear(t, tt + i * 0.5);
        return (
          <g key={i} opacity={op} fontFamily={sans}>
            <text x={X(end) + 24 * s} y={ly - 28 * s} fill={cols[i]} fontWeight={700} fontSize={28 * s}>{x.name}</text>
            <text x={X(end) + 24 * s} y={ly + 14 * s} fill={C.cream} fontFamily={serif} fontWeight={700} fontSize={44 * s}>≈ {usd(Math.round(p.value / 1000) * 1000)}</text>
            <text x={X(end) + 24 * s} y={ly + 48 * s} fill={C.muted} fontSize={22 * s} opacity={op2}>put in {usd(p.paid)} (ages {x.start}–{x.stop})</text>
          </g>
        );
      })}
      <text x={pl.x} y={st.y + st.h - 24 * s} fill={C.muted} fontFamily={sans} fontSize={22 * s}>
        {v ? `Illustrative: a steady ${(rate * 100).toFixed(0)}% a year.` : `Illustrative: ${usd(monthly)} a month, a steady ${(rate * 100).toFixed(0)}% a year. Real returns vary and can be negative.`}
      </text>
    </svg>
  );
};

/** A smooth illustrative return against made-up bumpy yearly returns with about the same average. */
export const RealReturns: React.FC<{ returns: number[]; start?: number; at?: Cue; until?: Cue; dipAt?: Cue }> = ({ returns, start = 1000, at, until, dipAt }) => {
  const { layout } = useScene();
  const t = useT();
  const cue = useCue();
  const st = layout.stage, s = layout.s, v = layout.vertical;
  const avg = steadyRate(returns);
  const bumpy = pathOf(start, returns), smooth = returns.map((_, i) => start * (1 + avg) ** (i + 1));
  smooth.unshift(start);
  const n = returns.length;
  const max = Math.max(...bumpy, ...smooth) * 1.06, min = start * 0.85;
  const t0 = cue(at, 0.4), t1 = cue(until, t0 + 5);
  const k = easeInOut((t - t0) / Math.max(0.5, t1 - t0));
  const pl = { x: st.x + (v ? 90 : 140) * s, y: st.y + (v ? 140 : 90) * s, w: st.w - (v ? 140 : 260) * s, h: st.h - (v ? 300 : 210) * s };
  const X = (i: number) => pl.x + (i / n) * pl.w, Y = (val: number) => pl.y + pl.h - ((val - min) / (max - min)) * pl.h;
  const upto = k * n;
  const line = (arr: number[]) => arr.map((val, i) => (i <= upto + 1e-6 ? `${X(i)},${Y(val)}` : null)).filter(Boolean).join(' ');
  const worst = returns.indexOf(Math.min(...returns));
  const td = cue(dipAt, t1);
  return (
    <svg width={layout.W} height={layout.H} style={{ position: 'absolute', inset: 0 }}>
      <rect x={st.x} y={st.y} width={st.w} height={st.h} rx={22} fill={C.panel} stroke={C.panelEdge} />
      {[0, 0.5, 1].map(f => <line key={f} x1={pl.x} x2={pl.x + pl.w} y1={pl.y + pl.h * f} y2={pl.y + pl.h * f} stroke={C.cream} opacity={0.06} />)}
      {returns.map((r, i) => {
        const h = Math.abs(r) * pl.h * 0.55, x = X(i + 0.5) - (pl.w / n) * 0.3;
        return <rect key={i} x={x} y={pl.y + pl.h + 40 * s - (r > 0 ? h * 0.3 : 0)} width={(pl.w / n) * 0.6} height={h * 0.3} fill={r >= 0 ? C.emeraldBright : C.copper} opacity={i < upto ? 0.7 : 0} />;
      })}
      <polyline points={line(smooth)} fill="none" stroke={C.gold} strokeWidth={4 * s} strokeDasharray={`${14 * s} ${10 * s}`} />
      <polyline points={line(bumpy)} fill="none" stroke={C.cream} strokeWidth={5 * s} strokeLinejoin="round" />
      <g fontFamily={sans} fontWeight={700} fontSize={26 * s}>
        <text x={pl.x} y={st.y + 54 * s} fill={C.gold}>— — Smooth {(avg * 100).toFixed(0)}% a year{v ? '' : ' (how illustrations look)'}</text>
        <text x={pl.x} y={st.y + 54 * s + 36 * s} fill={C.cream}>—— {v ? 'Bumpy made-up returns' : 'Bumpy made-up yearly returns, about the same average'}</text>
      </g>
      {upto > worst + 1 && (
        <g opacity={appear(t, td)} fontFamily={sans}>
          <circle cx={X(worst + 1)} cy={Y(bumpy[worst + 1])} r={14 * s} fill="none" stroke={C.copper} strokeWidth={4 * s} />
          <text x={X(worst + 1)} y={Y(bumpy[worst + 1]) + 56 * s} fill={C.copper} fontWeight={700} fontSize={28 * s} textAnchor="middle">Bad year: {(returns[worst] * 100).toFixed(0)}%</text>
        </g>
      )}
      <text x={pl.x} y={st.y + st.h - 26 * s} fill={C.muted} fontFamily={sans} fontSize={22 * s}>{v ? "Past or illustrated returns don't predict future ones." : `Years 1–${n}. Bars show each year's return. Past or illustrated returns don't predict future ones.`}</text>
    </svg>
  );
};
