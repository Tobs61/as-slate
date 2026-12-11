export type SubjectId = 'legal-studies' | 'business-studies' | 'physics';

export type CoursePartId =
  | 'crime'
  | 'human-rights'
  | 'operations'
  | 'marketing'
  | 'finance'
  | 'human-resources'
  | 'module-5-advanced-mechanics';

export type NesaDirective =
  | 'Calculate'
  | 'Derive'
  | 'Predict'
  | 'Describe'
  | 'Distinguish'
  | 'Recognise'
  | 'Define'
  | 'Outline'
  | 'Identify'
  | 'Investigate'
  | 'Examine'
  | 'Explain'
  | 'Discuss'
  | 'Analyse'
  | 'Compare'
  | 'Justify'
  | 'Assess'
  | 'Evaluate';

export interface LegalInstrument {
  name: string;
  jurisdiction:
    | 'International'
    | 'Commonwealth'
    | 'NSW'
    | 'Comparative'
    | 'Formula'
    | 'Worked Example'
    | 'Regulation'
    | 'Framework';
  detail: string;
}

export interface LandmarkCase {
  citation: string;
  principle: string;
}

export interface NonLegalResponse {
  actor: string;
  type:
    | 'NGO'
    | 'Media'
    | 'IGO / Body'
    | 'Research / Reform'
    | 'Stakeholder'
    | 'Regulator';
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

export type DifficultyLevel = 'easy' | 'medium' | 'hard';

export interface McqQuestion {
  id: string;
  dotPointId: string;
  question: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
  difficulty?: DifficultyLevel;
}

export interface ResolvedMcqQuestion extends McqQuestion {
  difficulty: DifficultyLevel;
}

export type RecallCardCategory =
  | 'Concept'
  | 'Statute / Formula'
  | 'Case'
  | 'Exam Focus';

export interface RecallCard {
  id: string;
  dotPointId: string;
  dotPointCode: string;
  dotPointTitle: string;
  groupId: string;
  category: RecallCardCategory;
  difficulty: DifficultyLevel;
  prompt: string;
  answer: string;
  context?: string;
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
  subjectId: SubjectId;
  subjectLabel: string;
  shortLabel: string;
  authorityTabLabel: string;
  instrumentsHeading: string;
  casesHeading: string;
  nonLegalHeading: string;
  tensionHeading: string;
  overview: SyllabusOverview;
  groups: SyllabusGroupMeta[];
  dotPoints: SyllabusDotPoint[];
  mcqs: McqQuestion[];
}
