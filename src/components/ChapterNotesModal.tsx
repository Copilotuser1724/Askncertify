import React, { useState, useEffect } from 'react';
import { 
  X, 
  BookOpen, 
  FileText, 
  Zap, 
  Sparkles, 
  Copy, 
  Check, 
  ArrowRight, 
  Lightbulb, 
  Bookmark,
  Share2,
  Printer
} from 'lucide-react';
import { NCERTChapter } from '../types';
import { MathMarkdown } from './MathMarkdown';

interface ChapterNotesModalProps {
  isOpen: boolean;
  onClose: () => void;
  chapter: NCERTChapter | null;
  initialTab?: 'short' | 'long';
  onAskTutor: (prompt: string) => void;
}

export const ChapterNotesModal: React.FC<ChapterNotesModalProps> = ({
  isOpen,
  onClose,
  chapter,
  initialTab = 'short',
  onAskTutor
}) => {
  const [activeTab, setActiveTab] = useState<'short' | 'long'>(initialTab);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (isOpen && initialTab) {
      setActiveTab(initialTab);
    }
  }, [isOpen, initialTab]);

  if (!isOpen || !chapter) return null;

  // Format short notes text for clipboard / print
  const getShortNotesText = () => {
    return `# NCERT Short Revision Notes: ${chapter.grade} ${chapter.subject}
## Chapter ${chapter.chapterNumber}: ${chapter.title} ${chapter.part ? `(${chapter.part})` : ''}

### Quick Summary:
${chapter.summary || 'Essential NCERT curriculum concepts and CBSE board pointers.'}

### Core Revision Concepts:
${chapter.keyConcepts.map((c, i) => `${i + 1}. ${c}`).join('\n')}

${chapter.ncertDefinitions && chapter.ncertDefinitions.length > 0 ? `### Key Definitions:
${chapter.ncertDefinitions.map(d => `* **${d.term}**: ${d.definition}`).join('\n')}` : ''}
`;
  };

  // Format long notes text
  const getLongNotesText = () => {
    return `# Detailed NCERT Chapter Notes: ${chapter.grade} ${chapter.subject}
## Chapter ${chapter.chapterNumber}: ${chapter.title} ${chapter.part ? `(${chapter.part})` : ''}

${chapter.detailedNotes || chapter.summary || ''}

${chapter.ncertDefinitions && chapter.ncertDefinitions.length > 0 ? `\n\n### Official NCERT Definitions:
${chapter.ncertDefinitions.map(d => `* **${d.term}**: ${d.definition} (Source: ${d.context || 'NCERT Textbook'})`).join('\n')}` : ''}

${chapter.hotsQuestions && chapter.hotsQuestions.length > 0 ? `\n\n### High Order Thinking Skills (HOTS) & NCERT Reasoning:
${chapter.hotsQuestions.map((h, i) => `**Q${i + 1} (${h.marks || 3} Marks)**: ${h.question}\n*NCERT Reasoning*: ${h.reasoning}\n*Concept*: ${h.ncertConcept}`).join('\n\n')}` : ''}
`;
  };

  const handleCopy = () => {
    const textToCopy = activeTab === 'short' ? getShortNotesText() : getLongNotesText();
    navigator.clipboard.writeText(textToCopy);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleAskTutor = () => {
    if (activeTab === 'short') {
      onAskTutor(
        `Please generate ultra-crisp, high-yield **Short Revision Notes (1-Page Cheat Sheet)** for ${chapter.grade} ${chapter.subject} Chapter ${chapter.chapterNumber} "${chapter.title}". Include: 1) Core Law/Definitions, 2) Essential Formulas with Units, 3) 5-Minute Exam Revision Bullets, 4) Common Student Mistakes to Avoid.`
      );
    } else {
      onAskTutor(
        `Please provide **Comprehensive Long Notes (Complete In-Depth Chapter Guide)** for ${chapter.grade} ${chapter.subject} Chapter ${chapter.chapterNumber} "${chapter.title}". Cover every section in detail with: 1) Thorough NCERT textbook theory, 2) Step-by-step mathematical proofs or scientific mechanisms, 3) Important textbook activities/diagram descriptions, 4) Complete CBSE marking scheme keys for 3M & 5M questions.`
      );
    }
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/70 backdrop-blur-xs animate-in fade-in duration-200">
      <div 
        className="bg-white rounded-2xl max-w-3xl w-full max-h-[90vh] flex flex-col shadow-2xl border border-slate-200 overflow-hidden"
        role="dialog"
        aria-modal="true"
      >
        {/* Modal Header */}
        <div className="px-4 sm:px-6 py-3.5 bg-slate-900 text-white flex items-center justify-between gap-3 border-b border-slate-800 shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-amber-500 flex items-center justify-center text-slate-950 font-black shrink-0">
              <FileText className="w-4 h-4" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-amber-400">
                  {chapter.grade} • {chapter.subject}
                </span>
                {chapter.part && (
                  <span className="text-[10px] font-bold bg-indigo-900/80 text-indigo-200 px-1.5 py-0.5 rounded border border-indigo-700">
                    {chapter.part}
                  </span>
                )}
                <span className="text-[10px] font-semibold bg-emerald-900/80 text-emerald-200 px-1.5 py-0.5 rounded">
                  NEP 2025-27
                </span>
              </div>
              <h2 className="text-base sm:text-lg font-extrabold text-white truncate max-w-md sm:max-w-xl">
                Chapter {chapter.chapterNumber}: {chapter.title}
              </h2>
            </div>
          </div>

          <button
            onClick={onClose}
            className="text-slate-400 hover:text-white p-1.5 rounded-lg hover:bg-slate-800 transition-colors cursor-pointer"
            aria-label="Close notes modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Short / Long Notes Navigation Tabs */}
        <div className="bg-slate-100/90 px-4 sm:px-6 py-2 border-b border-slate-200 flex items-center justify-between gap-2 shrink-0 flex-wrap">
          <div className="flex items-center gap-1.5 bg-slate-200/80 p-1 rounded-xl">
            <button
              id="notes-tab-short"
              onClick={() => setActiveTab('short')}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                activeTab === 'short'
                  ? 'bg-amber-500 text-slate-950 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-300/60'
              }`}
            >
              <Zap className="w-3.5 h-3.5" />
              <span>Short Notes (Quick Revision)</span>
            </button>

            <button
              id="notes-tab-long"
              onClick={() => setActiveTab('long')}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                activeTab === 'long'
                  ? 'bg-amber-500 text-slate-950 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-300/60'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>Long Notes (Detailed In-Depth)</span>
            </button>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleCopy}
              className="text-xs font-semibold px-2.5 py-1.5 rounded-lg border border-slate-300 hover:bg-white text-slate-700 flex items-center gap-1.5 transition-colors bg-slate-50 cursor-pointer"
              title="Copy notes to clipboard"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                  <span className="text-emerald-700">Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-slate-500" />
                  <span>Copy</span>
                </>
              )}
            </button>
            <button
              onClick={handleAskTutor}
              className="text-xs font-bold px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white flex items-center gap-1.5 transition-colors shadow-xs cursor-pointer"
              title="Teach these notes step-by-step with interactive tests"
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-300" />
              <span>Teach in Chat</span>
            </button>
          </div>
        </div>

        {/* Modal Body Content */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-5">
          {activeTab === 'short' ? (
            /* ============================================================ */
            /* SHORT NOTES VIEW */
            /* ============================================================ */
            <div className="space-y-4">
              {/* Short Summary Card */}
              <div className="bg-amber-50/70 border border-amber-200 rounded-xl p-4">
                <div className="flex items-center gap-2 mb-1.5">
                  <Zap className="w-4 h-4 text-amber-700" />
                  <h3 className="text-xs font-bold uppercase tracking-wider text-amber-900">
                    5-Minute Quick Revision Summary
                  </h3>
                </div>
                <p className="text-xs sm:text-sm text-amber-950 leading-relaxed">
                  {chapter.summary || 'Master the primary theorems, units, formulas, and NCERT exam points for this chapter.'}
                </p>
              </div>

              {/* Core Concepts Bulleted List */}
              <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-2xs">
                <div className="flex items-center gap-2 mb-3 pb-2 border-b border-slate-100">
                  <Bookmark className="w-4 h-4 text-slate-700" />
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700">
                    High-Yield Revision Bullets ({chapter.keyConcepts.length} Key Concepts)
                  </h3>
                </div>
                <ul className="space-y-2">
                  {chapter.keyConcepts.map((concept, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-xs text-slate-800 leading-relaxed">
                      <span className="w-5 h-5 rounded-md bg-slate-100 text-slate-700 font-extrabold flex items-center justify-center text-[10px] shrink-0 mt-0.5 border border-slate-200">
                        {idx + 1}
                      </span>
                      <span>{concept}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Essential NCERT Definitions (Short cards) */}
              {chapter.ncertDefinitions && chapter.ncertDefinitions.length > 0 && (
                <div className="bg-emerald-50/50 border border-emerald-200 rounded-xl p-4">
                  <div className="flex items-center gap-2 mb-2.5">
                    <BookOpen className="w-4 h-4 text-emerald-700" />
                    <h3 className="text-xs font-bold uppercase tracking-wider text-emerald-900">
                      Essential NCERT Definitions to Memorize
                    </h3>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {chapter.ncertDefinitions.slice(0, 4).map((def, idx) => (
                      <div key={idx} className="bg-white p-2.5 rounded-lg border border-emerald-100 text-xs">
                        <span className="font-extrabold text-emerald-950 block mb-0.5">{def.term}</span>
                        <p className="text-slate-700 text-[11px] leading-snug line-clamp-3">{def.definition}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Prompt Callout */}
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-3.5 flex items-center justify-between gap-3">
                <div className="text-xs text-slate-600">
                  Want the AI Tutor to generate a personalized flashcard set or formula cheat-sheet?
                </div>
                <button
                  onClick={handleAskTutor}
                  className="text-xs font-bold text-indigo-700 hover:text-indigo-900 flex items-center gap-1 shrink-0 bg-indigo-50 hover:bg-indigo-100 px-2.5 py-1 rounded-md transition-colors"
                >
                  <span>Generate Cheat Sheet</span>
                  <ArrowRight className="w-3 h-3" />
                </button>
              </div>
            </div>
          ) : (
            /* ============================================================ */
            /* LONG NOTES VIEW */
            /* ============================================================ */
            <div className="space-y-5">
              {/* Detailed Markdown Section */}
              {chapter.detailedNotes ? (
                <div className="bg-white border border-slate-200 rounded-xl p-4 sm:p-6 shadow-2xs">
                  <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-100">
                    <div className="flex items-center gap-2">
                      <BookOpen className="w-4 h-4 text-amber-600" />
                      <h3 className="text-xs font-bold uppercase tracking-wider text-slate-800">
                        In-Depth Textbook Notes & Derivations
                      </h3>
                    </div>
                    <span className="text-[10px] font-bold bg-amber-100 text-amber-900 px-2 py-0.5 rounded">
                      Complete Syllabus
                    </span>
                  </div>

                  <MathMarkdown content={chapter.detailedNotes} />
                </div>
              ) : (
                <div className="p-6 text-center bg-slate-50 rounded-xl border border-slate-200">
                  <BookOpen className="w-10 h-10 text-slate-400 mx-auto mb-2" />
                  <p className="text-sm font-bold text-slate-700">Detailed notes being structured</p>
                  <p className="text-xs text-slate-500 mt-1">
                    Click "Teach in Chat" to ask the Senior Academic Tutor for a full in-depth chapter lecture.
                  </p>
                </div>
              )}

              {/* Complete NCERT Definitions */}
              {chapter.ncertDefinitions && chapter.ncertDefinitions.length > 0 && (
                <div className="bg-white border border-emerald-200 rounded-xl p-4 shadow-2xs">
                  <div className="flex items-center gap-2 mb-3 pb-2 border-b border-emerald-100">
                    <BookOpen className="w-4 h-4 text-emerald-700" />
                    <h3 className="text-xs font-bold uppercase tracking-wider text-emerald-900">
                      Official NCERT Textbook Definitions ({chapter.ncertDefinitions.length})
                    </h3>
                  </div>
                  <div className="space-y-2.5">
                    {chapter.ncertDefinitions.map((def, idx) => (
                      <div key={idx} className="p-3 bg-emerald-50/40 rounded-lg border border-emerald-100 text-xs">
                        <div className="flex items-center justify-between gap-2 mb-1">
                          <span className="font-extrabold text-emerald-950 text-xs">{def.term}</span>
                          {def.context && (
                            <span className="text-[10px] text-emerald-700 italic">Source: {def.context}</span>
                          )}
                        </div>
                        <p className="text-slate-800 leading-relaxed text-[11.5px]">{def.definition}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* HOTS Questions & NCERT Scientific Reasoning */}
              {chapter.hotsQuestions && chapter.hotsQuestions.length > 0 && (
                <div className="bg-white border border-purple-200 rounded-xl p-4 shadow-2xs">
                  <div className="flex items-center gap-2 mb-3 pb-2 border-b border-purple-100">
                    <Lightbulb className="w-4 h-4 text-purple-700" />
                    <h3 className="text-xs font-bold uppercase tracking-wider text-purple-900">
                      High Order Thinking Skills (HOTS) & NCERT Reasoning
                    </h3>
                  </div>
                  <div className="space-y-3">
                    {chapter.hotsQuestions.map((hq, idx) => (
                      <div key={idx} className="p-3 bg-purple-50/50 rounded-lg border border-purple-100 text-xs">
                        <div className="flex items-start justify-between gap-2 mb-1.5">
                          <span className="font-bold text-purple-950 text-xs">
                            HOTS Q{idx + 1}: {hq.question}
                          </span>
                          {hq.marks && (
                            <span className="text-[10px] font-extrabold bg-purple-200 text-purple-900 px-1.5 py-0.5 rounded shrink-0">
                              {hq.marks} Marks
                            </span>
                          )}
                        </div>
                        <div className="p-2 bg-white rounded border border-purple-100 text-[11px] text-slate-800 leading-relaxed mb-1.5">
                          <strong className="text-purple-900 block mb-0.5">NCERT Reasoning:</strong>
                          {hq.reasoning}
                        </div>
                        <span className="text-[10px] text-purple-700 italic">Target Concept: {hq.ncertConcept}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="px-4 sm:px-6 py-3 bg-slate-50 border-t border-slate-200 flex flex-wrap items-center justify-between gap-2 shrink-0">
          <span className="text-[11px] text-slate-500">
            Current View: <strong>{activeTab === 'short' ? 'Short Revision Notes' : 'Long Detailed Notes'}</strong>
          </span>
          <div className="flex items-center gap-2">
            <button
              onClick={onClose}
              className="text-xs font-semibold px-3 py-1.5 rounded-lg border border-slate-300 hover:bg-slate-100 text-slate-700 transition-colors cursor-pointer"
            >
              Close
            </button>
            <button
              id="teach-notes-modal-btn"
              onClick={handleAskTutor}
              className="text-xs font-bold px-3.5 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 flex items-center gap-1.5 transition-colors shadow-xs cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Teach {activeTab === 'short' ? 'Short' : 'Long'} Notes in Depth</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
