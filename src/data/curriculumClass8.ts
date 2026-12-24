import { NCERTChapter } from '../types';
import { CLASS_8_GANITA_PRAKASH_MATH_CHAPTERS } from './class8/mathGanitaPrakashChapters';
import { CLASS_8_CURIOSITY_SCIENCE_CHAPTERS } from './class8/scienceCuriosityChapters';
import { CLASS_8_EXPLORING_SOCIETY_CHAPTERS } from './class8/socialExploringSocietyChapters';
import { CLASS_8_POORVI_ENGLISH_CHAPTERS } from './class8/englishPoorviChapters';

import { CLASS_8_MATH_CHAPTERS as OLD_MATH } from './class8/mathChapters';
import { CLASS_8_SCIENCE_CHAPTERS as OLD_SCIENCE } from './class8/scienceChapters';
import { CLASS_8_SOCIAL_CHAPTERS as OLD_SOCIAL } from './class8/socialChapters';
import { CLASS_8_ENGLISH_CHAPTERS as OLD_ENGLISH } from './class8/englishChapters';

// =======================================================================
// CLASS 8 - BRAND NEW NCERT CURRICULUM (NCF-SE / NEP 2020)
// Official Textbooks:
// • Science: Curiosity (Chapters 1 to 12)
// • Social Science: Exploring Society: India and Beyond (Chapters 1 to 15)
// • English: Poorvi (Units 1 to 5, Chapters 1 to 15)
// • Mathematics: Ganita Prakash (Part 1 & Part 2, Chapters 1 to 14)
// =======================================================================

export const CLASS_8_NEP_CHAPTERS: NCERTChapter[] = [
  ...CLASS_8_GANITA_PRAKASH_MATH_CHAPTERS,
  ...CLASS_8_CURIOSITY_SCIENCE_CHAPTERS,
  ...CLASS_8_EXPLORING_SOCIETY_CHAPTERS,
  ...CLASS_8_POORVI_ENGLISH_CHAPTERS
];

export const CLASS_8_RATIONALISED_CHAPTERS: NCERTChapter[] = [
  ...OLD_MATH,
  ...OLD_SCIENCE,
  ...OLD_SOCIAL,
  ...OLD_ENGLISH
];

// The default Class 8 curriculum is the brand-new NCF-SE / NEP series!
export const CLASS_8_CHAPTERS: NCERTChapter[] = CLASS_8_NEP_CHAPTERS;

export {
  CLASS_8_GANITA_PRAKASH_MATH_CHAPTERS,
  CLASS_8_CURIOSITY_SCIENCE_CHAPTERS,
  CLASS_8_EXPLORING_SOCIETY_CHAPTERS,
  CLASS_8_POORVI_ENGLISH_CHAPTERS
};
