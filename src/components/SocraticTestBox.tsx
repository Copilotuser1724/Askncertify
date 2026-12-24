import React, { useState } from 'react';
import { Lightbulb, Send, Award, CheckCircle2, AlertCircle, Sparkles, RefreshCw } from 'lucide-react';
import confetti from 'canvas-confetti';
import { MathMarkdown } from './MathMarkdown';
import { useTheme } from '../context/ThemeContext';

interface SocraticTestBoxProps {
  questionText: string;
  topic?: string;
  grade?: string;
  subject?: string;
  onAnswerEvaluated?: (evaluationText: string, studentAnswer: string) => void;
}

export const SocraticTestBox: React.FC<SocraticTestBoxProps> = ({
  questionText,
  topic = 'Current Concept',
  grade = 'CBSE',
  subject = 'Academic',
  onAnswerEvaluated
}) => {
  const { isDark } = useTheme();
  const [studentAnswer, setStudentAnswer] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [evaluation, setEvaluation] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!studentAnswer.trim() || isSubmitting) return;

    setIsSubmitting(true);
    setError(null);

    try {
      const response = await fetch('/api/evaluate-answer', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          originalQuestion: questionText,
          studentAnswer: studentAnswer.trim(),
          topic,
          grade,
          subject
        })
      });

      if (!response.ok) {
        throw new Error('Failed to evaluate answer');
      }

      const data = await response.json();
      setEvaluation(data.evaluation);

      // Check if full marks / great score for celebratory confetti
      if (
        data.evaluation.includes('100%') || 
        data.evaluation.includes('Full Marks') || 
        data.evaluation.includes('3/3') || 
        data.evaluation.includes('5/5') ||
        data.evaluation.includes('2/2')
      ) {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.7 }
        });
      }

      if (onAnswerEvaluated) {
        onAnswerEvaluated(data.evaluation, studentAnswer.trim());
      }
    } catch (err: any) {
      console.error(err);
      setError(err.message || 'Could not connect to CBSE evaluation engine.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className={`mt-4 rounded-xl border p-4 shadow-xs transition-colors ${
      isDark 
        ? 'border-amber-500/40 bg-slate-950/80 text-slate-100' 
        : 'border-amber-300/80 bg-gradient-to-br from-amber-50/80 via-white to-amber-50/40 text-slate-900'
    }`}>
      <div className={`flex items-center justify-between gap-2 mb-2 pb-2 border-b ${
        isDark ? 'border-slate-800' : 'border-amber-200'
      }`}>
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-amber-500 text-slate-950 flex items-center justify-center font-bold shrink-0">
            <Lightbulb className="w-4 h-4" />
          </div>
          <div>
            <h4 className={`text-sm font-bold ${isDark ? 'text-amber-300' : 'text-amber-950'}`}>
              Interactive Socratic Check • Test Your Understanding
            </h4>
            <p className={`text-[11px] ${isDark ? 'text-slate-400' : 'text-amber-800'}`}>
              Write your step-by-step working or answer below to receive instant CBSE step marks!
            </p>
          </div>
        </div>
        <span className={`text-[11px] font-semibold px-2 py-0.5 rounded-full border ${
          isDark 
            ? 'bg-amber-500/20 text-amber-300 border-amber-500/30' 
            : 'bg-amber-200/70 text-amber-900 border-amber-300'
        }`}>
          CBSE Marking Scheme
        </span>
      </div>

      {evaluation ? (
        <div className="mt-3 space-y-3">
          <div className={`rounded-lg p-3 border ${
            isDark 
              ? 'bg-emerald-950/40 border-emerald-700/60 text-emerald-200' 
              : 'bg-emerald-50 border-emerald-300 text-emerald-900'
          }`}>
            <div className={`flex items-center gap-2 font-bold text-xs uppercase tracking-wider mb-1.5 ${
              isDark ? 'text-emerald-400' : 'text-emerald-800'
            }`}>
              <Award className="w-4 h-4 text-emerald-500" />
              CBSE Teacher’s Evaluation & Step Mark Sheet
            </div>
            <MathMarkdown content={evaluation} className="text-sm" isDark={isDark} />
          </div>

          <div className="flex justify-end">
            <button
              id="try-another-socratic-btn"
              onClick={() => {
                setEvaluation(null);
                setStudentAnswer('');
              }}
              className={`text-xs font-semibold flex items-center gap-1.5 px-3 py-1.5 rounded-md border transition-colors cursor-pointer ${
                isDark 
                  ? 'text-slate-300 hover:text-white bg-slate-900 hover:bg-slate-800 border-slate-700' 
                  : 'text-slate-600 hover:text-slate-900 bg-white hover:bg-slate-100 border-slate-200'
              }`}
            >
              <RefreshCw className="w-3.5 h-3.5" />
              Re-attempt or Revise Answer
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="mt-2 space-y-2">
          <textarea
            id="socratic-answer-input"
            value={studentAnswer}
            onChange={(e) => setStudentAnswer(e.target.value)}
            placeholder="Type your step-by-step calculation, formula, or points here (e.g., Given: m=5kg, F=ma...)..."
            rows={3}
            className={`w-full text-xs sm:text-sm p-3 rounded-lg border font-mono transition-shadow focus:outline-none focus:ring-2 focus:ring-amber-500 ${
              isDark 
                ? 'border-slate-700 bg-slate-900 text-slate-100 placeholder:text-slate-500' 
                : 'border-amber-300 bg-white text-slate-900 placeholder:text-slate-400 shadow-inner'
            }`}
          />

          {error && (
            <div className="text-xs text-rose-500 flex items-center gap-1">
              <AlertCircle className="w-3.5 h-3.5" />
              <span>{error}</span>
            </div>
          )}

          <div className="flex items-center justify-between">
            <span className={`text-[11px] ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
              💡 Tip: State the formula, substitutions, and SI unit for full step marks.
            </span>
            <button
              id="submit-socratic-answer-btn"
              type="submit"
              disabled={isSubmitting || !studentAnswer.trim()}
              className="inline-flex items-center gap-1.5 bg-amber-600 hover:bg-amber-500 disabled:opacity-50 text-white font-bold text-xs px-4 py-2 rounded-lg transition-colors shadow-xs cursor-pointer disabled:cursor-not-allowed"
            >
              {isSubmitting ? (
                <>
                  <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                  <span>Evaluating Steps...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Submit for CBSE Grading</span>
                </>
              )}
            </button>
          </div>
        </form>
      )}
    </div>
  );
};
