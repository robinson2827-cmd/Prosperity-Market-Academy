// The recurring cast. Change a character here and every video that uses them changes with it.
import type { CharacterSpec, ArmState, Face } from './rig.tsx';

export const CAST: Record<string, CharacterSpec> = {
  charlie: {
    id: 'charlie', name: 'Charlie', role: 'Technical analysis specialist', series: 'Chart Talk with Charlie',
    skin: '#7a4a2e', skinShade: '#5f3820', lip: '#5a2f22', iris: '#3a2416',
    hair: { style: 'crop', color: '#17110e', shade: '#0e0a08' }, brow: '#17110e', beard: '#1c1410',
    glasses: '#2a211c',
    top: { style: 'quarterZip', color: '#2f6b5a', shade: '#235345', inner: '#eef0ea', trim: '#c8c2b4' },
    trousers: '#3a3d42', trousersShade: '#2a2c30', shoes: '#2a211b',
    build: { shoulders: 100, hips: 66, headW: 1.0, jaw: 1.04, height: 1.0 },
  },
  molly: {
    id: 'molly', name: 'Molly', role: 'Investing and wealth specialist', series: 'Market Moves with Molly',
    skin: '#a8714e', skinShade: '#8c5a3b', lip: '#7d3e36', iris: '#2e1c12', blush: 0.1,
    hair: { style: 'waveBob', color: '#221714', shade: '#160e0c' }, brow: '#221714', earrings: '#D4AF37',
    top: { style: 'blazer', color: '#b98f2e', shade: '#9b7624', inner: '#f2ece0', trim: '#5c4614' },
    trousers: '#2c2f36', trousersShade: '#20232a', shoes: '#3a2a22',
    build: { shoulders: 88, hips: 64, headW: 0.95, jaw: 0.94, height: 0.96 },
  },
  ricky: {
    id: 'ricky', name: 'Ricky', role: 'Risk management specialist', series: 'Risk Check with Ricky',
    skin: '#e0b48c', skinShade: '#c79672', lip: '#9a5a4a', iris: '#2a1d14',
    hair: { style: 'sidePart', color: '#5d5b58', shade: '#45433f', highlight: '#b9b6ae' }, brow: '#4a4744',
    top: { style: 'cardigan', color: '#33465c', shade: '#26374a', inner: '#dfe8ef', innerShade: '#b9c8d4', trim: '#c9b48a' },
    trousers: '#4a4540', trousersShade: '#37332f', shoes: '#26211d',
    build: { shoulders: 96, hips: 68, headW: 1.0, jaw: 1.0, height: 0.99 },
  },
  nikki: {
    id: 'nikki', name: 'Nikki', role: 'Everyday learner',
    skin: '#e8bf9e', skinShade: '#d0a07e', lip: '#b0584e', iris: '#5b6a3a', blush: 0.14,
    hair: { style: 'curlyBun', color: '#7a3b22', shade: '#5e2c18', highlight: '#b66a42' }, brow: '#6a3420',
    earrings: '#e9e2d2',
    top: { style: 'sweater', color: '#c4693f', shade: '#a65532' },
    trousers: '#3b4f6b', trousersShade: '#2e3f56', shoes: '#ece7dc',
    build: { shoulders: 86, hips: 64, headW: 0.94, jaw: 0.93, height: 0.95 },
  },
  // Supporting cast: reusable figures for before-and-after pairs and story extras.
  sam: {
    id: 'sam', name: 'Supporting figure 1', role: 'Supporting cast',
    skin: '#c58f6a', skinShade: '#a8754f', lip: '#8a4a3a', iris: '#2c1d12',
    hair: { style: 'shortWavy', color: '#3a2a1e', shade: '#2a1e15' }, brow: '#3a2a1e',
    top: { style: 'shirt', color: '#7d9a8a', shade: '#647e70' },
    trousers: '#2f3136', trousersShade: '#232428', shoes: '#3b2f26',
    build: { shoulders: 96, hips: 66, headW: 1.0, jaw: 1.02, height: 0.98 },
  },
  jo: {
    id: 'jo', name: 'Supporting figure 2', role: 'Supporting cast',
    skin: '#f0cfb4', skinShade: '#d9b090', lip: '#b56a5e', iris: '#3d5a73',
    hair: { style: 'longStraight', color: '#b08a52', shade: '#8f6e3e' }, brow: '#8a6a3e',
    top: { style: 'cardigan', color: '#8a5a6a', shade: '#704856', inner: '#f3ede3', innerShade: '#d8cfc0', trim: '#e9e2d2' },
    trousers: '#3a3a40', trousersShade: '#2b2b30', shoes: '#2b2522',
    build: { shoulders: 84, hips: 64, headW: 0.93, jaw: 0.92, height: 0.94 },
  },
};

/** Hand targets: x is outward from the shoulder joint, y is height in body units. L arms mirror x. */
const arm = (x: number, y: number, hand: ArmState['hand'] = 'relaxed', rot = 0, us = 1, fs = 1): ArmState => ({ x, y, hand, rot, us, fs });
const mirror = (a: ArmState): ArmState => ({ ...a, x: -a.x, rot: -a.rot });

export interface Pose { armL: ArmState; armR: ArmState; prop?: 'tablet' | 'phone' | null }
const both = (r: ArmState, prop?: Pose['prop']): Pose => ({ armL: mirror(r), armR: r, prop });

const IDLE = arm(16, -336, 'relaxed', 2);
export const POSES: Record<string, Pose> = {
  idle: both(IDLE),
  explainR: { armL: mirror(IDLE), armR: arm(120, -650, 'open', -15, 1, 0.8) },
  explainL: { armL: mirror(arm(120, -650, 'open', -15, 1, 0.8)), armR: IDLE },
  openPalms: both(arm(130, -590, 'open', -30, 1, 0.75)),
  pointR: { armL: mirror(IDLE), armR: arm(425, -790, 'point', 0) },
  pointL: { armL: mirror(arm(425, -790, 'point', 0)), armR: IDLE },
  presentR: { armL: mirror(IDLE), armR: arm(270, -580, 'open', -45) },
  presentL: { armL: mirror(arm(270, -580, 'open', -45)), armR: IDLE },
  think: { armL: arm(150, -600, 'hold', 0, 1, 0.62), armR: arm(-74, -806, 'relaxed', 0, 0.62, 0.72) },
  holdTablet: { armL: arm(20, -600, 'hold', 0, 1, 0.45), armR: arm(-20, -600, 'hold', 0, 1, 0.45), prop: 'tablet' },
  holdPhone: { armL: mirror(IDLE), armR: arm(-40, -640, 'hold', 170, 1, 0.5), prop: 'phone' },
  clasped: both(arm(-68, -575, 'hold', 0, 1, 0.5)),
  waveR: { armL: mirror(IDLE), armR: arm(175, -950, 'open', 0) },
};

export const EXPRESSIONS: Record<string, Face> = {
  neutral:   { browL: 0, browR: 0, tiltL: 0, tiltR: 0, lid: 0.08, lower: 0, curve: 0.2, tilt: 0 },
  smile:     { browL: 2, browR: 2, tiltL: -1, tiltR: -1, lid: 0.1, lower: 0.35, curve: 1, tilt: 2 },
  curious:   { browL: -1, browR: 7, tiltL: 1, tiltR: -2, lid: 0.02, lower: 0.05, curve: 0.25, tilt: 5 },
  concerned: { browL: 3, browR: 3, tiltL: -6, tiltR: -6, lid: 0.16, lower: 0.05, curve: -0.45, tilt: -2 },
  thinking:  { browL: 4, browR: -2, tiltL: 0, tiltR: 2, lid: 0.18, lower: 0.12, curve: -0.1, tilt: -4 },
  surprised: { browL: 8, browR: 8, tiltL: -1, tiltR: -1, lid: -0.18, lower: 0, curve: 0.1, tilt: 0 },
};

/** Where each expression's eyes look by default; tracks can override. */
export const GAZE: Record<string, [number, number]> = {
  neutral: [0, 0], smile: [0, 0], curious: [0.1, -0.1], concerned: [0, 0.2], thinking: [0.7, -0.8], surprised: [0, 0],
};
