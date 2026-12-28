import React from 'react';
import { Img, staticFile } from 'remotion';
import { C, serif, sans } from '../../brand/theme.ts';
import { useScene, useT, useCue } from '../../engine/context.tsx';
import { appear, runs, lerp, easeInOut } from '../../engine/anim.ts';
import type { Cue } from '../../engine/timeline.ts';

export const Rich: React.FC<{ text: string; colour?: string; bold?: string }> = ({ text, colour = C.cream, bold = C.gold }) => (
  <>{runs(text).map((r, i) => <span key={i} style={{ color: r.b ? bold : colour, fontWeight: r.b ? 800 : undefined }}>{r.s}</span>)}</>
);

const ICONS: Record<string, string> = {
  up: 'M6 26 L16 14 L22 20 L34 8 M26 8 H34 V16',
  down: 'M6 10 L16 22 L22 16 L34 28 M26 28 H34 V20',
  candle: 'M20 4 V12 M20 30 V36 M13 12 H27 V30 H13 Z',
  layers: 'M20 6 L36 14 L20 22 L4 14 Z M4 21 L20 29 L36 21 M4 28 L20 36 L36 28',
  practice: 'M8 30 L28 10 L32 14 L12 34 L7 35 Z M24 14 L28 18',
  check: 'M8 21 L16 29 L32 11',
  shield: 'M20 4 L34 9 V19 C34 28 27 34 20 37 C13 34 6 28 6 19 V9 Z',
  clock: 'M20 4 A16 16 0 1 0 20.01 4 M20 11 V21 L27 25',
};

/** A titled list whose items appear as the narrator reaches them. */
export const Bullets: React.FC<{ title?: string; items: { text: string; icon?: string; at?: Cue }[]; footnote?: { text: string; at?: Cue } }> = ({ title, items, footnote }) => {
  const { layout } = useScene();
  const t = useT();
  const cue = useCue();
  const st = layout.stage, s = layout.s;
  return (
    <div style={{ position: 'absolute', left: st.x, top: st.y, width: st.w, height: st.h, background: C.panel, borderRadius: 22, border: `1px solid ${C.panelEdge}`, padding: `${56 * s}px ${72 * s}px`, boxSizing: 'border-box' }}>
      {title && <div style={{ fontFamily: serif, fontWeight: 700, fontSize: 58 * s, color: C.cream, marginBottom: 36 * s, opacity: appear(t, 0.1) }}>{title}</div>}
      {items.map((it, i) => {
        const a = appear(t, cue(it.at, 0.4 + i * 0.5), 0.5);
        return (
          <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 30 * s, marginBottom: (layout.vertical ? 30 : 26) * s, opacity: a, transform: `translateX(${(1 - a) * -30}px)` }}>
            <svg width={64 * s} height={64 * s} viewBox="0 0 40 40" style={{ flex: 'none' }}>
              <circle cx={20} cy={20} r={19} fill={C.emerald} />
              <path d={ICONS[it.icon ?? 'check'] ?? ICONS.check} transform="translate(8 8) scale(0.6)" fill="none" stroke={C.gold} strokeWidth={3.4} strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <div style={{ fontFamily: sans, fontSize: 40 * s, fontWeight: 500, lineHeight: 1.25 }}><Rich text={it.text} /></div>
          </div>
        );
      })}
      {footnote && <div style={{ marginTop: 30 * s, fontFamily: sans, fontSize: 26 * s, color: C.muted, opacity: appear(t, cue(footnote.at, 1)) }}>{footnote.text}</div>}
    </div>
  );
};

/** A large statement or key term, for concept and presentation videos. */
export const TitleCard: React.FC<{ eyebrow?: string; text: string; sub?: string; at?: Cue }> = ({ eyebrow, text, sub, at }) => {
  const { layout } = useScene();
  const t = useT();
  const cue = useCue();
  const a = appear(t, cue(at, 0.2), 0.6), s = layout.s, st = layout.stage;
  return (
    <div style={{ position: 'absolute', left: st.x, top: st.y, width: st.w, height: st.h, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', textAlign: 'center', opacity: a }}>
      {eyebrow && <div style={{ fontFamily: sans, fontWeight: 700, letterSpacing: '0.2em', fontSize: 26 * s, color: C.gold, marginBottom: 24 }}>{eyebrow.toUpperCase()}</div>}
      <div style={{ fontFamily: serif, fontWeight: 700, fontSize: 88 * s, color: C.cream, lineHeight: 1.12, maxWidth: st.w * 0.9, transform: `translateY(${(1 - a) * 20}px)` }}><Rich text={text} /></div>
      {sub && <div style={{ fontFamily: sans, fontSize: 36 * s, color: C.muted, marginTop: 30, maxWidth: st.w * 0.8 }}><Rich text={sub} colour={C.muted} /></div>}
    </div>
  );
};

/** A captured screen from the academy (scripts/capture.mjs), with a slow zoom towards a point of
 *  interest and highlight boxes that appear on cue. Coordinates are fractions of the image. */
export const Screenshot: React.FC<{ src: string; label?: string; zoom?: { to: number; x: number; y: number; at?: Cue; dur?: number }; highlights?: { x: number; y: number; w: number; h: number; at?: Cue; text?: string }[] }> = ({ src, label, zoom, highlights = [] }) => {
  const { layout } = useScene();
  const t = useT();
  const cue = useCue();
  const st = layout.stage, s = layout.s;
  const z0 = cue(zoom?.at, 0.3), zk = zoom ? easeInOut((t - z0) / (zoom.dur ?? 3)) : 0;
  const scale = lerp(1, zoom?.to ?? 1, zk), ox = (zoom?.x ?? 0.5) * 100, oy = (zoom?.y ?? 0.5) * 100;
  return (
    <div style={{ position: 'absolute', left: st.x, top: st.y, width: st.w, height: st.h, borderRadius: 22, overflow: 'hidden', border: `2px solid ${C.panelEdge}`, background: C.panel }}>
      <div style={{ position: 'absolute', inset: 0, transform: `scale(${scale})`, transformOrigin: `${ox}% ${oy}%` }}>
        <Img src={staticFile(src)} style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
        {highlights.map((h, i) => {
          const a = appear(t, cue(h.at, 1 + i));
          return (
            <div key={i} style={{ position: 'absolute', left: `${h.x * 100}%`, top: `${h.y * 100}%`, width: `${h.w * 100}%`, height: `${h.h * 100}%`, border: `4px solid ${C.gold}`, borderRadius: 12, opacity: a, boxShadow: `0 0 0 9999px rgba(16,16,16,${0.45 * a})` }}>
              {h.text && <div style={{ position: 'absolute', top: '100%', left: 0, marginTop: 12, background: C.black, color: C.gold, fontFamily: sans, fontWeight: 700, fontSize: 28 * s, padding: '8px 16px', borderRadius: 10, whiteSpace: 'nowrap' }}>{h.text}</div>}
            </div>
          );
        })}
      </div>
      {label && <div style={{ position: 'absolute', right: 20, bottom: 16, background: 'rgba(16,16,16,.85)', color: C.cream, fontFamily: sans, fontWeight: 700, fontSize: 22 * s, padding: '6px 14px', borderRadius: 8 }}>{label}</div>}
    </div>
  );
};
