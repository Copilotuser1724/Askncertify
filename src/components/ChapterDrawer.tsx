import React, { useState } from 'react';
import { 
  X, 
  BookOpen, 
  Sparkles, 
  HelpCircle, 
  Check, 
  PlusCircle, 
  Layers, 
  FileText, 
  FileUp, 
  Search, 
  RotateCcw, 
  BookMarked, 
  CheckCircle,
  ChevronDown,
  ChevronUp,
  Lightbulb,
  Zap
} from 'lucide-react';
import { NCERTChapter, ClassGrade, SubjectName } from '../types';
import { DEFAULT_NCERT_CHAPTERS, GRADE_OPTIONS, SUBJECT_OPTIONS } from '../data/ncertCurriculum';

interface ChapterDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  selectedGrade: ClassGrade;
  setSelectedGrade?: (grade: ClassGrade) => void;
  selectedSubject: SubjectName;
  setSelectedSubject?: (subject: SubjectName) => void;
  selectedChapter: NCERTChapter | null;
  onSelectChapter: (chapter: NCERTChapter) => void;
  onAskQuestion: (question: string) => void;
  onGeneratePractice: (type: string, chapter: NCERTChapter) => void;
  customChapters: NCERTChapter[];
  onAddCustomChapter: (chapter: NCERTChapter) => void;
  onResetCurriculum?: () => void;
  onOpenNotes?: (tab: 'short' | 'long', chapter?: NCERTChapter) => void;
}

export const ChapterDrawer: React.FC<ChapterDrawerProps> = ({
  isOpen,
  onClose,
  selectedGrade,
  setSelectedGrade,
  selectedSubject,
  setSelectedSubject,
  selectedChapter,
  onSelectChapter,
  onAskQuestion,
  onGeneratePractice,
  customChapters,
  onAddCustomChapter,
  onResetCurriculum,
  onOpenNotes
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [showAddForm, setShowAddForm] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newConcepts, setNewConcepts] = useState('');
  const [newSummary, setNewSummary] = useState('');
  const [isResetting, setIsResetting] = useState(false);
  const [expandedNotesId, setExpandedNotesId] = useState<string | null>(null);
  const [expandedDefsId, setExpandedDefsId] = useState<string | null>(null);
  const [expandedHotsId, setExpandedHotsId] = useState<string | null>(null);

  if (!isOpen) return null;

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

  // Get official textbook name based on grade and subject
  const getTextbookName = (grade: string, subject: string) => {
    if (grade === 'Class 8') {
      if (subject === 'Mathematics') return 'Ganita Prakash Parts 1 & 2 (NCERT Grade 8 - NCF-SE / NEP 2020)';
      if (subject === 'Science') return 'Curiosity (NCERT Grade 8 - Chapters 1 to 12 - NCF-SE / NEP 2020)';
      if (subject === 'Social Science') return 'Exploring Society: India and Beyond Parts 1 & 2 (NCF-SE / NEP 2020)';
      if (subject === 'English') return 'Poorvi (NCERT Grade 8 - Units 1 to 5, Chapters 1 to 15 - NCF-SE / NEP 2020)';
    }
    if (grade === 'Class 7') {
      if (subject === 'Mathematics') return 'Ganita Prakash (NCERT Grade 7 - NEP 2025-27)';
      if (subject === 'Science') return 'Curiosity (NCERT Grade 7 - NEP 2025-27)';
      if (subject === 'Social Science') return 'Exploring Society: India and Beyond (NEP 2025-27)';
      if (subject === 'English') return 'Poorvi (NCERT Grade 7 - NEP 2025-27)';
    }
    if (grade === 'Class 6') {
      if (subject === 'Mathematics') return 'Ganita Prakash (NCERT Grade 6 - NEP 2024-27)';
      if (subject === 'Science') return 'Curiosity (NCERT Grade 6 - NEP 2024-27)';
      if (subject === 'Social Science') return 'Exploring Society: India and Beyond (NEP 2024-27)';
      if (subject === 'English') return 'Poorvi (NCERT Grade 6 - NEP 2024-27)';
    }
    if (grade === 'Class 9' || grade === 'Class 10') {
      return `NCERT Rationalised 2025-27 (${grade} ${subject})`;
    }
    return `NCERT Senior Secondary 2025-27 (${grade} ${subject})`;
  };

  // Filter chapters matching current grade and subject, plus search
  const allChapters = [...DEFAULT_NCERT_CHAPTERS, ...customChapters];
  
  const query = searchQuery.trim().toLowerCase();

  const filteredChapters = allChapters.filter((ch) => {
    const matchesGrade = ch.grade === selectedGrade;
    const matchesSubject = ch.subject === selectedSubject || 
      (selectedSubject === 'Science' && ['Physics', 'Chemistry', 'Biology'].includes(ch.subject)) ||
      (selectedSubject === 'Social Science' && ['History', 'Geography', 'Economics', 'Political Science'].includes(ch.subject));
    
    if (!matchesGrade || !matchesSubject) return false;

    if (!query) return true;
    return (
      ch.title.toLowerCase().includes(query) ||
      ch.keyConcepts.some(c => c.toLowerCase().includes(query)) ||
      ch.sampleQuestions.some(q => q.toLowerCase().includes(query))
    );
  });

  // Cross-grade matches
  const crossMatches = query ? allChapters.filter((ch) => {
    if (filteredChapters.some(fc => fc.id === ch.id)) return false;
    return (
      ch.title.toLowerCase().includes(query) ||
      ch.keyConcepts.some(c => c.toLowerCase().includes(query)) ||
      ch.sampleQuestions.some(q => q.toLowerCase().includes(query))
    );
  }) : [];

  const handleCreateCustomChapter = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;

    const conceptsList = newConcepts
      .split('\n')
      .map(c => c.trim())
      .filter(Boolean);

    const chapter: NCERTChapter = {
      id: `custom-${Date.now()}`,
      grade: selectedGrade,
      subject: selectedSubject,
      chapterNumber: filteredChapters.length + 1,
      title: newTitle.trim(),
      keyConcepts: conceptsList.length > 0 ? conceptsList : ['Student Provided Notes & Excerpts'],
      sampleQuestions: [
        `Explain the core concepts and CBSE board questions from ${newTitle.trim()}.`,
        `Solve step-by-step numerical and theoretical problems from ${newTitle.trim()}.`
      ],
      summary: newSummary.trim() || 'Custom student uploaded chapter notes for NCERT grounded reasoning.',
      isCustom: true
    };

    onAddCustomChapter(chapter);
    onSelectChapter(chapter);
    setShowAddForm(false);
    setNewTitle('');
    setNewConcepts('');
    setNewSummary('');
  };

  const availableSubjects = SUBJECT_OPTIONS[selectedGrade] || ['Mathematics', 'Science', 'Social Science', 'English'];

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-slate-950/60 backdrop-blur-xs transition-opacity flex justify-end">
      <div className="w-full max-w-xl bg-white h-full shadow-2xl flex flex-col border-l border-slate-200 animate-in slide-in-from-right duration-300">
        {/* Header */}
        <div className="p-4 sm:p-5 bg-slate-900 text-white border-b border-slate-800">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-amber-500 text-slate-950 flex items-center justify-center font-bold">
                <Layers className="w-4 h-4" />
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <h2 className="text-base font-bold">Askncertify Curriculum & Chapter Bank</h2>
                  <span className="bg-emerald-500 text-slate-950 text-[9px] font-black px-1.5 py-0.2 rounded uppercase">
                    NEP 2025-27
                  </span>
                </div>
                <p className="text-xs text-slate-300 font-medium">
                  {getTextbookName(selectedGrade, selectedSubject)}
                </p>
              </div>
            </div>
            <button
              id="close-chapter-drawer-btn"
              onClick={onClose}
              className="text-slate-400 hover:text-white p-1 rounded-md hover:bg-slate-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Direct Class and Subject Selectors inside Drawer */}
          {setSelectedGrade && setSelectedSubject && (
            <div className="mt-3.5 pt-3 border-t border-slate-800 flex flex-col gap-2">
              <div className="flex items-center gap-1.5 overflow-x-auto pb-1 text-xs">
                <span className="text-[11px] text-slate-400 shrink-0 font-medium">Class:</span>
                {GRADE_OPTIONS.map((g) => (
                  <button
                    key={g}
                    onClick={() => {
                      setSelectedGrade(g);
                      const newSubs = SUBJECT_OPTIONS[g];
                      if (newSubs && !newSubs.includes(selectedSubject)) {
                        setSelectedSubject(newSubs[0] as SubjectName);
                      }
                    }}
                    className={`px-2.5 py-1 rounded-md font-bold text-xs shrink-0 transition-colors ${
                      selectedGrade === g
                        ? 'bg-amber-500 text-slate-950 shadow-xs'
                        : 'bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white'
                    }`}
                  >
                    {g}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-1.5 overflow-x-auto pb-1 text-xs">
                <span className="text-[11px] text-slate-400 shrink-0 font-medium">Subject:</span>
                {availableSubjects.map((sub) => (
                  <button
                    key={sub}
                    onClick={() => setSelectedSubject(sub as SubjectName)}
                    className={`px-2 py-0.5 rounded font-semibold text-xs shrink-0 transition-colors ${
                      selectedSubject === sub
                        ? 'bg-blue-600 text-white'
                        : 'bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white'
                    }`}
                  >
                    {sub}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Search & Actions Bar */}
        <div className="p-4 bg-slate-50 border-b border-slate-200 flex flex-col gap-3">
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              id="chapter-search-input"
              type="text"
              placeholder="Search chapters, concepts, or formulas..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 bg-white text-xs sm:text-sm rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
            />
          </div>

          <div className="flex items-center justify-between flex-wrap gap-2">
            <span className="text-xs text-slate-600 font-medium">
              Found <strong className="text-slate-900">{filteredChapters.length}</strong> official chapter(s) for {selectedGrade} ({selectedSubject})
            </span>
            <div className="flex items-center gap-2">
              {onResetCurriculum && (
                <button
                  onClick={handleResetClick}
                  disabled={isResetting}
                  title="Clear any cached chapter selections and reset to Chapter 1 of the new NEP syllabus"
                  className={`text-xs font-semibold flex items-center gap-1 px-2.5 py-1 rounded-md transition-colors ${
                    isResetting 
                      ? 'bg-emerald-600 text-white font-bold' 
                      : 'text-slate-600 hover:text-amber-700 bg-slate-200/70 hover:bg-amber-100'
                  }`}
                >
                  <RotateCcw className={`w-3 h-3 ${isResetting ? 'animate-spin text-white' : ''}`} />
                  <span>{isResetting ? 'Reset Done!' : 'Reset to Ch 1'}</span>
                </button>
              )}
              <button
                id="toggle-custom-chapter-form-btn"
                onClick={() => setShowAddForm(!showAddForm)}
                className="text-xs font-bold text-amber-700 hover:text-amber-800 flex items-center gap-1 bg-amber-100/70 hover:bg-amber-200/70 px-2.5 py-1 rounded-md transition-colors"
              >
                <PlusCircle className="w-3.5 h-3.5" />
                <span>{showAddForm ? 'Cancel' : 'Add Custom Notes'}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {/* Custom Chapter Addition Form */}
          {showAddForm && (
            <form onSubmit={handleCreateCustomChapter} className="p-4 bg-amber-50 border-2 border-amber-300 rounded-xl space-y-3">
              <div className="flex items-center gap-2 text-amber-900 font-bold text-sm">
                <FileUp className="w-4 h-4 text-amber-600" />
                <span>Add Custom Textbook Chapter / Notes</span>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Chapter Title</label>
                <input
                  id="custom-chapter-title-input"
                  type="text"
                  placeholder="e.g. Chapter 4: Carbon and its Compounds"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  className="w-full text-xs sm:text-sm p-2 rounded-lg border border-slate-300 bg-white"
                  required
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Key Concepts (One per line)</label>
                <textarea
                  id="custom-chapter-concepts-input"
                  rows={3}
                  placeholder="e.g. Covalent Bonding&#10;Versatile Nature of Carbon&#10;Homologous Series"
                  value={newConcepts}
                  onChange={(e) => setNewConcepts(e.target.value)}
                  className="w-full text-xs sm:text-sm p-2 rounded-lg border border-slate-300 bg-white font-mono"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Textbook Excerpt / Notes Summary</label>
                <textarea
                  id="custom-chapter-summary-input"
                  rows={2}
                  placeholder="Paste textbook notes or specific definitions..."
                  value={newSummary}
                  onChange={(e) => setNewSummary(e.target.value)}
                  className="w-full text-xs sm:text-sm p-2 rounded-lg border border-slate-300 bg-white"
                />
              </div>
              <div className="flex justify-end gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => setShowAddForm(false)}
                  className="px-3 py-1.5 text-xs text-slate-600 hover:text-slate-800 font-medium"
                >
                  Cancel
                </button>
                <button
                  id="save-custom-chapter-btn"
                  type="submit"
                  className="px-4 py-1.5 bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs rounded-lg shadow-sm"
                >
                  Save & Set as Active Context
                </button>
              </div>
            </form>
          )}

          {/* Chapter List */}
          {filteredChapters.length === 0 ? (
            <div className="text-center py-10 px-4 bg-slate-50 rounded-xl border border-dashed border-slate-300">
              <BookOpen className="w-10 h-10 text-slate-400 mx-auto mb-2" />
              <h3 className="text-sm font-bold text-slate-700">No matching chapters found</h3>
              <p className="text-xs text-slate-500 mt-1 max-w-sm mx-auto">
                Try searching with different terms or click "Reset to Ch 1" to reload the default curriculum.
              </p>
            </div>
          ) : (
            filteredChapters.map((chapter) => {
              const isSelected = selectedChapter?.id === chapter.id;

              return (
                <div
                  key={chapter.id}
                  className={`rounded-xl border transition-all duration-200 ${
                    isSelected
                      ? 'border-amber-500 bg-amber-50/40 ring-1 ring-amber-500 shadow-md'
                      : 'border-slate-200 bg-white hover:border-slate-300 hover:shadow-xs'
                  } p-4`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-[11px] font-bold bg-slate-100 text-slate-700 px-2 py-0.5 rounded">
                          Chapter {chapter.chapterNumber}
                        </span>
                        <span className="text-[10px] font-bold bg-emerald-100 text-emerald-800 px-1.5 py-0.5 rounded">
                          NEP 2025-27
                        </span>
                        {chapter.part && (
                          <span className="text-[10px] font-bold bg-indigo-100 text-indigo-800 px-1.5 py-0.5 rounded border border-indigo-200">
                            Part {chapter.part}
                          </span>
                        )}
                        {chapter.isCustom && (
                          <span className="text-[10px] font-bold bg-blue-100 text-blue-800 px-1.5 py-0.5 rounded">
                            Custom Notes
                          </span>
                        )}
                      </div>
                      <h3 className="text-base font-bold text-slate-900 mt-1">{chapter.title}</h3>
                    </div>

                    <div className="flex items-center gap-1.5 flex-wrap justify-end">
                      {onOpenNotes && (
                        <>
                          <button
                            id={`chapter-short-notes-${chapter.id}-btn`}
                            onClick={() => {
                              onSelectChapter(chapter);
                              onOpenNotes('short', chapter);
                              onClose();
                            }}
                            className="text-[11px] font-bold px-2 py-1 rounded-md bg-amber-100 hover:bg-amber-200 text-amber-900 border border-amber-300 flex items-center gap-1 transition-colors cursor-pointer"
                            title="Open Short Revision Notes"
                          >
                            <Zap className="w-3 h-3 text-amber-700" />
                            <span>Short Notes</span>
                          </button>
                          <button
                            id={`chapter-long-notes-${chapter.id}-btn`}
                            onClick={() => {
                              onSelectChapter(chapter);
                              onOpenNotes('long', chapter);
                              onClose();
                            }}
                            className="text-[11px] font-bold px-2 py-1 rounded-md bg-indigo-100 hover:bg-indigo-200 text-indigo-900 border border-indigo-300 flex items-center gap-1 transition-colors cursor-pointer"
                            title="Open Detailed Long Notes"
                          >
                            <FileText className="w-3 h-3 text-indigo-700" />
                            <span>Long Notes</span>
                          </button>
                        </>
                      )}

                      <button
                        id={`select-chapter-${chapter.id}-btn`}
                        onClick={() => onSelectChapter(chapter)}
                        className={`text-xs font-bold px-3 py-1.5 rounded-lg flex items-center gap-1 transition-colors ${
                          isSelected
                            ? 'bg-amber-500 text-slate-950 shadow-xs'
                            : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                        }`}
                      >
                        {isSelected ? (
                          <>
                            <Check className="w-3.5 h-3.5" />
                            <span>Active Context</span>
                          </>
                        ) : (
                          <span>Set Active</span>
                        )}
                      </button>
                    </div>
                  </div>

                  {/* Key Concepts */}
                  <div className="mt-3">
                    <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1">
                      Key NCERT Concepts:
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {chapter.keyConcepts.map((concept, idx) => (
                        <button
                          key={idx}
                          onClick={() => {
                            onSelectChapter(chapter);
                            onAskQuestion(`Explain the concept of "${concept}" from ${chapter.grade} ${chapter.subject} Chapter "${chapter.title}" with NCERT definition, key CBSE marking points, formulas, and real-world textbook example.`);
                            onClose();
                          }}
                          className="text-xs bg-slate-100 hover:bg-amber-100 hover:text-amber-900 text-slate-700 px-2.5 py-1 rounded-md transition-colors text-left border border-slate-200/80 cursor-pointer"
                          title="Click to teach this concept"
                        >
                          {concept}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Detailed NCERT Notes section */}
                  {chapter.detailedNotes && (
                    <div className="mt-3 pt-3 border-t border-slate-100">
                      <div className="flex items-center justify-between gap-2 mb-1.5">
                        <button
                          onClick={() => setExpandedNotesId(expandedNotesId === chapter.id ? null : chapter.id)}
                          className="text-[11px] font-bold uppercase tracking-wider text-slate-600 hover:text-slate-900 flex items-center gap-1 cursor-pointer"
                        >
                          <FileText className="w-3 h-3 text-amber-600" />
                          <span>Detailed NCERT Textbook Notes</span>
                          {expandedNotesId === chapter.id ? (
                            <ChevronUp className="w-3 h-3 text-slate-500" />
                          ) : (
                            <ChevronDown className="w-3 h-3 text-slate-500" />
                          )}
                        </button>
                        <button
                          onClick={() => {
                            onSelectChapter(chapter);
                            onAskQuestion(`Provide a comprehensive academic breakdown and teach all core concepts from the detailed NCERT notes of ${chapter.grade} ${chapter.subject} Chapter "${chapter.title}". Format with CBSE marking keys, definitions, and derivations.`);
                            onClose();
                          }}
                          className="text-[10px] font-bold text-amber-800 bg-amber-100 hover:bg-amber-200 px-2 py-0.5 rounded transition-colors"
                        >
                          Teach Full Notes
                        </button>
                      </div>
                      {expandedNotesId === chapter.id && (
                        <div className="p-3 bg-amber-50/50 rounded-xl border border-amber-200/80 text-xs text-slate-800 space-y-2 max-h-60 overflow-y-auto whitespace-pre-line font-sans">
                          {chapter.detailedNotes}
                        </div>
                      )}
                    </div>
                  )}

                  {/* Official NCERT Definitions */}
                  {chapter.ncertDefinitions && chapter.ncertDefinitions.length > 0 && (
                    <div className="mt-3 pt-3 border-t border-slate-100">
                      <div className="flex items-center justify-between gap-2 mb-1.5">
                        <button
                          onClick={() => setExpandedDefsId(expandedDefsId === chapter.id ? null : chapter.id)}
                          className="text-[11px] font-bold uppercase tracking-wider text-slate-600 hover:text-slate-900 flex items-center gap-1 cursor-pointer"
                        >
                          <BookOpen className="w-3 h-3 text-emerald-600" />
                          <span>Official NCERT Definitions ({chapter.ncertDefinitions.length})</span>
                          {expandedDefsId === chapter.id ? (
                            <ChevronUp className="w-3 h-3 text-slate-500" />
                          ) : (
                            <ChevronDown className="w-3 h-3 text-slate-500" />
                          )}
                        </button>
                      </div>
                      {expandedDefsId === chapter.id && (
                        <div className="space-y-2 mt-2">
                          {chapter.ncertDefinitions.map((def, dIdx) => (
                            <div key={dIdx} className="p-2.5 bg-emerald-50/60 rounded-lg border border-emerald-200 text-xs">
                              <div className="flex items-center justify-between gap-2 mb-1">
                                <span className="font-extrabold text-emerald-950 text-xs">{def.term}</span>
                                <button
                                  onClick={() => {
                                    onSelectChapter(chapter);
                                    onAskQuestion(`Define the term "${def.term}" strictly according to the NCERT ${chapter.grade} ${chapter.subject} textbook. Provide its formal textbook definition, context in "${chapter.title}", SI unit or properties, and CBSE marking points.`);
                                    onClose();
                                  }}
                                  className="text-[10px] font-bold text-emerald-800 bg-emerald-200/70 hover:bg-emerald-300 px-1.5 py-0.5 rounded transition-colors"
                                >
                                  Ask Tutor
                                </button>
                              </div>
                              <p className="text-slate-800 leading-relaxed text-[11px]">{def.definition}</p>
                              {def.context && (
                                <span className="text-[10px] text-emerald-700 font-medium block mt-1">
                                  Source: {def.context}
                                </span>
                              )}
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  )}

                  {/* NCERT HOTS Questions & Reasoning */}
                  {chapter.hotsQuestions && chapter.hotsQuestions.length > 0 && (
                    <div className="mt-3 pt-3 border-t border-slate-100">
                      <div className="flex items-center justify-between gap-2 mb-1.5">
                        <button
                          onClick={() => setExpandedHotsId(expandedHotsId === chapter.id ? null : chapter.id)}
                          className="text-[11px] font-bold uppercase tracking-wider text-slate-600 hover:text-slate-900 flex items-center gap-1 cursor-pointer"
                        >
                          <Lightbulb className="w-3 h-3 text-purple-600" />
                          <span>HOTS Questions & NCERT Reasoning ({chapter.hotsQuestions.length})</span>
                          {expandedHotsId === chapter.id ? (
                            <ChevronUp className="w-3 h-3 text-slate-500" />
                          ) : (
                            <ChevronDown className="w-3 h-3 text-slate-500" />
                          )}
                        </button>
                      </div>
                      {expandedHotsId === chapter.id && (
                        <div className="space-y-2 mt-2">
                          {chapter.hotsQuestions.map((hq, hIdx) => (
                            <div key={hIdx} className="p-2.5 bg-purple-50/60 rounded-lg border border-purple-200 text-xs">
                              <div className="flex items-start justify-between gap-2 mb-1">
                                <span className="font-bold text-purple-950 text-xs leading-snug">
                                  HOTS Q{hIdx + 1}: {hq.question}
                                </span>
                                {hq.marks && (
                                  <span className="text-[10px] font-extrabold bg-purple-200 text-purple-900 px-1.5 py-0.5 rounded shrink-0">
                                    {hq.marks} Marks
                                  </span>
                                )}
                              </div>
                              <div className="mt-1.5 p-2 bg-white/80 rounded border border-purple-100 text-[11px] text-slate-800 leading-relaxed">
                                <strong className="text-purple-900 block mb-0.5">NCERT-Based Scientific / Analytical Reasoning:</strong>
                                {hq.reasoning}
                              </div>
                              <div className="mt-1.5 flex items-center justify-between gap-2">
                                <span className="text-[10px] text-purple-700 italic">Concept: {hq.ncertConcept}</span>
                                <button
                                  onClick={() => {
                                    onSelectChapter(chapter);
                                    onAskQuestion(`Explain this HOTS Question from ${chapter.grade} ${chapter.subject} Chapter "${chapter.title}": "${hq.question}". Give the complete step-by-step NCERT reasoning, marking breakdown, and examiner tips.`);
                                    onClose();
                                  }}
                                  className="text-[10px] font-bold text-purple-800 bg-purple-200/70 hover:bg-purple-300 px-1.5 py-0.5 rounded transition-colors"
                                >
                                  Practice in Chat
                                </button>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  )}

                  {/* Sample Board Questions */}
                  {chapter.sampleQuestions && chapter.sampleQuestions.length > 0 && (
                    <div className="mt-3 pt-3 border-t border-slate-100">
                      <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1.5 flex items-center gap-1">
                        <HelpCircle className="w-3 h-3 text-amber-600" />
                        <span>NCERT Exercise & Board Questions:</span>
                      </div>
                      <div className="space-y-1.5">
                        {chapter.sampleQuestions.map((q, idx) => (
                          <button
                            key={idx}
                            onClick={() => {
                              onSelectChapter(chapter);
                              onAskQuestion(q);
                              onClose();
                            }}
                            className="w-full text-left text-xs bg-slate-50 hover:bg-amber-50 hover:border-amber-300 border border-slate-200 p-2 rounded-lg text-slate-800 transition-colors flex items-start gap-2 group cursor-pointer"
                          >
                            <span className="font-bold text-amber-700 text-[11px] mt-0.5">Q{idx + 1}.</span>
                            <span className="group-hover:text-amber-950">{q}</span>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Quick Action: Generate CBSE Practice Question */}
                  <div className="mt-3 pt-2.5 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2">
                    <span className="text-[11px] font-medium text-slate-500">
                      CBSE Question Generator:
                    </span>
                    <div className="flex gap-1.5 flex-wrap">
                      <button
                        onClick={() => {
                          onSelectChapter(chapter);
                          onGeneratePractice('Short Answer (2 Marks)', chapter);
                          onClose();
                        }}
                        className="text-[11px] font-semibold bg-indigo-50 hover:bg-indigo-100 text-indigo-800 px-2 py-0.5 rounded border border-indigo-200 transition-colors"
                      >
                        2M Short
                      </button>
                      <button
                        onClick={() => {
                          onSelectChapter(chapter);
                          onGeneratePractice('Long Answer (3 Marks)', chapter);
                          onClose();
                        }}
                        className="text-[11px] font-semibold bg-purple-50 hover:bg-purple-100 text-purple-800 px-2 py-0.5 rounded border border-purple-200 transition-colors"
                      >
                        3M Board
                      </button>
                      <button
                        onClick={() => {
                          onSelectChapter(chapter);
                          onGeneratePractice('Detailed / Derivation (5 Marks)', chapter);
                          onClose();
                        }}
                        className="text-[11px] font-semibold bg-emerald-50 hover:bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded border border-emerald-200 transition-colors"
                      >
                        5M Derivation
                      </button>
                    </div>
                  </div>
                </div>
              );
            })
          )}

          {/* Cross-grade or Cross-subject matches */}
          {crossMatches.length > 0 && (
            <div className="pt-4 border-t-2 border-dashed border-slate-200 mt-4">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-xs font-bold text-slate-700 bg-slate-100 px-2 py-0.5 rounded">
                  Found {crossMatches.length} match(es) in other Classes / Subjects
                </span>
              </div>
              <div className="space-y-2">
                {crossMatches.map((cm) => (
                  <div 
                    key={cm.id}
                    className="p-3 bg-slate-50 hover:bg-amber-50/60 border border-slate-200 rounded-xl transition-colors flex items-center justify-between gap-2"
                  >
                    <div>
                      <div className="flex items-center gap-1.5 text-[10px] font-semibold text-slate-500 mb-0.5">
                        <span className="bg-white px-1.5 py-0.2 rounded border border-slate-200 font-bold text-slate-700">{cm.grade}</span>
                        <span>•</span>
                        <span>{cm.subject}</span>
                        <span>•</span>
                        <span>Ch {cm.chapterNumber}</span>
                      </div>
                      <h4 className="text-xs font-bold text-slate-900">{cm.title}</h4>
                    </div>
                    <button
                      onClick={() => {
                        onSelectChapter(cm);
                        onClose();
                      }}
                      className="px-2.5 py-1 text-xs font-bold bg-amber-500 hover:bg-amber-600 text-slate-950 rounded-lg shrink-0 transition-colors shadow-xs"
                    >
                      Switch & View
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
