import { NCERTChapter, ClassGrade, SubjectName } from '../types';
import { CLASS_6_CHAPTERS } from './curriculumClass6';
import { CLASS_7_CHAPTERS } from './curriculumClass7';
import { CLASS_8_CHAPTERS } from './curriculumClass8';
import { CLASS_9_CHAPTERS } from './curriculumClass9';
import { CLASS_10_CHAPTERS } from './curriculumClass10';
import { SENIOR_CURRICULUM_CHAPTERS } from './curriculumSenior';

export { CLASS_8_CHAPTERS } from './curriculumClass8';

// All Classes Combined (Class 6 to Class 12) for NCERT Academic Years 2025-26 & 2026-27
export const DEFAULT_NCERT_CHAPTERS: NCERTChapter[] = [
  ...CLASS_6_CHAPTERS,
  ...CLASS_7_CHAPTERS,
  ...CLASS_8_CHAPTERS,
  ...CLASS_9_CHAPTERS,
  ...CLASS_10_CHAPTERS,
  ...SENIOR_CURRICULUM_CHAPTERS
];

export const GRADE_OPTIONS: ClassGrade[] = [
  'Class 6', 'Class 7', 'Class 8', 'Class 9', 'Class 10', 'Class 11', 'Class 12'
];

export const SUBJECT_OPTIONS: Record<string, string[]> = {
  'Class 6': ['Mathematics', 'Science', 'Social Science', 'English'],
  'Class 7': ['Mathematics', 'Science', 'Social Science', 'English'],
  'Class 8': ['Mathematics', 'Science', 'Social Science', 'English'],
  'Class 9': ['Mathematics', 'Science', 'Social Science', 'English'],
  'Class 10': ['Mathematics', 'Science', 'Social Science', 'English'],
  'Class 11': ['Physics', 'Chemistry', 'Mathematics', 'Biology', 'Economics', 'Accountancy', 'Business Studies', 'English'],
  'Class 12': ['Physics', 'Chemistry', 'Mathematics', 'Biology', 'Economics', 'Accountancy', 'Business Studies', 'English']
};

export interface SearchResult {
  chapter: NCERTChapter;
  matchedField: 'title' | 'concept' | 'question' | 'summary';
  snippet: string;
}

export function searchCurriculum(
  query: string, 
  filterGrade?: string, 
  filterSubject?: string
): SearchResult[] {
  if (!query || !query.trim()) return [];
  const q = query.toLowerCase().trim();
  const results: SearchResult[] = [];

  for (const ch of DEFAULT_NCERT_CHAPTERS) {
    if (filterGrade && filterGrade !== 'All' && ch.grade !== filterGrade) continue;
    if (filterSubject && filterSubject !== 'All' && ch.subject !== filterSubject) continue;

    if (ch.title.toLowerCase().includes(q)) {
      results.push({ chapter: ch, matchedField: 'title', snippet: ch.title });
    } else {
      const matchedConcept = ch.keyConcepts.find(c => c.toLowerCase().includes(q));
      if (matchedConcept) {
        results.push({ chapter: ch, matchedField: 'concept', snippet: matchedConcept });
      } else {
        const matchedQ = ch.sampleQuestions.find(sq => sq.toLowerCase().includes(q));
        if (matchedQ) {
          results.push({ chapter: ch, matchedField: 'question', snippet: matchedQ });
        } else if (ch.summary && ch.summary.toLowerCase().includes(q)) {
          results.push({ chapter: ch, matchedField: 'summary', snippet: ch.summary });
        }
      }
    }
  }

  return results;
}
