import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from 'remotion';
import { C, serif, sans, TAGLINE } from './theme.ts';
import { appear, pop, clamp01, runs } from '../engine/anim.ts';
import type { Layout } from '../engine/context.tsx';
import type { VideoConfig } from '../engine/timeline.ts';

/** The academy mark from the website: an emerald tile with four rising gold candles.
 *  `grow` (0 to 1) raises the candles one after another. */
export const Logo: React.FC<{ size: number; grow?: number; ring?: boolean }> = ({ size, grow = 1, ring }) => {
  const bars = [[8, 17, 25, 19, 4], [14, 13, 22, 15, 5], [20, 9, 18, 11, 5], [26, 5, 14, 7, 5]];
  return (
    <svg width={size} height={size} viewBox="0 0 32 32">
      <rect x={ring ? 0.6 : 0} y={ring ? 0.6 : 0} width={ring ? 30.8 : 32} height={ring ? 30.8 : 32} rx={7} fill={C.emerald} stroke={ring ? C.gold : "none"} strokeWidth={1.2} />
      {bars.map(([x, y1, y2, by, bh], i) => {
        const k = clamp01(grow * 4 - i);
        return (
          <g key={i} fill={C.gold} stroke={C.gold} strokeWidth={1.4} opacity={k} transform={`translate(0 ${(1 - k) * 4})`}>
            <path d={`M${x} ${y1}v${y2 - y1}`} />
            <rect x={x - 1.5} y={by} width={3} height={bh - 1} />
          </g>
        );
      })}
    </svg>
  );
};

export const Intro: React.FC<{ cfg: VideoConfig; layout: Layout }> = ({ cfg, layout }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = f / fps, v = layout.vertical, s = layout.s;
  const quick = v ? 0.55 : 1;
  const out = 1 - appear(t, (v ? 1.6 : 3.0) - 0.35, 0.35);
  return (
    <AbsoluteFill style={{ background: `radial-gradient(ellipse at 50% 40%, rgba(0,92,69,0.55), ${C.black} 62%)`, opacity: out, alignItems: 'center', justifyContent: 'center', textAlign: 'center' }}>
      <div style={{ transform: `scale(${0.7 + 0.3 * pop(t, 0, 0.5 * quick)})` }}><Logo size={(v ? 150 : 130)} grow={clamp01(t / (0.9 * quick))} /></div>
      <div style={{ fontFamily: sans, fontWeight: 700, letterSpacing: '0.32em', fontSize: 24 * s, color: C.gold, marginTop: 28, opacity: appear(t, 0.3 * quick) }}>PROSPERITY MARKET ACADEMY</div>
      <div style={{ fontFamily: sans, fontWeight: 600, fontSize: 28 * s, color: C.muted, marginTop: v ? 70 : 54, opacity: appear(t, 0.8 * quick) }}>{[cfg.course, cfg.module].filter(Boolean).join('  ·  ')}</div>
      <div style={{ fontFamily: serif, fontWeight: 700, fontSize: (v ? 84 : 92), lineHeight: 1.1, color: C.cream, marginTop: 16, maxWidth: v ? 920 : 1500, opacity: appear(t, 0.9 * quick), transform: `translateY(${(1 - appear(t, 0.9 * quick, 0.6)) * 24}px)` }}>{cfg.title}</div>
      <div style={{ position: 'absolute', bottom: v ? 260 : 56, fontFamily: sans, fontSize: 22 * s, color: C.faint, opacity: appear(t, 1.1 * quick) }}>Education only. Not financial advice.</div>
    </AbsoluteFill>
  );
};

export const Outro: React.FC<{ cfg: VideoConfig; layout: Layout }> = ({ cfg, layout }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = f / fps, v = layout.vertical, s = layout.s;
  return (
    <AbsoluteFill style={{ background: C.emerald, alignItems: 'center', justifyContent: 'center', textAlign: 'center', opacity: appear(t, 0, 0.4) }}>
      <div style={{ transform: `scale(${pop(t, 0.1, 0.5)})` }}><Logo size={v ? 170 : 150} ring /></div>
      <div style={{ fontFamily: serif, fontWeight: 700, fontSize: v ? 76 : 80, color: C.white, marginTop: 34, opacity: appear(t, 0.35) }}>Prosperity Market Academy</div>
      <div style={{ display: 'flex', gap: 26 * s, marginTop: 26, flexWrap: 'wrap', justifyContent: 'center' }}>
        {TAGLINE.map((w, i) => <span key={w} style={{ fontFamily: sans, fontWeight: 800, letterSpacing: '0.08em', fontSize: 44 * s, color: C.gold, opacity: appear(t, 0.8 + i * 0.3), transform: `translateY(${(1 - appear(t, 0.8 + i * 0.3)) * 14}px)` }}>{w}</span>)}
      </div>
      {cfg.module && <div style={{ fontFamily: sans, fontSize: 28 * s, color: 'rgba(255,255,255,0.78)', marginTop: 54, opacity: appear(t, 2.2) }}>Practise this in {cfg.module.replace(/^Module (\d+) · /, 'Module $1: ')}</div>}
    </AbsoluteFill>
  );
};

/** The scene's headline, bold parts in gold. Several headlines can follow each other on cue. */
export const OnScreenText: React.FC<{ items: { text: string; at: number }[]; t: number; layout: Layout; boxed?: boolean }> = ({ items, t, layout, boxed }) => {
  const s = layout.s, h = layout.header;
  const cur = [...items].reverse().find(i => t >= i.at);
  if (!cur) return null;
  const idx = items.indexOf(cur);
  const a = appear(t, cur.at, 0.45);
  return (
    <div key={idx} style={{ position: 'absolute', left: h.x, top: h.y, width: h.w, height: h.h, display: 'flex', alignItems: layout.vertical ? 'flex-end' : 'center', opacity: a, transform: `translateX(${(1 - a) * -24}px)` }}>
      <div style={{ fontFamily: sans, fontWeight: 600, fontSize: (layout.vertical ? 58 : 50) * s, lineHeight: 1.18, color: C.cream, borderLeft: `${8 * s}px solid ${C.gold}`, paddingLeft: 26 * s, ...(boxed ? { background: 'rgba(16,16,16,0.85)', padding: `${14 * s}px ${28 * s}px ${14 * s}px ${26 * s}px`, borderRadius: `0 ${14 * s}px ${14 * s}px 0` } : {}) }}>
        {runs(cur.text).map((r, i) => <span key={i} style={{ color: r.b ? C.gold : C.cream, fontWeight: r.b ? 800 : 600 }}>{r.s}</span>)}
      </div>
    </div>
  );
};

/** "Synthetic: made-up prices" (or "Illustrative") on every scene that shows data. */
export const DataBadge: React.FC<{ text: string; layout: Layout; op: number }> = ({ text, layout, op }) => {
  const st = layout.stage, s = layout.s;
  return (
    <div style={{ position: 'absolute', ...(layout.vertical ? { left: 154, top: 194 } : { right: layout.W - (st.x + st.w) + 26 * s, top: st.y + 18 * s }), opacity: op, fontFamily: sans, fontWeight: 700, fontSize: 20 * s, letterSpacing: '0.06em', color: C.gold, background: 'rgba(16,16,16,0.88)', border: `1.5px solid rgba(212,175,55,0.5)`, borderRadius: 999, padding: `${6 * s}px ${16 * s}px` }}>
      {text.toUpperCase()}
    </div>
  );
};

/** Burned-in captions: two lines at most, the word being spoken in gold. */
export const BurnedCaptions: React.FC<{ cues: { text: string; s: number; e: number; words: { w: string; s: number; e: number }[] }[]; t: number; layout: Layout }> = ({ cues, t, layout }) => {
  const cur = cues.find(c => t >= c.s && t <= c.e + 0.25);
  if (!cur) return null;
  const s = layout.s, b = layout.captions;
  return (
    <div style={{ position: 'absolute', left: b.x, top: b.y, width: b.w, height: b.h, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ background: 'rgba(16,16,16,0.86)', borderRadius: 16, padding: `${14 * s}px ${26 * s}px`, maxWidth: b.w, textAlign: 'center', fontFamily: sans, fontWeight: 700, fontSize: (layout.vertical ? 50 : 40) * s, lineHeight: 1.3, color: C.cream }}>
        {cur.words.map((w, i) => <span key={i} style={{ color: layout.vertical && t >= w.s && t < w.e + 0.08 ? C.gold : C.cream }}>{w.w}{i < cur.words.length - 1 ? ' ' : ''}</span>)}
      </div>
    </div>
  );
};

/** Small brand mark in the corner of every scene, and a progress bar on vertical video. */
export const Chrome: React.FC<{ layout: Layout; progress: number; title: string }> = ({ layout, progress, title }) => (
  <>
    {layout.vertical ? (
      <>
        <div style={{ position: 'absolute', left: 70, top: 120, display: 'flex', alignItems: 'center', gap: 20 }}>
          <Logo size={64} />
          <div style={{ fontFamily: serif, fontWeight: 700, fontSize: 40, color: C.cream, lineHeight: 1.1 }}>{title}</div>
        </div>
        <div style={{ position: 'absolute', left: 0, top: 0, height: 10, width: `${progress * 100}%`, background: C.gold }} />
      </>
    ) : (
      <div style={{ position: 'absolute', right: 110, bottom: 28, display: 'flex', alignItems: 'center', gap: 12, opacity: 0.75 }}>
        <Logo size={30} />
        <span style={{ fontFamily: sans, fontWeight: 700, fontSize: 18, letterSpacing: '0.2em', color: C.muted }}>PROSPERITY MARKET ACADEMY</span>
      </div>
    )}
  </>
);
