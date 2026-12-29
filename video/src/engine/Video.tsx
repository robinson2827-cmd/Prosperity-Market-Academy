import React from 'react';
import { AbsoluteFill, Sequence, Audio, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { C } from '../brand/theme.ts';
import { Intro, Outro, OnScreenText, DataBadge, BurnedCaptions, Chrome } from '../brand/Brand.tsx';
import { REGISTRY, SHOWS_DATA } from './registry.tsx';
import { SceneProvider, layoutFor, type Layout } from './context.tsx';
import { buildTimeline, resolveCue, estimateTiming, LEAD_IN, FPS, type Format, type Timing, type VideoConfig, type SceneConfig, type Segment } from './timeline.ts';
import { appear } from './anim.ts';
import { Host, HOST_W } from '../components/scenes/People.tsx';

export type VideoProps = { cfg: VideoConfig; format: Format; timing: Timing | null };

const Scene: React.FC<{ cfg: VideoConfig; sc: SceneConfig; seg: Segment; prev?: SceneConfig; next?: SceneConfig; timing: Timing; layout: Layout; format: Format }> = ({ cfg, sc, seg, prev, next, timing, layout: base, format }) => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const st = timing.scenes[sc.id];
  // A side host takes the right of the stage, so the scene's graphic gets the rest.
  const side = sc.host && !base.vertical && sc.host.style !== 'bubble';
  const layout = side ? { ...base, stage: { ...base.stage, w: base.stage.w - HOST_W + 60 } } : base;
  const sameHost = (o?: SceneConfig) => !!o?.host && o.host.who === sc.host?.who && (o.host.style ?? 'side') === (sc.host?.style ?? 'side');
  const Comp = REGISTRY[sc.component];
  const fadeIn = sc.transition === 'cut' ? 1 : appear(t, 0, 0.35);
  const fadeOut = next?.transition === 'cut' ? 1 : 1 - appear(t, seg.frames / FPS - 0.3, 0.3);
  const onScreen = typeof sc.onScreen === 'string' ? [{ text: sc.onScreen, at: 0.15 }] : (sc.onScreen ?? []).map(o => ({ text: o.text, at: resolveCue(o.at, st) }));
  return (
    <SceneProvider value={{ cfg, scene: sc, timing: st, layout, format, frames: seg.frames }}>
      <AbsoluteFill style={{ opacity: Math.min(fadeIn, fadeOut) }}>
        {Comp ? <Comp {...sc.props} /> : <div style={{ color: 'red', fontSize: 60 }}>Unknown component {sc.component}</div>}
        <OnScreenText items={onScreen} t={t} layout={layout} boxed={sc.component === 'CharacterScene'} />
        {(SHOWS_DATA.has(sc.component) || sc.props?.dataLabel) && <DataBadge text={sc.props?.dataLabel ?? (['Chart', 'Split'].includes(sc.component) && cfg.dataLabel ? cfg.dataLabel : 'Illustrative')} layout={layout} op={1} />}
      </AbsoluteFill>
      {sc.host && <Host host={sc.host} timing={st} start={seg.from / FPS}
        opacity={Math.min(sameHost(prev) ? 1 : fadeIn, sameHost(next) ? 1 : fadeOut)} />}
      {st?.audio && <Sequence from={Math.round(LEAD_IN * FPS)} layout="none"><Audio src={staticFile(st.audio)} /></Sequence>}
    </SceneProvider>
  );
};

export const Video: React.FC<VideoProps> = ({ cfg, format, timing }) => {
  const tm = timing ?? estimateTiming(cfg);
  const burned = cfg.burnCaptions?.[format] ?? format === 'vertical';
  const layout = layoutFor(format, burned);
  const tl = buildTimeline(cfg, tm, format);
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const t = frame / FPS;
  const cues = burned ? tl.segments.filter(s => s.kind === 'scene').flatMap(seg =>
    (tm.scenes[seg.id]?.cues ?? []).map(c => {
      const base = seg.from / FPS + LEAD_IN;
      return { ...c, s: base + c.s, e: base + c.e, words: c.words.map(w => ({ ...w, s: base + w.s, e: base + w.e })) };
    })) : [];
  const inScene = tl.segments.some(s => s.kind === 'scene' && frame >= s.from && frame < s.from + s.frames);
  return (
    <AbsoluteFill style={{ background: C.black }}>
      {tl.segments.map((seg, i) => (
        <Sequence key={seg.id + i} from={seg.from} durationInFrames={seg.frames} name={seg.id}>
          {seg.kind === 'intro' ? <Intro cfg={cfg} layout={layout} />
            : seg.kind === 'outro' ? <Outro cfg={cfg} layout={layout} />
            : <Scene cfg={cfg} sc={cfg.scenes[seg.index]} prev={cfg.scenes[seg.index - 1]} next={cfg.scenes[seg.index + 1]} seg={seg} timing={tm} layout={layout} format={format} />}
        </Sequence>
      ))}
      {inScene && <Chrome layout={layout} progress={frame / durationInFrames} title={cfg.title} />}
      {inScene && burned && <BurnedCaptions cues={cues} t={t} layout={layout} />}
      {tm.estimated && <div style={{ position: 'absolute', left: 20, top: 20, background: '#7a1f1f', color: '#fff', fontSize: 22, padding: '6px 12px', borderRadius: 6, fontFamily: 'sans-serif' }}>Preview timing: run npm run narrate</div>}
    </AbsoluteFill>
  );
};
