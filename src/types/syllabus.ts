export type CoursePartId = 'crime' | 'human-rights';

export type NesaDirective =
  | 'Describe'
  | 'Recognise'
  | 'Define'
  | 'Outline'
  | 'Investigate'
  | 'Examine'
  | 'Explain'
  | 'Discuss'
  | 'Assess'
  | 'Evaluate';

export interface LegalInstrument {
  name: string;
  jurisdiction: 'International' | 'Commonwealth' | 'NSW' | 'Comparative';
  detail: string;
}

export interface LandmarkCase {
  citation: string;
  principle: string;
}

export interface NonLegalResponse {
  actor: string;
  type: 'NGO' | 'Media' | 'IGO / Body' | 'Research / Reform';
  impact: string;
}

export interface ComparisonTable {
  title: string;
  columns: string[];
  rows: string[][];
}

export interface ExamPrompt {
  directive: NesaDirective;
  question: string;
  marks: number;
  scaffold: string[];
}

export interface SyllabusDotPoint {
  id: string;
  code: string;
  groupId: string;
  groupTitle: string;
  syllabusTitle: string;
  learnTo: string;
  nesaKeywords: NesaDirective[];
  summary: string;
  keyConcepts: {
    heading: string;
    points: string[];
  }[];
  comparisonTable?: ComparisonTable;
  tensionAnalysis?: string;
  legislationAndInstruments: LegalInstrument[];
  cases: LandmarkCase[];
  nonLegalResponses: NonLegalResponse[];
  nesaFraming: {
    directive: NesaDirective;
    judgement: string;
  };
  examPractice: ExamPrompt;
}

export interface SyllabusOverview {
  coursePart: string;
  weighting: string;
  principalFocus: string;
  themesAndChallenges: string[];
}

export interface SyllabusGroupMeta {
  id: string;
  index: string;
  title: string;
}

export interface CoursePartBundle {
  id: CoursePartId;
  shortLabel: string;
  overview: SyllabusOverview;
  groups: SyllabusGroupMeta[];
  dotPoints: SyllabusDotPoint[];
}
