import React from 'react';
import { C, serif, sans } from '../../brand/theme.ts';
import { useScene, useT, useCue } from '../../engine/context.tsx';
import { appear, clamp01, easeInOut } from '../../engine/anim.ts';
import { growth, checkAllocation, blendedReturn, usd, type Slice } from '../../data/finance.ts';
import { positionSize, CONTRACTS, type ContractId } from '../../data/risk.ts';
import type { Cue } from '../../engine/timeline.ts';

/** Compound growth: yearly bars that grow, a running total, and optional milestone markers.
 *  The bars split into money paid in and growth, so the "growth on growth" is visible. */
export const CompoundGrowth: React.FC<{ principal: number; rate: number; years: number; monthly?: number; at?: Cue; until?: Cue; milestones?: number[]; label?: string }> = p => {
  const { layout } = useScene();
  const t = useT();
  const cue = useCue();
  const data = growth(p);
  const st = layout.stage, s = layout.s;
  const t0 = cue(p.at, 0.3), t1 = cue(p.until, t0 + 6);
  const k = easeInOut((t - t0) / Math.max(0.5, t1 - t0)) * p.years;
  const max = data[data.length - 1].value;
  const pl = { x: st.x + 150 * s, y: st.y + 130 * s, w: st.w - 220 * s, h: st.h - 270 * s };
  const bw = pl.w / (p.years + 1);
  const now = data[Math.min(p.years, Math.floor(k))];
  return (
    <svg width={layout.W} height={layout.H} style={{ position: 'absolute', inset: 0 }}>
      <rect x={st.x} y={st.y} width={st.w} height={st.h} rx={22} fill={C.panel} stroke={C.panelEdge} />
      <text x={st.x + 50 * s} y={st.y + 80 * s} fill={C.cream} fontFamily={serif} fontWeight={700} fontSize={52 * s}>{usd(now.value)}</text>
      <text x={st.x + st.w - 50 * s} y={st.y + 76 * s} fill={C.muted} fontFamily={sans} fontSize={26 * s} textAnchor="end">
        {p.label ?? `Illustrative: ${(p.rate * 100).toFixed(0)}% a year · year ${Math.floor(k)}`}
      </text>
      {data.map((d, y) => {
        const grow = clamp01(k - y + 1);
        if (grow <= 0) return null;
        const h = (d.value / max) * pl.h * grow, hc = Math.min(h, (d.contributed / max) * pl.h * grow);
        const x = pl.x + y * bw + bw * 0.15;
        return (
          <g key={y}>
            <rect x={x} y={pl.y + pl.h - h} width={bw * 0.7} height={h - hc} fill={C.gold} rx={3} />
            <rect x={x} y={pl.y + pl.h - hc} width={bw * 0.7} height={hc} fill={C.emerald} rx={3} />
            {(p.milestones ?? []).includes(y) && grow >= 1 && <text x={x + bw * 0.35} y={pl.y + pl.h - h - 16 * s} fill={C.cream} fontFamily={sans} fontWeight={700} fontSize={24 * s} textAnchor="middle">{usd(d.value)}</text>}
          </g>
        );
      })}
      <line x1={pl.x} x2={pl.x + pl.w} y1={pl.y + pl.h} y2={pl.y + pl.h} stroke={C.faint} />
      {[0, Math.round(p.years / 2), p.years].map(y => <text key={y} x={pl.x + y * bw + bw / 2} y={pl.y + pl.h + 40 * s} fill={C.muted} fontFamily={sans} fontSize={24 * s} textAnchor="middle">Year {y}</text>)}
      <g transform={`translate(${st.x + 50 * s},${st.y + st.h - 40 * s})`} fontFamily={sans} fontSize={24 * s}>
        <rect width={22 * s} height={22 * s} y={-18 * s} fill={C.emerald} /><text x={32 * s} fill={C.cream}>Money put in</text>
        <rect x={260 * s} width={22 * s} height={22 * s} y={-18 * s} fill={C.gold} /><text x={292 * s} fill={C.cream}>Growth (real returns vary and can be negative)</text>
      </g>
    </svg>
  );
};

/** A portfolio donut whose slices sweep in, with a legend and an illustrative blended return. */
export const PortfolioAllocation: React.FC<{ slices: Slice[]; at?: Cue; title?: string; showReturn?: boolean }> = ({ slices, at, title, showReturn }) => {
  checkAllocation(slices);
  const { layout } = useScene();
  const t = useT();
  const cue = useCue();
  const st = layout.stage, s = layout.s;
  const t0 = cue(at, 0.3);
  const cols = [C.emerald, C.gold, C.emeraldBright, C.copper, C.cream, '#8C7A3E'];
  const cx = layout.vertical ? st.x + st.w / 2 : st.x + st.w * 0.32, cy = layout.vertical ? st.y + st.h * 0.34 : st.y + st.h / 2, r = Math.min(st.w, st.h) * (layout.vertical ? 0.28 : 0.34);
  let acc = 0;
  return (
    <svg width={layout.W} height={layout.H} style={{ position: 'absolute', inset: 0 }}>
      <rect x={st.x} y={st.y} width={st.w} height={st.h} rx={22} fill={C.panel} stroke={C.panelEdge} />
      {slices.map((sl, i) => {
        const a = clamp01((t - t0 - i * 0.35) / 0.6);
        const start = acc / 100 * Math.PI * 2 - Math.PI / 2;
        acc += sl.weight;
        const end = start + (sl.weight / 100) * Math.PI * 2 * a;
        if (a <= 0) return null;
        const large = end - start > Math.PI ? 1 : 0;
        const p = (ang: number, rr: number) => `${cx + rr * Math.cos(ang)},${cy + rr * Math.sin(ang)}`;
        const ri = r * 0.58;
        return <path key={i} d={`M${p(start, r)} A${r},${r} 0 ${large} 1 ${p(end, r)} L${p(end, ri)} A${ri},${ri} 0 ${large} 0 ${p(start, ri)} Z`} fill={cols[i % cols.length]} stroke={C.panel} strokeWidth={4} />;
      })}
      {title && <text x={cx} y={cy + 14 * s} fill={C.cream} fontFamily={serif} fontWeight={700} fontSize={40 * s} textAnchor="middle">{title}</text>}
      {slices.map((sl, i) => {
        const lx = layout.vertical ? st.x + 120 * s : st.x + st.w * 0.62, ly = layout.vertical ? st.y + st.h * 0.66 + i * 70 * s : cy - slices.length * 40 * s + i * 80 * s;
        return (
          <g key={i} opacity={appear(t, t0 + i * 0.35)} fontFamily={sans}>
            <rect x={lx} y={ly - 26 * s} width={34 * s} height={34 * s} rx={6} fill={cols[i % cols.length]} />
            <text x={lx + 56 * s} y={ly} fill={C.cream} fontSize={36 * s} fontWeight={600}>{sl.label}</text>
            <text x={lx + 520 * s} y={ly} fill={C.gold} fontSize={36 * s} fontWeight={800} textAnchor="end">{sl.weight}%</text>
          </g>
        );
      })}
      {showReturn && <text x={st.x + st.w - 40 * s} y={st.y + st.h - 36 * s} fill={C.muted} fontFamily={sans} fontSize={24 * s} textAnchor="end"
        opacity={appear(t, t0 + slices.length * 0.35 + 0.5)}>Illustrative blended return: {(blendedReturn(slices) * 100).toFixed(1)}% a year. Not a forecast.</text>}
    </svg>
  );
};

/** Position sizing worked step by step: risk limit, stop distance, risk per contract, contracts. */
export const PositionSize: React.FC<{ account: number; riskPercent: number; contract: ContractId; entry: number; stop: number; steps?: Cue[] }> = p => {
  const { layout } = useScene();
  const t = useT();
  const cue = useCue();
  const st = layout.stage, s = layout.s;
  const risk = p.account * p.riskPercent / 100;
  const spec = CONTRACTS[p.contract];
  const ps = positionSize(p.contract, risk, p.entry, p.stop);
  const pts = Math.abs(p.entry - p.stop);
  const rows = [
    ['Account (simulated)', usd(p.account)],
    [`Risk limit: ${p.riskPercent}%`, usd(risk)],
    [`Stop distance`, `${pts} points`],
    [`Risk per ${p.contract} contract`, `${pts} × $${spec.pointValue} = ${usd(ps.perContract)}`],
    ['Contracts (rounded down)', `${ps.contracts}  (risk ${usd(ps.totalRisk)})`],
  ];
  return (
    <div style={{ position: 'absolute', left: st.x, top: st.y, width: st.w, height: st.h, background: C.panel, borderRadius: 22, border: `1px solid ${C.panelEdge}`, padding: 60 * s, boxSizing: 'border-box', fontFamily: sans }}>
      {rows.map(([k, v], i) => {
        const a = appear(t, cue(p.steps?.[i], 0.4 + i * 1.2));
        const last = i === rows.length - 1;
        return (
          <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', padding: `${22 * s}px 0`, borderBottom: last ? 'none' : `1px solid ${C.grid}`, opacity: a, transform: `translateY(${(1 - a) * 12}px)` }}>
            <span style={{ color: C.muted, fontSize: 36 * s }}>{k}</span>
            <span style={{ color: last ? C.gold : C.cream, fontSize: (last ? 52 : 42) * s, fontWeight: 800 }}>{v}</span>
          </div>
        );
      })}
    </div>
  );
};
