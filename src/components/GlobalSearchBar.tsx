import React, { useState, useEffect, useRef } from 'react';
import { 
  Search, 
  BookOpen, 
  Sparkles, 
  ArrowRight, 
  X, 
  GraduationCap, 
  Layers, 
  HelpCircle,
  Hash
} from 'lucide-react';
import { NCERTChapter, ClassGrade, SubjectName } from '../types';
import { searchCurriculum, SearchResult, GRADE_OPTIONS } from '../data/ncertCurriculum';
import { useTheme } from '../context/ThemeContext';

interface GlobalSearchBarProps {
  onSelectChapter: (chapter: NCERTChapter) => void;
  onAskTutor: (prompt: string) => void;
  selectedGrade: ClassGrade;
  selectedSubject: SubjectName;
}

export const GlobalSearchBar: React.FC<GlobalSearchBarProps> = ({
  onSelectChapter,
  onAskTutor,
  selectedGrade,
  selectedSubject
}) => {
  const { isDark } = useTheme();
  const [query, setQuery] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const [filterGrade, setFilterGrade] = useState<string>('All');
  const [filterSubject, setFilterSubject] = useState<string>('All');
  const [selectedIndex, setSelectedIndex] = useState(0);

  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Search results
  const results: SearchResult[] = searchCurriculum(
    query, 
    filterGrade === 'All' ? undefined : filterGrade, 
    filterSubject === 'All' ? undefined : filterSubject
  );

  // Keyboard shortcut '/' to focus search
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === '/' && document.activeElement !== inputRef.current && !(e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement)) {
        e.preventDefault();
        inputRef.current?.focus();
        setIsOpen(true);
      } else if (e.key === 'Escape') {
        setIsOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Click outside to close
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSelect = (ch: NCERTChapter) => {
    onSelectChapter(ch);
    setIsOpen(false);
    setQuery('');
  };

  const handleQuickAsk = (ch: NCERTChapter, snippet: string) => {
    const prompt = `Please explain the NCERT concept "${snippet}" from ${ch.grade} ${ch.subject} Chapter ${ch.chapterNumber} ("${ch.title}") with step-by-step derivations, formulas in LaTeX, and CBSE marking points.`;
    onSelectChapter(ch);
    onAskTutor(prompt);
    setIsOpen(false);
    setQuery('');
  };

  const gradeColors: Record<string, string> = {
    'Class 6': 'bg-emerald-100 text-emerald-800 border-emerald-300',
    'Class 7': 'bg-teal-100 text-teal-800 border-teal-300',
    'Class 8': 'bg-blue-100 text-blue-800 border-blue-300',
    'Class 9': 'bg-indigo-100 text-indigo-800 border-indigo-300',
    'Class 10': 'bg-amber-100 text-amber-900 border-amber-300',
    'Class 11': 'bg-rose-100 text-rose-800 border-rose-300',
    'Class 12': 'bg-purple-100 text-purple-800 border-purple-300',
  };

  return (
    <div ref={containerRef} className="relative w-full max-w-3xl mx-auto">
      {/* Search Input Bar */}
      <div className="relative flex items-center">
        <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none">
          <Search className="w-4 h-4 text-amber-500" />
        </div>
        <input
          ref={inputRef}
          id="global-ncert-search-input"
          type="text"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setIsOpen(true);
            setSelectedIndex(0);
          }}
          onFocus={() => setIsOpen(true)}
          placeholder="Search NCERT topics, chapters (e.g. The Rise of the Marathas), or formulas..."
          className={`w-full text-xs sm:text-sm pl-10 pr-20 py-2 rounded-xl border focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-all ${
            isDark 
              ? 'bg-slate-900 text-white placeholder-slate-400 border-slate-700/80 shadow-inner' 
              : 'bg-slate-100/90 focus:bg-white text-slate-900 placeholder-slate-500 border-slate-300 shadow-2xs'
          }`}
        />
        <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-1.5">
          {query ? (
            <button
              id="clear-global-search-btn"
              onClick={() => {
                setQuery('');
                setIsOpen(false);
              }}
              className={`p-1 rounded-md transition-colors ${isDark ? 'text-slate-400 hover:text-white hover:bg-slate-700' : 'text-slate-500 hover:text-slate-900 hover:bg-slate-200'}`}
            >
              <X className="w-3.5 h-3.5" />
            </button>
          ) : (
            <span className={`hidden sm:inline-flex items-center text-[10px] font-mono px-1.5 py-0.5 rounded border ${
              isDark ? 'text-slate-400 bg-slate-800 border-slate-700' : 'text-slate-600 bg-slate-200 border-slate-300 font-semibold'
            }`}>
              /
            </span>
          )}
        </div>
      </div>

      {/* Dropdown Results */}
      {isOpen && (
        <div className={`absolute top-full left-0 right-0 mt-2 rounded-xl shadow-2xl border overflow-hidden z-50 animate-in fade-in slide-in-from-top-2 duration-150 ${
          isDark ? 'bg-slate-900 border-slate-800 text-slate-100' : 'bg-white border-slate-200 text-slate-900'
        }`}>
          {/* Quick Filter Bar */}
          <div className={`p-2.5 border-b flex flex-wrap items-center gap-1.5 text-xs ${
            isDark ? 'bg-slate-950 border-slate-800' : 'bg-slate-50 border-slate-200'
          }`}>
            <span className={`font-medium mr-1 text-[11px] ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>Filter:</span>
            
            {/* Grade filter pills */}
            <div className="flex items-center gap-1 overflow-x-auto pb-1 max-w-full">
              {['All', ...GRADE_OPTIONS].map((g) => (
                <button
                  key={g}
                  onClick={() => setFilterGrade(g)}
                  className={`px-2 py-0.5 rounded-md font-medium text-[11px] transition-colors cursor-pointer ${
                    filterGrade === g 
                      ? 'bg-amber-500 text-slate-950 font-bold shadow-xs' 
                      : isDark ? 'bg-slate-800 text-slate-300 hover:bg-slate-700' : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
                  }`}
                >
                  {g}
                </button>
              ))}
            </div>
          </div>

          {/* Results List */}
          <div className="max-h-[380px] overflow-y-auto divide-y divide-slate-100">
            {query.trim() === '' ? (
              <div className="p-5 text-center text-slate-500 text-xs">
                <p className="font-semibold text-slate-700 mb-1">Type any keyword to search the 2025-26 & 2026-27 NCERT Repository</p>
                <p className="text-slate-400">
                  Try searching: <span className="font-mono text-amber-700 bg-amber-50 px-1 rounded">Quadratic Equations</span>, <span className="font-mono text-amber-700 bg-amber-50 px-1 rounded">Photosynthesis</span>, <span className="font-mono text-amber-700 bg-amber-50 px-1 rounded">Ohm's Law</span>, <span className="font-mono text-amber-700 bg-amber-50 px-1 rounded">French Revolution</span>
                </p>
              </div>
            ) : results.length === 0 ? (
              <div className="p-6 text-center text-slate-500 text-xs">
                <HelpCircle className="w-6 h-6 mx-auto mb-2 text-slate-400" />
                <p className="font-semibold text-slate-700">No exact NCERT chapter found for "{query}"</p>
                <p className="mt-1 text-slate-400">
                  Ask our AI Tutor directly about "{query}" to get a full CBSE step-by-step answer!
                </p>
                <button
                  onClick={() => {
                    onAskTutor(`Explain the NCERT concept and solve CBSE problems related to "${query}" with full step-by-step calculations and LaTeX equations.`);
                    setIsOpen(false);
                    setQuery('');
                  }}
                  className="mt-3 inline-flex items-center gap-1.5 bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold px-3 py-1.5 rounded-lg text-xs transition-colors"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  Ask AI Tutor About "{query}"
                </button>
              </div>
            ) : (
              results.slice(0, 10).map((res, idx) => {
                const ch = res.chapter;
                const badgeColor = gradeColors[ch.grade] || 'bg-slate-100 text-slate-800 border-slate-300';

                return (
                  <div
                    key={`${ch.id}-${idx}`}
                    className="p-3 sm:p-3.5 hover:bg-slate-50 transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-left group"
                  >
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1 flex-wrap">
                        <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded border ${badgeColor}`}>
                          {ch.grade}
                        </span>
                        <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded bg-slate-100 text-slate-700 border border-slate-200">
                          {ch.subject}
                        </span>
                        <span className="text-[10px] text-slate-400 font-mono">
                          Ch {ch.chapterNumber}
                        </span>
                      </div>

                      <h4 className="text-sm font-bold text-slate-900 group-hover:text-amber-700 transition-colors">
                        {ch.title}
                      </h4>

                      {res.matchedField !== 'title' && (
                        <p className="text-xs text-slate-600 mt-1 line-clamp-1 bg-amber-50/80 p-1 rounded border border-amber-200/50">
                          <span className="font-semibold text-amber-900 capitalize">{res.matchedField}:</span> {res.snippet}
                        </p>
                      )}
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        onClick={() => handleSelect(ch)}
                        className="flex items-center gap-1 text-xs font-semibold px-2.5 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 transition-colors"
                        title="Set current chapter context"
                      >
                        <BookOpen className="w-3.5 h-3.5 text-slate-500" />
                        <span>Select</span>
                      </button>

                      <button
                        onClick={() => handleQuickAsk(ch, res.snippet)}
                        className="flex items-center gap-1 text-xs font-bold px-2.5 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 transition-colors shadow-xs"
                        title="Explain this concept with Askncertify"
                      >
                        <Sparkles className="w-3.5 h-3.5" />
                        <span>Explain</span>
                      </button>
                    </div>
                  </div>
                );
              })
            )}
          </div>

          {results.length > 0 && (
            <div className="p-2 bg-slate-50 border-t border-slate-200 text-center text-[11px] text-slate-500">
              Showing {Math.min(10, results.length)} of {results.length} NCERT matches • Press <kbd className="font-mono bg-white px-1 border border-slate-300 rounded">Esc</kbd> to close
            </div>
          )}
        </div>
      )}
    </div>
  );
};
