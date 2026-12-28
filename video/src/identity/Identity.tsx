// Phase 2 visual-identity compositions: movement tests, character sheets, mouth chart, cast
// lineup and style sheet. These are for review, not lessons.
import React from 'react';
import { AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame, useVideoConfig, interpolate } from 'remotion';
import { C, serif, sans } from '../brand/theme.ts';
import { Logo } from '../brand/Brand.tsx';
import { Character, StillCharacter, type Track, type MouthCue } from '../characters/Character.tsx';
import { CAST, EXPRESSIONS } from '../characters/cast.ts';
import type { Viseme } from '../characters/rig.tsx';
import { ENVIRONMENTS, FLOOR, type EnvName, Studio } from '../environments/Environments.tsx';
import voices from '../characters/voices.json';

export const LEAD = 0.8, TAIL = 1.4;

export interface LineTiming { who: string; text: string; duration: number; sentences: { s: number; e: number }[]; mouth: MouthCue[] }
type T = number | string; // seconds, or "s2" (start of sentence 2), "e1+0.3" (end of sentence 1, plus 0.3 s)
export interface Choreo { poses: Array<[T, string]>; expressions: Array<[T, string]>; turns?: Array<[T, number]>; gaze?: Array<[T, [number, number]]> }

export const TRAITS: Record<string, string[]> = {
  charlie: ['Analytical', 'Patient', 'Observant', 'Approachable', 'Simplifies complex ideas'],
  molly: ['Confident', 'Relatable', 'Encouraging', 'Financially knowledgeable', 'Practical'],
  ricky: ['Calm', 'Logical', 'Disciplined', 'Thoughtful', 'Occasionally humorous'],
  nikki: ['Curious', 'Ambitious', 'Intelligent', 'Relatable', 'Asks the real questions'],
};

export const CHOREO: Record<string, { env: EnvName; x: number; choreo: Choreo }> = {
  charlie: {
    env: 'studio', x: 1330,
    choreo: {
      poses: [[0, 'idle'], ['s0', 'waveR'], ['e0', 'idle'], ['s1+0.9', 'pointL'], ['s1+4.4', 'explainR'], ['e1-0.2', 'idle']],
      expressions: [[0, 'smile'], ['s1', 'neutral'], ['s1+4.4', 'thinking'], ['s1+5.6', 'smile']],
      turns: [[0, 0], ['s1+0.9', -0.7], ['s1+4.2', 0]],
      gaze: [[0, [0, 0]], ['s1+0.9', [-1, 0]], ['s1+4.2', [0, 0]]],
    },
  },
  molly: {
    env: 'street', x: 1180,
    choreo: {
      poses: [[0, 'idle'], ['s1', 'explainR'], ['s2', 'openPalms'], ['s3', 'presentL'], ['e3', 'idle']],
      expressions: [[0, 'smile'], ['s1', 'neutral'], ['s2', 'smile'], ['s3', 'smile']],
      turns: [[0, 0], ['s3', -0.4], ['e3', 0]],
    },
  },
  ricky: {
    env: 'studio', x: 1330,
    choreo: {
      poses: [[0, 'clasped'], ['s1', 'explainR'], ['s1+2.4', 'openPalms'], ['s2', 'clasped'], ['s3', 'presentL'], ['e3', 'clasped']],
      expressions: [[0, 'neutral'], ['s1', 'thinking'], ['s1+1.6', 'neutral'], ['s3', 'smile']],
      turns: [[0, 0], ['s3', -0.3], ['e3', 0]],
    },
  },
  nikki: {
    env: 'home', x: 1160,
    choreo: {
      poses: [[0, 'holdPhone'], ['s0', 'waveR'], ['e0', 'holdPhone'], ['s2', 'think'], ['s2+1.2', 'openPalms'], ['e2+0.3', 'idle']],
      expressions: [[0, 'smile'], ['s1', 'neutral'], ['s2', 'thinking'], ['s2+1.2', 'curious']],
      turns: [[0, 0], ['s1', -0.25], ['s2', 0.35], ['s2+1.2', 0]],
      gaze: [[0, [0, 0]], ['s1', [-0.3, 0.6]], ['s1+1', [0, 0]], ['s2', [0.7, -0.8]], ['s2+1.2', [0, 0]]],
    },
  },
};

function resolve(t: T, sents: LineTiming['sentences']): number {
  if (typeof t === 'number') return t;
  const m = /^([se])(\d+)([+-][\d.]+)?$/.exec(t);
  if (!m) throw new Error(`Bad time ${t}`);
  const s = sents[Math.min(+m[2], sents.length - 1)];
  return LEAD + (m[1] === 's' ? s.s : s.e) + (m[3] ? +m[3] : 0);
}
const track = <V,>(tr: Array<[T, V]> | undefined, sents: LineTiming['sentences']): Track<V> | undefined => tr?.map(([t, v]) => [resolve(t, sents), v]);

export const Caption: React.FC<{ timing: LineTiming; t: number }> = ({ timing, t }) => {
  const sents = timing.text.match(/[^.!?]+[.!?]+/g)?.map(s => s.trim()) ?? [timing.text];
  const at = t - LEAD;
  const i = timing.sentences.findIndex(s => at >= s.s - 0.1 && at <= s.e + 0.25);
  if (i < 0) return null;
  return (
    <div style={{ position: 'absolute', left: 0, right: 0, bottom: 54, display: 'flex', justifyContent: 'center' }}>
      <div style={{ maxWidth: 1300, background: 'rgba(16,16,16,0.86)', color: C.cream, fontFamily: sans, fontWeight: 600, fontSize: 38, lineHeight: 1.3, padding: '14px 28px', borderRadius: 14, textAlign: 'center' }}>{sents[i]}</div>
    </div>
  );
};

const LowerThird: React.FC<{ who: string; t: number }> = ({ who, t }) => {
  const c = CAST[who];
  const op = interpolate(t, [0.4, 0.8, 3.6, 4.1], [0, 1, 1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const dx = interpolate(t, [0.4, 0.9], [-30, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  return (
    <div style={{ position: 'absolute', left: 70 + dx, top: 70, opacity: op, display: 'flex', gap: 18, alignItems: 'stretch', background: 'rgba(16,16,16,0.82)', padding: '20px 30px 20px 22px', borderRadius: 16 }}>
      <div style={{ width: 6, background: C.gold, borderRadius: 3 }} />
      <div>
        <div style={{ fontFamily: serif, fontWeight: 700, fontSize: 64, color: C.cream, lineHeight: 1 }}>{c.name}</div>
        <div style={{ fontFamily: sans, fontWeight: 600, fontSize: 28, color: C.gold, marginTop: 10 }}>{c.series ?? c.role}</div>
      </div>
    </div>
  );
};

const ReviewBadge: React.FC = () => (
  <div style={{ position: 'absolute', right: 36, top: 32, fontFamily: sans, fontWeight: 700, fontSize: 20, letterSpacing: '0.04em', color: C.gold, background: 'rgba(16,16,16,0.85)', border: '1.5px solid rgba(212,175,55,0.5)', borderRadius: 999, padding: '6px 16px' }}>
    Visual identity test
  </div>
);

export interface MovementProps { who: string; line: string; timing: LineTiming | null }

export const MovementTest: React.FC<MovementProps> = ({ who, line, timing }) => {
  const f = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const t = f / fps;
  if (!timing) return <AbsoluteFill style={{ background: C.black, color: C.cream, fontFamily: sans, fontSize: 40, alignItems: 'center', justifyContent: 'center' }}>Run scripts/voice-lines.mjs first</AbsoluteFill>;
  const { env, x, choreo } = CHOREO[who];
  const Env = ENVIRONMENTS[env];
  const sents = timing.sentences;
  const enter = interpolate(t, [0, 0.6], [0, 1], { extrapolateRight: 'clamp' });
  const out = interpolate(f, [durationInFrames - 12, durationInFrames - 1], [1, 0], { extrapolateLeft: 'clamp' });
  return (
    <AbsoluteFill style={{ background: C.black, opacity: out }}>
      <Env cam={interpolate(f, [0, durationInFrames], [-0.35, 0.35])}>
        <Character who={who} x={x} y={FLOOR + 10 + (1 - enter) * 30} scale={0.84} blend={enter}
          poses={track(choreo.poses, sents)} expressions={track(choreo.expressions, sents)}
          turns={track(choreo.turns, sents)} gaze={track(choreo.gaze, sents)}
          mouth={timing.mouth} mouthFrom={LEAD} />
      </Env>
      <Sequence from={Math.round(LEAD * fps)}><Audio src={staticFile(`cast/${line}.wav`)} /></Sequence>
      <LowerThird who={who} t={t} />
      <Caption timing={timing} t={t} />
      <ReviewBadge />
    </AbsoluteFill>
  );
};

export const loadLine = async (line: string): Promise<LineTiming | null> => {
  try { const r = await fetch(staticFile(`cast/${line}.json`)); return r.ok ? await r.json() : null; } catch { return null; }
};

// ---------------------------------------------------------------- sheets

const HeadCrop: React.FC<{ who: string; w: number; expression?: string; mouth?: Viseme; turn?: number; area?: 'head' | 'mouth' }> = ({ who, w, expression = 'neutral', mouth = 'X', turn = 0, area = 'head' }) => {
  const h = CAST[who].build.height;
  const vb = area === 'head' ? [-130 * h, (-908 - 175) * h, 260 * h, 290 * h] : [-62 * h, (-908 + 0) * h, 124 * h, 112 * h];
  return (
    <svg width={w} height={w * vb[3] / vb[2]} viewBox={vb.join(' ')} style={{ display: 'block' }}>
      <StillCharacter who={who} expression={expression} mouth={mouth} turn={turn} />
    </svg>
  );
};

const BodyCrop: React.FC<{ who: string; pose: string; expression?: string; h: number }> = ({ who, pose, expression = 'neutral', h }) => (
  <svg width={h * 0.88} height={h} viewBox="-480 -1110 960 1130" style={{ display: 'block', margin: `0 ${-h * 0.13}px` }}>
    <StillCharacter who={who} pose={pose} expression={expression} />
  </svg>
);

const label: React.CSSProperties = { fontFamily: sans, fontSize: 19, color: C.muted, textAlign: 'center', marginTop: 6 };
const rowTitle: React.CSSProperties = { fontFamily: sans, fontWeight: 700, fontSize: 21, color: C.gold, margin: '0 0 8px', letterSpacing: '0.02em' };

export const CharacterSheet: React.FC<{ who: string }> = ({ who }) => {
  const c = CAST[who];
  const v = (voices as unknown as Record<string, { use: number; options: { voice: string }[] }>)[who];
  const exprs = Object.keys(EXPRESSIONS);
  const poses = ['idle', 'explainR', 'pointR', 'presentR', 'openPalms', 'think', who === 'nikki' ? 'holdPhone' : 'holdTablet'];
  return (
    <AbsoluteFill style={{ background: C.black, flexDirection: 'row' }}>
      <div style={{ width: 540, flexShrink: 0, position: 'relative', background: 'radial-gradient(circle at 50% 55%, #22302b 0%, #101010 70%)' }}>
        <div style={{ position: 'absolute', left: 56, top: 50 }}>
          <div style={{ fontFamily: serif, fontWeight: 700, fontSize: 76, color: C.cream, lineHeight: 1 }}>{c.name}</div>
          <div style={{ fontFamily: sans, fontWeight: 600, fontSize: 26, color: C.gold, marginTop: 10 }}>{c.series ?? c.role}</div>
          {c.series && <div style={{ fontFamily: sans, fontSize: 21, color: C.muted, marginTop: 6 }}>{c.role}</div>}
        </div>
        <svg width={540} height={700} viewBox="-380 -1060 760 1090" style={{ position: 'absolute', left: 0, top: 230 }}>
          <g><StillCharacter who={who} pose="idle" expression="smile" /></g>
        </svg>
        <div style={{ position: 'absolute', left: 56, bottom: 46, right: 40, fontFamily: sans, fontSize: 20, color: C.cream }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>{(TRAITS[who] ?? []).map(tr => <span key={tr} style={{ border: '1.5px solid rgba(245,240,230,0.25)', borderRadius: 999, padding: '4px 12px' }}>{tr}</span>)}</div>
          {v && <div style={{ color: C.muted, marginTop: 12 }}>Voice: Kokoro {v.options[v.use].voice}</div>}
        </div>
      </div>
      <div style={{ flex: 1, padding: '46px 40px 0 30px', overflow: 'hidden' }}>
        <div style={rowTitle}>Expressions</div>
        <div style={{ display: 'flex', gap: 14 }}>{exprs.map(e => <div key={e}><HeadCrop who={who} w={200} expression={e} mouth={e === 'surprised' ? 'E' : 'X'} /><div style={label}>{e}</div></div>)}</div>
        <div style={{ ...rowTitle, marginTop: 22 }}>Head turns</div>
        <div style={{ display: 'flex', gap: 14 }}>{[-1, -0.5, 0, 0.5, 1].map(tu => <div key={tu}><HeadCrop who={who} w={160} turn={tu} expression="neutral" /></div>)}
          <div style={{ marginLeft: 20, width: 330, fontFamily: sans, fontSize: 19, color: C.muted, alignSelf: 'center' }}>Features shift with the head for a three-quarter turn. Full side and back views aren't built, because no planned scene needs them.</div>
        </div>
        <div style={{ ...rowTitle, marginTop: 22 }}>Poses</div>
        <div style={{ display: 'flex', gap: 4 }}>{poses.map(p => <div key={p}><BodyCrop who={who} pose={p} h={310} /><div style={label}>{p.replace(/R$|L$/, '')}</div></div>)}</div>
      </div>
    </AbsoluteFill>
  );
};

const VISEMES: Array<[Viseme, string]> = [['X', 'Rest'], ['A', 'M, B, P'], ['B', 'K, S, T'], ['C', 'EH, AE'], ['D', 'AA'], ['E', 'AO, ER'], ['F', 'OO, W'], ['G', 'F, V'], ['H', 'L']];
export const MouthChart: React.FC = () => (
  <AbsoluteFill style={{ background: C.black, padding: '50px 70px' }}>
    <div style={{ fontFamily: serif, fontWeight: 700, fontSize: 54, color: C.cream }}>Mouth shapes for lip sync</div>
    <div style={{ fontFamily: sans, fontSize: 22, color: C.muted, margin: '8px 0 26px' }}>Rhubarb Lip Sync picks one of these nine shapes for every moment of a voice line. All characters share the set.</div>
    <div style={{ display: 'grid', gridTemplateColumns: `150px repeat(9, 1fr)`, gap: 12, alignItems: 'center' }}>
      <div />{VISEMES.map(([v, s]) => <div key={v} style={{ fontFamily: sans, textAlign: 'center' }}><div style={{ color: C.gold, fontWeight: 700, fontSize: 26 }}>{v}</div><div style={{ color: C.muted, fontSize: 17 }}>{s}</div></div>)}
      {['charlie', 'molly', 'ricky', 'nikki'].map(who => (
        <React.Fragment key={who}>
          <div style={{ fontFamily: serif, fontWeight: 700, fontSize: 30, color: C.cream }}>{CAST[who].name}</div>
          {VISEMES.map(([v]) => <div key={v} style={{ borderRadius: 12, overflow: 'hidden', background: '#1a1d1c' }}><HeadCrop who={who} w={176} mouth={v} area="mouth" /></div>)}
        </React.Fragment>
      ))}
    </div>
  </AbsoluteFill>
);

export const CastLineup: React.FC = () => {
  const main = [['charlie', 330], ['molly', 760], ['nikki', 1170], ['ricky', 1590]] as const;
  return (
    <AbsoluteFill>
      <Studio cam={0}>
        <rect x={0} y={0} width={1920} height={1080} fill="#101010" opacity={0.35} />
        {main.map(([w, x]) => <g key={w} transform={`translate(${x} 1000) scale(0.86)`}><StillCharacter who={w} expression={w === 'nikki' ? 'curious' : 'smile'} pose={w === 'charlie' ? 'explainR' : w === 'molly' ? 'openPalms' : w === 'ricky' ? 'clasped' : 'holdPhone'} /></g>)}
      </Studio>
      <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: 150, background: 'linear-gradient(transparent, rgba(16,16,16,0.95) 55%)' }} />
      {main.map(([w, x]) => (
        <div key={w} style={{ position: 'absolute', left: x - 200, width: 400, bottom: 26, textAlign: 'center' }}>
          <div style={{ fontFamily: serif, fontWeight: 700, fontSize: 40, color: C.cream }}>{CAST[w].name}</div>
          <div style={{ fontFamily: sans, fontWeight: 600, fontSize: 21, color: C.gold }}>{CAST[w].series ?? 'The everyday learner'}</div>
        </div>
      ))}
      <div style={{ position: 'absolute', left: 50, top: 40, display: 'flex', gap: 14, alignItems: 'center' }}>
        <Logo size={54} /><div style={{ fontFamily: sans, fontWeight: 700, fontSize: 22, letterSpacing: '0.12em', color: C.cream }}>PROSPERITY MARKET ACADEMY</div>
      </div>
    </AbsoluteFill>
  );
};

export const EnvStill: React.FC<{ env: EnvName }> = ({ env }) => {
  const Env = ENVIRONMENTS[env];
  return <AbsoluteFill><Env cam={0} /></AbsoluteFill>;
};

export const StyleSheet: React.FC = () => {
  const sw = [['Black', C.black], ['Panel', '#161616'], ['Emerald', C.emerald], ['Emerald, bright', C.emeraldBright], ['Gold', C.gold], ['Cream', C.cream], ['Copper', C.copper]];
  const candles = [[4.6, 6.8, 4.2, 7.4], [6.8, 5.6, 5.0, 7.2], [5.6, 8.4, 5.3, 9.0], [8.4, 7.6, 7.1, 9.4], [7.6, 10.2, 7.3, 10.6]];
  return (
    <AbsoluteFill style={{ background: C.black, padding: '50px 70px', color: C.cream, fontFamily: sans }}>
      <div style={{ fontFamily: serif, fontWeight: 700, fontSize: 54 }}>Visual style</div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 50, marginTop: 26 }}>
        <div>
          <div style={rowTitle}>Brand colours</div>
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>{sw.map(([n, c]) => <div key={n} style={{ width: 106 }}><div style={{ height: 76, borderRadius: 10, background: c, border: '1px solid rgba(245,240,230,0.15)' }} /><div style={{ fontSize: 16, color: C.muted, marginTop: 6 }}>{n}<br />{c}</div></div>)}</div>
          <div style={{ ...rowTitle, marginTop: 30 }}>Typography</div>
          <div style={{ fontFamily: serif, fontWeight: 700, fontSize: 50, lineHeight: 1.05 }}>Playfair Display for titles</div>
          <div style={{ fontSize: 26, marginTop: 10, color: C.cream }}>Inter for labels, numbers and captions: 5,009.50 · 2R · $87.50</div>
          <div style={{ ...rowTitle, marginTop: 30 }}>Captions and labels</div>
          <div style={{ display: 'inline-block', background: 'rgba(16,16,16,0.86)', border: '1px solid rgba(245,240,230,0.12)', fontWeight: 600, fontSize: 30, padding: '12px 24px', borderRadius: 14 }}>Captions sit low, <span style={{ color: C.gold }}>one sentence</span> at a time.</div>
          <div style={{ display: 'flex', gap: 12, marginTop: 18 }}>
            {[['HH', C.emeraldBright], ['HL', C.emeraldBright], ['LH', C.copper], ['LL', C.copper]].map(([t, c]) => <span key={t} style={{ fontWeight: 700, fontSize: 24, color: C.black, background: c, borderRadius: 8, padding: '4px 12px' }}>{t}</span>)}
            <span style={{ fontWeight: 700, fontSize: 20, color: C.gold, border: '1.5px solid rgba(212,175,55,0.5)', borderRadius: 999, padding: '6px 16px' }}>SYNTHETIC: MADE-UP PRICES</span>
          </div>
        </div>
        <div>
          <div style={rowTitle}>Charts</div>
          <svg width={760} height={430} viewBox="0 0 760 430" style={{ background: '#161616', borderRadius: 16 }}>
            {[0, 1, 2, 3].map(i => <line key={i} x1={30} x2={730} y1={60 + i * 95} y2={60 + i * 95} stroke={C.cream} opacity={0.07} />)}
            <rect x={60} y={250} width={640} height={60} fill={C.emeraldSoft} stroke={C.emeraldBright} strokeOpacity={0.5} strokeDasharray="6 6" />
            <text x={690} y={300} fill={C.emeraldBright} fontSize={18} fontWeight={600} textAnchor="end">Demand zone</text>
            <line x1={40} x2={720} y1={118} y2={118} stroke={C.gold} strokeWidth={2.5} strokeDasharray="10 8" />
            <text x={50} y={106} fill={C.gold} fontSize={18} fontWeight={600}>Resistance</text>
            {candles.map(([o, c, l, h], i) => {
              const y = (v: number) => 400 - v * 26, x = 150 + i * 110, up = c > o, col = up ? C.emeraldBright : C.copper;
              return <g key={i}><line x1={x} x2={x} y1={y(h)} y2={y(l)} stroke={col} strokeWidth={3} /><rect x={x - 22} y={y(Math.max(o, c))} width={44} height={Math.abs(c - o) * 26} fill={up ? 'none' : col} stroke={col} strokeWidth={3} /></g>;
            })}
            <text x={150} y={420} fill={C.muted} fontSize={17} textAnchor="middle">Up: hollow</text>
            <text x={260} y={420} fill={C.muted} fontSize={17} textAnchor="middle">Down: solid</text>
          </svg>
          <div style={{ fontSize: 20, color: C.muted, marginTop: 14, lineHeight: 1.5 }}>Up and down candles differ by shape as well as colour, so colour is never the only signal. Every chart carries a synthetic or illustrative badge.</div>
          <div style={{ ...rowTitle, marginTop: 22 }}>Character palette</div>
          <div style={{ display: 'flex', gap: 10 }}>{['charlie', 'molly', 'ricky', 'nikki'].map(w => <div key={w} style={{ display: 'flex', gap: 3 }}>{[CAST[w].top.color, CAST[w].skin, CAST[w].hair.color, CAST[w].trousers].map((c, i) => <div key={i} style={{ width: 34, height: 34, borderRadius: 6, background: c }} />)}</div>)}</div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
