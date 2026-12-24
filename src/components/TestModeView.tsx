import React, { useState, useEffect, useRef } from 'react';
import { 
  ClipboardCheck, 
  Play, 
  Clock, 
  CheckCircle2, 
  AlertCircle, 
  Flag, 
  RotateCcw, 
  ChevronRight, 
  ChevronLeft, 
  Award, 
  Sliders, 
  BookOpen, 
  Sparkles, 
  Printer, 
  ArrowLeft, 
  HelpCircle,
  Hash,
  History,
  Check,
  X,
  Plus
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { 
  ClassGrade, 
  SubjectName, 
  NCERTChapter, 
  ExamPaper, 
  ExamQuestion, 
  StudentExamSubmission, 
  QuestionEvaluation 
} from '../types';
import { DEFAULT_NCERT_CHAPTERS, GRADE_OPTIONS, SUBJECT_OPTIONS } from '../data/ncertCurriculum';
import { generateLocalExamPaper, evaluateStudentExamLocally, sanitizeQuestionText } from '../data/examGenerator';
import { MathMarkdown } from './MathMarkdown';
import { isSubjectMatch } from '../utils/subjectMatcher';
import { useTheme } from '../context/ThemeContext';

interface TestModeViewProps {
  selectedGrade: ClassGrade;
  selectedSubject: SubjectName;
  selectedChapter: NCERTChapter | null;
  onSelectGrade: (grade: ClassGrade) => void;
  onSelectSubject: (sub: SubjectName) => void;
  onSelectChapter: (chapter: NCERTChapter) => void;
  onSwitchToStudy: (prompt?: string) => void;
}

export const TestModeView: React.FC<TestModeViewProps> = ({
  selectedGrade,
  selectedSubject,
  selectedChapter,
  onSelectGrade,
  onSelectSubject,
  onSelectChapter,
  onSwitchToStudy
}) => {
  const { isDark } = useTheme();

  // Test Phase: 'config' | 'taking' | 'result'
  const [phase, setPhase] = useState<'config' | 'taking' | 'result'>('config');

  // Test Configuration State
  const [grade, setGrade] = useState<ClassGrade>(selectedGrade);
  const [subject, setSubject] = useState<SubjectName>(selectedSubject);
  
  // Available chapters for selected grade & subject
  const availableChapters = DEFAULT_NCERT_CHAPTERS.filter(
    c => c.grade === grade && isSubjectMatch(c.subject, subject)
  );

  // Selected Chapter IDs for multi-chapter test
  const [selectedChapterIds, setSelectedChapterIds] = useState<string[]>(() => {
    if (selectedChapter && selectedChapter.grade === grade) {
      return [selectedChapter.id];
    }
    return availableChapters.length > 0 ? [availableChapters[0].id] : [];
  });

  // Test parameters
  const [numQuestions, setNumQuestions] = useState<number>(5);
  const [maxMarks, setMaxMarks] = useState<number>(20);
  const [difficulty, setDifficulty] = useState<'standard' | 'cbse-board' | 'olympiad-hots'>('cbse-board');
  const [isGenerating, setIsGenerating] = useState(false);
  const [generationError, setGenerationError] = useState<string | null>(null);

  // Active Exam Paper & Student Responses
  const [activePaper, setActivePaper] = useState<ExamPaper | null>(null);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState<number>(0);
  const [studentAnswers, setStudentAnswers] = useState<Record<string, string>>({});
  const [flaggedQuestionIds, setFlaggedQuestionIds] = useState<string[]>([]);
  const [timeRemainingSeconds, setTimeRemainingSeconds] = useState<number>(0);
  const [timerActive, setTimerActive] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Evaluation Result
  const [submission, setSubmission] = useState<StudentExamSubmission | null>(null);

  // History of past tests in localStorage
  const [savedTests, setSavedTests] = useState<StudentExamSubmission[]>(() => {
    try {
      const stored = localStorage.getItem('askncertify_test_history');
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  const [showHistoryModal, setShowHistoryModal] = useState(false);
  const [showSubmitConfirm, setShowSubmitConfirm] = useState(false);
  const [reviewFilter, setReviewFilter] = useState<'all' | 'flagged'>('all');

  // Sync available chapters when grade or subject changes
  useEffect(() => {
    const chapters = DEFAULT_NCERT_CHAPTERS.filter(
      c => c.grade === grade && isSubjectMatch(c.subject, subject)
    );
    if (chapters.length > 0) {
      setSelectedChapterIds([chapters[0].id]);
    } else {
      setSelectedChapterIds([]);
    }
  }, [grade, subject]);

  // Countdown timer in 'taking' phase
  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;
    if (phase === 'taking' && timerActive && timeRemainingSeconds > 0) {
      interval = setInterval(() => {
        setTimeRemainingSeconds(prev => {
          if (prev <= 1) {
            clearInterval(interval!);
            handleAutoSubmit();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [phase, timerActive, timeRemainingSeconds]);

  // Format seconds to mm:ss
  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const handleToggleChapter = (chapterId: string) => {
    setSelectedChapterIds(prev => {
      if (prev.includes(chapterId)) {
        if (prev.length === 1) return prev; // Keep at least one
        return prev.filter(id => id !== chapterId);
      } else {
        return [...prev, chapterId];
      }
    });
  };

  const handleSelectAllChapters = () => {
    setSelectedChapterIds(availableChapters.map(c => c.id));
  };

  const handleClearAllChapters = () => {
    if (availableChapters.length > 0) {
      setSelectedChapterIds([availableChapters[0].id]);
    }
  };

  // Generate the exam
  const handleStartExam = async () => {
    if (selectedChapterIds.length === 0) {
      setGenerationError('Please select at least one chapter for the examination.');
      return;
    }

    setIsGenerating(true);
    setGenerationError(null);

    try {
      const activeChapters = availableChapters.filter(c => selectedChapterIds.includes(c.id));
      const chapterTitles = activeChapters.map(c => c.title);

      // Attempt AI backend test generation first for rich bespoke questions
      let generatedPaper: ExamPaper | null = null;

      try {
        const res = await fetch('/api/generate-exam', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            grade,
            subject,
            chapterTitles,
            numQuestions,
            maxMarks,
            difficulty
          })
        });

        if (res.ok) {
          const data = await res.json();
          if (data.success && data.examData && Array.isArray(data.examData.questions)) {
            const raw = data.examData;
            generatedPaper = {
              id: `exam-${Date.now()}`,
              title: raw.title || `${grade} ${subject} • CBSE Mock Examination`,
              grade,
              subject,
              chapterIds: selectedChapterIds,
              chapterTitles,
              totalMarks: maxMarks,
              numQuestions: raw.questions.length,
              timeLimitMinutes: Math.max(15, Math.round(maxMarks * 1.8)),
              instructions: raw.instructions || [
                'Read all questions carefully.',
                'State mathematical formulas in LaTeX and show all steps.'
              ],
              questions: raw.questions.map((q: any, i: number) => {
                let normIndex: number | undefined = undefined;
                if (typeof q.correctOptionIndex === 'number') {
                  normIndex = q.correctOptionIndex >= 0 && q.correctOptionIndex <= 3 
                    ? q.correctOptionIndex 
                    : Math.max(0, q.correctOptionIndex - 1);
                } else if (typeof q.correctOptionLetter === 'string') {
                  const c = q.correctOptionLetter.trim().toUpperCase().charCodeAt(0);
                  if (c >= 65 && c <= 68) normIndex = c - 65;
                } else if (typeof q.correctOptionIndex === 'string') {
                  const c = q.correctOptionIndex.trim().toUpperCase().charCodeAt(0);
                  if (c >= 65 && c <= 68) {
                    normIndex = c - 65;
                  } else {
                    const parsed = parseInt(q.correctOptionIndex, 10);
                    if (!isNaN(parsed)) normIndex = parsed >= 1 && parsed <= 4 ? parsed - 1 : parsed;
                  }
                }

                return {
                  id: `q-${i + 1}`,
                  questionNumber: i + 1,
                  text: sanitizeQuestionText(q.text || '', q.chapter || chapterTitles[0]),
                  type: q.type || (q.marks === 1 ? 'mcq' : 'short'),
                  marks: q.marks || 1,
                  chapter: q.chapter || chapterTitles[0],
                  options: Array.isArray(q.options) ? q.options.map((opt: string, optIdx: number) => {
                    const letter = String.fromCharCode(65 + optIdx);
                    return opt.startsWith(`${letter})`) ? opt : `${letter}) ${opt.replace(/^[A-D]\)\s*/, '')}`;
                  }) : undefined,
                  correctOptionIndex: normIndex,
                  markingCriteria: q.markingCriteria || ['Full step marks for accurate answer.'],
                  modelAnswer: q.modelAnswer || 'Full conceptual and step-wise explanation aligned with CBSE marking criteria.'
                };
              }),
              createdAt: Date.now()
            };
          }
        }
      } catch (apiErr) {
        console.warn('API generation failed, seamlessly falling back to local NCERT bank:', apiErr);
      }

      // If backend didn't produce paper, generate via local NCERT engine
      if (!generatedPaper) {
        generatedPaper = generateLocalExamPaper({
          grade,
          subject,
          chapterIds: selectedChapterIds,
          numQuestions,
          maxMarks,
          difficulty
        });
      }

      setActivePaper(generatedPaper);
      setStudentAnswers({});
      setFlaggedQuestionIds([]);
      setCurrentQuestionIndex(0);
      setTimeRemainingSeconds(generatedPaper.timeLimitMinutes * 60);
      setTimerActive(true);
      setPhase('taking');
    } catch (err: any) {
      console.error(err);
      setGenerationError('Failed to generate test. Please adjust options and try again.');
    } finally {
      setIsGenerating(false);
    }
  };

  // Submit test and evaluate
  const handleSubmitTest = async () => {
    if (!activePaper) return;
    setIsSubmitting(true);
    setShowSubmitConfirm(false);
    setTimerActive(false);

    try {
      const timeSpent = Math.max(1, activePaper.timeLimitMinutes * 60 - timeRemainingSeconds);

      // Local initial evaluation
      let evaluatedSubmission = evaluateStudentExamLocally(
        activePaper,
        studentAnswers,
        flaggedQuestionIds,
        timeSpent
      );

      // Attempt AI backend evaluation for subjective questions
      try {
        const evalRes = await fetch('/api/evaluate-exam', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            grade: activePaper.grade,
            subject: activePaper.subject,
            questions: activePaper.questions,
            answers: studentAnswers
          })
        });

        if (evalRes.ok) {
          const evalData = await evalRes.json();
          if (evalData.success && Array.isArray(evalData.evaluations)) {
            evalData.evaluations.forEach((item: any, idx: number) => {
              const targetId = item.questionId && evaluatedSubmission.evaluations[item.questionId]
                ? item.questionId
                : activePaper.questions[idx]?.id;

              if (targetId && evaluatedSubmission.evaluations[targetId]) {
                if (typeof item.marksAwarded === 'number') {
                  evaluatedSubmission.evaluations[targetId].marksAwarded = item.marksAwarded;
                }
                if (item.feedback) {
                  evaluatedSubmission.evaluations[targetId].feedback = item.feedback;
                }
                if (item.stepBreakdown && Array.isArray(item.stepBreakdown)) {
                  evaluatedSubmission.evaluations[targetId].stepBreakdown = item.stepBreakdown;
                }
              }
            });

            // Recompute total marks & percentage
            let newTotal = 0;
            Object.values(evaluatedSubmission.evaluations).forEach(e => {
              newTotal += e.marksAwarded;
            });
            evaluatedSubmission.totalMarksAwarded = Math.round(newTotal * 2) / 2;
            evaluatedSubmission.percentage = Math.round((newTotal / activePaper.totalMarks) * 100);
          }
        }
      } catch (err) {
        console.warn('AI evaluation error, local evaluation retained:', err);
      }

      setSubmission(evaluatedSubmission);
      setPhase('result');

      // Save to history
      const updatedHistory = [evaluatedSubmission, ...savedTests.slice(0, 19)];
      setSavedTests(updatedHistory);
      try {
        localStorage.setItem('askncertify_test_history', JSON.stringify(updatedHistory));
      } catch (e) {
        console.error('Failed to save test history:', e);
      }

      // Trigger celebratory confetti if score is >= 75%
      if (evaluatedSubmission.percentage >= 75) {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 }
        });
      }
    } catch (e) {
      console.error('Error submitting exam:', e);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleAutoSubmit = () => {
    handleSubmitTest();
  };

  const handleAnswerChange = (qId: string, value: string) => {
    setStudentAnswers(prev => ({ ...prev, [qId]: value }));
  };

  const handleToggleFlag = (qId: string) => {
    setFlaggedQuestionIds(prev =>
      prev.includes(qId) ? prev.filter(id => id !== qId) : [...prev, qId]
    );
  };

  const insertMathSymbol = (symbol: string) => {
    if (!activePaper) return;
    const currentQ = activePaper.questions[currentQuestionIndex];
    if (!currentQ) return;
    const currentVal = studentAnswers[currentQ.id] || '';
    setStudentAnswers(prev => ({
      ...prev,
      [currentQ.id]: currentVal ? `${currentVal} ${symbol}` : symbol
    }));
  };

  // =========================================================================
  // VIEW 1: TEST BUILDER CONFIGURATION
  // =========================================================================
  if (phase === 'config') {
    const subjectsForGrade = SUBJECT_OPTIONS[grade] || ['Mathematics', 'Science', 'Social Science', 'English'];

    return (
      <div className={`w-full max-w-5xl mx-auto px-3 sm:px-6 py-4 sm:py-6 animate-in fade-in duration-200 transition-colors ${
        isDark ? 'text-slate-100' : 'text-slate-900'
      }`}>
        {/* Header Banner */}
        <div className={`mb-5 border rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-colors ${
          isDark 
            ? 'bg-gradient-to-r from-slate-900 via-slate-900/90 to-slate-950 border-slate-800 shadow-2xl' 
            : 'bg-gradient-to-r from-amber-50/70 via-white to-amber-50/40 border-slate-200/90 shadow-sm'
        }`}>
          <div className="flex items-center gap-3.5">
            <div className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 border ${
              isDark 
                ? 'bg-amber-500/10 border-amber-500/30 text-amber-400' 
                : 'bg-amber-100 border-amber-300 text-amber-800'
            }`}>
              <ClipboardCheck className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h1 className={`text-lg sm:text-xl font-extrabold tracking-tight ${isDark ? 'text-white' : 'text-slate-950'}`}>
                  CBSE Multi-Question Examination Generator
                </h1>
                <span className={`text-[10px] font-black uppercase px-2 py-0.5 rounded border ${
                  isDark ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40' : 'bg-emerald-100 text-emerald-900 border-emerald-300'
                }`}>
                  NEP 2025-27
                </span>
              </div>
              <p className={`text-xs mt-0.5 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                Generate authentic multi-question board papers with step-by-step CBSE marking schemes.
              </p>
            </div>
          </div>

          {savedTests.length > 0 && (
            <button
              id="view-test-history-btn"
              onClick={() => setShowHistoryModal(true)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors shrink-0 cursor-pointer ${
                isDark 
                  ? 'bg-slate-800 hover:bg-slate-700 text-slate-200 border-slate-700' 
                  : 'bg-white hover:bg-slate-100 text-slate-800 border-slate-300 shadow-2xs'
              }`}
            >
              <History className={`w-4 h-4 ${isDark ? 'text-amber-400' : 'text-amber-600'}`} />
              <span>Past Tests ({savedTests.length})</span>
            </button>
          )}
        </div>

        {generationError && (
          <div className="mb-4 p-3 rounded-xl bg-rose-950/60 border border-rose-800/80 text-rose-200 text-xs flex items-center gap-2">
            <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" />
            <span>{generationError}</span>
          </div>
        )}

        {/* Configuration Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          {/* Left Column: Grade, Subject & Chapters (2 cols) */}
          <div className="lg:col-span-2 space-y-4">
            {/* Step 1: Class and Subject Selector */}
            <div className={`border rounded-xl p-4 shadow-xs transition-colors ${
              isDark ? 'bg-slate-900/90 border-slate-800' : 'bg-white border-slate-200'
            }`}>
              <div className="flex items-center justify-between mb-2.5">
                <span className={`text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 ${
                  isDark ? 'text-slate-400' : 'text-slate-700'
                }`}>
                  <Hash className={`w-3.5 h-3.5 ${isDark ? 'text-amber-400' : 'text-amber-600'}`} />
                  1. Select Target Class & Subject
                </span>
                <span className={`text-[11px] font-bold ${isDark ? 'text-amber-400' : 'text-amber-700'}`}>
                  {grade} • {subject}
                </span>
              </div>

              {/* Class Pills */}
              <div className="flex items-center gap-1.5 overflow-x-auto pb-2">
                {GRADE_OPTIONS.map((g) => (
                  <button
                    key={g}
                    onClick={() => {
                      setGrade(g);
                      onSelectGrade(g);
                      const newSubs = SUBJECT_OPTIONS[g];
                      if (newSubs && !newSubs.includes(subject)) {
                        setSubject(newSubs[0] as SubjectName);
                        onSelectSubject(newSubs[0] as SubjectName);
                      }
                    }}
                    className={`px-3 py-1 rounded-lg text-xs font-bold transition-all shrink-0 cursor-pointer ${
                      grade === g
                        ? 'bg-amber-500 text-slate-950 shadow-md shadow-amber-500/20'
                        : isDark
                          ? 'bg-slate-800/90 text-slate-300 hover:bg-slate-700 hover:text-white border border-slate-700/60'
                          : 'bg-slate-100 text-slate-700 hover:bg-slate-200 border border-slate-200'
                    }`}
                  >
                    {g}
                  </button>
                ))}
              </div>

              {/* Subject Pills */}
              <div className={`flex items-center gap-1.5 overflow-x-auto pt-2 border-t ${
                isDark ? 'border-slate-800/80' : 'border-slate-100'
              }`}>
                {subjectsForGrade.map((sub) => (
                  <button
                    key={sub}
                    onClick={() => {
                      setSubject(sub as SubjectName);
                      onSelectSubject(sub as SubjectName);
                    }}
                    className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-all shrink-0 cursor-pointer ${
                      subject === sub
                        ? 'bg-blue-600 text-white shadow-md shadow-blue-600/20 font-bold'
                        : isDark
                          ? 'bg-slate-800/80 text-slate-300 hover:bg-slate-700 hover:text-white border border-slate-700/50'
                          : 'bg-slate-100 text-slate-700 hover:bg-slate-200 border border-slate-200'
                    }`}
                  >
                    {sub}
                  </button>
                ))}
              </div>
            </div>

            {/* Step 2: Multi-Chapter Selector */}
            <div className={`border rounded-xl p-4 shadow-xs transition-colors ${
              isDark ? 'bg-slate-900/90 border-slate-800' : 'bg-white border-slate-200'
            }`}>
              <div className="flex items-center justify-between mb-2">
                <span className={`text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 ${
                  isDark ? 'text-slate-400' : 'text-slate-700'
                }`}>
                  <BookOpen className={`w-3.5 h-3.5 ${isDark ? 'text-amber-400' : 'text-amber-600'}`} />
                  2. Select Chapters for the Test ({selectedChapterIds.length} Selected)
                </span>
                <div className="flex items-center gap-2 text-[11px]">
                  <button
                    onClick={handleSelectAllChapters}
                    className={`hover:underline font-bold cursor-pointer ${
                      isDark ? 'text-amber-400' : 'text-amber-700'
                    }`}
                  >
                    Select All
                  </button>
                  <span className={isDark ? 'text-slate-600' : 'text-slate-300'}>•</span>
                  <button
                    onClick={handleClearAllChapters}
                    className={`hover:underline font-medium cursor-pointer ${
                      isDark ? 'text-slate-400' : 'text-slate-600'
                    }`}
                  >
                    Clear All
                  </button>
                </div>
              </div>

              {availableChapters.length === 0 ? (
                <div className={`text-center py-6 text-xs ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>
                  No chapters found for this subject.
                </div>
              ) : (
                <div className="max-h-60 overflow-y-auto space-y-1.5 pr-1">
                  {availableChapters.map((chapter) => {
                    const isChecked = selectedChapterIds.includes(chapter.id);
                    return (
                      <div
                        key={chapter.id}
                        onClick={() => handleToggleChapter(chapter.id)}
                        className={`p-2.5 rounded-lg border flex items-center justify-between gap-3 cursor-pointer transition-colors ${
                          isChecked
                            ? isDark
                              ? 'bg-amber-500/10 border-amber-500/50 text-white'
                              : 'bg-amber-50 border-amber-400 text-slate-950 font-medium'
                            : isDark
                              ? 'bg-slate-950/60 border-slate-800 text-slate-400 hover:border-slate-700'
                              : 'bg-slate-50 border-slate-200 text-slate-700 hover:border-slate-300 hover:bg-slate-100'
                        }`}
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <div className={`w-4 h-4 rounded flex items-center justify-center text-[10px] font-bold shrink-0 ${
                            isChecked 
                              ? 'bg-amber-500 text-slate-950' 
                              : isDark 
                                ? 'border border-slate-600 bg-slate-800' 
                                : 'border border-slate-300 bg-white'
                          }`}>
                            {isChecked && <Check className="w-3 h-3 stroke-[3]" />}
                          </div>
                          <div className="truncate">
                            <span className={`text-[11px] font-bold mr-1.5 ${
                              isDark ? 'text-amber-400' : 'text-amber-700'
                            }`}>
                              Ch {chapter.chapterNumber}
                            </span>
                            <span className={`text-xs font-semibold ${
                              isChecked 
                                ? isDark ? 'text-white' : 'text-slate-950'
                                : isDark ? 'text-slate-200' : 'text-slate-800'
                            }`}>
                              {chapter.title}
                            </span>
                            {chapter.part && (
                              <span className={`ml-1.5 text-[10px] font-normal ${
                                isDark ? 'text-slate-400' : 'text-slate-500'
                              }`}>
                                ({chapter.part})
                              </span>
                            )}
                          </div>
                        </div>

                        <span className={`text-[10px] font-mono shrink-0 ${
                          isDark ? 'text-slate-500' : 'text-slate-400'
                        }`}>
                          {chapter.keyConcepts.length} concepts
                        </span>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>

          {/* Right Column: Test Parameters & Launch (1 col) */}
          <div className="space-y-4">
            {/* Step 3: Maximum Marks & Question Counts */}
            <div className={`border rounded-xl p-4 shadow-xs space-y-4 transition-colors ${
              isDark ? 'bg-slate-900/90 border-slate-800' : 'bg-white border-slate-200'
            }`}>
              <span className={`text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 ${
                isDark ? 'text-slate-400' : 'text-slate-700'
              }`}>
                <Sliders className={`w-3.5 h-3.5 ${isDark ? 'text-amber-400' : 'text-amber-600'}`} />
                3. Examination Parameters
              </span>

              {/* Number of Questions */}
              <div>
                <div className="flex items-center justify-between text-xs mb-1.5">
                  <label className={`font-semibold ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
                    Total Questions:
                  </label>
                  <span className={`font-extrabold ${isDark ? 'text-amber-400' : 'text-amber-700'}`}>
                    {numQuestions} Questions
                  </span>
                </div>
                <div className="flex items-center gap-1.5">
                  {[5, 8, 10, 15, 20].map((count) => (
                    <button
                      key={count}
                      onClick={() => setNumQuestions(count)}
                      className={`flex-1 py-1 rounded-md text-xs font-bold transition-colors cursor-pointer ${
                        numQuestions === count
                          ? 'bg-amber-500 text-slate-950 shadow-xs'
                          : isDark
                            ? 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                            : 'bg-slate-100 text-slate-700 hover:bg-slate-200 border border-slate-200'
                      }`}
                    >
                      {count}
                    </button>
                  ))}
                </div>
              </div>

              {/* Maximum Marks */}
              <div>
                <div className="flex items-center justify-between text-xs mb-1.5">
                  <label className={`font-semibold ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
                    Maximum Marks (MM):
                  </label>
                  <span className={`font-extrabold ${isDark ? 'text-amber-400' : 'text-amber-700'}`}>
                    {maxMarks} Marks
                  </span>
                </div>
                <div className="flex items-center gap-1.5">
                  {[15, 20, 25, 40, 50, 80].map((marks) => (
                    <button
                      key={marks}
                      onClick={() => setMaxMarks(marks)}
                      className={`flex-1 py-1 rounded-md text-xs font-bold transition-colors cursor-pointer ${
                        maxMarks === marks
                          ? 'bg-emerald-600 text-white shadow-xs font-bold'
                          : isDark
                            ? 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                            : 'bg-slate-100 text-slate-700 hover:bg-slate-200 border border-slate-200'
                      }`}
                    >
                      {marks}M
                    </button>
                  ))}
                </div>
              </div>

              {/* Difficulty Level */}
              <div>
                <label className={`block text-xs font-semibold mb-1.5 ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
                  Exam Standard / Rigour:
                </label>
                <div className="grid grid-cols-3 gap-1 text-[11px]">
                  {[
                    { id: 'standard', label: 'Standard' },
                    { id: 'cbse-board', label: 'CBSE Board' },
                    { id: 'olympiad-hots', label: 'HOTS' }
                  ].map((d) => (
                    <button
                      key={d.id}
                      onClick={() => setDifficulty(d.id as any)}
                      className={`py-1.5 rounded-md font-semibold text-center transition-colors cursor-pointer ${
                        difficulty === d.id
                          ? 'bg-slate-700 text-white border border-slate-600'
                          : isDark
                            ? 'bg-slate-950/60 text-slate-400 hover:bg-slate-800 border border-slate-800/80'
                            : 'bg-slate-100 text-slate-700 hover:bg-slate-200 border border-slate-200'
                      }`}
                    >
                      {d.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Estimated Time */}
              <div className={`p-2.5 rounded-lg border text-xs flex items-center justify-between ${
                isDark 
                  ? 'bg-slate-950/80 border-slate-800 text-slate-400' 
                  : 'bg-slate-50 border-slate-200 text-slate-600'
              }`}>
                <div className="flex items-center gap-1.5">
                  <Clock className={`w-3.5 h-3.5 ${isDark ? 'text-amber-400' : 'text-amber-600'}`} />
                  <span>Allotted Exam Time:</span>
                </div>
                <span className={`font-bold ${isDark ? 'text-slate-200' : 'text-slate-900'}`}>
                  {Math.round(maxMarks * 1.8)} Minutes
                </span>
              </div>

              {/* Launch Button */}
              <button
                id="generate-test-paper-btn"
                onClick={handleStartExam}
                disabled={isGenerating || selectedChapterIds.length === 0}
                className="w-full py-3 bg-gradient-to-r from-amber-500 to-amber-400 hover:from-amber-400 hover:to-amber-300 text-slate-950 font-black text-xs sm:text-sm rounded-xl shadow-md flex items-center justify-center gap-2 transition-all transform active:scale-98 cursor-pointer disabled:opacity-50"
              >
                {isGenerating ? (
                  <>
                    <Sparkles className="w-4 h-4 animate-spin text-slate-950" />
                    <span>Generating CBSE Test Paper...</span>
                  </>
                ) : (
                  <>
                    <Play className="w-4 h-4 fill-current" />
                    <span>Create & Start Test ({maxMarks} Marks)</span>
                  </>
                )}
              </button>
            </div>

            {/* Quick Practice Tip */}
            <div className={`p-3 border rounded-xl text-[11px] space-y-1 ${
              isDark 
                ? 'bg-slate-900/50 border-slate-800/80 text-slate-400' 
                : 'bg-amber-50/60 border-amber-200 text-slate-700'
            }`}>
              <strong className={`block font-semibold ${isDark ? 'text-amber-400' : 'text-amber-800'}`}>
                CBSE Evaluation Notice:
              </strong>
              <span>Questions include 1M MCQs, 2-3M short answers, and 4-5M numericals/long derivations. Every submission is graded with full step breakdown.</span>
            </div>
          </div>
        </div>

        {/* Past Tests Modal */}
        {showHistoryModal && (
          <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-xs flex items-center justify-center p-4">
            <div className={`border rounded-2xl max-w-2xl w-full max-h-[80vh] flex flex-col shadow-2xl overflow-hidden ${
              isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
            }`}>
              <div className={`p-4 border-b flex items-center justify-between ${
                isDark ? 'bg-slate-950 border-slate-800' : 'bg-slate-50 border-slate-200'
              }`}>
                <div className="flex items-center gap-2">
                  <History className={`w-4 h-4 ${isDark ? 'text-amber-400' : 'text-amber-600'}`} />
                  <h3 className={`text-sm font-bold ${isDark ? 'text-white' : 'text-slate-950'}`}>
                    Your Completed Tests History
                  </h3>
                </div>
                <button
                  onClick={() => setShowHistoryModal(false)}
                  className={`p-1 rounded-md transition-colors ${
                    isDark ? 'text-slate-400 hover:text-white hover:bg-slate-800' : 'text-slate-500 hover:text-slate-900 hover:bg-slate-100'
                  }`}
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="p-4 overflow-y-auto space-y-2 flex-1">
                {savedTests.map((test, index) => (
                  <div
                    key={test.id || index}
                    className={`p-3 rounded-xl border flex items-center justify-between gap-3 transition-colors ${
                      isDark 
                        ? 'bg-slate-950 border-slate-800 hover:border-amber-500/40' 
                        : 'bg-slate-50 border-slate-200 hover:border-amber-400'
                    }`}
                  >
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className={`text-xs font-bold ${isDark ? 'text-white' : 'text-slate-950'}`}>
                          {test.paper.title}
                        </span>
                        <span className={`text-[10px] font-bold px-1.5 py-0.2 rounded ${
                          isDark ? 'bg-amber-500/20 text-amber-300' : 'bg-amber-100 text-amber-900'
                        }`}>
                          {test.percentage}%
                        </span>
                      </div>
                      <p className={`text-[11px] ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                        Score: <strong>{test.totalMarksAwarded}/{test.paper.totalMarks} Marks</strong> • Grade: {test.gradeLabel} • {new Date(test.submittedAt).toLocaleDateString()}
                      </p>
                    </div>

                    <button
                      onClick={() => {
                        setSubmission(test);
                        setActivePaper(test.paper);
                        setShowHistoryModal(false);
                        setPhase('result');
                      }}
                      className="px-2.5 py-1 text-xs font-bold rounded-lg bg-amber-500/20 hover:bg-amber-500 text-amber-300 hover:text-slate-950 transition-colors shrink-0 cursor-pointer"
                    >
                      View Report
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  // =========================================================================
  // VIEW 2: ACTIVE TEST TAKING ROOM
  // =========================================================================
  if (phase === 'taking' && activePaper) {
    const currentQ = activePaper.questions[currentQuestionIndex];
    const isLastQ = currentQuestionIndex === activePaper.questions.length - 1;
    const isFirstQ = currentQuestionIndex === 0;
    const isFlagged = flaggedQuestionIds.includes(currentQ.id);
    const studentAns = studentAnswers[currentQ.id] || '';

    // Count answered
    const answeredCount = Object.keys(studentAnswers).filter(k => studentAnswers[k]?.trim()).length;

    return (
      <div className={`w-full max-w-5xl mx-auto px-2 sm:px-4 py-2 sm:py-4 flex flex-col min-h-[85vh] transition-colors ${
        isDark ? 'text-slate-100' : 'text-slate-900'
      }`}>
        {/* Compact Sticky Top Control Bar */}
        <div className={`border rounded-xl px-3.5 py-2.5 flex items-center justify-between gap-2 mb-3 transition-colors ${
          isDark 
            ? 'bg-slate-900/95 border-slate-800 shadow-2xl' 
            : 'bg-white/95 border-slate-200 shadow-sm'
        }`}>
          <div className="flex items-center gap-3 min-w-0">
            <div className={`w-7 h-7 rounded-lg flex items-center justify-center font-black text-xs shrink-0 border ${
              isDark 
                ? 'bg-amber-500/10 border-amber-500/30 text-amber-400' 
                : 'bg-amber-100 border-amber-300 text-amber-800'
            }`}>
              Q{currentQuestionIndex + 1}
            </div>
            <div className="truncate">
              <span className={`text-xs font-bold block truncate ${isDark ? 'text-white' : 'text-slate-950'}`}>
                {activePaper.title}
              </span>
              <span className={`text-[10px] ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                Question {currentQuestionIndex + 1} of {activePaper.questions.length} • {answeredCount}/{activePaper.questions.length} Attempted
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {/* Live Countdown Timer */}
            <div className={`px-2.5 py-1 rounded-lg font-mono text-xs font-bold flex items-center gap-1.5 border ${
              timeRemainingSeconds <= 300
                ? isDark
                  ? 'bg-rose-950/80 border-rose-600 text-rose-300 animate-pulse'
                  : 'bg-rose-50 border-rose-300 text-rose-700 animate-pulse'
                : isDark
                  ? 'bg-slate-950 border-slate-700 text-amber-400'
                  : 'bg-amber-50 border-amber-300 text-amber-800 font-bold'
            }`}>
              <Clock className="w-3.5 h-3.5" />
              <span>{formatTime(timeRemainingSeconds)}</span>
            </div>

            {/* Submit Button */}
            <button
              id="submit-test-room-btn"
              onClick={() => setShowSubmitConfirm(true)}
              className="px-3 py-1 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-lg shadow-xs transition-colors cursor-pointer"
            >
              Submit Exam
            </button>
          </div>
        </div>

        {/* Question Palette Strip */}
        <div className={`border rounded-xl px-3 py-2 mb-3 flex items-center gap-1.5 overflow-x-auto transition-colors ${
          isDark ? 'bg-slate-900/60 border-slate-800/80' : 'bg-slate-100/90 border-slate-200'
        }`}>
          <span className={`text-[10px] font-semibold uppercase tracking-wider mr-1 shrink-0 ${
            isDark ? 'text-slate-400' : 'text-slate-600'
          }`}>
            Jump to:
          </span>
          {activePaper.questions.map((q, idx) => {
            const hasAns = !!(studentAnswers[q.id] && studentAnswers[q.id].trim());
            const isFlg = flaggedQuestionIds.includes(q.id);
            const isCurr = idx === currentQuestionIndex;

            let pillClass = isDark ? 'bg-slate-800 text-slate-400 hover:bg-slate-700' : 'bg-white text-slate-700 hover:bg-slate-200 border border-slate-200';
            if (isCurr) {
              pillClass = 'ring-2 ring-amber-400 bg-amber-500 text-slate-950 font-black shadow-xs';
            } else if (isFlg) {
              pillClass = isDark ? 'bg-purple-900/60 text-purple-200 border border-purple-500' : 'bg-purple-100 text-purple-800 border border-purple-300 font-bold';
            } else if (hasAns) {
              pillClass = isDark ? 'bg-emerald-900/60 text-emerald-200 border border-emerald-500/50' : 'bg-emerald-100 text-emerald-800 border border-emerald-300 font-bold';
            }

            return (
              <button
                key={q.id}
                onClick={() => setCurrentQuestionIndex(idx)}
                className={`w-7 h-7 rounded-lg text-xs font-bold transition-all shrink-0 flex items-center justify-center cursor-pointer ${pillClass}`}
                title={`Question ${idx + 1} (${q.marks}M)`}
              >
                {idx + 1}
              </button>
            );
          })}
        </div>

        {/* Question Area Card */}
        <div className={`border rounded-2xl p-4 sm:p-6 shadow-md flex-1 flex flex-col justify-between transition-colors ${
          isDark ? 'bg-slate-900/90 border-slate-800' : 'bg-white border-slate-200'
        }`}>
          <div>
            {/* Question Header meta */}
            <div className={`flex items-center justify-between gap-2 mb-3 pb-2.5 border-b ${
              isDark ? 'border-slate-800' : 'border-slate-200'
            }`}>
              <div className="flex items-center gap-2 flex-wrap">
                <span className={`text-[11px] font-bold px-2 py-0.5 rounded border ${
                  isDark ? 'bg-amber-500/20 text-amber-300 border-amber-500/30' : 'bg-amber-100 text-amber-900 border-amber-300'
                }`}>
                  Question {currentQ.questionNumber}
                </span>
                <span className={`text-[11px] font-bold px-2 py-0.5 rounded border ${
                  isDark ? 'bg-blue-900/40 text-blue-300 border-blue-700/50' : 'bg-blue-100 text-blue-900 border-blue-300'
                }`}>
                  {currentQ.marks} {currentQ.marks === 1 ? 'Mark' : 'Marks'}
                </span>
                <span className={`text-[10px] ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                  Chapter: <strong className={isDark ? 'text-slate-200' : 'text-slate-800'}>{currentQ.chapter}</strong>
                </span>
              </div>

              <button
                onClick={() => handleToggleFlag(currentQ.id)}
                className={`flex items-center gap-1 text-xs px-2.5 py-1 rounded-lg border transition-colors cursor-pointer ${
                  isFlagged
                    ? isDark ? 'bg-purple-950 text-purple-300 border-purple-600' : 'bg-purple-100 text-purple-800 border-purple-300 font-bold'
                    : isDark ? 'bg-slate-800 text-slate-400 border-slate-700 hover:text-white' : 'bg-slate-100 text-slate-600 border-slate-200 hover:text-slate-900'
                }`}
              >
                <Flag className="w-3 h-3" />
                <span>{isFlagged ? 'Flagged' : 'Flag for Review'}</span>
              </button>
            </div>

            {/* Question Text with KaTeX */}
            <div className={`text-sm sm:text-base leading-relaxed mb-4 font-medium ${
              isDark ? 'text-slate-100' : 'text-slate-900'
            }`}>
              <MathMarkdown content={currentQ.text} isDark={isDark} />
            </div>

            {/* MCQ Options OR Written Answer Input */}
            {currentQ.type === 'mcq' && currentQ.options ? (
              <div className="space-y-2 mt-4 max-w-2xl">
                <span className={`text-xs font-semibold block mb-1 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                  Choose the correct option:
                </span>
                {currentQ.options.map((opt, optIdx) => {
                  const letter = String.fromCharCode(65 + optIdx);
                  const isSelected = 
                    studentAns === letter || 
                    studentAns === opt || 
                    studentAns === `${optIdx}`;

                  return (
                    <button
                      key={optIdx}
                      onClick={() => handleAnswerChange(currentQ.id, letter)}
                      className={`w-full text-left p-3 rounded-xl border flex items-center gap-3 transition-all cursor-pointer ${
                        isSelected
                          ? isDark
                            ? 'bg-amber-500/15 border-amber-500 text-white ring-1 ring-amber-500'
                            : 'bg-amber-50 border-amber-500 text-slate-950 ring-1 ring-amber-500 font-bold shadow-xs'
                          : isDark
                            ? 'bg-slate-950/80 border-slate-800 text-slate-300 hover:border-slate-700 hover:bg-slate-800/50'
                            : 'bg-slate-50 border-slate-200 text-slate-700 hover:border-slate-300 hover:bg-slate-100'
                      }`}
                    >
                      <div className={`w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${
                        isSelected 
                          ? 'bg-amber-500 text-slate-950' 
                          : isDark 
                            ? 'border border-slate-600 text-slate-400' 
                            : 'border border-slate-300 text-slate-600 bg-white'
                      }`}>
                        {letter}
                      </div>
                      <span className="text-xs sm:text-sm font-medium">{opt}</span>
                    </button>
                  );
                })}
              </div>
            ) : (
              <div className="mt-4 space-y-2">
                <div className="flex items-center justify-between flex-wrap gap-1">
                  <label className={`text-xs font-semibold ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
                    Write your complete answer / derivation steps:
                  </label>

                  {/* Math Helper Chips */}
                  <div className="flex items-center gap-1 overflow-x-auto pb-1 text-[11px]">
                    <span className={`mr-1 ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>Insert:</span>
                    {['$x^2$', '$\\frac{a}{b}$', '$\\sqrt{x}$', '$\\pi$', '$\\Omega$', '$\\pm$', '$\\text{cm}^2$'].map((sym) => (
                      <button
                        key={sym}
                        type="button"
                        onClick={() => insertMathSymbol(sym)}
                        className={`px-1.5 py-0.5 rounded border font-mono text-[10px] cursor-pointer transition-colors ${
                          isDark 
                            ? 'bg-slate-800 hover:bg-slate-700 text-amber-300 border-slate-700' 
                            : 'bg-slate-100 hover:bg-slate-200 text-amber-800 border-slate-300 font-semibold'
                        }`}
                      >
                        {sym.replace(/[$\\]/g, '')}
                      </button>
                    ))}
                  </div>
                </div>

                <textarea
                  id={`test-answer-input-${currentQ.id}`}
                  rows={6}
                  value={studentAns}
                  onChange={(e) => handleAnswerChange(currentQ.id, e.target.value)}
                  placeholder="State Given Data, standard NCERT formulas in LaTeX ($...$), step-by-step calculation, and final answer with units..."
                  className={`w-full text-xs sm:text-sm p-3 rounded-xl border font-mono leading-relaxed focus:ring-2 focus:ring-amber-500 focus:outline-none transition-colors ${
                    isDark 
                      ? 'border-slate-700 bg-slate-950 text-slate-100 placeholder-slate-500' 
                      : 'border-slate-300 bg-slate-50 text-slate-900 placeholder-slate-400 shadow-inner'
                  }`}
                />

                {studentAns && (
                  <div className={`p-2.5 rounded-lg border text-xs ${
                    isDark ? 'bg-slate-950/60 border-slate-800/80' : 'bg-slate-50 border-slate-200'
                  }`}>
                    <span className={`text-[10px] uppercase font-bold block mb-1 ${
                      isDark ? 'text-slate-500' : 'text-slate-600'
                    }`}>
                      Live Mathematical Preview:
                    </span>
                    <MathMarkdown content={studentAns} isDark={isDark} />
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Bottom Navigation Buttons */}
          <div className={`pt-4 mt-6 border-t flex items-center justify-between gap-3 ${
            isDark ? 'border-slate-800' : 'border-slate-200'
          }`}>
            <button
              onClick={() => setCurrentQuestionIndex(prev => Math.max(0, prev - 1))}
              disabled={isFirstQ}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold disabled:opacity-30 disabled:cursor-not-allowed transition-colors cursor-pointer ${
                isDark 
                  ? 'bg-slate-800 hover:bg-slate-700 text-slate-200' 
                  : 'bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-200'
              }`}
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Previous</span>
            </button>

            <div className={`text-xs font-medium ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
              Question {currentQuestionIndex + 1} of {activePaper.questions.length}
            </div>

            {isLastQ ? (
              <button
                onClick={() => setShowSubmitConfirm(true)}
                className="flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-bold bg-emerald-600 hover:bg-emerald-500 text-white shadow-md transition-colors cursor-pointer"
              >
                <span>Review & Finish Exam</span>
                <CheckCircle2 className="w-4 h-4" />
              </button>
            ) : (
              <button
                onClick={() => setCurrentQuestionIndex(prev => Math.min(activePaper.questions.length - 1, prev + 1))}
                className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-bold bg-amber-500 hover:bg-amber-400 text-slate-950 shadow-md transition-colors cursor-pointer"
              >
                <span>Next Question</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Submit Confirmation Modal */}
        {showSubmitConfirm && (
          <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-xs flex items-center justify-center p-4">
            <div className={`border rounded-2xl max-w-md w-full p-5 shadow-2xl transition-colors ${
              isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
            }`}>
              <h3 className={`text-base font-bold mb-1 ${isDark ? 'text-white' : 'text-slate-950'}`}>
                Submit Examination Paper?
              </h3>
              <p className={`text-xs mb-4 ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
                You have answered <strong>{answeredCount} of {activePaper.questions.length}</strong> questions.
                {activePaper.questions.length - answeredCount > 0 && (
                  <span className={`block mt-1 font-semibold ${isDark ? 'text-amber-400' : 'text-amber-700'}`}>
                    ⚠️ You have {activePaper.questions.length - answeredCount} unattempted questions remaining.
                  </span>
                )}
              </p>

              <div className="flex justify-end gap-2.5">
                <button
                  onClick={() => setShowSubmitConfirm(false)}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-medium cursor-pointer transition-colors ${
                    isDark 
                      ? 'bg-slate-800 hover:bg-slate-700 text-slate-300' 
                      : 'bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-200'
                  }`}
                >
                  Continue Test
                </button>
                <button
                  id="confirm-exam-submission-btn"
                  onClick={handleSubmitTest}
                  disabled={isSubmitting}
                  className="px-4 py-1.5 rounded-lg text-xs font-bold bg-emerald-600 hover:bg-emerald-500 text-white flex items-center gap-1.5 shadow-md cursor-pointer disabled:opacity-50"
                >
                  {isSubmitting ? 'Grading Answer Sheet...' : 'Yes, Submit & Evaluate'}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  // =========================================================================
  // VIEW 3: CBSE TEST REPORT & STEP-BY-STEP EVALUATION
  // =========================================================================
  if (phase === 'result' && submission && activePaper) {
    return (
      <div className={`w-full max-w-5xl mx-auto px-3 sm:px-6 py-4 sm:py-6 animate-in fade-in duration-200 transition-colors ${
        isDark ? 'text-slate-100' : 'text-slate-900'
      }`}>
        {/* Scorecard Hero Banner */}
        <div className={`border rounded-2xl p-5 sm:p-6 mb-6 transition-colors ${
          isDark 
            ? 'bg-gradient-to-r from-slate-900 via-slate-900 to-slate-950 border-slate-800 shadow-2xl' 
            : 'bg-gradient-to-r from-amber-50/70 via-white to-amber-50/40 border-slate-200 shadow-sm'
        }`}>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <Award className={`w-5 h-5 ${isDark ? 'text-amber-400' : 'text-amber-600'}`} />
                <span className={`text-xs font-bold uppercase tracking-wider ${
                  isDark ? 'text-amber-400' : 'text-amber-700'
                }`}>
                  Official CBSE Evaluation Report Card
                </span>
              </div>
              <h2 className={`text-lg sm:text-xl font-extrabold ${isDark ? 'text-white' : 'text-slate-950'}`}>
                {activePaper.title}
              </h2>
              <p className={`text-xs mt-0.5 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                Syllabus: {activePaper.chapterTitles.join(' • ')}
              </p>
            </div>

            {/* Score Pill */}
            <div className="flex items-center gap-3 shrink-0">
              <div className={`px-4 py-2 rounded-xl border text-center ${
                isDark ? 'bg-slate-950 border-slate-800' : 'bg-white border-slate-200 shadow-2xs'
              }`}>
                <span className={`text-2xl sm:text-3xl font-black block ${
                  isDark ? 'text-amber-400' : 'text-amber-700'
                }`}>
                  {submission.totalMarksAwarded} / {activePaper.totalMarks}
                </span>
                <span className={`text-[10px] font-bold uppercase tracking-wider ${
                  isDark ? 'text-slate-400' : 'text-slate-500'
                }`}>
                  Marks Obtained ({submission.percentage}%)
                </span>
              </div>

              <div className={`px-3 py-2 rounded-xl border text-center ${
                isDark ? 'bg-emerald-500/10 border-emerald-500/30' : 'bg-emerald-50 border-emerald-300'
              }`}>
                <span className={`text-sm font-extrabold block ${
                  isDark ? 'text-emerald-400' : 'text-emerald-800'
                }`}>
                  {submission.gradeLabel}
                </span>
                <span className={`text-[10px] ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                  CBSE Band
                </span>
              </div>
            </div>
          </div>

          {/* Action Row */}
          <div className={`mt-4 pt-3 border-t flex flex-wrap items-center justify-between gap-2 ${
            isDark ? 'border-slate-800' : 'border-slate-200'
          }`}>
            <span className={`text-xs ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
              Time Spent: <strong>{Math.round(submission.timeSpentSeconds / 60)} minutes</strong>
            </span>

            <div className="flex items-center gap-2">
              <button
                onClick={() => window.print()}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer transition-colors ${
                  isDark 
                    ? 'bg-slate-800 hover:bg-slate-700 text-slate-200 border-slate-700' 
                    : 'bg-white hover:bg-slate-100 text-slate-700 border-slate-300 shadow-2xs'
                }`}
              >
                <Printer className="w-3.5 h-3.5" />
                <span>Print Paper</span>
              </button>

              <button
                onClick={() => {
                  setPhase('config');
                  setActivePaper(null);
                  setSubmission(null);
                }}
                className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-bold bg-amber-500 hover:bg-amber-400 text-slate-950 shadow-md cursor-pointer transition-colors"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Create New Test</span>
              </button>
            </div>
          </div>
        </div>

        {/* Detailed Question-by-Question Evaluation Breakdown */}
        <div className="space-y-4">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <h3 className={`text-sm font-bold uppercase tracking-wider ${
              isDark ? 'text-slate-300' : 'text-slate-700'
            }`}>
              Step-by-Step Question Breakdown & Model Solutions:
            </h3>

            {/* Flagged questions filter tabs */}
            <div className="flex items-center gap-2">
              <button
                onClick={() => setReviewFilter('all')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-colors ${
                  reviewFilter === 'all'
                    ? 'bg-amber-500 text-slate-950 font-bold shadow'
                    : isDark
                      ? 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200 border border-slate-200'
                }`}
              >
                All Questions ({activePaper.questions.length})
              </button>
              {submission.flaggedQuestionIds && submission.flaggedQuestionIds.length > 0 && (
                <button
                  onClick={() => setReviewFilter('flagged')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 cursor-pointer transition-colors ${
                    reviewFilter === 'flagged'
                      ? 'bg-purple-600 text-white font-bold shadow'
                      : isDark
                        ? 'bg-purple-950/60 text-purple-300 border border-purple-800/60 hover:bg-purple-900/60'
                        : 'bg-purple-50 text-purple-800 border border-purple-200 hover:bg-purple-100'
                  }`}
                >
                  <Flag className="w-3.5 h-3.5" />
                  <span>Flagged for Review ({submission.flaggedQuestionIds.length})</span>
                </button>
              )}
            </div>
          </div>

          {(reviewFilter === 'flagged' && submission.flaggedQuestionIds?.length
            ? activePaper.questions.filter(q => submission.flaggedQuestionIds.includes(q.id))
            : activePaper.questions
          ).map((q, idx) => {
            const evalResult = submission.evaluations[q.id];
            const studentAns = submission.answers[q.id];
            const isFullMarks = evalResult && evalResult.marksAwarded === q.marks;
            const isFlaggedQ = submission.flaggedQuestionIds?.includes(q.id);
            const cleanText = sanitizeQuestionText(q.text, q.chapter);

            return (
              <div
                key={q.id}
                className={`border rounded-2xl p-4 sm:p-5 shadow-xs space-y-3 transition-colors ${
                  isDark 
                    ? `bg-slate-900/90 ${isFlaggedQ ? 'border-purple-600/60 ring-1 ring-purple-600/30' : 'border-slate-800'}` 
                    : `bg-white ${isFlaggedQ ? 'border-purple-300 ring-1 ring-purple-200' : 'border-slate-200'}`
                }`}
              >
                {/* Header */}
                <div className={`flex items-center justify-between gap-2 pb-2 border-b flex-wrap ${
                  isDark ? 'border-slate-800' : 'border-slate-200'
                }`}>
                  <div className="flex items-center gap-2">
                    <span className={`text-xs font-bold px-2 py-0.5 rounded ${
                      isDark ? 'bg-slate-800 text-slate-300' : 'bg-slate-100 text-slate-800'
                    }`}>
                      Question {q.questionNumber || idx + 1}
                    </span>
                    <span className={`text-xs font-medium ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                      {q.chapter}
                    </span>
                    {isFlaggedQ && (
                      <span className={`flex items-center gap-1 text-[11px] font-bold px-2 py-0.5 rounded border ${
                        isDark 
                          ? 'bg-purple-950 text-purple-300 border-purple-700' 
                          : 'bg-purple-100 text-purple-800 border-purple-300'
                      }`}>
                        <Flag className="w-3 h-3" />
                        Flagged
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-2">
                    <span className={`text-xs font-black px-2.5 py-1 rounded-lg border ${
                      isFullMarks
                        ? isDark ? 'bg-emerald-950/80 text-emerald-300 border-emerald-600' : 'bg-emerald-50 text-emerald-800 border-emerald-300'
                        : evalResult && evalResult.marksAwarded > 0
                        ? isDark ? 'bg-amber-950/80 text-amber-300 border-amber-600' : 'bg-amber-50 text-amber-800 border-amber-300'
                        : isDark ? 'bg-rose-950/80 text-rose-300 border-rose-600' : 'bg-rose-50 text-rose-800 border-rose-300'
                    }`}>
                      {evalResult ? `${evalResult.marksAwarded} / ${q.marks} Marks` : `0 / ${q.marks}`}
                    </span>
                  </div>
                </div>

                {/* Question Text */}
                <div className={`text-xs sm:text-sm font-medium ${isDark ? 'text-slate-100' : 'text-slate-900'}`}>
                  <MathMarkdown content={cleanText} isDark={isDark} />
                </div>

                {/* Student's Response */}
                <div className={`p-3 rounded-xl border text-xs ${
                  isDark ? 'bg-slate-950 border-slate-800/80' : 'bg-slate-50 border-slate-200'
                }`}>
                  <span className={`text-[10px] font-bold uppercase tracking-wider block mb-1 ${
                    isDark ? 'text-slate-400' : 'text-slate-600'
                  }`}>
                    Your Submitted Answer:
                  </span>
                  {studentAns ? (
                    <div className={isDark ? 'text-slate-200' : 'text-slate-900 font-medium'}>
                      <MathMarkdown content={studentAns} isDark={isDark} />
                    </div>
                  ) : (
                    <span className={`italic ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>
                      No answer submitted (Unattempted)
                    </span>
                  )}
                </div>

                {/* Examiner's Feedback & Step Marks */}
                {evalResult && (
                  <div className={`p-3 rounded-xl border text-xs space-y-1.5 ${
                    isDark 
                      ? 'bg-amber-500/10 border-amber-500/30 text-slate-200' 
                      : 'bg-amber-50/80 border-amber-300 text-slate-900'
                  }`}>
                    <div className={`flex items-center gap-1.5 font-bold ${
                      isDark ? 'text-amber-400' : 'text-amber-900'
                    }`}>
                      <Award className="w-3.5 h-3.5" />
                      <span>CBSE Examiner Marking & Step Breakdown:</span>
                    </div>
                    <p className={`leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-800'}`}>
                      {evalResult.feedback}
                    </p>
                    {evalResult.stepBreakdown && (
                      <ul className={`list-disc pl-4 text-[11px] space-y-0.5 ${
                        isDark ? 'text-slate-400' : 'text-slate-700'
                      }`}>
                        {evalResult.stepBreakdown.map((step, sIdx) => (
                          <li key={sIdx}>{step}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                )}

                {/* Model CBSE Answer */}
                <div className={`p-3 rounded-xl border text-xs space-y-1.5 ${
                  isDark ? 'bg-slate-950 border-slate-800' : 'bg-emerald-50/50 border-emerald-200'
                }`}>
                  <span className={`text-[10px] font-bold uppercase tracking-wider block ${
                    isDark ? 'text-emerald-400' : 'text-emerald-900'
                  }`}>
                    Official CBSE Model 100% Answer:
                  </span>
                  <div className={isDark ? 'text-slate-300' : 'text-slate-900 font-medium'}>
                    <MathMarkdown content={q.modelAnswer} isDark={isDark} />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  return null;
};
