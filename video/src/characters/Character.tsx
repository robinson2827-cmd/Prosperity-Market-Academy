// Animated character: turns timed tracks (seconds) into a rig state for the current frame.
// Changes ease over about half a second, so gestures never snap, and blinks, breathing and a
// slight sway keep an idle character alive without drawing attention.
import React from 'react';
import { useCurrentFrame, useVideoConfig } from 'remotion';
import { Figure, type ArmState, type Face, type RigState, type Viseme } from './rig.tsx';
import { CAST, POSES, EXPRESSIONS, GAZE } from './cast.ts';
import { rng as mulberry32 } from '../data/rng.ts';

export type Track<T> = Array<[number, T]>;
export interface MouthCue { start: number; end: number; value: Viseme }
export interface CharacterProps {
  who: keyof typeof CAST | string;
  x: number; y: number; scale: number;
  poses?: Track<string>;
  expressions?: Track<string>;
  turns?: Track<number>;
  gaze?: Track<[number, number]>;
  /** Mouth cues from Rhubarb, in seconds from `mouthFrom`. */
  mouth?: MouthCue[];
  mouthFrom?: number;
  /** Seconds this character's local clock is offset (for Sequences). */
  from?: number;
  flip?: boolean;
  blend?: number;
}

const ease = (x: number) => (x <= 0 ? 0 : x >= 1 ? 1 : x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;

function sample<T, V>(track: Track<T> | undefined, t: number, dflt: V, dur: number, mix: (a: T, b: T, k: number) => V): V {
  if (!track || !track.length) return dflt;
  let prev: T = track[0][1], cur: T = track[0][1], start = -1e9;
  for (let i = 0; i < track.length; i++) {
    if (track[i][0] <= t) { prev = i ? track[i - 1][1] : track[i][1]; cur = track[i][1]; start = track[i][0]; }
  }
  // Chain: when a change starts before the last finished, start from where we were.
  const k = ease((t - start) / dur);
  return mix(prev, cur, k);
}

const mixArm = (a: ArmState, b: ArmState, k: number): ArmState => ({
  // A slight lift through the middle of a move makes the hand travel in an arc.
  x: lerp(a.x, b.x, k), y: lerp(a.y, b.y, k) - Math.sin(Math.PI * k) * 40 * Math.min(1, Math.hypot(a.x - b.x, a.y - b.y) / 300),
  hand: k < 0.5 ? a.hand : b.hand, rot: lerp(a.rot, b.rot, k), us: lerp(a.us ?? 1, b.us ?? 1, k), fs: lerp(a.fs ?? 1, b.fs ?? 1, k),
});
const mixFace = (a: Face, b: Face, k: number): Face => {
  const o = {} as Face;
  for (const key of Object.keys(a) as (keyof Face)[]) o[key] = lerp(a[key], b[key], k);
  return o;
};

/** A blink every 2.5 to 5.5 seconds, sometimes doubled, the same on every render. */
function blinkAt(seed: number, t: number) {
  const rnd = mulberry32(seed);
  let at = 0.8 + rnd() * 1.5;
  while (at < t + 1) {
    const d = t - at;
    if (d >= 0 && d < 0.16) return Math.sin((d / 0.16) * Math.PI);
    if (rnd() < 0.18) { const d2 = t - (at + 0.26); if (d2 >= 0 && d2 < 0.14) return Math.sin((d2 / 0.14) * Math.PI); }
    at += 2.5 + rnd() * 3;
  }
  return 0;
}

const OPEN: Record<Viseme, number> = { X: 0, A: 0, B: 0.35, C: 0.7, D: 1, E: 0.7, F: 0.4, G: 0.3, H: 0.7 };

export function rigStateAt(p: CharacterProps, t: number): RigState {
  const c = CAST[p.who];
  const pose = (name: string) => POSES[name] ?? POSES.idle;
  const armL = sample(p.poses, t, pose('idle').armL, 0.55, (a: string, b: string, k) => mixArm(pose(a).armL, pose(b).armL, k));
  const armR = sample(p.poses, t, pose('idle').armR, 0.55, (a: string, b: string, k) => mixArm(pose(a).armR, pose(b).armR, k));
  const prop = (() => { let pr: RigState['prop'] = null; for (const [at, n] of p.poses ?? []) if (at <= t) pr = pose(n).prop ?? null; return pr; })();
  const exprName = (() => { let e = 'neutral'; for (const [at, n] of p.expressions ?? []) if (at <= t) e = n; return e; })();
  const face = sample(p.expressions, t, EXPRESSIONS.neutral, 0.4, (a: string, b: string, k) => mixFace(EXPRESSIONS[a] ?? EXPRESSIONS.neutral, EXPRESSIONS[b] ?? EXPRESSIONS.neutral, k));
  const turn = sample(p.turns, t, 0, 0.5, (a, b, k) => lerp(a, b, k));
  const gaze = p.gaze ? sample(p.gaze, t, [0, 0] as [number, number], 0.25, (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k)] as [number, number]) : GAZE[exprName] ?? [0, 0];

  let mouth: Viseme = 'X';
  let talk = 0;
  const mt = t - (p.mouthFrom ?? 0);
  for (const cue of p.mouth ?? []) {
    if (mt >= cue.start && mt < cue.end) mouth = cue.value;
    if (mt >= cue.start - 0.25 && mt < cue.end + 0.25) talk = Math.max(talk, OPEN[cue.value]);
  }
  const seed = [...c.id].reduce((s, ch) => s * 31 + ch.charCodeAt(0), 7) >>> 0;
  return {
    armL, armR, face, mouth, turn, gaze, prop,
    blink: blinkAt(seed, t),
    breath: Math.sin((t / 3.8) * Math.PI * 2),
    sway: 0.55 * Math.sin((t / 5.3) * Math.PI * 2 + seed % 7),
    bob: talk * 1.1 * Math.sin(t * 7.3),
  };
}

export const Character: React.FC<CharacterProps> = (p) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps - (p.from ?? 0);
  const c = CAST[p.who];
  if (!c) return null;
  const s = rigStateAt(p, t);
  return (
    <g transform={`translate(${p.x} ${p.y}) scale(${p.flip ? -p.scale : p.scale} ${p.scale})`} opacity={p.blend ?? 1}>
      <Figure c={c} s={s} />
    </g>
  );
};

/** A still character for sheets: no clock, fixed pose and face. */
export const StillCharacter: React.FC<{ who: string; pose?: string; expression?: string; mouth?: Viseme; turn?: number; gaze?: [number, number]; blink?: number }> = ({ who, pose = 'idle', expression = 'neutral', mouth = 'X', turn = 0, gaze, blink = 0 }) => {
  const c = CAST[who];
  const ps = POSES[pose] ?? POSES.idle;
  const s: RigState = {
    armL: ps.armL, armR: ps.armR, prop: ps.prop ?? null, face: EXPRESSIONS[expression] ?? EXPRESSIONS.neutral, mouth, turn,
    gaze: gaze ?? GAZE[expression] ?? [0, 0], blink, breath: 0, sway: 0, bob: 0,
  };
  return <Figure c={c} s={s} uid={`${who}-${pose}-${expression}-${mouth}-${turn}`} />;
};
