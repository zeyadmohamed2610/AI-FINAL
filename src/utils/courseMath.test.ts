import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateBayes,
  calculatePriorityScore,
  classifyPriorityLabel,
  evaluateAutogradPoly,
  computeTensorStats,
  computeOverallProgress,
  filterSearchItems,
} from './courseMath';

test('calculateBayes matches exact Lecture 5 disease screening numbers', () => {
  const res = calculateBayes({
    prior: 0.01,
    sensitivity: 0.9,
    falsePositiveRate: 0.05,
  });
  // Exact P(B) = 0.90*0.01 + 0.05*0.99 = 0.009 + 0.0495 = 0.0585
  assert.ok(Math.abs(res.marginalPositive - 0.0585) < 1e-9);
  // Exact P(A|B) = 0.009 / 0.0585 = 0.153846... (15.38%)
  assert.ok(Math.abs(res.posteriorPercent - 15.384615) < 1e-4);
  assert.ok(Math.abs(res.priorHealthy - 0.99) < 1e-9);
  assert.ok(Math.abs(res.truePositiveJoint + res.falseNegativeJoint + res.falsePositiveJoint + res.trueNegativeJoint - 1) < 1e-9);
});

test('calculateBayes handles zero marginal probability safely', () => {
  const res = calculateBayes({ prior: 0, sensitivity: 0.9, falsePositiveRate: 0 });
  assert.equal(res.marginalPositive, 0);
  assert.equal(res.posterior, 0);
  assert.equal(res.posteriorPercent, 0);
});

test('calculatePriorityScore matches Lecture 4 worked example scores', () => {
  assert.equal(calculatePriorityScore({ severity: 5, exposure: 5, confidence: 5, timeSensitivity: 5 }), 5);
  assert.equal(calculatePriorityScore({ severity: 4, exposure: 4, confidence: 4, timeSensitivity: 4 }), 4);
  // A-102: 1.75 example check (e.g., S=2, E=2, C=1, T=1.66 -> verify exact formula)
  assert.equal(calculatePriorityScore({ severity: 1, exposure: 2, confidence: 2, timeSensitivity: 3 }), 1.75);
  assert.equal(classifyPriorityLabel(5).tier, 'critical');
  assert.equal(classifyPriorityLabel(4).tier, 'high');
  assert.equal(classifyPriorityLabel(1.75).tier, 'low');
});

test('evaluateAutogradPoly matches Lecture 8 computational graph and student activity', () => {
  const lec = evaluateAutogradPoly(2, 'lec_example');
  assert.equal(lec.y, 7);
  assert.equal(lec.gradient, 4);

  const activity = evaluateAutogradPoly(5, 'student_activity');
  assert.equal(activity.y, 85);
  assert.equal(activity.gradient, 32);
});

test('computeTensorStats matches Lecture 8 3x3 activity tensor 1..9', () => {
  const stats = computeTensorStats([
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9],
  ]);
  assert.deepEqual(stats.shape, [3, 3]);
  assert.equal(stats.ndim, 2);
  assert.equal(stats.totalElements, 9);
  assert.deepEqual(stats.rowSums, [6, 15, 24]);
  assert.deepEqual(stats.colSums, [12, 15, 18]);
  assert.equal(stats.overallSum, 45);
  assert.equal(stats.mean, 5);
  assert.deepEqual(stats.flattened, [1, 2, 3, 4, 5, 6, 7, 8, 9]);
  assert.deepEqual(stats.transposed[0], [1, 4, 7]);
});

test('computeOverallProgress caps cleanly and handles zero lectures', () => {
  assert.equal(computeOverallProgress([], 0), 0);
  assert.equal(computeOverallProgress(['lec-1', 'lec-1', 'lec-2'], 6), 33);
  assert.equal(computeOverallProgress(['1', '2', '3', '4', '5', '6', '7'], 6), 100);
});

test('filterSearchItems normalizes Arabic alef/teh marbuta and English case', () => {
  const items = [
    { type: 'lecture' as const, id: '1', lectureId: 'lec-5', lectureNumber: 5, title: 'نظرية بايز والاحتمالات', subtitle: 'Bayes Theorem' },
    { type: 'glossary' as const, id: '2', lectureId: 'lec-8', lectureNumber: 8, title: 'Autograd', subtitle: 'التفاضل التلقائي في باي تورش' },
  ];
  assert.equal(filterSearchItems(items, 'bayes').length, 1);
  assert.equal(filterSearchItems(items, 'نظريه').length, 1);
  assert.equal(filterSearchItems(items, 'التفاضل').length, 1);
  assert.equal(filterSearchItems(items, 'zzz-not-found').length, 0);
});
