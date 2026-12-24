import React, { useState } from 'react';
import { X, Sparkles, Award, RefreshCw, AlertCircle } from 'lucide-react';
import confetti from 'canvas-confetti';
import { MathMarkdown } from './MathMarkdown';

interface TestEvaluatorModalProps {
  isOpen: boolean;
  onClose: () => void;
  grade: string;
  subject: string;
}

export const TestEvaluatorModal: React.FC<TestEvaluatorModalProps> = ({
  isOpen,
  onClose,
  grade,
  subject
}) => {
  const [question, setQuestion] = useState('');
  const [studentAnswer, setStudentAnswer] = useState('');
  const [isEvaluating, setIsEvaluating] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleEvaluate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!question.trim() || !studentAnswer.trim() || isEvaluating) return;

    setIsEvaluating(true);
    setError(null);

    try {
      const response = await fetch('/api/evaluate-answer', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          originalQuestion: question.trim(),
          studentAnswer: studentAnswer.trim(),
          grade,
          subject
        })
      });

      if (!response.ok) {
        throw new Error('Failed to evaluate answer sheet');
      }

      const data = await response.json();
      setResult(data.evaluation);

      if (
        data.evaluation.includes('100%') || 
        data.evaluation.includes('Full Marks') || 
        data.evaluation.includes('5/5') ||
        data.evaluation.includes('3/3')
      ) {
        confetti({
          particleCount: 100,
          spread: 80,
          origin: { y: 0.6 }
        });
      }
    } catch (err: any) {
      console.error(err);
      setError(err.message || 'Error occurred during evaluation');
    } finally {
      setIsEvaluating(false);
    }
  };

  const handleReset = () => {
    setResult(null);
    setQuestion('');
    setStudentAnswer('');
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-3xl w-full shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[90vh]">
        {/* Modal Header */}
        <div className="p-4 sm:p-5 bg-emerald-950 text-white flex items-center justify-between border-b border-emerald-800">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-emerald-500 text-slate-950 flex items-center justify-center font-bold">
              <Award className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-base font-bold">CBSE Answer Sheet Evaluator & Marking Scheme</h3>
              <p className="text-xs text-emerald-300">
                Grades student answers against official CBSE step-marking criteria
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-emerald-300 hover:text-white p-1 rounded-md hover:bg-emerald-900 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-5 overflow-y-auto space-y-4 flex-1">
          {result ? (
            <div className="space-y-4">
              <div className="bg-emerald-50 border-2 border-emerald-300 rounded-xl p-4">
                <div className="flex items-center gap-2 text-emerald-900 font-bold text-sm uppercase tracking-wider mb-2 pb-2 border-b border-emerald-200">
                  <Award className="w-4 h-4 text-emerald-600" />
                  <span>CBSE Official Marking & Score Sheet</span>
                </div>
                <MathMarkdown content={result} />
              </div>

              <div className="flex justify-end gap-3">
                <button
                  onClick={handleReset}
                  className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs rounded-lg transition-colors"
                >
                  Evaluate Another Answer
                </button>
                <button
                  onClick={onClose}
                  className="px-4 py-2 bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs rounded-lg shadow-sm transition-colors"
                >
                  Done
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleEvaluate} className="space-y-4">
              <div className="bg-amber-50 border border-amber-200 rounded-xl p-3.5 text-xs text-amber-900 leading-relaxed">
                <strong>CBSE Examiner Tip:</strong> Marks are allotted individually for Given Data, Formula statement in LaTeX, step-by-step mathematical substitution, correct final value with SI units, and key conceptual definitions.
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-800 mb-1.5">
                  1. CBSE Question (or Past Year Board Question):
                </label>
                <textarea
                  id="evaluator-question-input"
                  rows={3}
                  value={question}
                  onChange={(e) => setQuestion(e.target.value)}
                  placeholder="Paste or type the exact exam question here (e.g., 'An electric lamp of 20 Ω and a conductor of 4 Ω...')"
                  className="w-full text-xs sm:text-sm p-3 rounded-lg border border-slate-300 bg-white focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-800 mb-1.5">
                  2. Student's Written Answer / Solution:
                </label>
                <textarea
                  id="evaluator-answer-input"
                  rows={5}
                  value={studentAnswer}
                  onChange={(e) => setStudentAnswer(e.target.value)}
                  placeholder="Type your complete solution, steps, formulas, and final answer..."
                  className="w-full text-xs sm:text-sm p-3 rounded-lg border border-slate-300 bg-white font-mono focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                  required
                />
              </div>

              {error && (
                <div className="text-xs text-red-600 flex items-center gap-1.5 bg-red-50 p-2.5 rounded-lg border border-red-200">
                  <AlertCircle className="w-4 h-4 text-red-600" />
                  <span>{error}</span>
                </div>
              )}

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2 text-xs font-medium text-slate-600 hover:text-slate-800"
                >
                  Cancel
                </button>
                <button
                  id="start-answer-eval-btn"
                  type="submit"
                  disabled={isEvaluating || !question.trim() || !studentAnswer.trim()}
                  className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 text-white font-bold text-xs rounded-xl shadow-md transition-colors flex items-center gap-2 cursor-pointer disabled:cursor-not-allowed"
                >
                  {isEvaluating ? (
                    <>
                      <RefreshCw className="w-4 h-4 animate-spin" />
                      <span>Grading Step-by-Step...</span>
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4" />
                      <span>Grade According to CBSE Standards</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
