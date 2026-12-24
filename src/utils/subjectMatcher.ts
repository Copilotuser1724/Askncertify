import { SubjectName } from '../types';

/**
 * Robust subject matching utility that prevents subject bleeding
 * (e.g. Prevents "Science" chapters from leaking into "Social Science").
 */
export function isSubjectMatch(chapterSubject: string, targetSubject: string): boolean {
  if (!chapterSubject || !targetSubject) return false;
  if (chapterSubject === targetSubject) return true;

  // Social Science matches only Social Science or its sub-disciplines
  if (targetSubject === 'Social Science') {
    return [
      'Social Science',
      'History',
      'Geography',
      'Civics',
      'Political Science',
      'Economics'
    ].includes(chapterSubject);
  }

  // Science matches only Science or senior natural sciences, strictly excluding Social Science
  if (targetSubject === 'Science') {
    return [
      'Science',
      'Physics',
      'Chemistry',
      'Biology'
    ].includes(chapterSubject);
  }

  return false;
}
