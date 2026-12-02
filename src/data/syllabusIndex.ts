import { CoursePartBundle, CoursePartId } from '../types/syllabus';
import { CRIME_DOT_POINTS, CRIME_GROUPS, CRIME_OVERVIEW } from './crimeNotes';
import {
  HUMAN_RIGHTS_DOT_POINTS,
  HUMAN_RIGHTS_OVERVIEW,
  SYLLABUS_GROUPS,
} from './humanRightsNotes';

export const COURSE_PARTS: Record<CoursePartId, CoursePartBundle> = {
  crime: {
    id: 'crime',
    shortLabel: 'Part I: Crime',
    overview: CRIME_OVERVIEW,
    groups: CRIME_GROUPS,
    dotPoints: CRIME_DOT_POINTS,
  },
  'human-rights': {
    id: 'human-rights',
    shortLabel: 'Part II: Human Rights',
    overview: HUMAN_RIGHTS_OVERVIEW,
    groups: SYLLABUS_GROUPS,
    dotPoints: HUMAN_RIGHTS_DOT_POINTS,
  },
};
