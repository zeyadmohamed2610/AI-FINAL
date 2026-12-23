export interface LectureTable {
  caption?: string;
  headers: string[];
  rows: string[][];
  ltr?: boolean;
}

export interface CodeBlock {
  label: string;
  language: string;
  code: string;
  note?: string;
}

export interface CalloutBox {
  kind: 'tip' | 'trap' | 'example' | 'note';
  title: string;
  text: string;
}

export interface DiagramRef {
  key: 'timeline' | 'agent' | 'planning' | 'bayes' | 'pytorch' | 'ml-map-svg' | 'cpu-gpu-svg' | 'grayscale-svg' | 'strips-svg';
  title: string;
  caption: string;
  alt: string;
}

export interface LectureSection {
  id: string;
  number: string;
  title: string;
  englishSubtitle?: string;
  intro: string;
  bullets?: Array<{ lead?: string; text: string }>;
  paragraphs?: string[];
  formula?: {
    expression: string;
    explanation: string;
  };
  table?: LectureTable;
  code?: CodeBlock;
  callout?: CalloutBox;
  diagram?: DiagramRef;
  interactiveLab?: 'bayes' | 'priority' | 'ml-classifier' | 'autograd';
}

export interface ReviewQuestion {
  q: string;
  englishQ?: string;
  a: string;
  answerPoints?: Array<{ label?: string; text: string }>;
}

export interface TemsahTrick {
  title: string;
  text: string;
  englishHint?: string;
}

export interface LectureData {
  id: string;
  slug: string;
  number: number;
  displayLabel: string;
  title: string;
  englishTitle: string;
  subtitle: string;
  slideCount: number;
  readTimeMin: number;
  lectureGoal?: string;
  englishGoal?: string;
  summary: string;
  outcomes: string[];
  englishOutcomes?: string[];
  temsahTricks?: TemsahTrick[];
  keyTakeaways: string[];
  sections: LectureSection[];
  reviewQuestions: ReviewQuestion[];
  references?: string[];
  labBadge?: string;
}

export interface OfficialQuestionPoint {
  label?: string;
  ar: string;
  en: string;
}

export interface OfficialQuestion {
  id: string;
  lectureId: string;
  lectureNumber: number;
  questionNumberLabel: string;
  kind: 'question' | 'activity';
  sourceSlide: string;
  questionEn: string;
  questionAr: string;
  summaryEn: string;
  summaryAr: string;
  points: OfficialQuestionPoint[];
}

export interface GlossaryTerm {
  term: string;
  arabicLabel: string;
  lectureNumber: number;
  lectureId: string;
  category: 'foundations' | 'agents' | 'planning' | 'probability' | 'ml' | 'pytorch';
  definition: string;
  definitionEn?: string;
  formula?: string;
}

export type AppView = 'home' | 'lecture' | 'labs' | 'quiz' | 'glossary';
