export interface BayesInput {
  /** Prior probability P(A) in range [0, 1] */
  prior: number;
  /** True positive rate / sensitivity P(B|A) in range [0, 1] */
  sensitivity: number;
  /** False positive rate P(B|not A) in range [0, 1] */
  falsePositiveRate: number;
}

export interface BayesResult {
  priorHealthy: number;
  truePositiveJoint: number;
  falsePositiveJoint: number;
  falseNegativeJoint: number;
  trueNegativeJoint: number;
  marginalPositive: number;
  posterior: number;
  posteriorPercent: number;
}

export function clamp01(value: number): number {
  if (!Number.isFinite(value)) return 0;
  return Math.max(0, Math.min(1, value));
}

export function calculateBayes(input: BayesInput): BayesResult {
  const prior = clamp01(input.prior);
  const sensitivity = clamp01(input.sensitivity);
  const falsePositiveRate = clamp01(input.falsePositiveRate);
  const priorHealthy = 1 - prior;

  const truePositiveJoint = prior * sensitivity;
  const falseNegativeJoint = prior * (1 - sensitivity);
  const falsePositiveJoint = priorHealthy * falsePositiveRate;
  const trueNegativeJoint = priorHealthy * (1 - falsePositiveRate);

  const marginalPositive = truePositiveJoint + falsePositiveJoint;
  const posterior = marginalPositive > 0 ? truePositiveJoint / marginalPositive : 0;

  return {
    priorHealthy,
    truePositiveJoint,
    falsePositiveJoint,
    falseNegativeJoint,
    trueNegativeJoint,
    marginalPositive,
    posterior,
    posteriorPercent: posterior * 100,
  };
}

export interface PriorityInput {
  severity: number;
  exposure: number;
  confidence: number;
  timeSensitivity: number;
}

/**
 * CST303 Lecture 4 illustrative priority heuristic:
 * P = 0.40S + 0.25E + 0.20C + 0.15T  (each rated 1–5)
 */
export function calculatePriorityScore(input: PriorityInput): number {
  const clampRating = (v: number) => Math.max(1, Math.min(5, Number.isFinite(v) ? v : 1));
  const s = clampRating(input.severity);
  const e = clampRating(input.exposure);
  const c = clampRating(input.confidence);
  const t = clampRating(input.timeSensitivity);
  return Math.round((0.4 * s + 0.25 * e + 0.2 * c + 0.15 * t) * 100) / 100;
}

export function classifyPriorityLabel(score: number): { label: string; english: string; tier: 'critical' | 'high' | 'medium' | 'low' } {
  if (score >= 4.5) return { label: 'حرج جداً', english: 'Critical', tier: 'critical' };
  if (score >= 3.5) return { label: 'عالي', english: 'High', tier: 'high' };
  if (score >= 2.5) return { label: 'متوسط', english: 'Medium', tier: 'medium' };
  return { label: 'منخفض', english: 'Low', tier: 'low' };
}

export interface AutogradResult {
  x: number;
  y: number;
  gradient: number;
  equation: string;
  derivativeFormula: string;
  intermediate?: string;
}

export function evaluateAutogradPoly(x: number, mode: 'lec_example' | 'student_activity'): AutogradResult {
  const safeX = Number.isFinite(x) ? x : 0;
  if (mode === 'student_activity') {
    const y = 3 * safeX * safeX + 2 * safeX;
    const gradient = 6 * safeX + 2;
    return {
      x: safeX,
      y: Math.round(y * 1000) / 1000,
      gradient: Math.round(gradient * 1000) / 1000,
      equation: 'y = 3x² + 2x',
      derivativeFormula: 'dy/dx = 6x + 2',
      intermediate: `3(${safeX}²) + 2(${safeX}) = ${Math.round(3 * safeX * safeX * 100) / 100} + ${Math.round(2 * safeX * 100) / 100}`,
    };
  }
  const y = safeX * safeX + 3;
  const gradient = 2 * safeX;
  return {
    x: safeX,
    y: Math.round(y * 1000) / 1000,
    gradient: Math.round(gradient * 1000) / 1000,
    equation: 'y = (x × x) + 3',
    derivativeFormula: 'dy/dx = 2x',
    intermediate: `(${safeX} × ${safeX}) + 3 = ${Math.round(safeX * safeX * 100) / 100} + 3`,
  };
}

export interface TensorStats {
  shape: [number, number];
  ndim: number;
  totalElements: number;
  rowSums: number[];
  colSums: number[];
  overallSum: number;
  mean: number;
  flattened: number[];
  transposed: number[][];
}

export function computeTensorStats(matrix: number[][]): TensorStats {
  const rows = matrix.length;
  const cols = rows > 0 ? matrix[0].length : 0;
  const rowSums = matrix.map((row) => row.reduce((acc, v) => acc + v, 0));
  const colSums = Array.from({ length: cols }, (_, c) =>
    matrix.reduce((acc, row) => acc + (row[c] ?? 0), 0)
  );
  const flattened = matrix.flat();
  const overallSum = flattened.reduce((acc, v) => acc + v, 0);
  const totalElements = flattened.length;
  const mean = totalElements > 0 ? Math.round((overallSum / totalElements) * 1000) / 1000 : 0;
  const transposed = Array.from({ length: cols }, (_, c) =>
    matrix.map((row) => row[c] ?? 0)
  );

  return {
    shape: [rows, cols],
    ndim: rows > 0 ? 2 : 0,
    totalElements,
    rowSums,
    colSums,
    overallSum,
    mean,
    flattened,
    transposed,
  };
}

export function computeOverallProgress(completedIds: string[], totalLectures: number): number {
  if (totalLectures <= 0) return 0;
  const uniqueCompleted = new Set(completedIds);
  const pct = Math.round((uniqueCompleted.size / totalLectures) * 100);
  return Math.max(0, Math.min(100, pct));
}

export interface SearchHit {
  type: 'lecture' | 'section' | 'glossary';
  id: string;
  lectureId: string;
  lectureNumber: number;
  sectionId?: string;
  title: string;
  subtitle: string;
}

export function normalizeSearchText(text: string): string {
  return text
    .toLowerCase()
    .replace(/[\u064B-\u065F]/g, '') // remove Arabic diacritics
    .replace(/[أإآ]/g, 'ا')
    .replace(/ة/g, 'ه')
    .replace(/ى/g, 'ي')
    .trim();
}

export function filterSearchItems(items: SearchHit[], query: string): SearchHit[] {
  const q = normalizeSearchText(query);
  if (!q) return items.slice(0, 10);
  return items.filter((item) => {
    const haystack = normalizeSearchText(`${item.title} ${item.subtitle}`);
    return haystack.includes(q);
  });
}
