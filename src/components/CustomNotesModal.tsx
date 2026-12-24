import React, { useState } from 'react';
import { X, FileText, Upload, Check, Trash2, BookOpen } from 'lucide-react';

interface CustomNotesModalProps {
  isOpen: boolean;
  onClose: () => void;
  customNotes: string;
  onSaveCustomNotes: (notes: string) => void;
}

export const CustomNotesModal: React.FC<CustomNotesModalProps> = ({
  isOpen,
  onClose,
  customNotes,
  onSaveCustomNotes
}) => {
  const [notes, setNotes] = useState(customNotes || '');
  const [fileName, setFileName] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setFileName(file.name);
    const reader = new FileReader();
    reader.onload = (event) => {
      const content = event.target?.result as string;
      setNotes((prev) => (prev ? `${prev}\n\n[File: ${file.name}]\n${content}` : content));
    };
    reader.readAsText(file);
  };

  const handleSave = () => {
    onSaveCustomNotes(notes.trim());
    onClose();
  };

  const handleClear = () => {
    setNotes('');
    setFileName(null);
    onSaveCustomNotes('');
  };

  const insertSampleChapter = () => {
    const sample = `NCERT Class 10 Science - Chapter 12: Electricity Excerpt
Key Definitions & Formulas:
1. Electric Current (I): Rate of flow of electric charges. I = Q / t (Unit: Ampere, A).
2. Potential Difference (V): Work done to move a unit charge across two points. V = W / Q (Unit: Volt, V).
3. Ohm's Law: At constant temperature, the current flowing through a conductor is directly proportional to the potential difference across its ends: V = I * R.
4. Resistance (R): Depends on length (l), cross-sectional area (A), and material resistivity (rho): R = rho * (l / A).
5. Resistors in Series: R_s = R1 + R2 + R3. Current remains same through each resistor; potential difference is divided.
6. Resistors in Parallel: 1/R_p = 1/R1 + 1/R2 + 1/R3. Potential difference remains same across each resistor; current divides.
7. Joule's Law of Heating: H = I^2 * R * t.
8. Electric Power: P = V * I = I^2 * R = V^2 / R. Commercial unit of electrical energy is 1 kilowatt-hour (kWh) = 3.6 * 10^6 Joules.`;
    setNotes(sample);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-2xl w-full shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[85vh]">
        {/* Modal Header */}
        <div className="p-4 sm:p-5 bg-slate-900 text-white flex items-center justify-between border-b border-slate-800">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-blue-500 text-slate-950 flex items-center justify-center font-bold">
              <FileText className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-base font-bold">Upload NCERT Textbook Chapter / Notes</h3>
              <p className="text-xs text-slate-400">
                Ground Askncertify reasoning directly in your uploaded textbook notes
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-white p-1 rounded-md hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-5 overflow-y-auto space-y-4 flex-1">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <label className="text-xs font-bold text-slate-800">
              Textbook Excerpt / Reference Notes:
            </label>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={insertSampleChapter}
                className="text-xs font-semibold text-blue-700 hover:text-blue-800 bg-blue-50 hover:bg-blue-100 px-2.5 py-1 rounded-md border border-blue-200 transition-colors flex items-center gap-1"
              >
                <BookOpen className="w-3.5 h-3.5" />
                <span>Load Sample Electricity Chapter</span>
              </button>

              <label className="text-xs font-semibold text-slate-700 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 px-2.5 py-1 rounded-md border border-slate-300 transition-colors flex items-center gap-1 cursor-pointer">
                <Upload className="w-3.5 h-3.5" />
                <span>Upload .txt / .md</span>
                <input
                  type="file"
                  accept=".txt,.md,.json"
                  onChange={handleFileUpload}
                  className="hidden"
                />
              </label>
            </div>
          </div>

          {fileName && (
            <div className="text-xs bg-blue-50 text-blue-800 px-3 py-1.5 rounded-lg border border-blue-200 flex items-center justify-between">
              <span>Attached: {fileName}</span>
            </div>
          )}

          <textarea
            id="custom-notes-textarea"
            rows={10}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Paste NCERT chapter text, derivations, definitions, exercise problem statements, or revision notes here. The AI Tutor will strictly reference this context for 100% accurate grounding..."
            className="w-full text-xs sm:text-sm p-3 rounded-lg border border-slate-300 bg-white font-mono focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />

          <div className="text-[11px] text-slate-500 flex items-center justify-between">
            <span>
              {notes.length > 0 ? `${notes.length} characters in context buffer` : 'No custom notes attached'}
            </span>
            {notes.length > 0 && (
              <button
                onClick={handleClear}
                className="text-red-600 hover:text-red-700 flex items-center gap-1 hover:underline"
              >
                <Trash2 className="w-3 h-3" />
                <span>Clear Notes</span>
              </button>
            )}
          </div>
        </div>

        {/* Modal Footer */}
        <div className="p-4 bg-slate-50 border-t border-slate-200 flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-xs font-semibold text-slate-600 hover:text-slate-800"
          >
            Cancel
          </button>
          <button
            id="save-notes-btn"
            type="button"
            onClick={handleSave}
            className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow-sm transition-colors flex items-center gap-1.5 cursor-pointer"
          >
            <Check className="w-4 h-4" />
            <span>Apply to Tutor Context</span>
          </button>
        </div>
      </div>
    </div>
  );
};
