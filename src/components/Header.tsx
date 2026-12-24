import React from 'react';
import { 
  GraduationCap, 
  BookOpen, 
  Sparkles, 
  FileText, 
  Calculator, 
  Award,
  Layers,
  ChevronDown,
  RotateCcw,
  Zap,
  Home,
  ClipboardCheck,
  Search,
  Sun,
  Moon
} from 'lucide-react';
import { ClassGrade, SubjectName, NCERTChapter, ActiveAppPage } from '../types';
import { GRADE_OPTIONS, SUBJECT_OPTIONS, DEFAULT_NCERT_CHAPTERS } from '../data/ncertCurriculum';
import { GlobalSearchBar } from './GlobalSearchBar';
import { useTheme } from '../context/ThemeContext';

interface HeaderProps {
  activeTab: ActiveAppPage;
  setActiveTab: (tab: ActiveAppPage) => void;
  selectedGrade: ClassGrade;
  setSelectedGrade: (grade: ClassGrade) => void;
  selectedSubject: SubjectName;
  setSelectedSubject: (subject: SubjectName) => void;
  selectedChapter: NCERTChapter | null;
  onSelectChapter: (chapter: NCERTChapter) => void;
  onAskTutor: (prompt: string) => void;
  onOpenChapterDrawer: () => void;
  onOpenFormulaModal: () => void;
  onOpenEvaluatorModal: () => void;
  onOpenCustomNotesModal: () => void;
  onOpenNotes?: (tab: 'short' | 'long') => void;
  onResetCurriculum?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  setActiveTab,
  selectedGrade,
  setSelectedGrade,
  selectedSubject,
  setSelectedSubject,
  selectedChapter,
  onSelectChapter,
  onAskTutor,
  onOpenChapterDrawer,
  onOpenFormulaModal,
  onOpenEvaluatorModal,
  onOpenCustomNotesModal,
  onOpenNotes,
  onResetCurriculum
}) => {
  const { isDark, toggleTheme } = useTheme();
  const [isResetting, setIsResetting] = React.useState(false);
  const availableSubjects = SUBJECT_OPTIONS[selectedGrade] || ['Mathematics', 'Science', 'Social Science', 'English'];

  const handleResetClick = () => {
    if (isResetting) return;
    setIsResetting(true);
    if (onResetCurriculum) {
      onResetCurriculum();
    }
    setTimeout(() => {
      setIsResetting(false);
    }, 2000);
  };

  const handleGradeChange = (newGrade: ClassGrade) => {
    setSelectedGrade(newGrade);
    const newSubjects = SUBJECT_OPTIONS[newGrade];
    const newSub = (newSubjects && newSubjects.includes(selectedSubject)) 
      ? selectedSubject 
      : (newSubjects?.[0] as SubjectName || 'Mathematics');
    setSelectedSubject(newSub);

    // Immediately pick the first chapter for the newly selected grade & subject
    const matchingChapter = DEFAULT_NCERT_CHAPTERS.find(
      c => c.grade === newGrade && c.subject === newSub
    ) || DEFAULT_NCERT_CHAPTERS.find(c => c.grade === newGrade);

    if (matchingChapter) {
      onSelectChapter(matchingChapter);
    }
  };

  const handleSubjectChange = (newSub: SubjectName) => {
    setSelectedSubject(newSub);
    const matchingChapter = DEFAULT_NCERT_CHAPTERS.find(
      c => c.grade === selectedGrade && c.subject === newSub
    );
    if (matchingChapter) {
      onSelectChapter(matchingChapter);
    }
  };

  return (
    <header className={`sticky top-0 z-30 transition-colors duration-150 ${
      isDark 
        ? 'bg-slate-950 text-white border-b border-slate-800 shadow-md' 
        : 'bg-white/95 text-slate-900 border-b border-slate-200/90 shadow-xs backdrop-blur-md'
    }`}>
      {/* Top Academic Ribbon (Space-Optimized) */}
      <div className={`max-w-7xl mx-auto px-3 sm:px-6 py-1 flex items-center justify-between gap-2 text-[10px] sm:text-xs border-b ${
        isDark ? 'border-slate-900 text-slate-400' : 'border-slate-100 text-slate-600 bg-slate-50/60'
      }`}>
        <div className="flex items-center gap-2">
          <span className={`inline-flex items-center gap-1 font-bold px-1.5 py-0.5 rounded border text-[10px] ${
            isDark 
              ? 'bg-amber-500/15 text-amber-300 border-amber-500/30' 
              : 'bg-amber-100 text-amber-900 border-amber-300'
          }`}>
            <Award className="w-3 h-3 text-amber-500" />
            Askncertify Verified
          </span>
          <span className={`hidden sm:inline-flex items-center gap-1 text-[10px] ${isDark ? 'text-slate-400' : 'text-slate-600 font-medium'}`}>
            NCF-SE / NEP 2020 Compliant • Curiosity, Poorvi, Exploring Society, Ganita Prakash
          </span>
        </div>

        <div className="flex items-center gap-1 sm:gap-2">
          {/* Theme Toggle Button */}
          <button
            id="theme-toggle-btn"
            onClick={toggleTheme}
            className={`flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-bold transition-all border cursor-pointer ${
              isDark
                ? 'bg-slate-900 hover:bg-slate-800 text-amber-300 border-slate-700'
                : 'bg-white hover:bg-slate-100 text-slate-700 border-slate-200 shadow-2xs'
            }`}
            title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            aria-label="Toggle visual theme"
          >
            {isDark ? (
              <>
                <Sun className="w-3 h-3 text-amber-400" />
                <span>Light UI</span>
              </>
            ) : (
              <>
                <Moon className="w-3 h-3 text-slate-700" />
                <span>Dark UI</span>
              </>
            )}
          </button>

          {onOpenNotes && (
            <button
              id="open-notes-modal-top-btn"
              onClick={() => onOpenNotes('short')}
              className={`hover:bg-amber-400 hover:text-slate-950 transition-all flex items-center gap-1 px-2 py-0.5 rounded font-bold text-[10px] border cursor-pointer ${
                isDark ? 'bg-amber-500/20 text-amber-300 border-amber-500/40' : 'bg-amber-100 text-amber-900 border-amber-300'
              }`}
              title="Open Official NCERT Notes"
            >
              <Zap className="w-3 h-3 text-amber-500" />
              <span>Notes (Short & Long)</span>
            </button>
          )}

          <button
            id="open-formula-modal-btn"
            onClick={onOpenFormulaModal}
            className={`transition-colors flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-medium cursor-pointer ${
              isDark ? 'text-slate-400 hover:text-amber-300 hover:bg-slate-900' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
            }`}
            title="Open CBSE standard formula bank"
          >
            <Calculator className="w-3 h-3" />
            <span className="hidden md:inline">Formulas</span>
          </button>

          <button
            id="open-evaluator-modal-btn"
            onClick={onOpenEvaluatorModal}
            className={`transition-colors flex items-center gap-1 px-2 py-0.5 rounded font-semibold text-[10px] border cursor-pointer ${
              isDark 
                ? 'bg-emerald-950/80 border-emerald-600/50 text-emerald-300 hover:text-emerald-200' 
                : 'bg-emerald-50 border-emerald-300 text-emerald-800 hover:bg-emerald-100'
            }`}
            title="Evaluate answer against CBSE marking scheme"
          >
            <Sparkles className="w-3 h-3 text-emerald-500" />
            <span>Answer Evaluator</span>
          </button>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="max-w-7xl mx-auto px-3 sm:px-6 py-2 flex flex-col md:flex-row items-center justify-between gap-2.5">
        {/* Logo & Website Brand */}
        <div className="flex items-center justify-between w-full md:w-auto gap-4">
          <div 
            onClick={() => setActiveTab('home')}
            className="flex items-center gap-2 cursor-pointer group shrink-0"
          >
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-amber-400 via-amber-500 to-amber-600 flex items-center justify-center text-slate-950 font-black shadow-md shadow-amber-500/20 group-hover:scale-105 transition-transform">
              <GraduationCap className="w-4.5 h-4.5" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className={`text-base font-black tracking-tight transition-colors ${
                  isDark ? 'text-white group-hover:text-amber-300' : 'text-slate-950 group-hover:text-amber-600'
                }`}>
                  Askncertify
                </span>
                <span className="bg-amber-500 text-slate-950 font-black text-[8px] px-1 py-0.2 rounded uppercase">
                  NEP
                </span>
              </div>
            </div>
          </div>

          {/* Website Page Navigation Tabs (Desktop & Tablet) */}
          <nav className={`flex items-center gap-1 p-1 rounded-xl border ${
            isDark ? 'bg-slate-900 border-slate-800' : 'bg-slate-100 border-slate-200'
          }`}>
            <button
              id="nav-tab-home-btn"
              onClick={() => setActiveTab('home')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                activeTab === 'home'
                  ? 'bg-amber-500 text-slate-950 shadow-xs'
                  : isDark 
                    ? 'text-slate-300 hover:text-white hover:bg-slate-800' 
                    : 'text-slate-700 hover:text-slate-950 hover:bg-slate-200/80'
              }`}
            >
              <Home className="w-3.5 h-3.5" />
              <span>Home</span>
            </button>

            <button
              id="nav-tab-test-btn"
              onClick={() => setActiveTab('test')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                activeTab === 'test'
                  ? 'bg-amber-500 text-slate-950 shadow-xs'
                  : isDark 
                    ? 'text-slate-300 hover:text-white hover:bg-slate-800' 
                    : 'text-slate-700 hover:text-slate-950 hover:bg-slate-200/80'
              }`}
            >
              <ClipboardCheck className="w-3.5 h-3.5" />
              <span>Test Mode</span>
              <span className={`text-[9px] px-1 py-0.2 rounded font-black uppercase ${
                activeTab === 'test' 
                  ? 'bg-slate-950 text-amber-400' 
                  : isDark ? 'bg-amber-500/20 text-amber-300' : 'bg-amber-200 text-amber-900'
              }`}>
                CBSE
              </span>
            </button>

            <button
              id="nav-tab-examprep-btn"
              onClick={() => setActiveTab('examprep')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                activeTab === 'examprep'
                  ? 'bg-amber-500 text-slate-950 shadow-xs'
                  : isDark 
                    ? 'text-slate-300 hover:text-white hover:bg-slate-800' 
                    : 'text-slate-700 hover:text-slate-950 hover:bg-slate-200/80'
              }`}
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Exam Prep</span>
              <span className={`text-[9px] px-1 py-0.2 rounded font-black uppercase ${
                activeTab === 'examprep' 
                  ? 'bg-slate-950 text-amber-400' 
                  : isDark ? 'bg-emerald-500/20 text-emerald-300' : 'bg-emerald-100 text-emerald-900'
              }`}>
                Notes
              </span>
            </button>

            <button
              id="nav-tab-study-btn"
              onClick={() => setActiveTab('study')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                activeTab === 'study'
                  ? 'bg-amber-500 text-slate-950 shadow-xs'
                  : isDark 
                    ? 'text-slate-300 hover:text-white hover:bg-slate-800' 
                    : 'text-slate-700 hover:text-slate-950 hover:bg-slate-200/80'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-500" />
              <span>Study & Ask</span>
            </button>

            <button
              id="nav-tab-curriculum-btn"
              onClick={onOpenChapterDrawer}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                isDark 
                  ? 'text-slate-300 hover:text-white hover:bg-slate-800' 
                  : 'text-slate-700 hover:text-slate-950 hover:bg-slate-200/80'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5 text-slate-400" />
              <span className="hidden sm:inline">Syllabus</span>
            </button>
          </nav>
        </div>

        {/* Global Search & Class/Subject Controls */}
        <div className="flex items-center gap-2 w-full md:w-auto justify-between md:justify-end">
          <div className="flex-1 md:w-64 max-w-xs">
            <GlobalSearchBar
              onSelectChapter={onSelectChapter}
              onAskTutor={onAskTutor}
              selectedGrade={selectedGrade}
              selectedSubject={selectedSubject}
            />
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            {/* Grade Selector */}
            <div className="relative">
              <select
                id="grade-selector"
                value={selectedGrade}
                onChange={(e) => handleGradeChange(e.target.value as ClassGrade)}
                className={`appearance-none text-xs font-bold pl-2.5 pr-6 py-1.5 rounded-lg border focus:ring-1 focus:ring-amber-500 cursor-pointer ${
                  isDark 
                    ? 'bg-slate-900 text-white border-slate-700 hover:border-slate-600' 
                    : 'bg-white text-slate-900 border-slate-300 hover:border-slate-400 shadow-2xs'
                }`}
              >
                {GRADE_OPTIONS.map((grade) => (
                  <option key={grade} value={grade} className={isDark ? 'bg-slate-900 text-white' : 'bg-white text-slate-900'}>
                    {grade}
                  </option>
                ))}
              </select>
              <ChevronDown className="w-3 h-3 absolute right-1.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
            </div>

            {/* Subject Selector */}
            <div className="relative">
              <select
                id="subject-selector"
                value={selectedSubject}
                onChange={(e) => handleSubjectChange(e.target.value as SubjectName)}
                className={`appearance-none text-xs font-bold pl-2.5 pr-6 py-1.5 rounded-lg border focus:ring-1 focus:ring-amber-500 cursor-pointer max-w-[110px] sm:max-w-none truncate ${
                  isDark 
                    ? 'bg-slate-900 text-white border-slate-700 hover:border-slate-600' 
                    : 'bg-white text-slate-900 border-slate-300 hover:border-slate-400 shadow-2xs'
                }`}
              >
                {availableSubjects.map((sub) => (
                  <option key={sub} value={sub} className={isDark ? 'bg-slate-900 text-white' : 'bg-white text-slate-900'}>
                    {sub}
                  </option>
                ))}
              </select>
              <ChevronDown className="w-3 h-3 absolute right-1.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
            </div>

            {/* Chapter Drawer Toggle */}
            <button
              id="chapter-drawer-toggle-btn"
              onClick={onOpenChapterDrawer}
              className="flex items-center gap-1 bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-bold px-2.5 py-1.5 rounded-lg transition-colors cursor-pointer shrink-0"
              title="Browse all chapters"
            >
              <Layers className="w-3.5 h-3.5 shrink-0" />
              <span className="hidden lg:inline max-w-[120px] truncate">
                {selectedChapter ? `Ch ${selectedChapter.chapterNumber}` : 'Chapters'}
              </span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
