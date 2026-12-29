// Scenes with characters: a full scene in one of the environments (CharacterScene), and a host
// who stands beside, or sits in a bubble over, any other scene (Host). Mouths follow the
// Rhubarb cues that `npm run narrate` stores for every line a character speaks.
import React from 'react';
import { useCurrentFrame, useVideoConfig } from 'remotion';
import { C, serif, sans } from '../../brand/theme.ts';
import { useScene, useT, useCue } from '../../engine/context.tsx';
import { appear } from '../../engine/anim.ts';
import { LEAD_IN, type Cue, type HostConfig, type SceneTiming } from '../../engine/timeline.ts';
import { Character, type MouthCue, type Track } from '../../characters/Character.tsx';
import { ENVIRONMENTS, FLOOR, type EnvName } from '../../environments/Environments.tsx';

/** The mouth cues that belong to one character: those inside the lines they speak. */
export function mouthFor(timing: SceneTiming | undefined, who: string): MouthCue[] {
  if (!timing?.mouth || !timing.lines) return [];
  const mine = timing.lines.filter(l => l.who === who);
  return (timing.mouth as MouthCue[]).filter(m => {
    const mid = (m.start + m.end) / 2;
    return mine.some(l => mid >= l.s - 0.05 && mid <= l.e + 0.05);
  });
}

type CueTrack<V> = [Cue, V][] | undefined;
function useTracks() {
  const cue = useCue();
  return <V,>(tr: CueTrack<V>, shift = 0): Track<V> | undefined => tr?.map(([c, v]) => [cue(c) + shift, v]);
}

export type CastSpec = {
  who: string; x: number; scale?: number; flip?: boolean;
  /** x on vertical video (default: squeezed toward the centre). */
  vx?: number;
  poses?: [Cue, string][]; expressions?: [Cue, string][]; turns?: [Cue, number][]; gaze?: [Cue, [number, number]][];
  /** When this character walks into frame (default: there from the start). */
  enter?: Cue;
};
type Callout = { text: string; sub?: string; at: Cue; until?: Cue; x: number; y: number; vx?: number; vy?: number; big?: boolean };

/** A scene in one of the environments with one or more characters, and optional floating cards. */
export const CharacterScene: React.FC<{ env: EnvName; cam?: [number, number]; cast: CastSpec[]; callouts?: Callout[] }> = ({ env, cam = [-0.2, 0.2], cast, callouts = [] }) => {
  const { layout, timing, frames } = useScene();
  const t = useT();
  const cue = useCue();
  const tracks = useTracks();
  const Env = ENVIRONMENTS[env];
  const v = layout.vertical;
  // Vertical video shows the middle of the scene, between the headline and the captions.
  const box = v ? { x: 0, y: 470, w: 1080, h: 1080 } : { x: 0, y: 0, w: 1920, h: 1080 };
  const k = frames > 1 ? t / (frames / 30) : 0;
  return (
    <>
      <div style={{ position: 'absolute', left: box.x, top: box.y, width: box.w, height: box.h, overflow: 'hidden' }}>
        <Env cam={cam[0] + (cam[1] - cam[0]) * k}>
          {cast.map(c => {
            const t0 = c.enter !== undefined ? cue(c.enter) : -1;
            const walk = Math.min(1, Math.max(0, (t - t0) / 0.7));
            const x = v ? (c.vx ?? 960 + (c.x - 960) * 0.42) : c.x;
            const dir = x > 960 ? 1 : -1;
            return (
              <Character key={c.who} who={c.who} x={x + (1 - walk) * dir * 260} y={FLOOR + 10} scale={c.scale ?? 0.84} flip={c.flip}
                blend={walk} poses={tracks(c.poses)} expressions={tracks(c.expressions)} turns={tracks(c.turns)} gaze={tracks(c.gaze)}
                mouth={mouthFor(timing, c.who)} mouthFrom={LEAD_IN} />
            );
          })}
        </Env>
      </div>
      {callouts.map((c, i) => {
        const a = appear(t, cue(c.at), 0.4) * (c.until !== undefined ? 1 - appear(t, cue(c.until), 0.3) : 1);
        if (a <= 0) return null;
        const x = v ? (c.vx ?? 540) : c.x, y = v ? (c.vy ?? 560) : c.y;
        return (
          <div key={i} style={{ position: 'absolute', left: x, top: y, transform: `translate(-50%, ${(1 - a) * 18}px)`, opacity: a, background: 'rgba(16,16,16,0.9)', border: `2px solid ${C.gold}`, borderRadius: 18, padding: c.big ? '22px 34px' : '14px 24px', textAlign: 'center', whiteSpace: 'nowrap' }}>
            <div style={{ fontFamily: serif, fontWeight: 700, fontSize: (c.big ? 64 : 40) * layout.s, color: C.cream, lineHeight: 1.1 }}>{c.text}</div>
            {c.sub && <div style={{ fontFamily: sans, fontWeight: 600, fontSize: 24 * layout.s, color: C.gold, marginTop: 6 }}>{c.sub}</div>}
          </div>
        );
      })}
    </>
  );
};

/** Width the side host takes from the stage on landscape video. */
export const HOST_W = 430;

/** A character presenting the scene: half-length at the right (landscape) or in a bubble (vertical).
 *  `start` is the scene's start in seconds on the video's clock, so idle motion runs on without a
 *  jump from one hosted scene to the next. */
export const Host: React.FC<{ host: HostConfig; timing: SceneTiming | undefined; start: number; opacity: number }> = ({ host, timing, start, opacity }) => {
  const { layout } = useScene();
  const tracks = useTracks();
  useCurrentFrame(); useVideoConfig();
  const bubble = layout.vertical || host.style === 'bubble';
  const ch = (
    <Character who={host.who} x={0} y={0} scale={1} from={-start}
      poses={tracks(host.poses, start)} expressions={tracks(host.expressions, start)} turns={tracks(host.turns, start)} gaze={tracks(host.gaze, start)}
      mouth={mouthFor(timing, host.who)} mouthFrom={start + LEAD_IN} />
  );
  if (bubble) {
    // Vertical: below the captions. Landscape: the top-right of the headline row, clear of the stage.
    const d = layout.vertical ? 210 : 150;
    const pos = layout.vertical ? { left: 540 - 105, top: 1680 } : { right: 70, top: 26 };
    return (
      <div style={{ position: 'absolute', ...pos, width: d, height: d, borderRadius: '50%', overflow: 'hidden', opacity, border: `4px solid ${C.gold}`, background: `radial-gradient(circle at 50% 40%, #24443a, ${C.black})`, boxShadow: '0 10px 30px rgba(0,0,0,0.5)' }}>
        <svg width={d} height={d} viewBox="-175 -1125 350 350">{ch}</svg>
      </div>
    );
  }
  // The figure's box reaches left over the stage edge so a gesture toward the graphic isn't clipped.
  const W = HOST_W + 300;
  return (
    <div style={{ position: 'absolute', right: 0, top: 120, width: W, height: 960, opacity, pointerEvents: 'none' }}>
      <div style={{ position: 'absolute', right: 0, top: 0, width: HOST_W + 40, height: 960, background: `radial-gradient(ellipse at 55% 45%, rgba(43,184,138,0.13), transparent 65%)` }} />
      <svg width={W} height={960} viewBox={`${-235 - 300 * (1160 / 960)} -1140 ${W * (1160 / 960)} 1160`}>{ch}</svg>
    </div>
  );
};
