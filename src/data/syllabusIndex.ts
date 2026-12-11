import { CoursePartBundle, CoursePartId, SubjectId } from '../types/syllabus';
import { CRIME_DOT_POINTS, CRIME_GROUPS, CRIME_OVERVIEW } from './crimeNotes';
import { CRIME_MCQS } from './crimeMcqs';
import {
  HUMAN_RIGHTS_DOT_POINTS,
  HUMAN_RIGHTS_OVERVIEW,
  SYLLABUS_GROUPS,
} from './humanRightsNotes';
import { HUMAN_RIGHTS_MCQS } from './humanRightsMcqs';
import {
  OPERATIONS_DOT_POINTS,
  OPERATIONS_GROUPS,
  OPERATIONS_OVERVIEW,
} from './operationsNotes';
import { OPERATIONS_MCQS } from './operationsMcqs';
import {
  MARKETING_DOT_POINTS,
  MARKETING_GROUPS,
  MARKETING_OVERVIEW,
} from './marketingNotes';
import { MARKETING_MCQS } from './marketingMcqs';
import {
  FINANCE_DOT_POINTS,
  FINANCE_GROUPS,
  FINANCE_OVERVIEW,
} from './financeNotes';
import { FINANCE_MCQS } from './financeMcqs';
import { HR_DOT_POINTS, HR_GROUPS, HR_OVERVIEW } from './hrNotes';
import { HR_MCQS } from './hrMcqs';
import {
  PHYSICS_M5_DOT_POINTS,
  PHYSICS_M5_GROUPS,
  PHYSICS_M5_OVERVIEW,
} from './physicsM5Notes';
import { PHYSICS_M5_MCQS } from './physicsM5Mcqs';

export const SUBJECTS: { id: SubjectId; label: string; defaultPartId: CoursePartId }[] = [
  { id: 'business-studies', label: 'Business Studies', defaultPartId: 'operations' },
  { id: 'legal-studies', label: 'Legal Studies', defaultPartId: 'crime' },
  { id: 'physics', label: 'Physics', defaultPartId: 'module-5-advanced-mechanics' },
];

export const COURSE_PARTS: Record<CoursePartId, CoursePartBundle> = {
  operations: {
    id: 'operations',
    subjectId: 'business-studies',
    subjectLabel: 'Business Studies',
    shortLabel: 'Topic 1: Operations',
    authorityTabLabel: 'Case Studies & Formulas',
    instrumentsHeading: 'Formulas, Frameworks & Regulations',
    casesHeading: 'Real-World Business Case Studies',
    nonLegalHeading: 'Regulators & Stakeholder Perspectives',
    tensionHeading: 'Strategic Trade-Off · Cost vs Quality & Sustainability',
    overview: OPERATIONS_OVERVIEW,
    groups: OPERATIONS_GROUPS,
    dotPoints: OPERATIONS_DOT_POINTS,
    mcqs: OPERATIONS_MCQS,
  },
  marketing: {
    id: 'marketing',
    subjectId: 'business-studies',
    subjectLabel: 'Business Studies',
    shortLabel: 'Topic 2: Marketing',
    authorityTabLabel: 'Case Studies & Formulas',
    instrumentsHeading: 'Formulas, Frameworks & Regulations',
    casesHeading: 'Real-World Business Case Studies',
    nonLegalHeading: 'Regulators & Stakeholder Perspectives',
    tensionHeading: 'Strategic Trade-Off · Short-Term Sales vs Long-Term Brand & Ethics',
    overview: MARKETING_OVERVIEW,
    groups: MARKETING_GROUPS,
    dotPoints: MARKETING_DOT_POINTS,
    mcqs: MARKETING_MCQS,
  },
  finance: {
    id: 'finance',
    subjectId: 'business-studies',
    subjectLabel: 'Business Studies',
    shortLabel: 'Topic 3: Finance',
    authorityTabLabel: 'Case Studies & Formulas',
    instrumentsHeading: 'Formulas, Frameworks & Regulations',
    casesHeading: 'Real-World Business Case Studies',
    nonLegalHeading: 'Regulators & Stakeholder Perspectives',
    tensionHeading: 'Strategic Trade-Off · Short-Term Liquidity vs Long-Term Return & Risk',
    overview: FINANCE_OVERVIEW,
    groups: FINANCE_GROUPS,
    dotPoints: FINANCE_DOT_POINTS,
    mcqs: FINANCE_MCQS,
  },
  'human-resources': {
    id: 'human-resources',
    subjectId: 'business-studies',
    subjectLabel: 'Business Studies',
    shortLabel: 'Topic 4: Human Resources',
    authorityTabLabel: 'Case Studies & Laws',
    instrumentsHeading: 'Legislation, Formulas & Frameworks',
    casesHeading: 'Real-World Workplace Cases',
    nonLegalHeading: 'Unions, Regulators & Stakeholders',
    tensionHeading: 'Strategic Trade-Off · Labour Cost Control vs Engagement & Legal Compliance',
    overview: HR_OVERVIEW,
    groups: HR_GROUPS,
    dotPoints: HR_DOT_POINTS,
    mcqs: HR_MCQS,
  },
  crime: {
    id: 'crime',
    subjectId: 'legal-studies',
    subjectLabel: 'Legal Studies',
    shortLabel: 'Part I: Crime',
    authorityTabLabel: 'Cases & Statutes',
    instrumentsHeading: 'Legislation & International Instruments',
    casesHeading: 'Landmark Cases',
    nonLegalHeading: 'Media & Non-Legal Responses',
    tensionHeading: 'Tension · Community Interests vs Individual Rights & Freedoms',
    overview: CRIME_OVERVIEW,
    groups: CRIME_GROUPS,
    dotPoints: CRIME_DOT_POINTS,
    mcqs: CRIME_MCQS,
  },
  'human-rights': {
    id: 'human-rights',
    subjectId: 'legal-studies',
    subjectLabel: 'Legal Studies',
    shortLabel: 'Part II: Human Rights',
    authorityTabLabel: 'Cases & Statutes',
    instrumentsHeading: 'Legislation & International Instruments',
    casesHeading: 'Landmark Cases',
    nonLegalHeading: 'NGO & Media Responses',
    tensionHeading: 'Tension · State Sovereignty vs Universal Rights',
    overview: HUMAN_RIGHTS_OVERVIEW,
    groups: SYLLABUS_GROUPS,
    dotPoints: HUMAN_RIGHTS_DOT_POINTS,
    mcqs: HUMAN_RIGHTS_MCQS,
  },
  'module-5-advanced-mechanics': {
    id: 'module-5-advanced-mechanics',
    subjectId: 'physics',
    subjectLabel: 'Physics',
    shortLabel: 'Module 5: Advanced Mechanics',
    authorityTabLabel: 'Formulas & Experiments',
    instrumentsHeading: 'Formulas & Worked Examples',
    casesHeading: 'Experiments & Orbital Missions',
    nonLegalHeading: 'Scientific Standards & Engineering Context',
    tensionHeading: 'Modelling Tension · Idealised Assumptions vs Real Physical Constraints',
    overview: PHYSICS_M5_OVERVIEW,
    groups: PHYSICS_M5_GROUPS,
    dotPoints: PHYSICS_M5_DOT_POINTS,
    mcqs: PHYSICS_M5_MCQS,
  },
};
