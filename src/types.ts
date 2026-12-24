export type ClassGrade = 'Class 6' | 'Class 7' | 'Class 8' | 'Class 9' | 'Class 10' | 'Class 11' | 'Class 12';

export type SubjectName = 
  | 'Mathematics'
  | 'Physics'
  | 'Chemistry'
  | 'Biology'
  | 'Science'
  | 'Social Science'
  | 'History'
  | 'Geography'
  | 'Economics'
  | 'Political Science'
  | 'English'
  | 'Accountancy'
  | 'Business Studies';

export interface NCERTDefinition {
  term: string;
  definition: string;
  context?: string;
}

export interface NCERTHotsQuestion {
  question: string;
  reasoning: string;
  ncertConcept: string;
  marks?: number;
}

export interface NCERTChapter {
  id: string;
  grade: ClassGrade;
  subject: SubjectName;
  chapterNumber: number;
  title: string;
  part?: 'Part 1' | 'Part 2' | 'Part 1 & 2' | 'History' | 'Geography' | 'Civics' | 'Economics' | string;
  keyConcepts: string[];
  sampleQuestions: string[];
  summary?: string;
  detailedNotes?: string;
  ncertDefinitions?: NCERTDefinition[];
  hotsQuestions?: NCERTHotsQuestion[];
  formulas?: { name: string; formula: string; explanation?: string; description?: string }[];
  isCustom?: boolean;
}

export interface RAGCitation {
  text: string;
  source_file: string;
  page: number;
  grade?: string;
  subject?: string;
  chapter?: string;
  score: number;
  chunk_id: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  timestamp: number;
  image?: string; // base64 data url if multimodal question
  citations?: RAGCitation[]; // verbatim NCERT PDF excerpts from ChromaDB RAG
  chapterContext?: {
    grade: string;
    subject: string;
    chapterTitle: string;
  };
  isTestEvaluation?: boolean;
  scoreAwarded?: {
    marksObtained: number;
    totalMarks: number;
    feedback: string;
  };
}

export interface PracticeQuestionRequest {
  grade: ClassGrade;
  subject: SubjectName;
  chapterTitle: string;
  questionType: 'MCQ (1 Mark)' | 'Short Answer (2 Marks)' | 'Long Answer (3 Marks)' | 'Detailed / Derivation (5 Marks)' | 'Case-Based (4 Marks)';
  topic?: string;
}

export interface TestSubmission {
  originalQuestion: string;
  studentAnswer: string;
  topic: string;
  grade?: string;
  subject?: string;
}

export type ExamQuestionType = 'mcq' | 'short' | 'long' | 'case_study';

export interface ExamQuestion {
  id: string;
  questionNumber: number;
  text: string;
  type: ExamQuestionType;
  marks: number;
  chapter: string;
  options?: string[]; // For MCQs: ['A) ...', 'B) ...', 'C) ...', 'D) ...']
  correctOptionIndex?: number; // 0, 1, 2, 3
  markingCriteria: string[];
  modelAnswer: string;
  keyFormula?: string;
  diagramDescription?: string;
}

export interface ExamPaper {
  id: string;
  title: string;
  grade: ClassGrade;
  subject: SubjectName;
  chapterIds: string[];
  chapterTitles: string[];
  totalMarks: number;
  numQuestions: number;
  timeLimitMinutes: number;
  instructions: string[];
  questions: ExamQuestion[];
  createdAt: number;
}

export interface QuestionEvaluation {
  marksAwarded: number;
  maxMarks: number;
  feedback: string;
  stepBreakdown?: string[];
  modelComparison?: string;
}

export interface StudentExamSubmission {
  id: string;
  paper: ExamPaper;
  answers: Record<string, string>; // questionId -> student answer
  flaggedQuestionIds: string[];
  timeSpentSeconds: number;
  submittedAt: number;
  evaluations: Record<string, QuestionEvaluation>;
  totalMarksAwarded: number;
  percentage: number;
  gradeLabel: string; // e.g. 'A1', 'A2', 'B1'
  evaluated: boolean;
}

export type ActiveAppPage = 'home' | 'test' | 'study' | 'curriculum' | 'examprep';

