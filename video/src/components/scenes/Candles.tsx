// Candle lessons: one candle built live from a price path (CandleBuild), and short-timeframe candles
// that combine into one longer candle (CandleMerge). Up candles are hollow, down candles solid, and
// every candle is also labelled, so colour is never the only signal.
import React from 'react';
import { C, serif, sans } from '../../brand/theme.ts';
import { useScene, useT, useCue } from '../../engine/context.tsx';
import { appear, clamp01, easeInOut, lerp } from '../../engine/anim.ts';
import type { Cue } from '../../engine/timeline.ts';

const usd = (p: number) => `$${p.toFixed(2)}`;
// Futures prices are in index points, not dollars: "5,010.50".
const pts = (p: number) => p.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

type Box = { x: number; y: number; w: number; h: number };
function useAxis(lo: number, hi: number, points = false) {
  const { layout } = useScene();
  const st = layout.stage, s = layout.s;
  const plot: Box = { x: st.x + 40 * s, y: st.y + 50 * s, w: st.w - 200 * s, h: st.h - 100 * s };
  const y = (p: number) => plot.y + ((hi - p) / (hi - lo)) * plot.h;
  const ticks: number[] = [];
  const span = hi - lo, step = span > 20 ? 5 : span > 9 ? 2 : span > 3 ? 1 : 0.5;
  for (let p = Math.ceil(lo / step) * step; p <= hi + 1e-9; p += step) ticks.push(Number(p.toFixed(2)));
  return { layout, st, s, plot, y, ticks, fmt: points ? pts : usd };
}

const Axis: React.FC<{ ax: ReturnType<typeof useAxis> }> = ({ ax }) => (
  <>
    <rect x={ax.st.x} y={ax.st.y} width={ax.st.w} height={ax.st.h} rx={22} fill={C.panel} stroke={C.panelEdge} />
    {ax.ticks.map(p => (
      <g key={p}>
        <line x1={ax.plot.x} x2={ax.plot.x + ax.plot.w} y1={ax.y(p)} y2={ax.y(p)} stroke={C.grid} />
        <text x={ax.plot.x + ax.plot.w + 16 * ax.s} y={ax.y(p) + 8 * ax.s} fill={C.faint} fontFamily={sans} fontSize={22 * ax.s}>{ax.fmt(p)}</text>
      </g>
    ))}
  </>
);

/** A candle: hollow when it closed up, solid when it closed down. */
export const CandleShape: React.FC<{ x: number; w: number; y: (p: number) => number; o: number; h: number; l: number; c: number; s: number; op?: number; glow?: string | null; body?: number; wicks?: number }> = ({ x, w, y, o, h, l, c, s, op = 1, glow, body = 1, wicks = 1 }) => {
  const up = c >= o, col = up ? C.emeraldBright : C.copper;
  const top = y(Math.max(o, c)), bot = y(Math.min(o, c));
  const mid = (top + bot) / 2, bh = Math.max(3, (bot - top) * body);
  return (
    <g opacity={op}>
      {wicks > 0 && <>
        <line x1={x} x2={x} y1={top} y2={top - (top - y(h)) * wicks} stroke={col} strokeWidth={4 * s} />
        <line x1={x} x2={x} y1={bot} y2={bot + (y(l) - bot) * wicks} stroke={col} strokeWidth={4 * s} />
      </>}
      <rect x={x - w / 2} y={mid - bh / 2} width={w} height={bh} fill={up ? C.panel : col} stroke={col} strokeWidth={4 * s} rx={3 * s} />
      {glow && <rect x={x - w / 2 - 10 * s} y={y(h) - 10 * s} width={w + 20 * s} height={y(l) - y(h) + 20 * s} fill="none" stroke={glow} strokeWidth={3 * s} rx={8 * s} strokeDasharray={`${8 * s} ${6 * s}`} />}
    </g>
  );
};

const Tag: React.FC<{ x: number; y: number; text: string; colour: string; s: number; op: number; anchor?: 'start' | 'end' }> = ({ x, y, text, colour, s, op, anchor = 'start' }) => {
  const w = (text.length * 15 + 30) * s;
  const x0 = anchor === 'start' ? x : x - w;
  return (
    <g opacity={op}>
      <rect x={x0} y={y - 22 * s} width={w} height={44 * s} rx={10 * s} fill="#101010" stroke={colour} strokeWidth={2.5 * s} />
      <text x={x0 + w / 2} y={y + 9 * s} fill={colour} fontFamily={sans} fontWeight={700} fontSize={26 * s} textAnchor="middle">{text}</text>
    </g>
  );
};

/** One period's candle built live: a price dot travels along `path` while a timer runs; the open,
 *  high, low and close are marked on cue, then the body and wicks draw in. `downAt` adds a second,
 *  down candle beside it for comparison. Cues of -1 mean the step is already done. */
export const CandleBuild: React.FC<{
  candle: [number, number, number, number]; path?: [Cue, number][]; lo?: number; hi?: number;
  marks?: { open?: Cue; high?: Cue; low?: Cue; close?: Cue }; timer?: [Cue, Cue]; bodyAt?: Cue; wicksAt?: Cue; typeAt?: Cue;
  down?: [number, number, number, number]; downAt?: Cue; period?: string;
  points?: boolean; live?: boolean | { hi: number; lo: number }; clock?: { start: string; total: number; from: number; to: number }; closedAt?: Cue;
}> = ({ candle, path = [], lo: lo0, hi: hi0, marks = {}, timer, bodyAt, wicksAt, typeAt, down, downAt, period = '1 day', points, live, clock, closedAt }) => {
  const t = useT();
  const cue = useCue();
  const [o, h, l, c] = candle;
  const lo = lo0 ?? l - 1, hi = hi0 ?? h + 1;
  const ax = useAxis(lo, hi, points);
  const { s, plot, y, layout, fmt } = ax;
  const v = layout.vertical;
  const cx = plot.x + plot.w * (down ? 0.32 : 0.42), bw = (v ? 150 : 130) * s;
  // The dot's price: eased between keyframes. The trail remembers the high and low so far.
  const keys = path.map(([k, p]) => [cue(k), p] as const);
  const priceAt = (tt: number) => {
    let p = keys.length ? keys[0][1] : c;
    for (let i = 1; i < keys.length; i++) p = lerp(p, keys[i][1], easeInOut((tt - keys[i][0]) / 1.1));
    return p;
  };
  const started = keys.length ? t >= keys[0][0] : true;
  let sHi = -Infinity, sLo = Infinity;
  if (keys.length) for (let k = 0; k <= 60; k++) { const tt = keys[0][0] + (t - keys[0][0]) * (k / 60); const p = priceAt(tt); sHi = Math.max(sHi, p); sLo = Math.min(sLo, p); }
  const p = priceAt(t);
  const bodyK = bodyAt !== undefined ? clamp01((t - cue(bodyAt)) / 0.8) : 0;
  const wickK = wicksAt !== undefined ? clamp01((t - cue(wicksAt)) / 0.8) : 0;
  const mark = (k?: Cue) => (k === undefined ? 0 : appear(t, cue(k), 0.4));
  const label = (price: number, text: string, k: Cue | undefined, colour: string, side: 1 | -1 = 1) => {
    const a = mark(k);
    if (a <= 0) return null;
    return (
      <g key={text}>
        <line x1={cx - bw * 0.9} x2={cx + bw * 0.9} y1={y(price)} y2={y(price)} stroke={colour} strokeWidth={2.5 * s} strokeDasharray={`${6 * s} ${6 * s}`} opacity={0.8 * a} />
        <Tag x={side > 0 ? cx + bw * 0.9 + 14 * s : cx - bw * 0.9 - 14 * s} y={y(price)} text={`${text} ${fmt(price)}`} colour={colour} s={s} op={a} anchor={side > 0 ? 'start' : 'end'} />
      </g>
    );
  };
  const tk = timer ? clamp01((t - cue(timer[0])) / Math.max(0.5, cue(timer[1]) - cue(timer[0]))) : 0;
  const ta = typeAt !== undefined ? appear(t, cue(typeAt), 0.4) : 0;
  const da = downAt !== undefined && down ? appear(t, cue(downAt), 0.5) : 0;
  return (
    <svg width={layout.W} height={layout.H} style={{ position: 'absolute', inset: 0 }}>
      <Axis ax={ax} />
      {/* timer */}
      <g transform={`translate(${plot.x + 20 * s} ${plot.y + 10 * s})`}>
        <text x={0} y={20 * s} fill={C.muted} fontFamily={sans} fontWeight={700} fontSize={22 * s}>{period.toUpperCase()}</text>
        <rect x={0} y={34 * s} width={220 * s} height={12 * s} rx={6 * s} fill="#2a2a2a" />
        <rect x={0} y={34 * s} width={220 * s * (clock ? (clock.from + tk * (clock.to - clock.from)) / clock.total : tk)} height={12 * s} rx={6 * s} fill={C.gold} />
        {clock && (() => {
          const [hh, mm] = clock.start.split(':').map(Number);
          const m = hh * 60 + mm + Math.floor((clock.from + tk * (clock.to - clock.from)) * 60) / 60;
          const txt = `${Math.floor(m / 60)}:${String(Math.floor(m % 60)).padStart(2, '0')}`;
          return <text x={240 * s} y={47 * s} fill={C.cream} fontFamily={sans} fontWeight={800} fontSize={30 * s}>{txt}</text>;
        })()}
      </g>
      {closedAt !== undefined && (
        <g opacity={appear(t, cue(closedAt), 0.3)} transform={`translate(${cx} ${plot.y + plot.h - 30 * s}) rotate(-6)`}>
          <rect x={-100 * s} y={-34 * s} width={200 * s} height={56 * s} rx={10 * s} fill="none" stroke={C.gold} strokeWidth={4 * s} />
          <text x={0} y={8 * s} fill={C.gold} fontFamily={sans} fontWeight={900} fontSize={32 * s} textAnchor="middle" letterSpacing={4 * s}>CLOSED</text>
        </g>
      )}
      {/* the travelled range so far */}
      {started && keys.length > 0 && bodyK === 0 && !live && (
        <line x1={cx} x2={cx} y1={y(sHi)} y2={y(sLo)} stroke={C.cream} strokeWidth={3 * s} opacity={0.3} />
      )}
      {/* Live: the candle so far, from the open to the current price, with wicks to the high and low so far. */}
      {live && started && keys.length > 0 && bodyK === 0 && (() => {
        // The candle so far opens at the candle's open; `live: {hi, lo}` carries the extremes from earlier scenes.
        const seen = typeof live === 'object' ? live : { hi: o, lo: o };
        return <CandleShape x={cx} w={bw} y={y} o={o} h={Math.max(sHi, p, seen.hi, o)} l={Math.min(sLo, p, seen.lo, o)} c={p} s={s} />;
      })()}
      {(bodyK > 0 || wickK > 0) && <CandleShape x={cx} w={bw} y={y} o={o} h={h} l={l} c={c} s={s} body={bodyK} wicks={wickK} />}
      {label(o, 'Open', marks.open, C.cream, -1)}
      {label(h, 'High', marks.high, C.emeraldBright)}
      {label(l, 'Low', marks.low, C.copper)}
      {label(c, 'Close', marks.close, C.gold, -1)}
      {started && keys.length > 0 && bodyK === 0 && <circle cx={cx} cy={y(p)} r={13 * s} fill={C.gold} stroke="#101010" strokeWidth={3 * s} />}
      {started && keys.length > 0 && bodyK === 0 && <text x={cx + 26 * s} y={y(p) + 9 * s} fill={C.gold} fontFamily={serif} fontWeight={700} fontSize={32 * s}>{fmt(points ? Math.round(p * 4) / 4 : p)}</text>}
      {bodyK > 0.5 && wickK === 0 && <Tag x={cx + bw * 0.9 + 14 * s} y={(y(o) + y(c)) / 2 + 60 * s} text="Body: open to close" colour={C.cream} s={s} op={appear(t, cue(bodyAt) + 0.5)} />}
      {wickK > 0.5 && <Tag x={cx - bw * 0.9 - 14 * s} y={(y(h) + y(Math.max(o, c))) / 2 - 40 * s} text="Wick" colour={C.cream} s={s} op={appear(t, cue(wicksAt) + 0.4)} anchor="end" />}
      {wickK > 0.5 && <Tag x={cx - bw * 0.9 - 14 * s} y={(y(l) + y(Math.min(o, c))) / 2 + 40 * s} text="Wick" colour={C.cream} s={s} op={appear(t, cue(wicksAt) + 0.4)} anchor="end" />}
      {ta > 0 && (
        <g opacity={ta}>
          <text x={cx} y={y(h) - 70 * s} fill={C.emeraldBright} fontFamily={sans} fontWeight={800} fontSize={30 * s} textAnchor="middle">↑ Up candle</text>
          <text x={cx} y={y(h) - 36 * s} fill={C.muted} fontFamily={sans} fontWeight={600} fontSize={22 * s} textAnchor="middle">close above open · hollow</text>
        </g>
      )}
      {da > 0 && down && (() => {
        const dx = plot.x + plot.w * 0.74;
        return (
          <g opacity={da}>
            <CandleShape x={dx} w={bw} y={y} o={down[0]} h={down[1]} l={down[2]} c={down[3]} s={s} />
            <text x={dx} y={y(down[1]) - 70 * s} fill={C.copper} fontFamily={sans} fontWeight={800} fontSize={30 * s} textAnchor="middle">↓ Down candle</text>
            <text x={dx} y={y(down[1]) - 36 * s} fill={C.muted} fontFamily={sans} fontWeight={600} fontSize={22 * s} textAnchor="middle">close below open · solid</text>
          </g>
        );
      })()}
    </svg>
  );
};

/** Short candles that combine into one longer candle. `glow` highlights the candle that sets the
 *  open, high, low or close on cue; at `mergeAt` they slide together into one candle. */
export const CandleMerge: React.FC<{
  candles: { time: string; o: number; h: number; l: number; c: number }[]; lo?: number; hi?: number; at?: Cue;
  glow?: { open?: Cue; high?: Cue; low?: Cue; close?: Cue }; mergeAt?: Cue; label?: string; mergedLabel?: string; points?: boolean; names?: { text: string; at?: Cue }[];
}> = ({ candles, lo: lo0, hi: hi0, at, glow = {}, mergeAt, label = '15-minute candles', mergedLabel = '1-hour candle', points, names }) => {
  const t = useT();
  const cue = useCue();
  const H = Math.max(...candles.map(k => k.h)), L = Math.min(...candles.map(k => k.l));
  const O = candles[0].o, Cl = candles[candles.length - 1].c;
  const ax = useAxis(lo0 ?? L - 0.4, hi0 ?? H + 0.4, points);
  const { s, plot, y, layout, fmt } = ax;
  const v = layout.vertical;
  const n = candles.length;
  const slot = plot.w * 0.62 / n, bw = Math.min((v ? 90 : 80) * s, slot * 0.55);
  const x0 = plot.x + plot.w * 0.08;
  const mk = mergeAt !== undefined ? easeInOut((t - cue(mergeAt)) / 1.2) : 0;
  const mx = plot.x + plot.w * 0.42;
  const iH = candles.findIndex(k => k.h === H), iL = candles.findIndex(k => k.l === L);
  const g = (k?: Cue) => (k !== undefined && t >= cue(k));
  const tags: React.ReactNode[] = [];
  const tag = (when: Cue | undefined, price: number, text: string, colour: string, i: number, side: 1 | -1) => {
    if (!g(when) || mk > 0.2) return;
    const x = x0 + (i + 0.5) * slot;
    tags.push(<Tag key={text} x={side > 0 ? plot.x + plot.w * 0.7 : plot.x + plot.w * 0.7} y={y(price)} text={`${text} ${fmt(price)}`} colour={colour} s={s} op={appear(t, cue(when), 0.4) * (1 - mk * 4)} />);
    tags.push(<line key={text + 'l'} x1={x} x2={plot.x + plot.w * 0.7} y1={y(price)} y2={y(price)} stroke={colour} strokeWidth={2.5 * s} strokeDasharray={`${6 * s} ${6 * s}`} opacity={0.8 * appear(t, cue(when), 0.4) * (1 - mk * 4)} />);
  };
  tag(glow.open, O, 'Open', C.cream, 0, 1);
  tag(glow.high, H, 'High', C.emeraldBright, iH, 1);
  tag(glow.low, L, 'Low', C.copper, iL, 1);
  tag(glow.close, Cl, 'Close', C.gold, n - 1, 1);
  const glowOf = (i: number) => {
    const last = [['open', 0, C.cream], ['high', iH, C.emeraldBright], ['low', iL, C.copper], ['close', n - 1, C.gold]]
      .filter(([k, j]) => j === i && g((glow as any)[k as string])).map(([k, , col]) => [cue((glow as any)[k as string]), col] as [number, string]).sort((a, b) => b[0] - a[0])[0];
    return last ? last[1] : null;
  };
  return (
    <svg width={layout.W} height={layout.H} style={{ position: 'absolute', inset: 0 }}>
      <Axis ax={ax} />
      <text x={plot.x + 20 * s} y={plot.y + 30 * s} fill={C.muted} fontFamily={sans} fontWeight={700} fontSize={24 * s}>{(mk < 0.5 ? label : mergedLabel).toUpperCase()}</text>
      {candles.map((k, i) => {
        const x = lerp(x0 + (i + 0.5) * slot, mx, mk);
        const a = appear(t, cue(at, 0.2) + i * 0.4, 0.4) * (1 - mk);
        return (
          <g key={i}>
            <CandleShape x={x} w={bw} y={y} o={k.o} h={k.h} l={k.l} c={k.c} s={s} op={a} glow={glowOf(i)} />
            <text x={x} y={plot.y + plot.h + 34 * s} fill={C.faint} fontFamily={sans} fontSize={22 * s} textAnchor="middle" opacity={a}>{k.time}</text>
            {/* Optional names above each candle (e.g. "Momentum"), revealed on cue. */}
            {names?.[i] && <text x={x} y={y(k.h) - 30 * s} fill={C.cream} fontFamily={sans} fontWeight={800} fontSize={30 * s} textAnchor="middle" opacity={a * appear(t, cue(names[i].at, 0.6))}>{names[i].text}</text>}
          </g>
        );
      })}
      {mk > 0 && (
        <g opacity={mk}>
          <CandleShape x={mx} w={bw * 1.6} y={y} o={O} h={H} l={L} c={Cl} s={s} />
          <text x={mx} y={plot.y + plot.h + 34 * s} fill={C.cream} fontFamily={sans} fontWeight={700} fontSize={24 * s} textAnchor="middle">{candles[0].time}–{candles[n - 1].time.replace(/:\d\d$/, ':59')}</text>
          {[[O, 'Open', C.cream], [H, 'High', C.emeraldBright], [L, 'Low', C.copper], [Cl, 'Close', C.gold]].map(([p, txt, col], j) => (
            // Open and close on the left of the candle, high and low on the right, so tags never collide.
            <Tag key={j} x={txt === 'Open' || txt === 'Close' ? mx - bw * 1.3 - 14 * s : mx + bw * 1.3 + 14 * s} anchor={txt === 'Open' || txt === 'Close' ? 'end' : 'start'} y={y(p as number)} text={`${txt} ${fmt(p as number)}`} colour={col as string} s={s} op={appear(t, cue(mergeAt) + 0.8 + j * 0.2)} />
          ))}
        </g>
      )}
      {tags}
    </svg>
  );
};
