import React from 'react';
import { Still } from 'remotion';
import { MovementTest, loadLine, LEAD, TAIL, CharacterSheet, MouthChart, CastLineup, StyleSheet, EnvStill } from './identity/Identity.tsx';
import { Composition, Folder, staticFile } from 'remotion';
import { Video, type VideoProps } from './engine/Video.tsx';
import { buildTimeline, estimateTiming, normalizeConfig, FORMATS, type Format, type Timing, type VideoConfig } from './engine/timeline.ts';

// Every JSON file in configs/ becomes two compositions: "<key>" (1920x1080, for the academy)
// and "<key>-vertical" (1080x1920, for social media). Adding a video needs no code changes.
declare const require: { context: (dir: string, deep: boolean, re: RegExp) => { keys(): string[]; (k: string): VideoConfig } };
const ctx = require.context('../configs', false, /\.json$/);
const CONFIGS = ctx.keys().map(k => ctx(k)).filter(c => c && c.key).map(c => normalizeConfig(c));

async function loadTiming(key: string): Promise<Timing | null> {
  try {
    const r = await fetch(staticFile(`narration/${key}/timing.json`));
    return r.ok ? await r.json() : null;
  } catch { return null; }
}

export const Root: React.FC = () => (
  <>
    <Folder name="visual-identity">
      {['charlie', 'molly', 'ricky', 'nikki'].map(who => (
        <Composition<any, any> key={who} id={`move-${who}`} component={MovementTest as any} width={1920} height={1080} fps={30} durationInFrames={300}
          defaultProps={{ who, line: `${who}-intro`, timing: null }}
          calculateMetadata={async ({ props }: any) => {
            const timing = await loadLine(props.line);
            return { props: { ...props, timing }, durationInFrames: timing ? Math.ceil((LEAD + timing.duration + TAIL) * 30) : 90 };
          }} />
      ))}
      {['charlie', 'molly', 'ricky', 'nikki'].map(who => <Still key={who} id={`sheet-${who}`} component={CharacterSheet as any} width={1920} height={1080} defaultProps={{ who }} />)}
      <Still id="mouth-chart" component={MouthChart} width={1920} height={1080} />
      <Still id="cast-lineup" component={CastLineup} width={1920} height={1080} />
      <Still id="style-sheet" component={StyleSheet} width={1920} height={1080} />
      {(['studio', 'home', 'street'] as const).map(env => <Still key={env} id={`env-${env}`} component={EnvStill as any} width={1920} height={1080} defaultProps={{ env }} />)}
    </Folder>
    {CONFIGS.map(cfg => (
      <Folder key={cfg.key} name={cfg.key}>
        {(Object.keys(FORMATS) as Format[]).map(format => (
          <Composition<any, VideoProps>
            key={format}
            id={format === 'landscape' ? cfg.key : `${cfg.key}-vertical`}
            component={Video}
            width={FORMATS[format].width}
            height={FORMATS[format].height}
            fps={30}
            durationInFrames={buildTimeline(cfg, estimateTiming(cfg), format).totalFrames}
            defaultProps={{ cfg, format, timing: null }}
            calculateMetadata={async ({ props }) => {
              const timing = await loadTiming(props.cfg.key);
              return { durationInFrames: buildTimeline(props.cfg, timing ?? estimateTiming(props.cfg), format).totalFrames, props: { ...props, timing } };
            }}
          />
        ))}
      </Folder>
    ))}
  </>
);
