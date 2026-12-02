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

export const SUBJECTS: { id: SubjectId; label: string; defaultPartId: CoursePartId }[] = [
  { id: 'business-studies', label: 'Business Studies', defaultPartId: 'operations' },
  { id: 'legal-studies', label: 'Legal Studies', defaultPartId: 'crime' },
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
};
