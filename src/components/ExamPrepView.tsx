import React, { useState, useMemo, useRef, useEffect } from 'react';
import { 
  BookOpen, 
  FileText, 
  Sparkles, 
  Printer, 
  Copy, 
  Check, 
  CheckSquare, 
  Square, 
  Search, 
  ChevronRight, 
  ClipboardCheck, 
  Download, 
  Layers, 
  Bookmark, 
  Lightbulb, 
  HelpCircle, 
  Calculator, 
  ArrowUp,
  ArrowRight,
  Filter,
  Eye,
  SlidersHorizontal,
  GraduationCap,
  Trophy,
  CheckCircle2,
  Circle,
  AlertCircle,
  ChevronDown,
  ChevronUp,
  RotateCcw,
  Award,
  Sparkles as SparklesIcon
} from 'lucide-react';
import { ClassGrade, SubjectName, NCERTChapter } from '../types';
import { GRADE_OPTIONS, SUBJECT_OPTIONS, DEFAULT_NCERT_CHAPTERS } from '../data/ncertCurriculum';
import { MathMarkdown } from './MathMarkdown';
import { ChapterVisualFigures } from './ChapterVisualFigures';
import { getChapterPracticeQuestions, ChapterPracticeQuestion } from '../data/practiceQuestionsGenerator';
import { isSubjectMatch } from '../utils/subjectMatcher';
import { useTheme } from '../context/ThemeContext';

interface ExamPrepViewProps {
  selectedGrade: ClassGrade;
  selectedSubject: SubjectName;
  selectedChapter: NCERTChapter | null;
  onSelectGrade: (grade: ClassGrade) => void;
  onSelectSubject: (sub: SubjectName) => void;
  onSelectChapter: (chap: NCERTChapter) => void;
  onStartExamWithChapters: (grade: ClassGrade, subject: SubjectName, chapterIds: string[]) => void;
  onAskTutor: (prompt: string) => void;
}

type NotesFilterMode = 'all' | 'quick' | 'theory' | 'definitions' | 'questions';
type FontSizeSetting = 'normal' | 'large' | 'compact';

export const ExamPrepView: React.FC<ExamPrepViewProps> = ({
  selectedGrade,
  selectedSubject,
  selectedChapter,
  onSelectGrade,
  onSelectSubject,
  onSelectChapter,
  onStartExamWithChapters,
  onAskTutor
}) => {
  const { isDark } = useTheme();

  // Grade & Subject Selection
  const [grade, setGrade] = useState<ClassGrade>(selectedGrade);
  const [subject, setSubject] = useState<SubjectName>(selectedSubject);

  // Synchronize when parent changes grade or subject
  useEffect(() => {
    setGrade(selectedGrade);
  }, [selectedGrade]);

  useEffect(() => {
    setSubject(selectedSubject);
  }, [selectedSubject]);

  const availableSubjects = SUBJECT_OPTIONS[grade] || ['Mathematics', 'Science', 'Social Science', 'English'];

  // All available chapters for current grade and subject strictly using isSubjectMatch
  const availableChapters = useMemo(() => {
    return DEFAULT_NCERT_CHAPTERS.filter(
      c => c.grade === grade && isSubjectMatch(c.subject, subject)
    );
  }, [grade, subject]);

  // Multi-chapter selection for Exam Prep (default to all chapters or active chapter)
  const [selectedChapterIds, setSelectedChapterIds] = useState<string[]>(() => {
    return availableChapters.map(c => c.id);
  });

  // Keep selectedChapterIds in sync whenever grade/subject/availableChapters changes
  useEffect(() => {
    const validIds = availableChapters.map(c => c.id);
    setSelectedChapterIds(prev => {
      const validPrev = prev.filter(id => validIds.includes(id));
      return validPrev.length > 0 ? validPrev : validIds;
    });
    setActiveChapterIndex(0);
  }, [availableChapters]);

  // When grade or subject changes, select all chapters of that new grade/subject by default
  const handleGradeChange = (newGrade: ClassGrade) => {
    setGrade(newGrade);
    onSelectGrade(newGrade);
    const newSubs = SUBJECT_OPTIONS[newGrade];
    const newSub = (newSubs && newSubs.includes(subject)) ? subject : (newSubs?.[0] as SubjectName || 'Mathematics');
    setSubject(newSub);
    onSelectSubject(newSub);
    const chaps = DEFAULT_NCERT_CHAPTERS.filter(c => c.grade === newGrade && isSubjectMatch(c.subject, newSub));
    setSelectedChapterIds(chaps.map(c => c.id));
  };

  const handleSubjectChange = (newSub: SubjectName) => {
    setSubject(newSub);
    onSelectSubject(newSub);
    const chaps = DEFAULT_NCERT_CHAPTERS.filter(c => c.grade === grade && isSubjectMatch(c.subject, newSub));
    setSelectedChapterIds(chaps.map(c => c.id));
  };

  // Toggle single chapter selection
  const toggleChapter = (id: string) => {
    setSelectedChapterIds(prev => {
      if (prev.includes(id)) {
        if (prev.length === 1) return prev; // Keep at least one
        return prev.filter(item => item !== id);
      } else {
        return [...prev, id];
      }
    });
  };

  const handleSelectAll = () => {
    setSelectedChapterIds(availableChapters.map(c => c.id));
  };

  const handleClearSelection = () => {
    if (availableChapters.length > 0) {
      setSelectedChapterIds([availableChapters[0].id]);
    }
  };

  // Filter mode: All, Quick Revision, Theory, Definitions, HOTS/Questions
  const [filterMode, setFilterMode] = useState<NotesFilterMode>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [fontSize, setFontSize] = useState<FontSizeSetting>('normal');
  const [copied, setCopied] = useState(false);
  const [activeChapterIndex, setActiveChapterIndex] = useState(0);

  // Practice Questions Progress Management (persisted in localStorage)
  const storageKey = `askncertify_checked_practice_${grade}_${subject}`;
  const [checkedQuestions, setCheckedQuestions] = useState<Record<string, boolean>>(() => {
    try {
      const saved = localStorage.getItem(storageKey);
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  // Reload checked questions when grade or subject switches
  useEffect(() => {
    try {
      const saved = localStorage.getItem(storageKey);
      setCheckedQuestions(saved ? JSON.parse(saved) : {});
    } catch {
      setCheckedQuestions({});
    }
  }, [storageKey]);

  // MCQ selections: questionId -> selectedOptionIndex
  const [mcqAnswers, setMcqAnswers] = useState<Record<string, number>>({});
  // Subjective answers reveal states: questionId -> boolean
  const [revealedSolutions, setRevealedSolutions] = useState<Record<string, boolean>>({});
  // Student self-drafted answers: questionId -> string
  const [userDrafts, setUserDrafts] = useState<Record<string, string>>({});
  // Filter only unchecked questions toggle
  const [showOnlyUnchecked, setShowOnlyUnchecked] = useState(false);

  // Pre-generate practice questions map for all available chapters
  const chapterPracticeQuestionsMap = useMemo(() => {
    const map: Record<string, ChapterPracticeQuestion[]> = {};
    availableChapters.forEach(chap => {
      map[chap.id] = getChapterPracticeQuestions(chap);
    });
    return map;
  }, [availableChapters]);

  // Selected chapters in strict serial order (Chapter 1, 2, 3...)
  const selectedChaptersSerial = useMemo(() => {
    return availableChapters
      .filter(c => selectedChapterIds.includes(c.id))
      .sort((a, b) => (a.chapterNumber || 0) - (b.chapterNumber || 0));
  }, [availableChapters, selectedChapterIds]);

  // Filtered by search query if any
  const displayedChapters = useMemo(() => {
    if (!searchQuery.trim()) return selectedChaptersSerial;
    const q = searchQuery.toLowerCase().trim();
    return selectedChaptersSerial.filter(c => 
      c.title.toLowerCase().includes(q) ||
      (c.summary && c.summary.toLowerCase().includes(q)) ||
      c.keyConcepts.some(kc => kc.toLowerCase().includes(q)) ||
      (c.detailedNotes && c.detailedNotes.toLowerCase().includes(q)) ||
      (c.ncertDefinitions && c.ncertDefinitions.some(d => d.term.toLowerCase().includes(q) || d.definition.toLowerCase().includes(q)))
    );
  }, [selectedChaptersSerial, searchQuery]);

  // Copy entire combined notes to clipboard in formatted Markdown
  const handleCopyAllNotes = () => {
    let markdown = `# ${grade} ${subject} • Combined Examination Preparation Notes\n`;
    markdown += `Generated by Askncertify | NEP 2025-27 Aligned Syllabus\n`;
    markdown += `Chapters Included (${selectedChaptersSerial.length}): ${selectedChaptersSerial.map(c => `Chapter ${c.chapterNumber}: ${c.title}`).join(', ')}\n\n`;
    markdown += `---\n\n`;

    selectedChaptersSerial.forEach((chap, idx) => {
      markdown += `## [Chapter ${chap.chapterNumber || idx + 1}] ${chap.title} ${chap.part ? `(${chap.part})` : ''}\n\n`;
      if (chap.summary) {
        markdown += `### Chapter Synopsis:\n${chap.summary}\n\n`;
      }

      markdown += `### Key Revision Concepts:\n`;
      chap.keyConcepts.forEach((kc, i) => {
        markdown += `${i + 1}. ${kc}\n`;
      });
      markdown += `\n`;

      if (chap.detailedNotes) {
        markdown += `### Core Academic Notes:\n${chap.detailedNotes}\n\n`;
      }

      if (chap.ncertDefinitions && chap.ncertDefinitions.length > 0) {
        markdown += `### Official NCERT Glossary & Definitions:\n`;
        chap.ncertDefinitions.forEach(d => {
          markdown += `* **${d.term}**: ${d.definition} *(Source: ${d.context || 'NCERT Textbook'})*\n`;
        });
        markdown += `\n`;
      }

      if (chap.hotsQuestions && chap.hotsQuestions.length > 0) {
        markdown += `### High-Yield Expected CBSE Questions & HOTS:\n`;
        chap.hotsQuestions.forEach((h, i) => {
          markdown += `**Q${i + 1}**: ${h.question}\n**NCERT Model Answer**: ${h.reasoning}\n**Core Concept**: ${h.ncertConcept}\n\n`;
        });
      }

      markdown += `\n---\n\n`;
    });

    navigator.clipboard.writeText(markdown);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  // Print function triggers browser print
  const handlePrint = () => {
    window.print();
  };

  // Scroll to chapter
  const scrollToChapter = (chapterId: string, index: number) => {
    setActiveChapterIndex(index);
    const el = document.getElementById(`prep-chapter-${chapterId}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  // Launch test mode with these exact chapters
  const handleLaunchTest = () => {
    onStartExamWithChapters(grade, subject, selectedChapterIds);
  };

  // All practice questions across currently displayed chapters
  const allSyllabusPracticeQuestions = useMemo(() => {
    return displayedChapters.flatMap(c => chapterPracticeQuestionsMap[c.id] || []);
  }, [displayedChapters, chapterPracticeQuestionsMap]);

  const totalPracticeQuestions = allSyllabusPracticeQuestions.length;
  const checkedCount = useMemo(() => {
    return allSyllabusPracticeQuestions.filter(q => checkedQuestions[q.id]).length;
  }, [allSyllabusPracticeQuestions, checkedQuestions]);

  const progressPercent = totalPracticeQuestions > 0 
    ? Math.round((checkedCount / totalPracticeQuestions) * 100) 
    : 0;

  // Toggle single question checked status
  const toggleQuestionChecked = (qId: string) => {
    setCheckedQuestions(prev => {
      const next = { ...prev, [qId]: !prev[qId] };
      try {
        localStorage.setItem(storageKey, JSON.stringify(next));
      } catch (e) {
        console.error(e);
      }
      return next;
    });
  };

  // MCQ Selection handler (auto-checks question as verified)
  const handleSelectMcqOption = (q: ChapterPracticeQuestion, optIdx: number) => {
    setMcqAnswers(prev => ({ ...prev, [q.id]: optIdx }));
    if (!checkedQuestions[q.id]) {
      setCheckedQuestions(prev => {
        const next = { ...prev, [q.id]: true };
        try {
          localStorage.setItem(storageKey, JSON.stringify(next));
        } catch (e) {}
        return next;
      });
    }
  };

  const handleResetProgress = () => {
    if (window.confirm(`Reset checked status for all practice questions in ${grade} ${subject}?`)) {
      setCheckedQuestions({});
      setMcqAnswers({});
      setRevealedSolutions({});
      try {
        localStorage.removeItem(storageKey);
      } catch (e) {}
    }
  };

  const handleJumpToNextUnchecked = () => {
    const nextUnchecked = allSyllabusPracticeQuestions.find(q => !checkedQuestions[q.id]);
    if (nextUnchecked) {
      const el = document.getElementById(`practice-q-${nextUnchecked.id}`);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        el.classList.add('ring-2', 'ring-amber-400');
        setTimeout(() => el.classList.remove('ring-2', 'ring-amber-400'), 2500);
      }
    }
  };

  return (
    <div className={`w-full max-w-6xl mx-auto px-3 sm:px-6 py-4 sm:py-6 ${isDark ? 'text-slate-100' : 'text-slate-900'} animate-in fade-in duration-200 space-y-6`}>
      
      {/* Top Banner (Screen Only) */}
      <div className="print:hidden relative overflow-hidden rounded-2xl bg-gradient-to-r from-slate-900 via-slate-900/95 to-slate-950 border border-slate-800 p-5 sm:p-7 shadow-2xl">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-2 flex-wrap">
              <span className="bg-amber-500/20 text-amber-300 border border-amber-500/40 text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded flex items-center gap-1">
                <BookOpen className="w-3 h-3" />
                Exam Prep Mode
              </span>
              <span className="bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded">
                Serial-Wise Combined Notes
              </span>
              <span className="text-slate-400 text-xs font-mono">
                {selectedChaptersSerial.length} Chapter{selectedChaptersSerial.length !== 1 ? 's' : ''} Selected
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight leading-tight">
              CBSE & NCERT <span className="text-amber-400">Exam Prep Compendium</span>
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-2xl leading-relaxed">
              Select any chapters or your entire term syllabus to generate a seamless, serial-wise unified study guide with comprehensive theory, official NCERT definitions, formulas, and high-yield CBSE model answers.
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              id="examprep-print-btn"
              onClick={handlePrint}
              className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-xs font-bold transition-all cursor-pointer shadow-sm hover:scale-102"
              title="Print or Save as PDF"
            >
              <Printer className="w-3.5 h-3.5 text-amber-400" />
              <span>Print / PDF</span>
            </button>

            <button
              id="examprep-copy-all-btn"
              onClick={handleCopyAllNotes}
              className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-xs font-bold transition-all cursor-pointer shadow-sm hover:scale-102"
              title="Copy all combined notes to clipboard"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5 text-amber-400" />}
              <span>{copied ? 'Copied All!' : 'Copy Notes'}</span>
            </button>

            <button
              id="examprep-launch-test-btn"
              onClick={handleLaunchTest}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-black transition-all cursor-pointer shadow-md shadow-amber-500/20 hover:scale-102"
            >
              <ClipboardCheck className="w-4 h-4" />
              <span>Test This Syllabus</span>
            </button>
          </div>
        </div>

        {/* Syllabus Selection Controls (Grade & Subject) */}
        <div className="mt-5 pt-4 border-t border-slate-800/80 flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2">
            <span className="text-xs text-slate-400 font-semibold">Grade:</span>
            <select
              id="examprep-grade-select"
              value={grade}
              onChange={(e) => handleGradeChange(e.target.value as ClassGrade)}
              aria-label="Select Academic Grade"
              className="bg-slate-800 text-white text-xs font-bold rounded-lg px-2.5 py-1.5 border border-slate-700 focus:outline-none focus:border-amber-500 cursor-pointer"
            >
              {GRADE_OPTIONS.map(g => (
                <option key={g} value={g} className="bg-slate-900 text-white">{g}</option>
              ))}
            </select>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs text-slate-400 font-semibold">Subject:</span>
            <select
              id="examprep-subject-select"
              value={subject}
              onChange={(e) => handleSubjectChange(e.target.value as SubjectName)}
              aria-label="Select Subject"
              className="bg-slate-800 text-white text-xs font-bold rounded-lg px-2.5 py-1.5 border border-slate-700 focus:outline-none focus:border-amber-500 cursor-pointer"
            >
              {availableSubjects.map(s => (
                <option key={s} value={s} className="bg-slate-900 text-white">{s}</option>
              ))}
            </select>
          </div>

          <div className="flex-1 min-w-[200px] relative">
            <Search className="w-3.5 h-3.5 absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              id="examprep-search-input"
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search concepts, formulas, or topics in selected notes..."
              className="w-full bg-slate-800/80 border border-slate-700/80 rounded-lg pl-8 pr-3 py-1.5 text-xs text-white placeholder-slate-400 focus:outline-none focus:border-amber-500"
            />
            {searchQuery && (
              <button 
                onClick={() => setSearchQuery('')}
                className="absolute right-2 top-1/2 -translate-y-1/2 text-[10px] text-slate-400 hover:text-white"
              >
                Clear
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Chapter Selection Matrix (Screen Only) */}
      <div className="print:hidden bg-slate-900/90 rounded-2xl border border-slate-800 p-4 sm:p-5 shadow-lg space-y-3">
        <div className="flex items-center justify-between flex-wrap gap-2">
          <div className="flex items-center gap-2">
            <Layers className="w-4 h-4 text-amber-400" />
            <span className="text-xs sm:text-sm font-bold text-white">Select Syllabus Chapters to Combine:</span>
            <span className="bg-slate-800 text-slate-300 text-[11px] font-mono px-2 py-0.5 rounded-full border border-slate-700">
              {selectedChapterIds.length} of {availableChapters.length} active
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              id="examprep-select-all-btn"
              onClick={handleSelectAll}
              className="text-xs font-bold text-amber-400 hover:text-amber-300 hover:underline cursor-pointer"
            >
              Select All (Full Term)
            </button>
            <span className="text-slate-600">•</span>
            <button
              id="examprep-clear-btn"
              onClick={handleClearSelection}
              className="text-xs font-medium text-slate-400 hover:text-white cursor-pointer"
            >
              Reset to 1st Chapter
            </button>
          </div>
        </div>

        {/* Chapter Checklist Pills */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 pt-1 max-h-56 overflow-y-auto pr-1">
          {availableChapters.map((chap) => {
            const isSelected = selectedChapterIds.includes(chap.id);
            return (
              <div
                key={chap.id}
                onClick={() => toggleChapter(chap.id)}
                className={`flex items-start gap-2.5 p-2.5 rounded-xl border text-xs cursor-pointer transition-all ${
                  isSelected
                    ? 'bg-amber-500/10 border-amber-500/50 text-white shadow-xs'
                    : 'bg-slate-800/40 border-slate-800 text-slate-400 hover:border-slate-700 hover:text-slate-300'
                }`}
              >
                <div className="mt-0.5 shrink-0">
                  {isSelected ? (
                    <CheckSquare className="w-4 h-4 text-amber-400" />
                  ) : (
                    <Square className="w-4 h-4 text-slate-500" />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-bold truncate">
                    Ch {chap.chapterNumber || '•'}: {chap.title}
                  </div>
                  <div className="text-[10px] text-slate-400 flex items-center gap-2 mt-0.5">
                    <span>{chap.keyConcepts.length} concepts</span>
                    {chap.ncertDefinitions && <span>• {chap.ncertDefinitions.length} defs</span>}
                    {chap.hotsQuestions && <span>• {chap.hotsQuestions.length} HOTS</span>}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Notes Content Filter Tabs */}
        <div className="pt-2 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-1 bg-slate-950 p-1 rounded-xl border border-slate-800">
            <button
              onClick={() => setFilterMode('all')}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition-all cursor-pointer ${
                filterMode === 'all' ? 'bg-amber-500 text-slate-950' : 'text-slate-400 hover:text-white'
              }`}
            >
              Complete Notes
            </button>
            <button
              onClick={() => setFilterMode('quick')}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition-all cursor-pointer ${
                filterMode === 'quick' ? 'bg-amber-500 text-slate-950' : 'text-slate-400 hover:text-white'
              }`}
            >
              Quick Revision Bullets
            </button>
            <button
              onClick={() => setFilterMode('theory')}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition-all cursor-pointer ${
                filterMode === 'theory' ? 'bg-amber-500 text-slate-950' : 'text-slate-400 hover:text-white'
              }`}
            >
              In-Depth Theory
            </button>
            <button
              onClick={() => setFilterMode('definitions')}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition-all cursor-pointer ${
                filterMode === 'definitions' ? 'bg-amber-500 text-slate-950' : 'text-slate-400 hover:text-white'
              }`}
            >
              Definitions Glossary
            </button>
            <button
              onClick={() => setFilterMode('questions')}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition-all cursor-pointer ${
                filterMode === 'questions' ? 'bg-amber-500 text-slate-950' : 'text-slate-400 hover:text-white'
              }`}
            >
              HOTS & Expected Questions
            </button>
          </div>

          <div className="flex items-center gap-1 text-slate-400 text-xs">
            <span>Font Size:</span>
            <button 
              onClick={() => setFontSize('compact')} 
              className={`px-2 py-0.5 rounded text-[11px] font-bold ${fontSize === 'compact' ? 'bg-slate-700 text-white' : 'hover:text-white'}`}
            >
              A-
            </button>
            <button 
              onClick={() => setFontSize('normal')} 
              className={`px-2 py-0.5 rounded text-[11px] font-bold ${fontSize === 'normal' ? 'bg-slate-700 text-white' : 'hover:text-white'}`}
            >
              A
            </button>
            <button 
              onClick={() => setFontSize('large')} 
              className={`px-2 py-0.5 rounded text-[11px] font-bold ${fontSize === 'large' ? 'bg-slate-700 text-white' : 'hover:text-white'}`}
            >
              A+
            </button>
          </div>
        </div>
      </div>

      {/* Main Combined Notes Layout with Sticky Serial Chapter Outline */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        
        {/* Left Sticky Serial Chapter Navigation Index (Desktop Only) */}
        <div className="print:hidden hidden lg:block lg:col-span-1 space-y-3">
          <div className="sticky top-20 bg-slate-900/90 rounded-2xl border border-slate-800 p-4 shadow-lg space-y-3 max-h-[calc(100vh-6rem)] overflow-y-auto">
            <div className="flex items-center justify-between pb-2 border-b border-slate-800">
              <span className="text-xs font-black tracking-wider text-slate-300 uppercase">
                Serial Index ({selectedChaptersSerial.length})
              </span>
              <span className="text-[10px] text-amber-400 font-mono">
                CBSE NEP
              </span>
            </div>

            <nav className="space-y-1">
              {selectedChaptersSerial.map((chap, idx) => {
                const isActive = idx === activeChapterIndex;
                return (
                  <button
                    key={chap.id}
                    onClick={() => scrollToChapter(chap.id, idx)}
                    className={`w-full text-left px-2.5 py-2 rounded-xl text-xs transition-all flex items-start gap-2 cursor-pointer ${
                      isActive
                        ? 'bg-amber-500 text-slate-950 font-bold shadow-xs'
                        : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                    }`}
                  >
                    <span className={`w-5 h-5 rounded-md flex items-center justify-center text-[10px] font-black shrink-0 ${
                      isActive ? 'bg-slate-950 text-amber-400' : 'bg-slate-800 text-slate-400'
                    }`}>
                      {chap.chapterNumber || idx + 1}
                    </span>
                    <span className="truncate leading-tight mt-0.5">
                      {chap.title}
                    </span>
                  </button>
                );
              })}
            </nav>

            <div className="pt-3 border-t border-slate-800 space-y-2">
              <button
                onClick={handleLaunchTest}
                className="w-full flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 border border-amber-500/40 text-xs font-bold transition-all cursor-pointer"
              >
                <ClipboardCheck className="w-3.5 h-3.5" />
                <span>Test This Syllabus</span>
              </button>
            </div>
          </div>
        </div>

        {/* Right Main Combined Notes Scroll Content (Screen + Print) */}
        <div className="lg:col-span-3 space-y-8">
          
          {/* Print Header (Visible ONLY during print) */}
          <div className="hidden print:block text-slate-900 border-b-2 border-slate-900 pb-4 mb-6">
            <div className="text-xl font-black">{grade} {subject} • Combined Examination Notes</div>
            <div className="text-sm font-semibold text-slate-700">Askncertify Academic Platform • NEP 2025-27 Aligned Syllabus</div>
            <div className="text-xs text-slate-600 mt-1">
              Chapters Included: {selectedChaptersSerial.map(c => `Chapter ${c.chapterNumber}: ${c.title}`).join(', ')}
            </div>
          </div>

          {/* Syllabus Practice Questions Progress Bar Widget (Screen only) */}
          <div className="print:hidden bg-gradient-to-br from-slate-900 via-slate-900 to-slate-950 rounded-2xl border border-slate-800 p-5 shadow-xl space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 border ${
                  progressPercent === 100 
                    ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/40' 
                    : progressPercent > 0 
                      ? 'bg-amber-500/20 text-amber-400 border-amber-500/40' 
                      : 'bg-slate-800 text-slate-400 border-slate-700'
                }`}>
                  <Trophy className="w-5 h-5" />
                </div>
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-xs font-black uppercase tracking-wider text-amber-400">
                      Syllabus Practice Mastery
                    </span>
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-black bg-slate-800 border border-slate-700 text-slate-300">
                      {checkedCount} / {totalPracticeQuestions} Checked
                    </span>
                    {progressPercent === 100 && (
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-black bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 flex items-center gap-1">
                        <CheckCircle2 className="w-3 h-3" />
                        100% Exam Ready
                      </span>
                    )}
                  </div>
                  <div className="text-sm font-bold text-white mt-0.5">
                    {progressPercent === 0 && 'Practice questions are available below each chapter. Check them to track your progress!'}
                    {progressPercent > 0 && progressPercent < 50 && `${progressPercent}% verified — Good start! Continue verifying concepts across chapters.`}
                    {progressPercent >= 50 && progressPercent < 100 && `${progressPercent}% verified — Over half of the selected syllabus questions mastered!`}
                    {progressPercent === 100 && 'All practice questions in this syllabus have been verified and checked! Excellent work!'}
                  </div>
                </div>
              </div>

              {/* Progress Controls */}
              <div className="flex items-center gap-2 self-end sm:self-center shrink-0">
                <button
                  onClick={() => setShowOnlyUnchecked(prev => !prev)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition-colors flex items-center gap-1.5 cursor-pointer ${
                    showOnlyUnchecked
                      ? 'bg-amber-500 text-slate-950 border-amber-400'
                      : 'bg-slate-800 hover:bg-slate-700 text-slate-300 border-slate-700'
                  }`}
                  title="Filter to only show unchecked practice questions"
                >
                  <Filter className="w-3.5 h-3.5" />
                  <span>{showOnlyUnchecked ? 'Show All Questions' : 'Unchecked Only'}</span>
                </button>

                {checkedCount < totalPracticeQuestions && (
                  <button
                    onClick={handleJumpToNextUnchecked}
                    className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-amber-300 border border-slate-700 text-xs font-bold transition-colors flex items-center gap-1 cursor-pointer"
                    title="Jump to next unchecked question"
                  >
                    <span>Next Unchecked</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                )}

                {checkedCount > 0 && (
                  <button
                    onClick={handleResetProgress}
                    className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-rose-400 border border-slate-700 transition-colors cursor-pointer"
                    title="Reset practice progress for this syllabus"
                  >
                    <RotateCcw className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>

            {/* Interactive Progress Bar */}
            <div className="space-y-1.5">
              <div className="relative w-full h-3.5 bg-slate-800 rounded-full overflow-hidden p-0.5 border border-slate-700/80 shadow-inner">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-amber-500 via-emerald-400 to-emerald-500 transition-all duration-500 ease-out relative"
                  style={{ width: `${progressPercent}%` }}
                >
                  <div className="absolute inset-0 bg-white/20 animate-pulse rounded-full" />
                </div>
              </div>

              {/* Progress Milestones */}
              <div className="flex justify-between items-center text-[10px] text-slate-400 font-mono px-1">
                <span>0% Start</span>
                <span className={progressPercent >= 25 ? 'text-amber-300 font-bold' : ''}>25% Concept Builder</span>
                <span className={progressPercent >= 50 ? 'text-amber-300 font-bold' : ''}>50% Halfway</span>
                <span className={progressPercent >= 75 ? 'text-emerald-400 font-bold' : ''}>75% Board Ready</span>
                <span className={progressPercent === 100 ? 'text-emerald-400 font-black' : ''}>100% Mastery</span>
              </div>
            </div>
          </div>

          {displayedChapters.length === 0 ? (
            <div className="bg-slate-900/60 rounded-2xl border border-slate-800 p-8 text-center space-y-3">
              <FileText className="w-10 h-10 text-slate-600 mx-auto" />
              <div className="text-base font-bold text-white">No chapters match your selection or search query</div>
              <p className="text-xs text-slate-400 max-w-sm mx-auto">
                Try selecting different chapters above or resetting your search filter.
              </p>
              <button
                onClick={handleSelectAll}
                className="px-4 py-2 bg-amber-500 text-slate-950 text-xs font-bold rounded-xl hover:bg-amber-400 cursor-pointer"
              >
                Select All Chapters
              </button>
            </div>
          ) : (
            displayedChapters.map((chapter, index) => {
              const fontSizeClasses = fontSize === 'large' 
                ? 'text-base sm:text-lg leading-relaxed' 
                : fontSize === 'compact' 
                  ? 'text-xs leading-normal' 
                  : 'text-sm leading-relaxed';

              return (
                <section
                  key={chapter.id}
                  id={`prep-chapter-${chapter.id}`}
                  className="bg-slate-900/90 print:bg-white print:text-slate-900 print:shadow-none print:border-slate-300 rounded-2xl border border-slate-800 p-5 sm:p-7 shadow-xl space-y-6 print:break-before-page"
                >
                  {/* Chapter Header Ribbon */}
                  <div className="border-b border-slate-800 print:border-slate-300 pb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div>
                      <div className="flex items-center gap-2 mb-1 flex-wrap">
                        <span className="bg-amber-500 text-slate-950 font-black text-xs px-2 py-0.5 rounded uppercase">
                          Chapter {chapter.chapterNumber || index + 1}
                        </span>
                        <span className="text-slate-400 print:text-slate-600 text-xs font-semibold">
                          {chapter.grade} • {chapter.subject} {chapter.part ? `• ${chapter.part}` : ''}
                        </span>
                      </div>
                      <h2 className="text-xl sm:text-2xl font-black text-white print:text-slate-950 tracking-tight">
                        {chapter.title}
                      </h2>
                    </div>

                    <div className="print:hidden flex items-center gap-1.5 shrink-0">
                      <button
                        onClick={() => {
                          onAskTutor(
                            `Please explain the most important CBSE Board examination concepts and potential 5-mark questions from ${chapter.grade} ${chapter.subject} Chapter ${chapter.chapterNumber} "${chapter.title}".`
                          );
                        }}
                        className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-amber-300 text-xs font-semibold border border-slate-700 transition-colors cursor-pointer"
                      >
                        <Sparkles className="w-3 h-3 text-amber-400" />
                        <span>Ask AI Tutor</span>
                      </button>
                    </div>
                  </div>

                  {/* 1. Chapter Synopsis */}
                  {(filterMode === 'all' || filterMode === 'quick') && chapter.summary && (
                    <div className="bg-slate-950/60 print:bg-slate-100 p-4 rounded-xl border border-slate-800/80 print:border-slate-300">
                      <div className="text-xs font-bold text-amber-400 print:text-amber-800 uppercase tracking-wider mb-1 flex items-center gap-1.5">
                        <Bookmark className="w-3.5 h-3.5" />
                        Chapter Overview & Core Themes
                      </div>
                      <p className={`${fontSizeClasses} text-slate-200 print:text-slate-800`}>
                        {chapter.summary}
                      </p>
                    </div>
                  )}

                  {/* Visual Figures & Maps (Maps for SST, Diagrams for Science, Geometric Figures for Maths) */}
                  {(filterMode === 'all' || filterMode === 'theory') && (
                    <div className="pt-1">
                      <ChapterVisualFigures chapter={chapter} onAskTutor={onAskTutor} />
                    </div>
                  )}

                  {/* 2. Key Revision Bullet Points */}
                  {(filterMode === 'all' || filterMode === 'quick') && chapter.keyConcepts && chapter.keyConcepts.length > 0 && (
                    <div className="space-y-3">
                      <h3 className="text-sm font-black text-amber-300 print:text-amber-800 uppercase tracking-wider flex items-center gap-1.5">
                        <Lightbulb className="w-4 h-4 text-amber-400" />
                        High-Yield Revision Points (5-Minute Exam Bullets)
                      </h3>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                        {chapter.keyConcepts.map((concept, cIdx) => (
                          <div 
                            key={cIdx} 
                            className="bg-slate-800/50 print:bg-slate-50 p-3 rounded-xl border border-slate-700/60 print:border-slate-300 flex items-start gap-2.5"
                          >
                            <span className="w-5 h-5 rounded-md bg-amber-500/20 text-amber-300 print:bg-amber-100 print:text-amber-900 font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                              {cIdx + 1}
                            </span>
                            <span className={`${fontSizeClasses} text-slate-200 print:text-slate-800`}>
                              {concept}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* 3. In-Depth Academic Theory & Notes */}
                  {(filterMode === 'all' || filterMode === 'theory') && (chapter.detailedNotes || chapter.summary) && (
                    <div className="space-y-3 pt-2">
                      <h3 className="text-sm font-black text-amber-300 print:text-amber-800 uppercase tracking-wider flex items-center gap-1.5">
                        <FileText className="w-4 h-4 text-amber-400" />
                        Comprehensive Conceptual Notes & Theory
                      </h3>

                      <div className={`prose prose-invert print:prose max-w-none ${fontSizeClasses} text-slate-200 print:text-slate-800 leading-relaxed bg-slate-950/40 print:bg-white p-4 sm:p-5 rounded-xl border border-slate-800/80 print:border-slate-300`}>
                        <MathMarkdown>
                          {chapter.detailedNotes || chapter.summary || ''}
                        </MathMarkdown>
                      </div>
                    </div>
                  )}

                  {/* 4. NCERT Official Definitions Glossary */}
                  {(filterMode === 'all' || filterMode === 'definitions') && chapter.ncertDefinitions && chapter.ncertDefinitions.length > 0 && (
                    <div className="space-y-3 pt-2">
                      <h3 className="text-sm font-black text-amber-300 print:text-amber-800 uppercase tracking-wider flex items-center gap-1.5">
                        <GraduationCap className="w-4 h-4 text-amber-400" />
                        Official NCERT Glossary & Terminology Bank
                      </h3>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        {chapter.ncertDefinitions.map((def, dIdx) => (
                          <div 
                            key={dIdx} 
                            className="bg-slate-950/60 print:bg-slate-50 p-3.5 rounded-xl border border-slate-800 print:border-slate-300 space-y-1.5"
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span className="font-bold text-amber-400 print:text-amber-900 text-xs sm:text-sm">
                                {def.term}
                              </span>
                              {def.context && (
                                <span className="text-[10px] text-slate-400 font-mono">
                                  {def.context}
                                </span>
                              )}
                            </div>
                            <p className={`${fontSizeClasses} text-slate-300 print:text-slate-800`}>
                              {def.definition}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* 5. Formulas and Governing Equations (Math & Science) */}
                  {(filterMode === 'all' || filterMode === 'theory') && chapter.formulas && chapter.formulas.length > 0 && (
                    <div className="space-y-3 pt-2">
                      <h3 className="text-sm font-black text-amber-300 print:text-amber-800 uppercase tracking-wider flex items-center gap-1.5">
                        <Calculator className="w-4 h-4 text-amber-400" />
                        Governing Formulas & Equations (LaTeX)
                      </h3>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {chapter.formulas.map((form, fIdx) => (
                          <div key={fIdx} className="bg-slate-950 p-3 rounded-xl border border-slate-800 space-y-1">
                            <div className="text-xs font-bold text-white">{form.name}</div>
                            <div className="text-amber-300 font-mono text-sm py-1">
                              <MathMarkdown>{`$$${form.formula}$$`}</MathMarkdown>
                            </div>
                            <div className="text-[11px] text-slate-400">{form.description}</div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* 6. Expected CBSE Questions & HOTS with Step Marking */}
                  {(filterMode === 'all' || filterMode === 'questions') && (
                    <div className="space-y-3 pt-2">
                      <h3 className="text-sm font-black text-amber-300 print:text-amber-800 uppercase tracking-wider flex items-center gap-1.5">
                        <HelpCircle className="w-4 h-4 text-amber-400" />
                        High-Yield Expected CBSE Questions & Model Answers
                      </h3>

                      {/* Chapter Sample Questions */}
                      {chapter.sampleQuestions && chapter.sampleQuestions.length > 0 && (
                        <div className="space-y-2 mb-3">
                          <div className="text-xs font-semibold text-slate-400">Essential Textbook Questions:</div>
                          {chapter.sampleQuestions.map((sq, sIdx) => (
                            <div 
                              key={sIdx} 
                              className="p-3 rounded-xl bg-slate-800/40 print:bg-slate-50 border border-slate-700/60 print:border-slate-300 text-xs sm:text-sm text-slate-200 print:text-slate-900"
                            >
                              <span className="font-bold text-amber-400 print:text-amber-900 mr-2">Q{sIdx + 1}:</span>
                              {sq}
                            </div>
                          ))}
                        </div>
                      )}

                      {/* Chapter HOTS Questions */}
                      {chapter.hotsQuestions && chapter.hotsQuestions.length > 0 && (
                        <div className="space-y-3">
                          <div className="text-xs font-semibold text-slate-400">High Order Thinking Skills (HOTS) with NCERT Reasoning:</div>
                          {chapter.hotsQuestions.map((hot, hIdx) => (
                            <div 
                              key={hIdx} 
                              className="bg-slate-950/80 print:bg-slate-50 p-4 rounded-xl border border-slate-800 print:border-slate-300 space-y-2"
                            >
                              <div className="flex items-start gap-2">
                                <span className="bg-amber-500/20 text-amber-300 print:bg-amber-100 print:text-amber-900 px-2 py-0.5 rounded text-[10px] font-black uppercase shrink-0">
                                  HOTS {hIdx + 1}
                                </span>
                                <div className="font-bold text-white print:text-slate-950 text-xs sm:text-sm leading-snug">
                                  {hot.question}
                                </div>
                              </div>

                              <div className="bg-slate-900/90 print:bg-white p-3 rounded-lg border border-slate-800/80 print:border-slate-200 text-xs sm:text-sm text-slate-300 print:text-slate-800 leading-relaxed space-y-1">
                                <div className="text-[10px] font-bold uppercase text-emerald-400 print:text-emerald-700">
                                  NCERT Step-Wise Model Answer:
                                </div>
                                <MathMarkdown>{hot.reasoning}</MathMarkdown>
                                <div className="text-[10px] text-slate-400 pt-1 border-t border-slate-800/60 print:border-slate-200">
                                  <span className="font-semibold text-slate-300">Target NCERT Concept:</span> {hot.ncertConcept}
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  )}

                  {/* 7. Examiner's Marking Tip Box */}
                  <div className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                    <div className="text-xs text-slate-300 space-y-0.5">
                      <span className="font-bold text-amber-300">CBSE Examiner's Marking Advice:</span> Always write formulas in standard notation before numerical substitution, define terms with their official units, and ensure historical/scientific answers are organized into numbered points.
                    </div>
                  </div>

                  {/* 8. End-of-Chapter Practice Questions Bank with Dynamic Progress Checkers */}
                  {(() => {
                    const chapterQuestions = chapterPracticeQuestionsMap[chapter.id] || [];
                    const filteredQuestions = showOnlyUnchecked 
                      ? chapterQuestions.filter(q => !checkedQuestions[q.id])
                      : chapterQuestions;

                    return (
                      <div className="space-y-4 pt-4 border-t border-slate-800/80">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                          <div>
                            <h3 className="text-sm sm:text-base font-black text-amber-400 uppercase tracking-wider flex items-center gap-2">
                              <ClipboardCheck className="w-4.5 h-4.5 text-amber-400" />
                              End-of-Chapter Practice Questions & Answer Checker
                            </h3>
                            <p className="text-xs text-slate-400 mt-0.5">
                              Solve or verify these questions to advance your syllabus progress bar above.
                            </p>
                          </div>

                          <div className="text-xs text-slate-400 flex items-center gap-2">
                            <span className="font-semibold text-slate-300">
                              {chapterQuestions.filter(q => checkedQuestions[q.id]).length} / {chapterQuestions.length} Checked
                            </span>
                          </div>
                        </div>

                        {filteredQuestions.length === 0 && showOnlyUnchecked ? (
                          <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-semibold flex items-center gap-2">
                            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                            <span>All practice questions in this chapter are checked! Switch filter to "Show All Questions" to review.</span>
                          </div>
                        ) : (
                          <div className="space-y-3.5">
                            {filteredQuestions.map((pq, pqIdx) => {
                              const isChecked = !!checkedQuestions[pq.id];
                              const userMcqChoice = mcqAnswers[pq.id];
                              const isSolutionOpen = !!revealedSolutions[pq.id];

                              return (
                                <div
                                  key={pq.id}
                                  id={`practice-q-${pq.id}`}
                                  className={`p-4 sm:p-5 rounded-xl border transition-all duration-300 space-y-3 ${
                                    isChecked
                                      ? 'bg-slate-950/90 border-emerald-500/40 shadow-sm shadow-emerald-500/10'
                                      : 'bg-slate-950/70 border-slate-800 hover:border-slate-700'
                                  }`}
                                >
                                  {/* Header Ribbon */}
                                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800/60 pb-2.5">
                                    <div className="flex items-center gap-2 flex-wrap">
                                      <span className="w-6 h-6 rounded-md bg-amber-500/20 text-amber-300 font-black text-xs flex items-center justify-center">
                                        Q{pq.questionNumber}
                                      </span>
                                      <span className="px-2 py-0.5 rounded text-[10px] font-black uppercase tracking-wider bg-slate-800 text-slate-300 border border-slate-700">
                                        {pq.type === 'mcq' ? '1 Mark MCQ' : pq.marks <= 3 ? `${pq.marks} Marks Short Answer` : `${pq.marks} Marks HOTS`}
                                      </span>
                                      <span className="text-[11px] text-slate-400 truncate max-w-[200px]">
                                        {pq.keyConcept}
                                      </span>
                                    </div>

                                    {/* Checkbox Trigger */}
                                    <button
                                      onClick={() => toggleQuestionChecked(pq.id)}
                                      className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer self-start sm:self-auto ${
                                        isChecked
                                          ? 'bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 border border-emerald-500/50'
                                          : 'bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 hover:text-white'
                                      }`}
                                    >
                                      {isChecked ? (
                                        <>
                                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                                          <span>Answer Checked</span>
                                        </>
                                      ) : (
                                        <>
                                          <Circle className="w-3.5 h-3.5 text-slate-400" />
                                          <span>Mark Checked</span>
                                        </>
                                      )}
                                    </button>
                                  </div>

                                  {/* Question Text */}
                                  <div className="text-xs sm:text-sm font-semibold text-white leading-relaxed">
                                    <MathMarkdown>{pq.question}</MathMarkdown>
                                  </div>

                                  {/* Interactive Area: MCQ vs Subjective */}
                                  {pq.type === 'mcq' && pq.options && (
                                    <div className="space-y-2 pt-1">
                                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                                        {pq.options.map((opt, optIdx) => {
                                          const isSelected = userMcqChoice === optIdx;
                                          const isCorrect = optIdx === pq.correctOptionIndex;
                                          const showFeedback = userMcqChoice !== undefined;

                                          let btnStyle = 'bg-slate-900/90 hover:bg-slate-800/90 text-slate-200 border-slate-800';
                                          if (showFeedback) {
                                            if (isCorrect) {
                                              btnStyle = 'bg-emerald-500/20 border-emerald-500/60 text-emerald-200 font-bold';
                                            } else if (isSelected) {
                                              btnStyle = 'bg-rose-500/20 border-rose-500/60 text-rose-200 line-through';
                                            } else {
                                              btnStyle = 'bg-slate-900/50 border-slate-800 text-slate-400 opacity-60';
                                            }
                                          }

                                          return (
                                            <button
                                              key={optIdx}
                                              onClick={() => handleSelectMcqOption(pq, optIdx)}
                                              className={`p-2.5 rounded-lg border text-left text-xs transition-all flex items-start gap-2 cursor-pointer ${btnStyle}`}
                                            >
                                              <span className="font-mono font-bold shrink-0">{String.fromCharCode(65 + optIdx)}.</span>
                                              <span className="leading-snug">{opt.replace(/^[A-D]\)\s*/, '')}</span>
                                            </button>
                                          );
                                        })}
                                      </div>

                                      {/* MCQ Feedback Box */}
                                      {userMcqChoice !== undefined && (
                                        <div className={`p-3 rounded-lg border text-xs leading-relaxed space-y-1 ${
                                          userMcqChoice === pq.correctOptionIndex
                                            ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300'
                                            : 'bg-amber-500/10 border-amber-500/30 text-amber-200'
                                        }`}>
                                          <div className="font-bold flex items-center gap-1.5">
                                            {userMcqChoice === pq.correctOptionIndex ? (
                                              <>
                                                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                                                <span>Correct Answer (+1 Mark)</span>
                                              </>
                                            ) : (
                                              <>
                                                <AlertCircle className="w-3.5 h-3.5 text-amber-400" />
                                                <span>Incorrect. Verified Option: {String.fromCharCode(65 + (pq.correctOptionIndex || 0))}</span>
                                              </>
                                            )}
                                          </div>
                                          <MathMarkdown>{pq.explanation}</MathMarkdown>
                                        </div>
                                      )}
                                    </div>
                                  )}

                                  {/* Subjective Question: Draft box + Solution reveal */}
                                  {pq.type !== 'mcq' && (
                                    <div className="space-y-2 pt-1">
                                      {/* Student Draft Notes Textarea */}
                                      <div className="relative">
                                        <textarea
                                          value={userDrafts[pq.id] || ''}
                                          onChange={(e) => {
                                            const val = e.target.value;
                                            setUserDrafts(prev => ({ ...prev, [pq.id]: val }));
                                          }}
                                          placeholder="Type your draft answer or key points here to test yourself before checking the solution..."
                                          rows={2}
                                          className="w-full bg-slate-900/80 text-slate-200 text-xs p-3 rounded-lg border border-slate-800 focus:outline-none focus:border-amber-500 transition-colors placeholder:text-slate-500 resize-y"
                                        />
                                      </div>

                                      {/* Action Buttons */}
                                      <div className="flex items-center justify-between gap-2 flex-wrap pt-0.5">
                                        <button
                                          onClick={() => setRevealedSolutions(prev => ({ ...prev, [pq.id]: !prev[pq.id] }))}
                                          className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-amber-300 text-xs font-semibold border border-slate-700 flex items-center gap-1.5 transition-colors cursor-pointer"
                                        >
                                          {isSolutionOpen ? (
                                            <>
                                              <ChevronUp className="w-3.5 h-3.5" />
                                              <span>Hide Model Solution & Step Marking</span>
                                            </>
                                          ) : (
                                            <>
                                              <ChevronDown className="w-3.5 h-3.5" />
                                              <span>Show CBSE Model Solution & Step Marking</span>
                                            </>
                                          )}
                                        </button>

                                        {!isChecked && (
                                          <button
                                            onClick={() => toggleQuestionChecked(pq.id)}
                                            className="px-3 py-1.5 rounded-lg bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 border border-emerald-500/40 text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer"
                                          >
                                            <Check className="w-3.5 h-3.5" />
                                            <span>Mark Solution Checked (+{pq.marks}M)</span>
                                          </button>
                                        )}
                                      </div>

                                      {/* Revealed Solution Box */}
                                      {isSolutionOpen && (
                                        <div className="p-3.5 rounded-xl bg-slate-900/90 border border-slate-800 space-y-3 mt-2 animate-in fade-in duration-200">
                                          {/* Step Marking Scheme */}
                                          {pq.stepBreakdown && pq.stepBreakdown.length > 0 && (
                                            <div className="space-y-1.5 border-b border-slate-800 pb-2.5">
                                              <div className="text-[10px] font-bold uppercase tracking-wider text-amber-400">
                                                Official CBSE Step-by-Step Marking Scheme ({pq.marks} Marks):
                                              </div>
                                              <div className="space-y-1">
                                                {pq.stepBreakdown.map((step, sIdx) => (
                                                  <div key={sIdx} className="text-xs text-slate-300 flex items-start gap-2">
                                                    <span className="w-1.5 h-1.5 rounded-full bg-amber-400 mt-1.5 shrink-0" />
                                                    <span>{step}</span>
                                                  </div>
                                                ))}
                                              </div>
                                            </div>
                                          )}

                                          {/* Model Answer */}
                                          <div className="space-y-1">
                                            <div className="text-[10px] font-bold uppercase tracking-wider text-emerald-400">
                                              NCERT Verified Model Answer:
                                            </div>
                                            <div className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                                              <MathMarkdown>{pq.modelAnswer}</MathMarkdown>
                                            </div>
                                          </div>
                                        </div>
                                      )}
                                    </div>
                                  )}
                                </div>
                              );
                            })}
                          </div>
                        )}
                      </div>
                    );
                  })()}

                </section>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};
