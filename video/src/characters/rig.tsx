// The character rig: one set of drawing and movement rules shared by every character, so each
// looks the same in every video. A character is a spec (cast.ts) plus a state: pose, expression,
// mouth shape, head turn, gaze, blink and breathing. Everything is plain SVG, drawn in "body
// units": the feet are at (0, 0) and the top of the head is about 990 units up.
import React from 'react';

// ---------------------------------------------------------------- types

export type HairStyle = 'crop' | 'waveBob' | 'sidePart' | 'curlyBun' | 'shortWavy' | 'longStraight';
export type TopStyle = 'quarterZip' | 'blazer' | 'cardigan' | 'sweater' | 'shirt';
export type Viseme = 'A' | 'B' | 'C' | 'D' | 'E' | 'F' | 'G' | 'H' | 'X';
export type HandShape = 'relaxed' | 'open' | 'point' | 'hold';

export interface CharacterSpec {
  id: string;
  name: string;
  role: string;
  series?: string;
  skin: string; skinShade: string; lip: string; blush?: number;
  iris: string;
  hair: { style: HairStyle; color: string; shade: string; highlight?: string };
  brow: string;
  beard?: string;
  glasses?: string;
  earrings?: string;
  top: { style: TopStyle; color: string; shade: string; inner?: string; innerShade?: string; trim?: string };
  trousers: string; trousersShade: string;
  shoes: string;
  build: { shoulders: number; hips: number; headW: number; jaw: number; height: number };
}

/** us and fs shorten the upper arm and forearm when they point towards the camera (1 = full length). */
export interface ArmState { x: number; y: number; hand: HandShape; rot: number; us?: number; fs?: number }
export interface Face {
  browL: number; browR: number; tiltL: number; tiltR: number;
  lid: number; lower: number; curve: number; tilt: number;
}
export interface RigState {
  armL: ArmState; armR: ArmState; // L and R are screen sides
  face: Face;
  mouth: Viseme;
  turn: number;          // -1 (facing screen-left) .. 1 (facing screen-right)
  gaze: [number, number];
  blink: number;         // 0 open .. 1 closed
  breath: number;        // -1 .. 1
  sway: number;          // degrees
  bob: number;           // degrees of head nod while talking
  prop?: 'tablet' | 'phone' | null;
}

// ---------------------------------------------------------------- geometry

const SHOULDER_Y = -790;
const UPPER = 226;
const FORE = 212;
const HEAD_Y = -908;

/** Two-bone IK: the elbow sits on the lower, outer side, as a relaxed arm would. */
function solveArm(sx: number, sy: number, tx: number, ty: number, side: number, us = 1, fs = 1) {
  const UPPER_ = UPPER * us, FORE_ = FORE * fs;
  let dx = tx - sx, dy = ty - sy;
  let d = Math.hypot(dx, dy);
  const max = UPPER_ + FORE_ - 1;
  if (d > max) { dx *= max / d; dy *= max / d; d = max; }
  const min = Math.abs(UPPER_ - FORE_) + 1;
  if (d < min) { dx *= min / d; dy *= min / d; d = min; }
  const a = Math.atan2(dy, dx);
  const b = Math.acos(Math.max(-1, Math.min(1, (UPPER_ * UPPER_ + d * d - FORE_ * FORE_) / (2 * UPPER_ * d))));
  const cands = [a + b, a - b].map(ang => ({ x: sx + UPPER_ * Math.cos(ang), y: sy + UPPER_ * Math.sin(ang) }));
  const score = (p: { x: number; y: number }) => p.y + 0.35 * side * p.x;
  const elbow = score(cands[0]) >= score(cands[1]) ? cands[0] : cands[1];
  return { elbow, wrist: { x: sx + dx, y: sy + dy } };
}

/** A tapered limb: a quadrilateral capped with two circles (no outline, so they merge). */
const Limb: React.FC<{ a: { x: number; y: number }; b: { x: number; y: number }; r1: number; r2: number; fill: string; edge?: string; capA?: boolean }> = ({ a, b, r1, r2, fill, edge, capA = true }) => {
  const ang = Math.atan2(b.y - a.y, b.x - a.x);
  const nx = -Math.sin(ang), ny = Math.cos(ang);
  const body = (e: number) => <><path d={`M${a.x + nx * (r1 + e)},${a.y + ny * (r1 + e)} L${b.x + nx * (r2 + e)},${b.y + ny * (r2 + e)} L${b.x - nx * (r2 + e)},${b.y - ny * (r2 + e)} L${a.x - nx * (r1 + e)},${a.y - ny * (r1 + e)} Z`} />{(capA || e === 0) && <circle cx={a.x} cy={a.y} r={r1 + e} />}<circle cx={b.x} cy={b.y} r={r2 + e} /></>;
  return <>{edge && <g fill={edge}>{body(2.6)}</g>}<g fill={fill}>{body(0)}</g></>;
};

// ---------------------------------------------------------------- hands

/** Hands are drawn with the fingers pointing along +y, then rotated into place. */
const Hand: React.FC<{ shape: HandShape; skin: string; shade: string; thumb: number }> = ({ shape, skin, shade, thumb }) => {
  const t = thumb; // -1 or 1: which side the thumb is on
  if (shape === 'point') {
    return (
      <g fill={skin}>
        <rect x={-17} y={-2} width={34} height={36} rx={14} />
        <rect x={-6 + t * 6} y={20} width={11} height={48} rx={5.5} />
        <ellipse cx={t * 17} cy={14} rx={7} ry={13} transform={`rotate(${-t * 25} ${t * 17} 14)`} />
        <path d={`M${-12 - t * 2} 30 Q 0 36 ${12 - t * 2} 30`} stroke={shade} strokeWidth={2.2} fill="none" strokeLinecap="round" />
      </g>
    );
  }
  if (shape === 'open') {
    return (
      <g fill={skin}>
        <path d="M-18 0 L18 0 L21 34 C21 44 14 48 0 48 C-14 48 -21 44 -21 34 Z" />
        {[-14, -5, 4, 13].map((x, i) => <rect key={i} x={x - 4.2} y={36} width={8.4} height={[30, 36, 35, 28][i]} rx={4.2} transform={`rotate(${(x) * -0.6} ${x} 40)`} />)}
        <ellipse cx={t * 24} cy={20} rx={7} ry={17} transform={`rotate(${-t * 42} ${t * 24} 20)`} />
        <path d="M-10 26 Q 0 31 10 24" stroke={shade} strokeWidth={2} fill="none" strokeLinecap="round" opacity={0.7} />
      </g>
    );
  }
  if (shape === 'hold') {
    return (
      <g fill={skin}>
        <path d="M-18 0 L18 0 L20 30 C20 42 12 48 0 48 C-12 48 -20 42 -20 30 Z" />
        <ellipse cx={t * 17} cy={18} rx={7} ry={14} transform={`rotate(${-t * 30} ${t * 17} 18)`} />
        {[16, 26, 36].map(y => <path key={y} d={`M-15 ${y} Q 0 ${y + 4} 15 ${y}`} stroke={shade} strokeWidth={2} fill="none" strokeLinecap="round" opacity={0.6} />)}
      </g>
    );
  }
  // relaxed
  return (
    <g fill={skin}>
      <path d="M-17 0 L17 0 L19 36 C19 50 10 56 0 56 C-10 56 -19 50 -19 36 Z" />
      <ellipse cx={t * 16} cy={20} rx={6.5} ry={15} transform={`rotate(${-t * 12} ${t * 16} 20)`} />
      <path d="M-11 44 Q 0 48 11 44" stroke={shade} strokeWidth={2} fill="none" strokeLinecap="round" opacity={0.55} />
    </g>
  );
};

// ---------------------------------------------------------------- head parts

const headPath = (w: number, jaw: number) => {
  const W = 61 * w, J = jaw;
  return `M0 -82 C${36 * w} -82 ${W} -58 ${W} -12 C${W} ${20} ${52 * w * J} ${48} ${36 * w * J} 64 C${24 * w * J} 75 ${12 * J} 80 0 80 ` +
    `C${-12 * J} 80 ${-24 * w * J} 75 ${-36 * w * J} 64 C${-52 * w * J} 48 ${-W} 20 ${-W} -12 C${-W} -58 ${-36 * w} -82 0 -82 Z`;
};

function hairPaths(style: HairStyle, w: number): { back?: string; front: string; extra?: (c: CharacterSpec) => React.ReactNode } {
  const W = 61 * w;
  switch (style) {
    case 'crop':
      return { front: `M${-W - 1} -14 C${-W - 3} -62 ${-38 * w} -91 0 -92 C${38 * w} -91 ${W + 3} -62 ${W + 1} -14 C${W - 4} -40 ${W - 12} -54 ${38 * w} -61 C${18 * w} -67 ${-18 * w} -67 ${-38 * w} -61 C${-W + 12} -54 ${-W + 4} -40 ${-W - 1} -14 Z` };
    case 'sidePart':
      return {
        front: `M${-W - 2} -14 C${-W - 6} -74 ${-34 * w} -100 6 -99 C${46 * w} -98 ${W + 6} -70 ${W + 1} -14 C${W - 3} -34 ${W - 8} -46 ${46 * w} -52 C${30 * w} -62 ${14 * w} -64 ${-6 * w} -60 C${-12 * w} -52 ${-30 * w} -52 ${-42 * w} -50 C${-W + 8} -46 ${-W + 2} -34 ${-W - 2} -14 Z`,
        extra: c => <g stroke={c.hair.highlight} strokeWidth={2.4} fill="none" strokeLinecap="round" opacity={0.75}>
          <path d={`M${-18 * w} -90 Q ${-38 * w} -80 ${-50 * w} -54`} /><path d={`M${8 * w} -94 Q ${36 * w} -86 ${52 * w} -58`} /><path d={`M${-4 * w} -96 Q ${-4 * w} -78 ${-6 * w} -62`} /><path d={`M${20 * w} -90 Q ${34 * w} -76 ${40 * w} -56`} />
        </g>,
      };
    case 'waveBob':
      return {
        back: `M${-W - 9} -40 C${-W - 16} -104 ${W + 16} -104 ${W + 10} -40 C${W + 20} 16 ${W + 22} 86 ${W + 30} 132 Q ${W + 18} 150 ${W + 2} 138 Q ${W - 10} 150 ${W - 26} 136 L${-W + 26} 136 Q ${-W + 10} 150 ${-W - 2} 138 Q ${-W - 18} 150 ${-W - 30} 132 C${-W - 22} 86 ${-W - 20} 16 ${-W - 9} -40 Z`,
        front: `M18 -86 C-30 -88 ${-W - 6} -62 ${-W - 6} -12 C${-W - 6} 22 ${-W - 2} 52 ${-W + 4} 74 L${-W + 12} 72 C${-W + 6} 30 ${-W + 14} -18 -22 -42 C0 -56 12 -62 18 -86 Z ` +
          `M18 -86 C${52 * w} -84 ${W + 7} -58 ${W + 5} -12 C${W + 5} 22 ${W + 1} 52 ${W - 5} 74 L${W - 12} 72 C${W - 6} 30 ${W - 10} -20 ${40 * w} -46 C${30 * w} -60 24 -68 18 -86 Z`,
      };
    case 'curlyBun':
      return {
        back: `M-30 -104 a36 36 0 1 0 72 0 a36 36 0 1 0 -72 0 Z`,
        front: `M${-W - 2} -14 C${-W - 4} -64 ${-38 * w} -93 0 -94 C${38 * w} -93 ${W + 4} -64 ${W + 2} -14 C${W - 4} -42 ${W - 12} -56 ${36 * w} -63 C${16 * w} -69 ${-16 * w} -69 ${-36 * w} -63 C${-W + 12} -56 ${-W + 4} -42 ${-W - 2} -14 Z`,
        extra: c => <g fill={c.hair.color}>
          {[[-30, -126], [-12, -138], [10, -140], [30, -132], [44, -114], [-38, -106], [42, -94]].map(([x, y], i) => <circle key={i} cx={x + 6} cy={y + 2} r={13} />)}
          {[[-58, -40], [-62, -22], [58, -40], [62, -22], [-44, -66], [44, -66], [-24, -74], [24, -74], [0, -77]].map(([x, y], i) => <circle key={'h' + i} cx={x * w} cy={y} r={9} />)}
          <g fill="none" stroke={c.hair.color} strokeWidth={4.5} strokeLinecap="round">
            <path d={`M${-W + 2} -8 q -8 10 0 20 q 8 10 0 20`} /><path d={`M${W - 2} -8 q 8 10 0 20 q -8 10 0 20`} />
          </g>
          <g fill="none" stroke={c.hair.highlight} strokeWidth={2.2} opacity={0.6} strokeLinecap="round">
            <path d="M-14 -132 q 8 -6 16 0" /><path d="M14 -124 q 8 -6 16 0" /><path d="M-30 -112 q 6 -6 12 0" />
          </g>
        </g>,
      };
    case 'shortWavy':
      return { front: `M${-W - 3} -10 C${-W - 8} -72 ${-30 * w} -102 4 -100 C${44 * w} -100 ${W + 8} -70 ${W + 3} -10 C${W - 2} -40 ${W - 8} -54 ${40 * w} -60 Q ${24 * w} -70 ${10 * w} -62 Q ${-6 * w} -72 ${-22 * w} -62 Q ${-38 * w} -68 ${-48 * w} -56 C${-W + 6} -48 ${-W + 2} -36 ${-W - 3} -10 Z` };
    case 'longStraight':
      return {
        back: `M${-W - 8} -40 C${-W - 14} -104 ${W + 14} -104 ${W + 8} -40 L${W + 16} 200 L${-W - 16} 200 Z`,
        front: `M0 -90 C${-40 * w} -90 ${-W - 6} -64 ${-W - 6} -14 L${-W - 4} 120 L${-W + 12} 120 L${-W + 8} -10 C${-W + 10} -40 ${-30 * w} -60 0 -64 C${30 * w} -60 ${W - 10} -40 ${W - 8} -10 L${W - 12} 120 L${W + 4} 120 L${W + 6} -14 C${W + 6} -64 ${40 * w} -90 0 -90 Z`,
      };
  }
}

/** Mouth shapes follow Rhubarb Lip Sync's set: A closed (M, B, P), B slightly open (K, S, T),
 * C open (EH, AE), D wide (AA), E rounded (AO, ER), F puckered (UW, OW, W), G F and V,
 * H L, X rest. */
const Mouth: React.FC<{ v: Viseme; curve: number; lip: string; uid: string }> = ({ v, curve, lip, uid }) => {
  const cy = -3 * curve;
  const dark = '#3b1c1c', teeth = '#f3efe8', tongue = '#b85c63';
  const line = (wid: number, sw: number) => <path d={`M${-wid} ${cy} Q 0 ${4 * curve + 1} ${wid} ${cy}`} stroke={lip} strokeWidth={sw} fill="none" strokeLinecap="round" />;
  if (v === 'X') return <g>{line(14, 3.6)}<path d={`M-6 ${7 + curve} Q 0 ${9 + curve} 6 ${7 + curve}`} stroke={lip} strokeWidth={2} opacity={0.45} fill="none" strokeLinecap="round" /></g>;
  if (v === 'A') return <g>{line(12.5, 4.8)}<path d={`M-7 ${7} Q 0 ${10} 7 ${7}`} stroke={lip} strokeWidth={2.4} opacity={0.5} fill="none" strokeLinecap="round" /></g>;
  type M = { w: number; h: number; top: number; bot: number; tongue?: number; round?: boolean };
  const shapes: Record<Exclude<Viseme, 'A' | 'X'>, M> = {
    B: { w: 14, h: 7, top: 3.2, bot: 2.4 },
    C: { w: 15, h: 12, top: 4, bot: 0 },
    D: { w: 16, h: 19, top: 4.2, bot: 0, tongue: 5 },
    E: { w: 11, h: 13, top: 3, bot: 0, round: true },
    F: { w: 7, h: 9, top: 0, bot: 0, round: true },
    G: { w: 13, h: 7, top: 5, bot: 0 },
    H: { w: 14, h: 14, top: 4, bot: 0, tongue: 7 },
  };
  const s = shapes[v];
  const d = s.round
    ? `M${-s.w} ${cy + 1} C${-s.w} ${-s.h * 0.7} ${s.w} ${-s.h * 0.7} ${s.w} ${cy + 1} C${s.w} ${s.h} ${-s.w} ${s.h} ${-s.w} ${cy + 1} Z`
    : `M${-s.w} ${cy} C${-s.w / 2} ${-s.h * 0.42} ${s.w / 2} ${-s.h * 0.42} ${s.w} ${cy} C${s.w / 2} ${s.h * 0.95} ${-s.w / 2} ${s.h * 0.95} ${-s.w} ${cy} Z`;
  const id = `m-${uid}-${v}`;
  return (
    <g>
      <defs><clipPath id={id}><path d={d} /></clipPath></defs>
      <path d={d} fill={dark} />
      <g clipPath={`url(#${id})`}>
        {s.top > 0 && <rect x={-20} y={-s.h} width={40} height={s.h * 0.685 + s.top + 1} fill={teeth} />}
        {s.bot > 0 && <rect x={-20} y={s.h * 0.71 - s.bot - 1} width={40} height={10} fill={teeth} />}
        {s.tongue && <ellipse cx={0} cy={s.h * 0.75} rx={s.w * 0.7} ry={s.tongue} fill={tongue} />}
      </g>
      <path d={d} fill="none" stroke={lip} strokeWidth={v === 'F' ? 5 : 3.4} strokeLinejoin="round" />
      {v === 'G' && <path d={`M${-12} ${s.h * 0.5} Q 0 ${s.h * 0.9} 12 ${s.h * 0.5}`} stroke={lip} strokeWidth={4.2} fill="none" strokeLinecap="round" />}
    </g>
  );
};

const Eye: React.FC<{ x: number; side: number; sx: number; f: Face; blink: number; gaze: [number, number]; c: CharacterSpec; uid: string }> = ({ x, side, sx, f, blink, gaze, c, uid }) => {
  const lid = Math.min(1, Math.max(-0.2, f.lid + blink * (1 - f.lid)));
  const shape = 'M-13 0 C-7 -9.5 7 -9.5 13 0 C7 6.5 -7 6.5 -13 0 Z';
  const cu = -9.5 + lid * 16;            // upper lid edge control height
  const cl = 6.5 - f.lower * 7;          // lower lid edge control height
  const id = `e-${uid}-${side}`;
  return (
    <g transform={`translate(${x} -6) scale(${sx * 1.12} 1.12)`}>
      <defs><clipPath id={id}><path d={shape} /></clipPath></defs>
      <path d={shape} fill="#f1ece4" />
      <g clipPath={`url(#${id})`}>
        <circle cx={gaze[0] * 5} cy={gaze[1] * 2.5 - 0.5} r={6.6} fill={c.iris} />
        <circle cx={gaze[0] * 5} cy={gaze[1] * 2.5 - 0.5} r={3.1} fill="#150f0c" />
        <circle cx={gaze[0] * 5 + 2.2} cy={gaze[1] * 2.5 - 2.8} r={1.6} fill="#fff" opacity={0.9} />
        <path d={`M-16 -14 L16 -14 L16 0 L14 0 C7 ${cu} -7 ${cu} -14 0 L-16 0 Z`} fill={c.skin} />
        <path d={`M-16 12 L16 12 L16 0 L14 0 C7 ${cl} -7 ${cl} -14 0 L-16 0 Z`} fill={c.skin} />
      </g>
      <path d={`M-14.5 0.5 C-7 ${cu - 0.6} 7 ${cu - 0.6} 14.5 0.5`} stroke="#1c1411" strokeWidth={2.6} fill="none" strokeLinecap="round" />
    </g>
  );
};

// ---------------------------------------------------------------- torso and clothing

function torsoPath(sh: number, hip: number) {
  return `M${-sh + 14} -806 C${-sh - 2} -800 ${-sh - 6} -780 ${-sh - 4} -752 L${-sh * 0.8} -560 L${-hip} -470 L${hip} -470 L${sh * 0.8} -560 L${sh + 4} -752 C${sh + 6} -780 ${sh + 2} -800 ${sh - 14} -806 L26 -818 L-26 -818 Z`;
}

const Clothing: React.FC<{ c: CharacterSpec }> = ({ c }) => {
  const { top } = c;
  const sh = c.build.shoulders, hip = c.build.hips;
  const shadow = <path d={`M${sh * 0.5} -806 L${sh - 14} -806 C${sh + 2} -800 ${sh + 6} -780 ${sh + 4} -752 L${sh * 0.8} -560 L${hip} -470 L${hip * 0.55} -470 Z`} fill={top.shade} opacity={0.5} />;
  switch (top.style) {
    case 'blazer':
      return <g>
        {shadow}
        <path d={`M-26 -818 L26 -818 L0 -640 Z`} fill={top.inner} />
        <path d={`M-30 -818 L0 -640 L-4 -470 L-${hip} -470 Z`} fill={top.color} opacity={0} />
        <path d={`M-28 -818 L-4 -642 L-40 -700 L-52 -770 Z`} fill={top.shade} />
        <path d={`M28 -818 L4 -642 L40 -700 L52 -770 Z`} fill={top.shade} />
        <path d="M0 -640 L-6 -470 M0 -640 L6 -470" stroke={top.shade} strokeWidth={3} />
        <circle cx={0} cy={-600} r={5.5} fill={top.trim} /><circle cx={0} cy={-548} r={5.5} fill={top.trim} />
        <path d={`M${-sh * 0.72} -560 l40 -4 M${sh * 0.72} -560 l-40 -4`} stroke={top.shade} strokeWidth={3} strokeLinecap="round" />
      </g>;
    case 'quarterZip':
      return <g>
        {shadow}
        <path d="M-16 -818 L-30 -790 L-6 -806 Z M16 -818 L30 -790 L6 -806 Z" fill={top.inner} />
        <path d="M-34 -822 C-34 -842 34 -842 34 -822 L30 -800 C14 -812 -14 -812 -30 -800 Z" fill={top.shade} />
        <path d="M0 -808 L0 -690" stroke={top.trim} strokeWidth={3} />
        <rect x={-4} y={-760} width={8} height={18} rx={3} fill={top.trim} />
        <path d={`M${-hip - 2} -490 L${hip + 2} -490 L${hip} -470 L${-hip} -470 Z`} fill={top.shade} />
      </g>;
    case 'cardigan':
      return <g>
        {shadow}
        <path d="M-30 -818 L30 -818 L0 -650 Z" fill={top.inner} />
        <path d="M-20 -818 L-4 -790 L-26 -796 Z M20 -818 L4 -790 L26 -796 Z" fill={top.innerShade} />
        <path d="M-32 -818 L0 -650 L0 -470 M32 -818 L0 -650" stroke={top.shade} strokeWidth={5} fill="none" />
        {[-620, -580, -540, -500].map(y => <circle key={y} cx={0} cy={y} r={5} fill={top.trim} />)}
        <path d={`M${-hip - 2} -496 L${hip + 2} -496 L${hip} -470 L${-hip} -470 Z`} fill={top.shade} />
      </g>;
    case 'sweater':
      return <g>
        {shadow}
        <path d="M-30 -818 C-30 -800 30 -800 30 -818 L26 -822 C14 -810 -14 -810 -26 -822 Z" fill={top.shade} />
        <path d={`M${-hip - 2} -494 L${hip + 2} -494 L${hip} -470 L${-hip} -470 Z`} fill={top.shade} />
      </g>;
    case 'shirt':
      return <g>
        {shadow}
        <path d="M-18 -818 L-2 -786 L-30 -794 Z M18 -818 L2 -786 L30 -794 Z" fill={top.shade} />
        <path d="M0 -800 L0 -470" stroke={top.shade} strokeWidth={2.5} />
        {[-740, -680, -620, -560].map(y => <circle key={y} cx={6} cy={y} r={3.5} fill={top.shade} />)}
      </g>;
  }
};

// ---------------------------------------------------------------- props

const Tablet: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g transform={`translate(${x} ${y}) rotate(-6)`}>
    <rect x={-92} y={-62} width={184} height={124} rx={12} fill="#1b1d1f" />
    <rect x={-84} y={-54} width={168} height={108} rx={6} fill="#0f2a22" />
    {[[-62, 12, 18], [-40, 0, 22], [-18, -6, 16], [4, -18, 20], [26, -24, 14], [48, -36, 22]].map(([cx, cy, h], i) => (
      <g key={i}><line x1={cx} x2={cx} y1={cy - h / 2 - 6} y2={cy + h / 2 + 6} stroke="#2BB88A" strokeWidth={2} /><rect x={cx - 5} y={cy - h / 2} width={10} height={h} fill={i % 3 === 2 ? '#D9734E' : 'none'} stroke={i % 3 === 2 ? '#D9734E' : '#2BB88A'} strokeWidth={2} /></g>
    ))}
  </g>
);

const Phone: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g transform={`translate(${x} ${y}) rotate(-10)`}>
    <rect x={-24} y={-46} width={48} height={92} rx={9} fill="#1b1d1f" />
    <rect x={-20} y={-40} width={40} height={80} rx={5} fill="#16352b" />
    <path d="M-14 22 L-6 10 L2 14 L14 -8" stroke="#D4AF37" strokeWidth={3} fill="none" strokeLinecap="round" />
  </g>
);

// ---------------------------------------------------------------- the figure

export const Figure: React.FC<{ c: CharacterSpec; s: RigState; uid?: string }> = ({ c, s, uid = c.id }) => {
  const sh = c.build.shoulders, hip = c.build.hips;
  const lift = s.breath * 2.2;
  const shY = SHOULDER_Y - lift;
  const t = s.turn;
  const f = s.face;

  const arms = ([['L', -1, s.armL], ['R', 1, s.armR]] as const).map(([k, side, a]) => {
    const sx = side * (sh - 12);
    const { elbow, wrist } = solveArm(sx, shY + 14, sx + a.x, a.y, side, a.us ?? 1, a.fs ?? 1);
    const fore = Math.atan2(wrist.y - elbow.y, wrist.x - elbow.x) * 180 / Math.PI - 90 + a.rot;
    return { k, side, a, sx, elbow, wrist, fore };
  });
  const sleeve = c.top.style === 'blazer' ? c.top.color : c.top.color;
  const cuff = c.top.style === 'blazer' ? c.top.inner! : c.top.shade;

  const sleeves = (arm: typeof arms[number]) => (
    <g key={'s' + arm.k}>
      <Limb a={{ x: arm.sx, y: shY + 14 }} b={arm.elbow} r1={27} r2={22} fill={sleeve} edge={c.top.shade} capA={false} />
      <Limb a={arm.elbow} b={arm.wrist} r1={22} r2={18} fill={sleeve} edge={c.top.shade} />
      <circle cx={arm.wrist.x} cy={arm.wrist.y} r={18.5} fill={cuff} />
    </g>
  );
  const hand = (arm: typeof arms[number]) => (
    <g key={'h' + arm.k} transform={`translate(${arm.wrist.x} ${arm.wrist.y}) rotate(${arm.fore})`}>
      <Hand shape={arm.a.hand} skin={c.skin} shade={c.skinShade} thumb={-arm.side} />
    </g>
  );

  // Arms that cross in front of the chest are drawn above the torso; others too, which is right
  // for a front view. The arm whose hand is higher is drawn last.
  const order = [...arms].sort((p, q) => q.wrist.y - p.wrist.y);
  const hairs = hairPaths(c.hair.style, c.build.headW);
  const fx = t * 14;
  const eyeSx = (side: number) => 1 - Math.max(0, side * t) * 0.32;
  const browY = (r: number) => -22 - r;

  return (
    <g transform={`scale(${c.build.height})`}>
      {/* shadow on the floor */}
      <ellipse cx={0} cy={0} rx={130} ry={16} fill="#000" opacity={0.22} />
      {/* legs */}
      <path d={`M${-hip} -480 L${hip} -480 L${hip - 8} -46 L16 -46 L6 -380 L-6 -380 L-16 -46 L${-hip + 8} -46 Z`} fill={c.trousers} />
      <path d={`M${hip * 0.35} -480 L${hip} -480 L${hip - 8} -46 L${hip - 26} -46 Z`} fill={c.trousersShade} opacity={0.6} />
      <path d="M-62 -14 C-62 -50 -14 -54 -12 -30 L-12 -2 L-64 -2 Z" fill={c.shoes} />
      <path d="M62 -14 C62 -50 14 -54 12 -30 L12 -2 L64 -2 Z" fill={c.shoes} />
      <g transform={`rotate(${s.sway} 0 -470)`}>
        {/* hair behind the head */}
        <g transform={`translate(${t * 4} ${HEAD_Y - lift}) rotate(${f.tilt + s.bob} 0 70) scale(1.08)`}>
          {hairs.back && <path d={hairs.back} fill={c.hair.color} transform={`translate(${-t * 6} 0)`} />}
        </g>
        {/* neck */}
        <path d={`M-22 ${-850 - lift} L22 ${-850 - lift} L26 -808 L-26 -808 Z`} fill={c.skin} />
        <path d={`M-22 ${-836 - lift} Q 0 ${-822 - lift} 22 ${-836 - lift} L22 ${-850 - lift} L-22 ${-850 - lift} Z`} fill={c.skinShade} opacity={0.6} />
        {/* torso */}
        <path d={torsoPath(sh, hip)} fill={c.top.color} transform={`translate(0 ${-lift * 0.5})`} />
        <g transform={`translate(0 ${-lift * 0.5})`}><Clothing c={c} /></g>
        {/* head */}
        <g transform={`translate(${t * 4} ${HEAD_Y - lift}) rotate(${f.tilt + s.bob} 0 70) scale(1.08)`}>
          <ellipse cx={-61 * c.build.headW + 9 * t + 1} cy={4} rx={9 * (1 - Math.max(0, -t) * 0.8)} ry={16} fill={c.skin} />
          <ellipse cx={61 * c.build.headW + 9 * t - 1} cy={4} rx={9 * (1 - Math.max(0, t) * 0.8)} ry={16} fill={c.skin} />
          {c.earrings && <><circle cx={-60 * c.build.headW + 9 * t} cy={24} r={4.5} fill={c.earrings} /><circle cx={60 * c.build.headW + 9 * t} cy={24} r={4.5} fill={c.earrings} /></>}
          <path d={headPath(c.build.headW * (1 - 0.05 * Math.abs(t)), c.build.jaw)} fill={c.skin} />
          {/* soft shading on the side away from the light */}
          <defs><linearGradient id={`hs-${uid}`} x1="0" x2="1" y1="0" y2="0"><stop offset={0.55 + t * 0.15} stopColor={c.skinShade} stopOpacity={0} /><stop offset={1} stopColor={c.skinShade} stopOpacity={0.75} /></linearGradient></defs>
          <path d={headPath(c.build.headW * (1 - 0.05 * Math.abs(t)), c.build.jaw)} fill={`url(#hs-${uid})`} />
          {c.blush ? <><ellipse cx={-32 + fx} cy={24} rx={13} ry={8} fill="#d9645a" opacity={c.blush + f.lower * 0.06} /><ellipse cx={32 + fx} cy={24} rx={13} ry={8} fill="#d9645a" opacity={c.blush + f.lower * 0.06} /></> : null}
          {c.beard && <g fill={c.beard}>
            <path d={`M${-60 * c.build.headW} 14 C${-60 * c.build.headW} 48 -40 80 0 84 C40 80 ${60 * c.build.headW} 44 ${60 * c.build.headW} 14 L${52 * c.build.headW} 18 C${48 * c.build.headW} 36 ${36} 40 22 40 L-22 40 C-36 40 ${-48 * c.build.headW} 36 ${-52 * c.build.headW} 18 Z`} transform={`translate(${t * 6} 0)`} />
            <path d={`M${-19 + fx} 37 C${-10 + fx} 30 ${10 + fx} 30 ${19 + fx} 37 C${10 + fx} 34 ${-10 + fx} 34 ${-19 + fx} 37 Z`} stroke={c.beard} strokeWidth={5} strokeLinejoin="round" />
          </g>}
          {/* eyes and brows */}
          <Eye x={-23 + fx - Math.max(0, -t) * 4} side={-1} sx={eyeSx(-1)} f={f} blink={s.blink} gaze={s.gaze} c={c} uid={uid} />
          <Eye x={23 + fx + Math.max(0, t) * 4} side={1} sx={eyeSx(1)} f={f} blink={s.blink} gaze={s.gaze} c={c} uid={uid} />
          <path d={`M${-31 + fx} ${browY(f.browL)} Q ${-22 + fx} ${browY(f.browL) - 6} ${-10 + fx} ${browY(f.browL) + f.tiltL}`} stroke={c.brow} strokeWidth={5.6} fill="none" strokeLinecap="round" />
          <path d={`M${31 + fx} ${browY(f.browR)} Q ${22 + fx} ${browY(f.browR) - 6} ${10 + fx} ${browY(f.browR) + f.tiltR}`} stroke={c.brow} strokeWidth={5.6} fill="none" strokeLinecap="round" />
          {/* nose */}
          <path d={`M${2 + t * 20} 0 Q ${7 + t * 24} 14 ${5 + t * 22} 20`} stroke={c.skinShade} strokeWidth={3} fill="none" strokeLinecap="round" opacity={0.8} />
          <path d={`M${-6 + t * 22} 24 Q ${0 + t * 22} 28 ${6 + t * 22} 24`} stroke={c.skinShade} strokeWidth={3} fill="none" strokeLinecap="round" />
          {/* mouth */}
          <g transform={`translate(${t * 16} 46)`}><Mouth v={s.mouth} curve={f.curve} lip={c.lip} uid={uid} /></g>
          {c.glasses && <g stroke={c.glasses} strokeWidth={3.4} fill="rgba(255,255,255,0.07)" transform={`translate(${fx} -5)`}>
            <rect x={-41 - Math.max(0, -t) * 4} y={-12} width={35 * eyeSx(-1)} height={24} rx={8} />
            <rect x={6 + Math.max(0, t) * 4 + 35 * (1 - eyeSx(1))} y={-12} width={35 * eyeSx(1)} height={24} rx={8} />
            <path d="M-6 -3 Q 0 -7 6 -3" fill="none" />
          </g>}
          {/* hair in front */}
          <g transform={`translate(${t * 5} 0)`}>
            <path d={hairs.front} fill={c.hair.color} />
            {hairs.extra?.(c)}
          </g>
        </g>
        {/* arms last, so gestures in front of the body read clearly */}
        {order.map(sleeves)}
        {s.prop === 'tablet' && <Tablet x={(arms[0].wrist.x + arms[1].wrist.x) / 2} y={(arms[0].wrist.y + arms[1].wrist.y) / 2 + 22} />}
        {s.prop === 'phone' && <Phone x={arms[1].wrist.x - 8} y={arms[1].wrist.y - 34} />}
        {order.map(hand)}
      </g>
    </g>
  );
};

export const LIMITS = { SHOULDER_Y, UPPER, FORE, HEAD_Y };
