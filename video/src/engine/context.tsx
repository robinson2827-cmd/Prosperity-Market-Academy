import React, { createContext, useContext } from 'react';
import { useCurrentFrame, useVideoConfig } from 'remotion';
import { resolveCue, type Cue, type Format, type SceneTiming, type VideoConfig, type SceneConfig } from './timeline.ts';

export type Box = { x: number; y: number; w: number; h: number };
export type Layout = { W: number; H: number; vertical: boolean; s: number; header: Box; stage: Box; captions: Box };

export function layoutFor(format: Format, burned: boolean): Layout {
  if (format === 'vertical') {
    return {
      W: 1080, H: 1920, vertical: true, s: 1.12,
      header: { x: 70, y: 250, w: 940, h: 250 },
      stage: { x: 40, y: 520, w: 1000, h: burned ? 860 : 1000 },
      captions: { x: 60, y: 1430, w: 960, h: 230 },
    };
  }
  return {
    W: 1920, H: 1080, vertical: false, s: 1,
    header: { x: 110, y: 64, w: 1700, h: 116 },
    stage: { x: 110, y: 196, w: 1700, h: burned ? 690 : 800 },
    captions: { x: 260, y: 916, w: 1400, h: 130 },
  };
}

type Ctx = { cfg: VideoConfig; scene: SceneConfig; timing: SceneTiming; layout: Layout; format: Format; frames: number };
const SceneCtx = createContext<Ctx | null>(null);
export const SceneProvider = ({ value, children }: { value: Ctx; children: React.ReactNode }) => <SceneCtx.Provider value={value}>{children}</SceneCtx.Provider>;
export function useScene() {
  const v = useContext(SceneCtx);
  if (!v) throw new Error('useScene must be used inside a scene.');
  return v;
}
/** Seconds since the scene started. */
export function useT() {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  return f / fps;
}
/** Resolves a cue (seconds or a narration phrase) to seconds from the scene start. */
export function useCue() {
  const { timing } = useScene();
  return (cue: Cue | undefined | null, fallback = 0) => (cue === undefined || cue === null ? fallback : resolveCue(cue, timing));
}
