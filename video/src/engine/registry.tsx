// Scene components that configs can name in "component". Add a new component here (and in
// SCENE_COMPONENTS in validate.ts) and every config can use it without other changes.
import type React from 'react';
import { ChartScene, Split, CandleAnatomy } from '../components/scenes/ChartScenes.tsx';
import { Bullets, TitleCard, Screenshot } from '../components/scenes/Explainers.tsx';
import { CharacterScene } from '../components/scenes/People.tsx';
import { Board, TugOfWar } from '../components/scenes/Board.tsx';
import { CandleBuild, CandleMerge } from '../components/scenes/Candles.tsx';
import { CycleWave, MarketLine } from '../components/scenes/Economy.tsx';
import { Demo } from '../components/scenes/Demo.tsx';
import { Imbalance, TwoSavers, RealReturns } from '../components/scenes/Concepts.tsx';
import { CompoundGrowth, PortfolioAllocation, PositionSize } from '../components/scenes/Money.tsx';

export const REGISTRY: Record<string, React.FC<any>> = {
  Board, TugOfWar, CandleBuild, CandleMerge, CycleWave, MarketLine, Demo, CharacterScene, Imbalance, TwoSavers, RealReturns, Chart: ChartScene, Split, CandleAnatomy, Bullets, TitleCard, Screenshot, CompoundGrowth, PortfolioAllocation, PositionSize,
};
/** Scene components that show data, and so get the "synthetic" or "illustrative" badge. */
export const SHOWS_DATA = new Set(['CycleWave', 'MarketLine', 'CandleBuild', 'CandleMerge', 'TugOfWar', 'Imbalance', 'TwoSavers', 'RealReturns', 'Chart', 'Split', 'CandleAnatomy', 'CompoundGrowth', 'PortfolioAllocation']);
