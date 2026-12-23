export const MOTION_FPS = 30;
export const MOTION_TOTAL_FRAMES = 360;

export function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

export function normalizeFrameProgress(frame: number, totalFrames: number = MOTION_TOTAL_FRAMES): number {
  if (totalFrames <= 0) return 0;
  return clamp(frame / totalFrames, 0, 1);
}

export function formatTimecode(frame: number, fps: number = MOTION_FPS): string {
  const safeFps = fps > 0 ? fps : MOTION_FPS;
  const totalSec = clamp(frame, 0, Number.MAX_SAFE_INTEGER) / safeFps;
  const mins = Math.floor(totalSec / 60);
  const secs = Math.floor(totalSec % 60);
  const tenths = Math.floor((totalSec - Math.floor(totalSec)) * 10);
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}.${tenths}`;
}

export function easeOutCubic(t: number): number {
  const x = clamp(t, 0, 1);
  return 1 - Math.pow(1 - x, 3);
}

export function easeInOutQuad(t: number): number {
  const x = clamp(t, 0, 1);
  return x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2;
}

export function getSegmentProgress(progress: number, start: number, end: number): number {
  if (end <= start) return progress >= end ? 1 : 0;
  return easeOutCubic((progress - start) / (end - start));
}

export function getActiveAgentStage(progress: number): 0 | 1 | 2 | 3 {
  const p = clamp(progress, 0, 0.9999);
  if (p < 0.25) return 0;
  if (p < 0.5) return 1;
  if (p < 0.75) return 2;
  return 3;
}

export function getActiveStripsStep(progress: number): 0 | 1 | 2 | 3 | 4 {
  const p = clamp(progress, 0, 1);
  if (p < 0.18) return 0;
  if (p < 0.42) return 1;
  if (p < 0.66) return 2;
  if (p < 0.86) return 3;
  return 4;
}

export interface BayesTimelineState {
  priorPct: number;
  marginalPct: number;
  posteriorPct: number;
  naiveTrapPct: number;
  revealPrior: number;
  revealMarginal: number;
  revealPosterior: number;
}

export function computeBayesTimelineValues(progress: number): BayesTimelineState {
  const revealPrior = getSegmentProgress(progress, 0.02, 0.16);
  const revealMarginal = getSegmentProgress(progress, 0.12, 0.34);
  const revealPosterior = getSegmentProgress(progress, 0.26, 0.56);
  return {
    priorPct: Number((1 * revealPrior).toFixed(2)),
    marginalPct: Number((5.85 * revealMarginal).toFixed(2)),
    posteriorPct: Number((15.38 * revealPosterior).toFixed(2)),
    naiveTrapPct: 90,
    revealPrior,
    revealMarginal,
    revealPosterior,
  };
}

export interface AutogradTimelineState {
  phase: 'forward' | 'backward' | 'complete';
  forwardPct: number;
  backwardPct: number;
  xValue: number;
  xSquaredValue: number;
  yValue: number;
  gradValue: number;
}

export function computeAutogradTimelineValues(progress: number): AutogradTimelineState {
  const p = clamp(progress, 0, 1);
  const forwardPct = getSegmentProgress(p, 0.05, 0.48);
  const backwardPct = getSegmentProgress(p, 0.52, 0.92);
  const phase = p < 0.5 ? 'forward' : p < 0.94 ? 'backward' : 'complete';
  return {
    phase,
    forwardPct,
    backwardPct,
    xValue: 2,
    xSquaredValue: 4,
    yValue: 7,
    gradValue: 4,
  };
}

export function computeNeuralPulseCoord(elapsedSec: number, offset: number, speed: number = 0.35): number {
  const raw = (elapsedSec * speed + offset) % 1;
  return raw < 0 ? raw + 1 : raw;
}
