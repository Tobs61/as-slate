export type SubjectId =
  | 'legal-studies'
  | 'business-studies'
  | 'physics'
  | 'mathematics-advanced';

export type SubjectCode = 'ma adv' | 'ls' | 'bs' | 'py' | 'ec' | 'en';

export type CoursePartId =
  | 'crime'
  | 'human-rights'
  | 'operations'
  | 'marketing'
  | 'finance'
  | 'human-resources'
  | 'module-5-advanced-mechanics'
  | 'ma-f1-functions'
  | 'ma-f2-graphing'
  | 'ma-t1-t2-trig'
  | 'ma-t3-trig-graphs'
  | 'ma-c1-calculus'
  | 'ma-e1-exp-logs'
  | 'ma-c2-c3-diff-calculus'
  | 'ma-c4-integral-calculus'
  | 'ma-m1-financial-maths'
  | 'ma-s1-probability'
  | 'ma-s2-s3-statistics';

export type NesaDirective =
  | 'Calculate'
  | 'Derive'
  | 'Predict'
  | 'Simplify'
  | 'Sketch'
  | 'Solve'
  | 'Prove'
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

export interface SyllabusDotPoint {
  id: string;
  code: string;
  groupId: string;
  groupTitle: string;
  syllabusTitle: string;
  learnTo?: string;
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
  nesaFraming?: {
    directive: NesaDirective;
    judgement: string;
  };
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
}
