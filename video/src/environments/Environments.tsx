// Reusable backgrounds, drawn as layered SVG at 1920x1080. `cam` (-1..1) moves the layers at
// different speeds for a gentle parallax; a vertical frame shows the centre of the same scene.
// The floor line for characters is FLOOR (y in pixels).
import React from 'react';
import { C } from '../brand/theme.ts';

export const FLOOR = 1010;
const W = 1920, H = 1080;
type EnvProps = { cam?: number; children?: React.ReactNode; chart?: React.ReactNode };

const Layer: React.FC<{ k: number; cam: number; children: React.ReactNode }> = ({ k, cam, children }) => (
  <g transform={`translate(${-cam * k * 60} 0)`}>{children}</g>
);

// A short, fixed candle series for screens in the background (decoration, clearly not data).
const DECOR = [[0, 6, 3], [5, 9, 1], [8, 13, 4], [11, 6, 2], [6, 2, 3], [3, 9, 2], [9, 14, 1], [14, 18, 3], [18, 15, 2], [15, 21, 2], [21, 26, 3], [26, 22, 2]];
export const ScreenCandles: React.FC<{ x: number; y: number; w: number; h: number }> = ({ x, y, w, h }) => {
  const step = w / (DECOR.length + 1), sc = h / 32;
  return <g>{DECOR.map(([o, c, wk], i) => {
    const up = c >= o, cx = x + step * (i + 1), top = y + h - Math.max(o, c) * sc - 10, bot = y + h - Math.min(o, c) * sc - 10;
    const col = up ? C.emeraldBright : C.copper;
    return <g key={i}><line x1={cx} x2={cx} y1={top - wk * sc * 1.5} y2={bot + wk * sc} stroke={col} strokeWidth={2.4} />
      <rect x={cx - step * 0.26} y={top} width={step * 0.52} height={Math.max(3, bot - top)} fill={up ? 'none' : col} stroke={col} strokeWidth={2.4} /></g>;
  })}</g>;
};

/** The academy studio: Charlie's and Ricky's set. A chart screen on the left. */
export const Studio: React.FC<EnvProps> = ({ cam = 0, children, chart }) => (
  <svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%" preserveAspectRatio="xMidYMid slice" style={{ position: 'absolute', inset: 0 }}>
    <defs>
      <linearGradient id="st-wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1a1f1d" /><stop offset="1" stopColor="#121514" /></linearGradient>
      <radialGradient id="st-spot" cx="0.62" cy="0.5" r="0.55"><stop offset="0" stopColor="#2b3b35" stopOpacity="0.9" /><stop offset="1" stopColor="#2b3b35" stopOpacity="0" /></radialGradient>
      <linearGradient id="st-floor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#202624" /><stop offset="1" stopColor="#161a19" /></linearGradient>
      <linearGradient id="st-glow" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={C.emeraldBright} stopOpacity="0.18" /><stop offset="1" stopColor={C.emeraldBright} stopOpacity="0" /></linearGradient>
    </defs>
    <rect width={W} height={H} fill="url(#st-wall)" />
    <Layer k={0.3} cam={cam}>
      {Array.from({ length: 12 }, (_, i) => <rect key={i} x={i * 180 - 60} y={0} width={2} height={830} fill="#ffffff" opacity={0.03} />)}
      <rect x={-100} y={150} width={W + 200} height={6} fill={C.emerald} opacity={0.9} />
      <text x={1640} y={130} fill={C.cream} opacity={0.32} fontFamily="Inter" fontWeight={600} fontSize={22} letterSpacing={5} textAnchor="middle">PROSPERITY MARKET ACADEMY</text>
    </Layer>
    <rect width={W} height={H} fill="url(#st-spot)" />
    <Layer k={0.55} cam={cam}>
      {/* wall screen */}
      <rect x={150} y={230} width={760} height={460} rx={18} fill="#0b0e0d" stroke="#2c3431" strokeWidth={6} />
      <rect x={170} y={250} width={720} height={420} rx={10} fill="#0f1a16" />
      {chart ?? <>
        {[0, 1, 2, 3].map(i => <line key={i} x1={190} x2={870} y1={300 + i * 90} y2={300 + i * 90} stroke={C.cream} opacity={0.06} />)}
        <ScreenCandles x={190} y={270} w={680} h={380} />
      </>}
      <rect x={150} y={690} width={760} height={60} fill="url(#st-glow)" />
    </Layer>
    {/* floor */}
    <rect x={0} y={830} width={W} height={H - 830} fill="url(#st-floor)" />
    <rect x={0} y={828} width={W} height={3} fill="#2f3835" />
    <Layer k={0.8} cam={cam}>
      {/* low cabinet and plant on the right */}
      <rect x={1600} y={720} width={300} height={110} rx={8} fill="#2a2420" />
      <rect x={1600} y={720} width={300} height={10} fill="#3a322c" />
      <path d="M1700 720 L1690 650 L1750 650 L1740 720 Z" fill="#3b3f3d" />
      {[[-40, -40, -30], [-10, -70, -8], [24, -50, 20], [44, -20, 40], [-30, -10, -50], [8, -95, 4]].map(([dx, dy, r], i) =>
        <ellipse key={i} cx={1720 + dx} cy={650 + dy} rx={16} ry={44} transform={`rotate(${r} ${1720 + dx} ${650 + dy + 30})`} fill={i % 2 ? '#3f6b4f' : '#4f7d5c'} />)}
    </Layer>
    {children}
  </svg>
);

/** Nikki's home desk: warm interior, a window at dusk, a laptop and a lamp. */
export const HomeDesk: React.FC<EnvProps> = ({ cam = 0, children }) => (
  <svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%" preserveAspectRatio="xMidYMid slice" style={{ position: 'absolute', inset: 0 }}>
    <defs>
      <linearGradient id="hd-wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#4a4038" /><stop offset="1" stopColor="#3a322c" /></linearGradient>
      <linearGradient id="hd-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#33475a" /><stop offset="0.65" stopColor="#8a6a63" /><stop offset="1" stopColor="#d08f62" /></linearGradient>
      <radialGradient id="hd-lamp" cx="0.5" cy="0.2" r="0.6"><stop offset="0" stopColor="#ffd9a0" stopOpacity="0.55" /><stop offset="1" stopColor="#ffd9a0" stopOpacity="0" /></radialGradient>
    </defs>
    <rect width={W} height={H} fill="url(#hd-wall)" />
    <Layer k={0.15} cam={cam}>
      <rect x={1080} y={150} width={620} height={520} fill="url(#hd-sky)" />
      {[[1080, 560, 70, 110], [1150, 520, 60, 150], [1210, 590, 90, 80], [1300, 500, 50, 170], [1350, 560, 100, 110], [1450, 530, 60, 140], [1510, 580, 80, 90], [1590, 540, 110, 130]].map(([x, y, w, h], i) =>
        <g key={i}><rect x={x} y={y} width={w} height={h} fill="#2d3640" />{Array.from({ length: Math.floor(h / 30) }, (_, j) => <rect key={j} x={x + 12} y={y + 14 + j * 30} width={8} height={10} fill="#f4c983" opacity={(i + j) % 3 ? 0.15 : 0.6} />)}</g>)}
    </Layer>
    <Layer k={0.3} cam={cam}>
      <rect x={1060} y={130} width={660} height={560} fill="none" stroke="#e9e2d2" strokeWidth={22} />
      <rect x={1380} y={140} width={10} height={540} fill="#e9e2d2" />
      <rect x={1040} y={680} width={700} height={22} fill="#d8cfbf" />
      <path d="M1000 110 L1060 110 L1070 720 L990 720 Z" fill="#6d5a4a" opacity={0.9} />
      {/* shelf with books */}
      <rect x={180} y={300} width={460} height={16} fill="#2b231d" />
      {[[200, 70, '#5a6b5e'], [232, 84, '#8a5a44'], [262, 64, '#c9b48a'], [290, 90, '#3f4f63'], [330, 76, '#7a4a3a'], [364, 60, '#5d6b4a']].map(([x, h, c], i) =>
        <rect key={i} x={x as number} y={300 - (h as number)} width={26} height={h as number} fill={c as string} />)}
      <path d="M520 300 L512 248 L560 248 L552 300 Z" fill="#c4693f" />
      <ellipse cx={536} cy={236} rx={30} ry={20} fill="#4f7d5c" />
    </Layer>
    {/* desk */}
    <rect x={0} y={860} width={W} height={H - 860} fill="#2c241f" />
    <Layer k={0.85} cam={cam}>
      <rect x={60} y={720} width={860} height={26} rx={6} fill="#7a5a42" />
      <rect x={90} y={746} width={24} height={200} fill="#5a4231" /><rect x={866} y={746} width={24} height={200} fill="#5a4231" />
      <path d="M380 720 L420 590 L700 590 L660 720 Z" fill="#1f2326" />
      <path d="M392 712 L428 600 L690 600 L654 712 Z" fill="#183a2f" />
      <path d="M440 690 L500 650 L560 670 L640 620" stroke={C.gold} strokeWidth={5} fill="none" strokeLinecap="round" />
      <rect x={340} y={712} width={380} height={12} rx={4} fill="#2b3034" />
      <rect x={760} y={680} width={44} height={44} rx={8} fill="#e9e2d2" /><path d="M804 690 q 18 4 0 22" stroke="#e9e2d2" strokeWidth={6} fill="none" />
      <path d="M140 720 L180 560 L196 560 L160 720 Z" fill="#2b2b2b" />
      <path d="M150 560 L240 560 L220 500 L170 500 Z" fill="#d4af37" />
      <ellipse cx={195} cy={600} rx={260} ry={200} fill="url(#hd-lamp)" />
    </Layer>
    {children}
  </svg>
);

/** A main street for stories: shop fronts (made-up names), trees and a pavement. */
export const MainStreet: React.FC<EnvProps> = ({ cam = 0, children }) => (
  <svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%" preserveAspectRatio="xMidYMid slice" style={{ position: 'absolute', inset: 0 }}>
    <defs>
      <linearGradient id="ms-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#c9d8d4" /><stop offset="1" stopColor="#efe6d6" /></linearGradient>
    </defs>
    <rect width={W} height={H} fill="url(#ms-sky)" />
    <Layer k={0.1} cam={cam}>
      {[[0, 330, 180], [170, 260, 140], [300, 300, 200], [520, 220, 150], [680, 290, 180], [880, 240, 160], [1060, 310, 200], [1280, 250, 150], [1440, 300, 220], [1680, 230, 260]].map(([x, y, w], i) =>
        <rect key={i} x={x} y={y} width={w} height={600} fill="#a9bbb7" opacity={0.7} />)}
    </Layer>
    <Layer k={0.35} cam={cam}>
      {/* shop fronts */}
      {[
        { x: 60, w: 560, wall: '#d8cbb6', awn: C.copper, name: 'Maple Street Bakery' },
        { x: 660, w: 520, wall: '#bfcac2', awn: '#2f6b5a', name: 'Corner Grocer' },
        { x: 1220, w: 640, wall: '#d6c3a8', awn: '#33465c', name: 'Northwind Bikes' },
      ].map((s, i) => (
        <g key={i}>
          <rect x={s.x} y={300} width={s.w} height={560} fill={s.wall} />
          <rect x={s.x} y={300} width={s.w} height={24} fill="#000" opacity={0.08} />
          {[0, 1, 2].map(j => <rect key={j} x={s.x + 40 + j * (s.w - 80) / 3} y={350} width={(s.w - 80) / 3 - 30} height={110} rx={4} fill="#6f8481" opacity={0.6} />)}
          <rect x={s.x + 30} y={520} width={s.w - 60} height={60} fill="#2b2b2b" opacity={0.85} />
          <text x={s.x + s.w / 2} y={560} fill={C.cream} fontFamily="Playfair Display" fontWeight={700} fontSize={30} textAnchor="middle">{s.name}</text>
          <path d={`M${s.x + 20} 590 L${s.x + s.w - 20} 590 L${s.x + s.w - 40} 650 L${s.x + 40} 650 Z`} fill={s.awn} />
          {Array.from({ length: Math.floor((s.w - 60) / 60) }, (_, j) => <rect key={j} x={s.x + 40 + j * 60} y={590} width={30} height={60} fill="#fff" opacity={0.12} />)}
          <rect x={s.x + 60} y={660} width={s.w * 0.45} height={200} fill="#5d6f6c" opacity={0.55} />
          <rect x={s.x + s.w * 0.6} y={660} width={110} height={200} fill="#3a322c" />
        </g>
      ))}
    </Layer>
    <rect x={0} y={860} width={W} height={60} fill="#b7aa96" />
    <rect x={0} y={860} width={W} height={6} fill="#9f927e" />
    <rect x={0} y={920} width={W} height={H - 920} fill="#c9bea9" />
    <Layer k={0.7} cam={cam}>
      {[640, 1200].map((x, i) => <g key={i}>
        <rect x={x - 8} y={420} width={16} height={470} fill="#5a4636" />
        <circle cx={x} cy={360} r={92} fill={i % 2 ? '#6f8f6a' : '#5f8060'} /><circle cx={x - 62} cy={400} r={58} fill="#6a8a64" /><circle cx={x + 62} cy={392} r={64} fill="#56785a" />
      </g>)}
      <g><rect x={1886} y={520} width={10} height={380} fill="#2b2b2b" /><rect x={1862} y={500} width={58} height={30} rx={8} fill="#2b2b2b" /><rect x={1872} y={530} width={38} height={22} fill="#f4d58a" opacity={0.8} /></g>
    </Layer>
    {children}
  </svg>
);

export const ENVIRONMENTS = { studio: Studio, home: HomeDesk, street: MainStreet } as const;
export type EnvName = keyof typeof ENVIRONMENTS;
