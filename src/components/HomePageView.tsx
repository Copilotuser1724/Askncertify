import React from 'react';
import { 
  ClipboardCheck, 
  Sparkles, 
  BookOpen, 
  FileText, 
  Calculator, 
  Award, 
  ArrowRight, 
  CheckCircle2, 
  Clock, 
  History, 
  Compass, 
  Zap, 
  GraduationCap,
  Layers,
  ChevronRight
} from 'lucide-react';
import { ClassGrade, SubjectName, NCERTChapter, StudentExamSubmission } from '../types';
import { GRADE_OPTIONS, SUBJECT_OPTIONS } from '../data/ncertCurriculum';
import { useTheme } from '../context/ThemeContext';

interface HomePageViewProps {
  selectedGrade: ClassGrade;
  selectedSubject: SubjectName;
  selectedChapter: NCERTChapter | null;
  onSelectGrade: (grade: ClassGrade) => void;
  onSelectSubject: (sub: SubjectName) => void;
  onSelectChapter: (ch: NCERTChapter) => void;
  onNavigateTab: (tab: 'home' | 'test' | 'study' | 'curriculum') => void;
  onOpenNotes: (tab: 'short' | 'long', chapter?: NCERTChapter) => void;
  onOpenFormulaModal: () => void;
  onOpenEvaluatorModal: () => void;
  onOpenChapterDrawer: () => void;
}

export const HomePageView: React.FC<HomePageViewProps> = ({
  selectedGrade,
  selectedSubject,
  selectedChapter,
  onSelectGrade,
  onSelectSubject,
  onSelectChapter,
  onNavigateTab,
  onOpenNotes,
  onOpenFormulaModal,
  onOpenEvaluatorModal,
  onOpenChapterDrawer
}) => {
  const { isDark } = useTheme();

  // Read recent test history from localStorage
  const testHistory: StudentExamSubmission[] = React.useMemo(() => {
    try {
      const stored = localStorage.getItem('askncertify_test_history');
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  }, []);

  const availableSubjects = SUBJECT_OPTIONS[selectedGrade] || ['Mathematics', 'Science', 'Social Science', 'English'];

  return (
    <div className={`w-full max-w-5xl mx-auto px-3 sm:px-6 py-4 sm:py-6 animate-in fade-in duration-200 space-y-5 transition-colors ${
      isDark ? 'text-slate-100' : 'text-slate-900'
    }`}>
      {/* Space-Optimized Hero Section */}
      <div className={`relative overflow-hidden rounded-2xl p-5 sm:p-7 shadow-sm transition-all border ${
        isDark 
          ? 'bg-gradient-to-r from-slate-900 via-slate-900/95 to-slate-950 border-slate-800 shadow-2xl' 
          : 'bg-gradient-to-r from-amber-50/70 via-white to-amber-50/40 border-slate-200/90'
      }`}>
        <div className="relative z-10 max-w-3xl">
          <div className="flex items-center gap-2 mb-2 flex-wrap">
            <span className={`text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded border ${
              isDark 
                ? 'bg-amber-500/20 text-amber-300 border-amber-500/40' 
                : 'bg-amber-100 text-amber-900 border-amber-300'
            }`}>
              NEP 2025-27 Verified
            </span>
            <span className={`text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded border ${
              isDark 
                ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40' 
                : 'bg-emerald-100 text-emerald-900 border-emerald-300'
            }`}>
              Classes 6 – 12
            </span>
            <span className={`text-xs font-mono font-semibold ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
              Official CBSE Step Marking
            </span>
          </div>

          <h1 className={`text-2xl sm:text-3xl font-extrabold tracking-tight leading-tight ${
            isDark ? 'text-white' : 'text-slate-950'
          }`}>
            Askncertify <span className={isDark ? 'text-amber-400' : 'text-amber-600'}>Academic Platform</span>
          </h1>

          <p className={`text-xs sm:text-sm mt-2 leading-relaxed max-w-2xl font-normal ${
            isDark ? 'text-slate-300' : 'text-slate-700'
          }`}>
            Custom CBSE multi-question examination generator, step-by-step mathematical numerical solvers, high-yield short revision cheat sheets, and official textbook chapter guides.
          </p>

          {/* Quick Launch Buttons */}
          <div className="flex flex-wrap items-center gap-2.5 mt-4 pt-2">
            <button
              id="home-start-test-mode-btn"
              onClick={() => onNavigateTab('test')}
              className="px-4 py-2 bg-gradient-to-r from-amber-500 to-amber-400 hover:from-amber-400 hover:to-amber-300 text-slate-950 font-bold text-xs rounded-xl shadow-md flex items-center gap-2 transition-all transform active:scale-98 cursor-pointer"
            >
              <ClipboardCheck className="w-4 h-4" />
              <span>Create Custom CBSE Test</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>

            <button
              id="home-open-study-room-btn"
              onClick={() => onNavigateTab('study')}
              className={`px-4 py-2 font-bold text-xs rounded-xl transition-colors flex items-center gap-2 cursor-pointer border ${
                isDark 
                  ? 'bg-slate-800 hover:bg-slate-700 text-slate-200 border-slate-700 hover:text-white' 
                  : 'bg-white hover:bg-slate-100 text-slate-800 border-slate-300 shadow-2xs'
              }`}
            >
              <Sparkles className="w-4 h-4 text-amber-500" />
              <span>Study & Ask Solvers</span>
            </button>

            <button
              id="home-browse-chapters-btn"
              onClick={onOpenChapterDrawer}
              className={`px-3.5 py-2 text-xs font-semibold rounded-xl transition-colors flex items-center gap-1.5 cursor-pointer border ${
                isDark 
                  ? 'bg-slate-950/80 hover:bg-slate-800 text-slate-300 border-slate-800' 
                  : 'bg-slate-100 hover:bg-slate-200 text-slate-700 border-slate-200'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5 text-slate-500" />
              <span>Browse Syllabus</span>
            </button>
          </div>
        </div>

        {/* Ambient Decorative Accent */}
        <div className={`absolute -right-12 -bottom-12 w-64 h-64 rounded-full blur-3xl pointer-events-none ${
          isDark ? 'bg-amber-500/5' : 'bg-amber-400/10'
        }`} />
      </div>

      {/* Class & Subject Quick-Selector Bar (Space-Optimized) */}
      <div className={`border rounded-xl p-3 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
        isDark ? 'bg-slate-900/90 border-slate-800' : 'bg-white border-slate-200'
      }`}>
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0 text-xs">
          <span className={`text-[11px] font-bold uppercase tracking-wider mr-1 shrink-0 ${
            isDark ? 'text-slate-400' : 'text-slate-600'
          }`}>
            Class:
          </span>
          {GRADE_OPTIONS.map((g) => (
            <button
              key={g}
              onClick={() => {
                onSelectGrade(g);
                const newSubs = SUBJECT_OPTIONS[g];
                if (newSubs && !newSubs.includes(selectedSubject)) {
                  onSelectSubject(newSubs[0] as SubjectName);
                }
              }}
              className={`px-2.5 py-1 rounded-md text-xs font-bold transition-colors shrink-0 cursor-pointer ${
                selectedGrade === g
                  ? 'bg-amber-500 text-slate-950 shadow-xs'
                  : isDark 
                    ? 'bg-slate-800/80 text-slate-300 hover:bg-slate-700 hover:text-white' 
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200 border border-slate-200/60'
              }`}
            >
              {g}
            </button>
          ))}
        </div>

        <div className={`flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0 text-xs pt-2 sm:pt-0 border-t sm:border-t-0 ${
          isDark ? 'border-slate-800' : 'border-slate-200'
        }`}>
          <span className={`text-[11px] font-bold uppercase tracking-wider mr-1 shrink-0 ${
            isDark ? 'text-slate-400' : 'text-slate-600'
          }`}>
            Subject:
          </span>
          {availableSubjects.map((sub) => (
            <button
              key={sub}
              onClick={() => onSelectSubject(sub as SubjectName)}
              className={`px-2.5 py-0.5 rounded-md text-xs font-semibold transition-colors shrink-0 cursor-pointer ${
                selectedSubject === sub
                  ? 'bg-blue-600 text-white shadow-xs font-bold'
                  : isDark 
                    ? 'bg-slate-800/80 text-slate-300 hover:bg-slate-700 hover:text-white' 
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200 border border-slate-200/60'
              }`}
            >
              {sub}
            </button>
          ))}
        </div>
      </div>

      {/* Active Focus Card & Features Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Active Study Chapter Card */}
        {selectedChapter && (
          <div className={`lg:col-span-1 border rounded-2xl p-4 sm:p-5 flex flex-col justify-between space-y-3 ${
            isDark 
              ? 'bg-slate-900/90 border-slate-800 shadow-lg' 
              : 'bg-white border-slate-200 shadow-xs'
          }`}>
            <div>
              <div className="flex items-center justify-between gap-2 mb-2">
                <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded border ${
                  isDark 
                    ? 'bg-amber-500/20 text-amber-300 border-amber-500/30' 
                    : 'bg-amber-100 text-amber-900 border-amber-300'
                }`}>
                  Current Chapter Focus
                </span>
                <span className={`text-[10px] font-mono ${isDark ? 'text-slate-400' : 'text-slate-500 font-semibold'}`}>
                  Chapter {selectedChapter.chapterNumber}
                </span>
              </div>

              <h2 className={`text-base font-extrabold leading-snug ${isDark ? 'text-white' : 'text-slate-950'}`}>
                {selectedChapter.title}
              </h2>

              <p className={`text-xs mt-1.5 line-clamp-3 leading-relaxed ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                {selectedChapter.summary || 'Fundamental textbook concepts and board exam questions.'}
              </p>
            </div>

            {/* Direct Action Links for Active Chapter */}
            <div className={`space-y-1.5 pt-2 border-t ${isDark ? 'border-slate-800' : 'border-slate-100'}`}>
              <button
                onClick={() => onNavigateTab('test')}
                className={`w-full py-2 font-bold text-xs rounded-xl flex items-center justify-center gap-1.5 transition-colors cursor-pointer border ${
                  isDark 
                    ? 'bg-amber-500/15 hover:bg-amber-500 text-amber-300 hover:text-slate-950 border-amber-500/40' 
                    : 'bg-amber-50 hover:bg-amber-500 text-amber-900 hover:text-slate-950 border-amber-300'
                }`}
              >
                <ClipboardCheck className="w-3.5 h-3.5" />
                <span>Create Test on this Chapter</span>
              </button>

              <div className="grid grid-cols-2 gap-1.5">
                <button
                  onClick={() => onOpenNotes('short', selectedChapter)}
                  className={`py-1.5 px-2 text-xs font-semibold rounded-lg flex items-center justify-center gap-1 border transition-colors cursor-pointer ${
                    isDark 
                      ? 'bg-slate-800 hover:bg-slate-700 text-slate-200 hover:text-white border-slate-700' 
                      : 'bg-slate-100 hover:bg-slate-200 text-slate-800 border-slate-200'
                  }`}
                >
                  <Zap className="w-3 h-3 text-amber-500" />
                  <span>Short Notes</span>
                </button>

                <button
                  onClick={() => onOpenNotes('long', selectedChapter)}
                  className={`py-1.5 px-2 text-xs font-semibold rounded-lg flex items-center justify-center gap-1 border transition-colors cursor-pointer ${
                    isDark 
                      ? 'bg-slate-800 hover:bg-slate-700 text-slate-200 hover:text-white border-slate-700' 
                      : 'bg-slate-100 hover:bg-slate-200 text-slate-800 border-slate-200'
                  }`}
                >
                  <BookOpen className="w-3 h-3 text-amber-500" />
                  <span>Long Notes</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Feature Cards Grid (2 cols on large screen) */}
        <div className={`grid grid-cols-1 sm:grid-cols-2 gap-3.5 ${selectedChapter ? 'lg:col-span-2' : 'lg:col-span-3'}`}>
          {/* Card 1: CBSE Test Paper Generator */}
          <div 
            onClick={() => onNavigateTab('test')}
            className={`group p-4 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between ${
              isDark 
                ? 'bg-slate-900/90 hover:bg-slate-900 border-slate-800 hover:border-amber-500/50 shadow-sm hover:shadow-xl' 
                : 'bg-white hover:bg-slate-50 border-slate-200 hover:border-amber-400 shadow-xs hover:shadow-md'
            }`}
          >
            <div>
              <div className={`w-9 h-9 rounded-xl flex items-center justify-center mb-3 group-hover:scale-105 transition-transform border ${
                isDark ? 'bg-amber-500/10 border-amber-500/30 text-amber-400' : 'bg-amber-100 border-amber-300 text-amber-700'
              }`}>
                <ClipboardCheck className="w-5 h-5" />
              </div>
              <h3 className={`text-sm font-bold transition-colors ${
                isDark ? 'text-white group-hover:text-amber-300' : 'text-slate-950 group-hover:text-amber-700'
              }`}>
                CBSE Test Mode & Exam Generator
              </h3>
              <p className={`text-xs mt-1 leading-relaxed ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                Specify maximum marks (15, 25, 40, 50, 80M), question counts, and multi-chapter combinations with step-by-step scoring.
              </p>
            </div>
            <div className={`flex items-center text-xs font-bold mt-3 gap-1 ${
              isDark ? 'text-amber-400' : 'text-amber-700'
            }`}>
              <span>Configure Test</span>
              <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>

          {/* Card 2: Interactive Problem Solver & Study Room */}
          <div 
            onClick={() => onNavigateTab('study')}
            className={`group p-4 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between ${
              isDark 
                ? 'bg-slate-900/90 hover:bg-slate-900 border-slate-800 hover:border-blue-500/50 shadow-sm hover:shadow-xl' 
                : 'bg-white hover:bg-slate-50 border-slate-200 hover:border-blue-400 shadow-xs hover:shadow-md'
            }`}
          >
            <div>
              <div className={`w-9 h-9 rounded-xl flex items-center justify-center mb-3 group-hover:scale-105 transition-transform border ${
                isDark ? 'bg-blue-500/10 border-blue-500/30 text-blue-400' : 'bg-blue-100 border-blue-300 text-blue-700'
              }`}>
                <Sparkles className="w-5 h-5" />
              </div>
              <h3 className={`text-sm font-bold transition-colors ${
                isDark ? 'text-white group-hover:text-blue-300' : 'text-slate-950 group-hover:text-blue-700'
              }`}>
                Solve & Ask Academic Room
              </h3>
              <p className={`text-xs mt-1 leading-relaxed ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                Step-by-step LaTeX mathematical proofs, numerical derivations, and textbook reasoning for any problem.
              </p>
            </div>
            <div className={`flex items-center text-xs font-bold mt-3 gap-1 ${
              isDark ? 'text-blue-400' : 'text-blue-700'
            }`}>
              <span>Open Solver</span>
              <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>

          {/* Card 3: Formula Sheet & Identities */}
          <div 
            onClick={onOpenFormulaModal}
            className={`group p-4 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between ${
              isDark 
                ? 'bg-slate-900/90 hover:bg-slate-900 border-slate-800 hover:border-purple-500/50 shadow-sm hover:shadow-xl' 
                : 'bg-white hover:bg-slate-50 border-slate-200 hover:border-purple-400 shadow-xs hover:shadow-md'
            }`}
          >
            <div>
              <div className={`w-9 h-9 rounded-xl flex items-center justify-center mb-3 group-hover:scale-105 transition-transform border ${
                isDark ? 'bg-purple-500/10 border-purple-500/30 text-purple-400' : 'bg-purple-100 border-purple-300 text-purple-700'
              }`}>
                <Calculator className="w-5 h-5" />
              </div>
              <h3 className={`text-sm font-bold transition-colors ${
                isDark ? 'text-white group-hover:text-purple-300' : 'text-slate-950 group-hover:text-purple-700'
              }`}>
                Formula Sheet & Identities Bank
              </h3>
              <p className={`text-xs mt-1 leading-relaxed ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                Direct KaTeX LaTeX mathematical formulas, algebra identities, mensuration tables, and physics laws with 1-click copy.
              </p>
            </div>
            <div className={`flex items-center text-xs font-bold mt-3 gap-1 ${
              isDark ? 'text-purple-400' : 'text-purple-700'
            }`}>
              <span>View Formulas</span>
              <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>

          {/* Card 4: CBSE Answer Sheet Evaluator */}
          <div 
            onClick={onOpenEvaluatorModal}
            className={`group p-4 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between ${
              isDark 
                ? 'bg-slate-900/90 hover:bg-slate-900 border-slate-800 hover:border-emerald-500/50 shadow-sm hover:shadow-xl' 
                : 'bg-white hover:bg-slate-50 border-slate-200 hover:border-emerald-400 shadow-xs hover:shadow-md'
            }`}
          >
            <div>
              <div className={`w-9 h-9 rounded-xl flex items-center justify-center mb-3 group-hover:scale-105 transition-transform border ${
                isDark ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400' : 'bg-emerald-100 border-emerald-300 text-emerald-700'
              }`}>
                <Award className="w-5 h-5" />
              </div>
              <h3 className={`text-sm font-bold transition-colors ${
                isDark ? 'text-white group-hover:text-emerald-300' : 'text-slate-950 group-hover:text-emerald-700'
              }`}>
                CBSE Answer Sheet Evaluator
              </h3>
              <p className={`text-xs mt-1 leading-relaxed ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                Paste any student answer and exam question to receive exact board marks, keyword deductions, and model solutions.
              </p>
            </div>
            <div className={`flex items-center text-xs font-bold mt-3 gap-1 ${
              isDark ? 'text-emerald-400' : 'text-emerald-700'
            }`}>
              <span>Evaluate Answer</span>
              <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>
        </div>
      </div>

      {/* Past Completed Tests Banner (if any exist) */}
      {testHistory.length > 0 && (
        <div className={`border rounded-2xl p-4 shadow-xs ${
          isDark ? 'bg-slate-900/90 border-slate-800' : 'bg-white border-slate-200'
        }`}>
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <History className={`w-4 h-4 ${isDark ? 'text-amber-400' : 'text-amber-600'}`} />
              <h3 className={`text-xs font-bold uppercase tracking-wider ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
                Recent Examination Performance
              </h3>
            </div>
            <button
              onClick={() => onNavigateTab('test')}
              className={`text-xs font-semibold hover:underline ${isDark ? 'text-amber-400' : 'text-amber-700'}`}
            >
              Go to Test Mode
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2.5">
            {testHistory.slice(0, 3).map((item, idx) => (
              <div
                key={item.id || idx}
                className={`p-3 rounded-xl border flex items-center justify-between gap-2 ${
                  isDark ? 'bg-slate-950/80 border-slate-800' : 'bg-slate-50 border-slate-200'
                }`}
              >
                <div className="min-w-0 truncate">
                  <span className={`text-xs font-bold block truncate ${isDark ? 'text-white' : 'text-slate-950'}`}>
                    {item.paper.title}
                  </span>
                  <span className={`text-[10px] ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                    Score: <strong>{item.totalMarksAwarded}/{item.paper.totalMarks}</strong> ({item.percentage}%)
                  </span>
                </div>
                <span className={`text-xs font-extrabold px-2 py-0.5 rounded border shrink-0 ${
                  isDark ? 'text-amber-400 bg-amber-500/10 border-amber-500/20' : 'text-amber-900 bg-amber-100 border-amber-300'
                }`}>
                  {item.percentage}%
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
