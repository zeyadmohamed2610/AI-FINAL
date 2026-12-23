import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  MOTION_FPS,
  MOTION_TOTAL_FRAMES,
  clamp,
  computeAutogradTimelineValues,
  computeBayesTimelineValues,
  computeNeuralPulseCoord,
  easeOutCubic,
  formatTimecode,
  getActiveAgentStage,
  getActiveStripsStep,
  normalizeFrameProgress,
} from './motionMath.ts';

describe('motionMath', () => {
  it('clamps and normalizes frame progress safely', () => {
    assert.equal(clamp(-5, 0, 1), 0);
    assert.equal(clamp(1.7, 0, 1), 1);
    assert.equal(normalizeFrameProgress(0, MOTION_TOTAL_FRAMES), 0);
    assert.equal(normalizeFrameProgress(180, MOTION_TOTAL_FRAMES), 0.5);
    assert.equal(normalizeFrameProgress(999, MOTION_TOTAL_FRAMES), 1);
    assert.equal(normalizeFrameProgress(10, 0), 0);
  });

  it('formats timecode at 30fps accurately', () => {
    assert.equal(formatTimecode(0, MOTION_FPS), '00:00.0');
    assert.equal(formatTimecode(45, MOTION_FPS), '00:01.5');
    assert.equal(formatTimecode(360, MOTION_FPS), '00:12.0');
  });

  it('maps easeOutCubic monotonically from 0 to 1', () => {
    assert.equal(easeOutCubic(0), 0);
    assert.equal(easeOutCubic(1), 1);
    assert.ok(easeOutCubic(0.5) > 0.5);
  });

  it('tracks Agent Loop and STRIPS steps across timeline', () => {
    assert.equal(getActiveAgentStage(0.1), 0);
    assert.equal(getActiveAgentStage(0.3), 1);
    assert.equal(getActiveAgentStage(0.6), 2);
    assert.equal(getActiveAgentStage(0.95), 3);

    assert.equal(getActiveStripsStep(0.05), 0);
    assert.equal(getActiveStripsStep(0.25), 1);
    assert.equal(getActiveStripsStep(0.5), 2);
    assert.equal(getActiveStripsStep(0.75), 3);
    assert.equal(getActiveStripsStep(0.95), 4);
  });

  it('computes exact Bayes update endpoints matching Lecture 5', () => {
    const start = computeBayesTimelineValues(0);
    assert.equal(start.posteriorPct, 0);

    const end = computeBayesTimelineValues(1);
    assert.equal(end.priorPct, 1);
    assert.equal(end.marginalPct, 5.85);
    assert.equal(end.posteriorPct, 15.38);
    assert.equal(end.naiveTrapPct, 90);
  });

  it('transitions Autograd timeline from forward to backward to complete', () => {
    assert.equal(computeAutogradTimelineValues(0.2).phase, 'forward');
    assert.equal(computeAutogradTimelineValues(0.7).phase, 'backward');
    const done = computeAutogradTimelineValues(1);
    assert.equal(done.phase, 'complete');
    assert.equal(done.yValue, 7);
    assert.equal(done.gradValue, 4);
  });

  it('loops neural pulse coordinates strictly within [0, 1)', () => {
    for (const t of [-1.2, 0, 0.5, 3.7, 12.1]) {
      const u = computeNeuralPulseCoord(t, 0.3, 0.4);
      assert.ok(u >= 0 && u < 1, `expected ${u} to be in [0, 1)`);
    }
  });
});
