import React from 'react';
import { C, serif, sans } from '../../brand/theme.ts';
import { Chart, type ChartProps } from '../chart/Chart.tsx';
import { useScene, useT, useCue, type Box } from '../../engine/context.tsx';
import { appear, fmtPrice, pop } from '../../engine/anim.ts';
import { intrabar } from '../../data/candles.ts';
import type { Cue } from '../../engine/timeline.ts';

/** One full-stage chart. */
export const ChartScene: React.FC<ChartProps> = props => {
  const { layout } = useScene();
  return <Chart {...props} box={layout.stage} />;
};

type Panel = ChartProps & { title: string; subtitle?: string; at?: Cue };
/** Two charts side by side (stacked on vertical video), each with a title. `grid` lays four out two by two. */
export const Split: React.FC<{ panels: Panel[]; grid?: boolean }> = ({ panels, grid }) => {
  const { layout, scene } = useScene();
  const t = useT();
  const cue = useCue();
  // On vertical video with no headline, the panels also use the headline's space.
  const st = layout.vertical && !scene.onScreen ? { ...layout.stage, y: layout.header.y, h: layout.stage.h + layout.stage.y - layout.header.y } : layout.stage;
  const n = panels.length, gap = layout.vertical && n > 2 ? 24 : 36;
  // Three stacked panels on vertical video get a slimmer title row, so the charts keep their height.
  const slim = (layout.vertical && n > 2) || !!grid;
  const head = (slim ? 66 : 96) * layout.s;
  const cols = 2, rows = Math.ceil(n / cols);
  const boxes: Box[] = grid
    ? panels.map((_, i) => ({ x: st.x + (i % cols) * ((st.w + gap) / cols), y: st.y + Math.floor(i / cols) * ((st.h + gap) / rows), w: (st.w + gap) / cols - gap, h: (st.h + gap) / rows - gap }))
    : layout.vertical
    ? panels.map((_, i) => ({ x: st.x, y: st.y + i * ((st.h + gap) / n), w: st.w, h: (st.h + gap) / n - gap }))
    : panels.map((_, i) => ({ x: st.x + i * ((st.w + gap) / n), y: st.y, w: (st.w + gap) / n - gap, h: st.h }));
  return (
    <>
      {panels.map((p, i) => {
        const b = boxes[i], at = cue(p.at, 0.2 + i * 0.4);
        const op = appear(t, at, 0.5);
        return (
          <React.Fragment key={i}>
            <Chart {...p} enter={at} compact box={{ x: b.x, y: b.y + head, w: b.w, h: b.h - head }} timeAxis={!layout.vertical} />
            <div style={{ position: 'absolute', left: b.x + 8, top: b.y, width: b.w, opacity: op, transform: `translateY(${(1 - op) * 14}px)` }}>
              {slim
                ? <div style={{ fontFamily: serif, fontWeight: 700, fontSize: 38 * layout.s, color: C.cream, lineHeight: 1.1 }}>{p.title}
                    {p.subtitle && <span style={{ fontFamily: sans, fontWeight: 600, fontSize: 26 * layout.s, color: C.gold, marginLeft: 16 }}>{p.subtitle}</span>}</div>
                : <>
                    <div style={{ fontFamily: serif, fontWeight: 700, fontSize: 46 * layout.s, color: C.cream, lineHeight: 1.1 }}>{p.title}</div>
                    {p.subtitle && <div style={{ fontFamily: sans, fontWeight: 600, fontSize: 26 * layout.s, color: C.gold, marginTop: 6 }}>{p.subtitle}</div>}
                  </>}
            </div>
          </React.Fragment>
        );
      })}
    </>
  );
};

/** One large candle forming from open to close, with open, high, low and close labelled as they
 *  happen. Props: candle [o, h, l, c], at (start), dur (seconds), labelsAt. */
export const CandleAnatomy: React.FC<{ candle: [number, number, number, number]; at?: Cue; dur?: number; labelsAt?: Cue }> = ({ candle, at, dur = 6, labelsAt }) => {
  const { layout } = useScene();
  const t = useT();
  const cue = useCue();
  const [o, h, l, c] = candle;
  const st = layout.stage, s = layout.s;
  const t0 = cue(at, 0.3);
  const cur = intrabar({ o, h, l, c, v: 0 }, (t - t0) / dur);
  const lo = l - (h - l) * 0.18, hi = h + (h - l) * 0.18;
  const y = (p: number) => st.y + 20 + ((hi - p) / (hi - lo)) * (st.h - 40);
  const x = st.x + st.w * (layout.vertical ? 0.35 : 0.42), bw = 150 * s;
  const up = cur.c >= cur.o, col = up ? C.emeraldBright : C.copper;
  const l0 = cue(labelsAt, t0 + dur);
  const tag = (p: number, text: string, k: number) => (
    <g key={text} opacity={appear(t, l0 + k * 0.5)}>
      <line x1={x + bw / 2 + 20} x2={x + bw / 2 + 110 * s} y1={y(p)} y2={y(p)} stroke={C.cream} strokeWidth={2} />
      <text x={x + bw / 2 + 128 * s} y={y(p) + 12 * s} fill={C.cream} fontFamily={sans} fontWeight={700} fontSize={34 * s}>{text} <tspan fill={C.gold}>{fmtPrice(p)}</tspan></text>
    </g>
  );
  return (
    <svg width={layout.W} height={layout.H} style={{ position: 'absolute', inset: 0 }}>
      <rect x={st.x} y={st.y} width={st.w} height={st.h} rx={22} fill={C.panel} stroke={C.panelEdge} />
      {t >= t0 && <g>
        <line x1={x} x2={x} y1={y(cur.h)} y2={y(cur.l)} stroke={col} strokeWidth={6 * s} />
        <rect x={x - bw / 2} y={y(Math.max(cur.o, cur.c))} width={bw} height={Math.max(4, Math.abs(y(cur.o) - y(cur.c)))} fill={up ? C.panel : col} stroke={col} strokeWidth={6 * s} rx={4} />
        <circle cx={x - bw / 2 - 40 * s} cy={y(cur.c)} r={10 * s * pop(t, t0)} fill={C.gold} />
        <text x={x - bw / 2 - 64 * s} y={y(cur.c) + 12 * s} fill={C.gold} fontFamily={sans} fontWeight={800} fontSize={32 * s} textAnchor="end">{fmtPrice(Math.round(cur.c * 4) / 4)}</text>
      </g>}
      {[tag(h, 'High', 0), tag(Math.max(o, c), c >= o ? 'Close' : 'Open', 1), tag(Math.min(o, c), c >= o ? 'Open' : 'Close', 2), tag(l, 'Low', 3)]}
    </svg>
  );
};
