// Scene components that configs can name in "component". Add a new component here (and in
// SCENE_COMPONENTS in validate.ts) and every config can use it without other changes.
import type React from 'react';
import { ChartScene, Split, CandleAnatomy } from '../components/scenes/ChartScenes.tsx';
import { Bullets, TitleCard, Screenshot } from '../components/scenes/Explainers.tsx';
import { CharacterScene } from '../components/scenes/People.tsx';
import { Imbalance, TwoSavers, RealReturns } from '../components/scenes/Concepts.tsx';
import { CompoundGrowth, PortfolioAllocation, PositionSize } from '../components/scenes/Money.tsx';

export const REGISTRY: Record<string, React.FC<any>> = {
  CharacterScene, Imbalance, TwoSavers, RealReturns, Chart: ChartScene, Split, CandleAnatomy, Bullets, TitleCard, Screenshot, CompoundGrowth, PortfolioAllocation, PositionSize,
};
/** Scene components that show data, and so get the "synthetic" or "illustrative" badge. */
export const SHOWS_DATA = new Set(['Imbalance', 'TwoSavers', 'RealReturns', 'Chart', 'Split', 'CandleAnatomy', 'CompoundGrowth', 'PortfolioAllocation']);
