// The timeline shared by the video (Remotion) and the narration script (Node). It turns a
// config plus narration timing into frame positions, resolves cues such as "when the narrator
// says 'higher highs'", and writes caption files. Pure TypeScript: no React, no browser APIs.

export const FPS = 30;
export const FORMATS = {
  landscape: { width: 1920, height: 1080, intro: 3.0, outro: 4.5 },
  vertical: { width: 1080, height: 1920, intro: 1.6, outro: 3.5 },
} as const;
export type Format = keyof typeof FORMATS;
/** Silence before and after each scene's narration, in seconds. */
export const LEAD_IN = 0.35, TAIL = 0.75;

export type Word = { w: string; s: number; e: number };
export type CaptionCue = { text: string; s: number; e: number; words: Word[] };
export type MouthCue = { start: number; end: number; value: string };
/** Who speaks when (seconds in the scene's audio), and Rhubarb mouth shapes for the whole audio. */
export type SceneTiming = { audio: string | null; duration: number; words: Word[]; cues: CaptionCue[]; lines?: { who: string | null; s: number; e: number }[]; mouth?: MouthCue[] };
export type Timing = { key: string; voice: string; estimated?: boolean; scenes: Record<string, SceneTiming> };

export type Cue = number | string | { after: string } | { at: string | number; plus: number };

/** A character shown beside (landscape) or in a bubble over (vertical) any scene, speaking its narration. */
export type HostConfig = {
  who: string; style?: 'side' | 'bubble';
  poses?: [Cue, string][]; expressions?: [Cue, string][]; turns?: [Cue, number][]; gaze?: [Cue, [number, number]][];
};
export type SceneConfig = {
  id: string;
  /** Spoken text. For dialogue, give `lines` instead and this is filled in from them. */
  narration: string;
  /** Dialogue: each line is voiced by its character's voice (src/characters/voices.json). */
  lines?: { who: string; text: string }[];
  /** The character who speaks this scene's narration (default: the video's narrator). */
  speaker?: string;
  host?: HostConfig;
  onScreen?: string | { text: string; at: Cue }[];
  component: string;
  props?: Record<string, any>;
  transition?: 'fade' | 'cut';
  /** Minimum length in seconds (for scenes with little narration). */
  minSeconds?: number;
  /** Extra seconds held after the narration ends. */
  hold?: number;
};
export type VideoConfig = {
  key: string; title: string; course?: string; module?: string; embedAs?: string; style?: string; status?: string;
  voice: { engine: 'kokoro' | 'none'; id: string; speed?: number; /** Narrate in this character's voice. */ character?: string };
  dataLabel?: string;
  /** Burn captions into the picture. Defaults: off for landscape (the academy player shows the
   *  .vtt file), on for vertical (social platforms often play without sound). */
  burnCaptions?: Partial<Record<Format, boolean>>;
  datasets?: Record<string, any>;
  scenes: SceneConfig[];
};

/** Fills in `narration` for dialogue scenes. Safe to call more than once. */
export function normalizeConfig<T extends VideoConfig>(cfg: T): T {
  for (const sc of cfg.scenes ?? []) if (sc.lines?.length) sc.narration = sc.lines.map(l => l.text).join(' ');
  return cfg;
}
/** Who speaks a single-voice scene: its speaker, else the video's narrator character (or null). */
export const speakerOf = (cfg: VideoConfig, sc: SceneConfig) => sc.speaker ?? cfg.voice?.character ?? null;

export const words = (s: string) => s.toLowerCase().replace(/[’']/g, '').replace(/[^a-z0-9.%$-]+/g, ' ').replace(/(?<!\d)\.|\.(?!\d)/g, ' ').trim().split(/\s+/).filter(Boolean);

/** Rough timing for scenes without generated narration (used in the Studio preview and by the
 *  validator): about 150 words a minute, with pauses at sentence ends. */
export function estimateTiming(cfg: VideoConfig): Timing {
  const scenes: Record<string, SceneTiming> = {};
  for (const sc of cfg.scenes) {
    const ws: Word[] = [];
    let t = 0;
    for (const raw of sc.narration.split(/\s+/).filter(Boolean)) {
      const d = 0.16 + raw.replace(/[^A-Za-z0-9]/g, '').length * 0.045;
      ws.push({ w: raw, s: t, e: t + d });
      t += d + (/[.!?:]$/.test(raw) ? 0.35 : /[,;]$/.test(raw) ? 0.12 : 0.02);
    }
    scenes[sc.id] = { audio: null, duration: t, words: ws, cues: splitCues(ws) };
  }
  return { key: cfg.key, voice: 'estimate', estimated: true, scenes };
}

/** Caption cues: sentences, split into pieces of at most about 84 characters (two lines of 42). */
export function splitCues(ws: Word[], max = 84): CaptionCue[] {
  const cues: CaptionCue[] = [];
  let cur: Word[] = [];
  const flush = () => { if (cur.length) cues.push({ text: cur.map(w => w.w).join(' '), s: cur[0].s, e: cur[cur.length - 1].e, words: cur }); cur = []; };
  for (let i = 0; i < ws.length; i++) {
    const w = ws[i];
    const len = cur.map(x => x.w).join(' ').length + w.w.length + 1;
    if (cur.length && len > max) {
      // Prefer to break after a comma or before a joining word, if one is close.
      let cut = -1;
      for (let k = cur.length - 1; k > cur.length / 2; k--) if (/[,;:]$/.test(cur[k].w)) { cut = k + 1; break; }
      if (cut > 0) { const rest = cur.slice(cut); cur = cur.slice(0, cut); flush(); cur = rest; } else flush();
    }
    cur.push(w);
    if (/[.!?]$/.test(w.w)) flush();
  }
  flush();
  return cues;
}

/** Seconds from the start of the scene (including the lead-in) at which a cue happens. */
export function resolveCue(cue: Cue | undefined | null, t: SceneTiming): number {
  if (cue === undefined || cue === null) return 0;
  if (typeof cue === 'number') return cue;
  if (typeof cue === 'object' && 'plus' in cue) return resolveCue(cue.at, t) + cue.plus;
  const after = typeof cue === 'object';
  const phrase = words(after ? (cue as { after: string }).after : (cue as string));
  const ws = t.words.map(w => words(w.w).join(' '));
  for (let i = 0; i + phrase.length <= ws.length; i++) {
    let ok = true;
    for (let k = 0; k < phrase.length; k++) if (ws[i + k] !== phrase[k]) { ok = false; break; }
    if (ok) return LEAD_IN + (after ? t.words[i + phrase.length - 1].e : t.words[i].s);
  }
  throw new Error(`Cue "${phrase.join(' ')}" is not in this scene's narration.`);
}

export type Segment = { kind: 'intro' | 'scene' | 'outro'; id: string; from: number; frames: number; index: number };
export function buildTimeline(cfg: VideoConfig, timing: Timing, format: Format) {
  const f = FORMATS[format];
  const segs: Segment[] = [];
  let at = 0;
  const push = (kind: Segment['kind'], id: string, seconds: number, index: number) => {
    const frames = Math.ceil(seconds * FPS);
    segs.push({ kind, id, from: at, frames, index });
    at += frames;
  };
  push('intro', 'intro', f.intro, -1);
  cfg.scenes.forEach((sc, i) => {
    const st = timing.scenes[sc.id];
    const dur = st ? LEAD_IN + st.duration + TAIL + (sc.hold ?? 0) : 3;
    push('scene', sc.id, Math.max(sc.minSeconds ?? 0, dur), i);
  });
  push('outro', 'outro', f.outro, cfg.scenes.length);
  return { segments: segs, totalFrames: at, fps: FPS };
}

const stamp = (s: number, comma = false) => {
  const ms = Math.round(s * 1000);
  const h = Math.floor(ms / 3600000), m = Math.floor(ms / 60000) % 60, sec = Math.floor(ms / 1000) % 60, r = ms % 1000;
  const p = (x: number, n = 2) => String(x).padStart(n, '0');
  return `${p(h)}:${p(m)}:${p(sec)}${comma ? ',' : '.'}${p(r, 3)}`;
};
/** Caption cues for the whole video, with absolute times. */
export function absoluteCues(cfg: VideoConfig, timing: Timing, format: Format) {
  const tl = buildTimeline(cfg, timing, format);
  const out: { text: string; s: number; e: number }[] = [];
  for (const seg of tl.segments) {
    if (seg.kind !== 'scene') continue;
    const base = seg.from / FPS + LEAD_IN;
    for (const c of timing.scenes[seg.id]?.cues ?? []) out.push({ text: c.text, s: base + c.s, e: base + c.e + 0.15 });
  }
  // Never let a cue overlap the next one.
  for (let i = 0; i + 1 < out.length; i++) out[i].e = Math.min(out[i].e, out[i + 1].s - 0.01);
  return out;
}
/** Two balanced lines of at most about 42 characters. */
export function wrap2(text: string, max = 42) {
  if (text.length <= max) return text;
  const ws = text.split(' ');
  let best = text, score = Infinity;
  for (let i = 1; i < ws.length; i++) {
    const a = ws.slice(0, i).join(' '), b = ws.slice(i).join(' ');
    const s = Math.max(a.length, b.length);
    if (s < score) { score = s; best = `${a}\n${b}`; }
  }
  return best;
}
export function toVtt(cues: { text: string; s: number; e: number }[]) {
  return 'WEBVTT\n\n' + cues.map((c, i) => `${i + 1}\n${stamp(c.s)} --> ${stamp(c.e)}\n${wrap2(c.text)}\n`).join('\n');
}
export function toSrt(cues: { text: string; s: number; e: number }[]) {
  return cues.map((c, i) => `${i + 1}\n${stamp(c.s, true)} --> ${stamp(c.e, true)}\n${wrap2(c.text)}\n`).join('\n');
}
