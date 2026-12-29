// Demo: a screen demonstration of one of the academy's own activities, built from real captures
// (scripts/capture.mjs --plan). The activity sits in a browser-style window; a cursor glides to each
// control and clicks on cue, the page scrolls to keep the cursor in view, and the screen changes to
// the capture taken after the click. Positions are in the capture's CSS pixels, with separate values
// for the phone-width captures used in vertical video.
import React from 'react';
import { Img, staticFile } from 'remotion';
import { C, sans } from '../../brand/theme.ts';
import { useScene, useT, useCue } from '../../engine/context.tsx';
import { appear, clamp01, easeInOut, lerp } from '../../engine/anim.ts';
import type { Cue } from '../../engine/timeline.ts';

type Frame = { src: string; at?: Cue; w: number; h: number; vw: number; vh: number };
type Point = { x: number; y: number; vx: number; vy: number; at: Cue; click?: boolean };
type Box = { x: number; y: number; w: number; h: number; vx?: number; vy?: number; vw?: number; vh?: number; at?: Cue; until?: Cue; text?: string };

export const Demo: React.FC<{ frames: Frame[]; cursor?: Point[]; highlights?: Box[]; title?: string; start?: number; vstart?: number }> = ({ frames, cursor = [], highlights = [], title, start = 0, vstart = 0 }) => {
  const { layout } = useScene();
  const t = useT();
  const cue = useCue();
  const st = layout.stage, s = layout.s, v = layout.vertical;
  const bar = 54 * s;
  const iw = v ? frames[0].vw : frames[0].w;
  // The page is shown about 1.25x (landscape) or 1.8x (vertical) its CSS size, and never wider than the stage.
  const winW = Math.min(st.w, iw * (v ? 1.79 : 1.25) + 4), k = (winW - 4) / iw;
  const winX = st.x + (st.w - winW) / 2, viewH = st.h - bar, viewCss = viewH / k;
  // Which capture is on screen: the last whose cue has passed, cross-fading in over a quarter second.
  const times = frames.map((f, i) => (i === 0 ? -1e9 : cue(f.at)));
  let cur = 0;
  times.forEach((tm, i) => { if (t >= tm) cur = i; });
  const fade = cur > 0 ? clamp01((t - times[cur]) / 0.25) : 1;
  const hOf = (i: number) => (v ? frames[i].vh : frames[i].h);
  // Cursor path: it arrives at each point just before its cue, then clicks.
  const pts = cursor.map(p => ({ x: v ? p.vx : p.x, y: v ? p.vy : p.y, t: cue(p.at), click: p.click !== false }));
  const pan0 = v ? vstart : start;
  const panFor = (y: number) => Math.max(0, Math.min(Math.max(...frames.map((_, i) => hOf(i))) - viewCss, y - viewCss * 0.45));
  let cx = pts.length ? pts[0].x + 160 : 0, cy = pts.length ? pts[0].y + 220 : 0, pan = pan0;
  for (const p of pts) {
    const m = easeInOut((t - (p.t - 1.0)) / 0.85);
    cx = lerp(cx, p.x, m); cy = lerp(cy, p.y, m);
    pan = lerp(pan, panFor(p.y), easeInOut((t - (p.t - 1.3)) / 0.9));
  }
  const showCursor = pts.length ? appear(t, pts[0].t - 1.4, 0.3) : 0;
  const lastClick = [...pts].reverse().find(p => p.click && t >= p.t);
  const ring = lastClick ? clamp01((t - lastClick.t) / 0.45) : 1;
  const press = lastClick && t - lastClick.t < 0.18 ? 0.86 : 1;
  const sx = (x: number) => winX + 2 + x * k, sy = (y: number) => st.y + bar + (y - pan) * k;
  return (
    <div style={{ position: 'absolute', inset: 0 }}>
      <div style={{ position: 'absolute', left: winX, top: st.y, width: winW, height: st.h, borderRadius: 18, overflow: 'hidden', background: '#ffffff', border: `2px solid ${C.panelEdge}`, boxShadow: '0 30px 80px rgba(0,0,0,.45)' }}>
        <div style={{ height: bar, background: '#1b1b1b', display: 'flex', alignItems: 'center', gap: 10 * s, padding: `0 ${18 * s}px` }}>
          {['#d9734e', '#d4af37', '#2bb88a'].map(c => <span key={c} style={{ width: 14 * s, height: 14 * s, borderRadius: '50%', background: c, opacity: 0.85 }} />)}
          <span style={{ marginLeft: 14 * s, flex: 1, background: '#2a2a2a', borderRadius: 8, color: C.muted, fontFamily: sans, fontSize: 20 * s, padding: `${6 * s}px ${14 * s}px`, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{title ?? 'Prosperity Market Academy'}</span>
        </div>
        <div style={{ position: 'absolute', left: 2, top: bar, width: winW - 4, height: viewH, overflow: 'hidden' }}>
          {[cur - 1, cur].filter(i => i >= 0).map(i => (
            <Img key={i} src={staticFile(v ? frames[i].src.replace(/\.png$/, '-v.png') : frames[i].src)}
              style={{ position: 'absolute', left: 0, top: -pan * k, width: winW - 4, opacity: i === cur ? fade : 1 }} />
          ))}
        </div>
      </div>
      {highlights.map((h, i) => {
        const a = appear(t, cue(h.at, 0.5)) * (h.until !== undefined ? 1 - appear(t, cue(h.until), 0.3) : 1);
        if (a <= 0) return null;
        const [x, y, w, hh] = v ? [h.vx ?? h.x, h.vy ?? h.y, h.vw ?? h.w, h.vh ?? h.h] : [h.x, h.y, h.w, h.h];
        const top = Math.max(st.y + bar, sy(y)), bottom = Math.min(st.y + st.h, sy(y + hh));
        return (
          <div key={i} style={{ position: 'absolute', left: sx(x), top, width: w * k, height: Math.max(0, bottom - top), border: `4px solid ${C.gold}`, borderRadius: 12, opacity: a, boxShadow: `0 0 0 4px rgba(212,175,55,.25)` }}>
            {h.text && <div style={{ position: 'absolute', bottom: '100%', left: 0, marginBottom: 10, background: C.black, color: C.gold, fontFamily: sans, fontWeight: 700, fontSize: 26 * s, padding: '6px 14px', borderRadius: 10, whiteSpace: 'nowrap' }}>{h.text}</div>}
          </div>);
      })}
      {showCursor > 0 && (
        <svg width={layout.W} height={layout.H} style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
          {lastClick && ring < 1 && <circle cx={sx(lastClick.x)} cy={sy(lastClick.y)} r={(14 + 40 * ring) * s} fill="none" stroke={C.gold} strokeWidth={4 * s} opacity={1 - ring} />}
          <g transform={`translate(${sx(cx)} ${sy(cy)}) scale(${s * 1.5 * press})`} opacity={showCursor}>
            <path d="M0 0 L0 26 L7 20 L12 31 L17 29 L12 18 L21 18 Z" fill="#111" stroke="#fff" strokeWidth={2} strokeLinejoin="round" />
          </g>
        </svg>
      )}
    </div>
  );
};
