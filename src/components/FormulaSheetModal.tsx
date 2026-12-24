import React, { useState } from 'react';
import { X, Calculator, Search, Copy, Check, BookMarked } from 'lucide-react';
import { MathMarkdown } from './MathMarkdown';

interface FormulaSheetModalProps {
  isOpen: boolean;
  onClose: () => void;
  onInsertFormula: (formulaTitle: string, latex: string) => void;
}

interface FormulaItem {
  subject: string;
  topic: string;
  name: string;
  latex: string;
  notes: string;
  gradeLevel?: string;
}

const FORMULA_DATABASE: FormulaItem[] = [
  // ==========================================
  // CLASS 8 - MATHEMATICS
  // ==========================================
  {
    subject: 'Mathematics',
    topic: 'Mensuration (Class 8)',
    name: 'Area of a Trapezium',
    latex: '$$\\text{Area} = \\frac{1}{2} \\times (a + b) \\times h$$',
    notes: 'Where $a$ and $b$ are lengths of the parallel sides, and $h$ is the perpendicular distance (height) between them.',
    gradeLevel: 'Class 8'
  },
  {
    subject: 'Mathematics',
    topic: 'Mensuration (Class 8)',
    name: 'Area of a Rhombus & General Quadrilateral',
    latex: '$$\\text{Area of Rhombus} = \\frac{1}{2} \\times d_1 \\times d_2 \\quad | \\quad \\text{Area of Quadrilateral} = \\frac{1}{2} \\times d \\times (h_1 + h_2)$$',
    notes: 'Where $d_1, d_2$ are diagonals of rhombus; $d$ is diagonal with perpendicular heights $h_1, h_2$ from opposite vertices.',
    gradeLevel: 'Class 8'
  },
  {
    subject: 'Mathematics',
    topic: 'Mensuration (Class 8)',
    name: 'Surface Area and Volume of Cylinder, Cube & Cuboid',
    latex: '$$\\begin{aligned} \\text{Cylinder CSA} &= 2\\pi r h, \\quad \\text{TSA} = 2\\pi r(r + h), \\quad \\text{Volume} = \\pi r^2 h \\\\ \\text{Cuboid TSA} &= 2(lb + bh + hl), \\quad \\text{Volume} = l \\times b \\times h \\\\ \\text{Cube TSA} &= 6a^2, \\quad \\text{Volume} = a^3 \\end{aligned}$$',
    notes: 'Standard 3D solid mensuration formulas for CBSE Class 8 examinations.',
    gradeLevel: 'Class 8'
  },
  {
    subject: 'Mathematics',
    topic: 'Algebraic Identities (Class 8)',
    name: 'Standard Four Algebraic Identities',
    latex: '$$\\begin{aligned} (a + b)^2 &= a^2 + 2ab + b^2 \\\\ (a - b)^2 &= a^2 - 2ab + b^2 \\\\ (a + b)(a - b) &= a^2 - b^2 \\\\ (x + a)(x + b) &= x^2 + (a + b)x + ab \\end{aligned}$$',
    notes: 'The four fundamental identities taught in NCERT Class 8 Chapter 8 & 12.',
    gradeLevel: 'Class 8'
  },
  {
    subject: 'Mathematics',
    topic: 'Comparing Quantities (Class 8)',
    name: 'Compound Interest & Amount Formula',
    latex: '$$A = P\\left(1 + \\frac{R}{100}\\right)^n \\quad , \\quad \\text{CI} = A - P$$',
    notes: 'Where $P$: Principal, $R$: Annual interest rate (%), $n$: Time period in years. If compounded half-yearly, Rate becomes $R/2$ and time becomes $2n$.',
    gradeLevel: 'Class 8'
  },
  {
    subject: 'Mathematics',
    topic: 'Exponents & Powers (Class 8)',
    name: 'Laws of Integral Exponents',
    latex: '$$a^m \\times a^n = a^{m+n} \\quad , \\quad \\frac{a^m}{a^n} = a^{m-n} \\quad , \\quad (a^m)^n = a^{mn} \\quad , \\quad a^{-m} = \\frac{1}{a^m} \\quad , \\quad a^0 = 1$$',
    notes: 'For non-zero base integers $a$ and integral powers $m, n$.',
    gradeLevel: 'Class 8'
  },
  {
    subject: 'Mathematics',
    topic: 'Understanding Quadrilaterals (Class 8)',
    name: 'Polygon Angles Theorem',
    latex: '$$\\text{Sum of Interior Angles} = (n - 2) \\times 180^\\circ \\quad , \\quad \\text{Sum of Exterior Angles} = 360^\\circ$$',
    notes: 'For a regular $n$-sided polygon, each interior angle $= \\frac{(n - 2) \\times 180^\\circ}{n}$ and each exterior angle $= \\frac{360^\\circ}{n}$.',
    gradeLevel: 'Class 8'
  },
  {
    subject: 'Mathematics',
    topic: 'Direct & Inverse Proportions (Class 8)',
    name: 'Proportionality Equations',
    latex: '$$\\text{Direct: } \\frac{x_1}{y_1} = \\frac{x_2}{y_2} = k \\qquad \\text{Inverse: } x_1 \\times y_1 = x_2 \\times y_2 = k$$',
    notes: 'Direct proportion occurs when $x$ and $y$ increase together; inverse occurs when an increase in $x$ causes a proportionate decrease in $y$.',
    gradeLevel: 'Class 8'
  },

  // ==========================================
  // CLASS 8 - SCIENCE & PHYSICS
  // ==========================================
  {
    subject: 'Science',
    topic: 'Force & Pressure (Class 8)',
    name: 'Pressure Formula',
    latex: '$$P = \\frac{F}{A}$$',
    notes: 'Where $P$ is Pressure in Pascals ($\\text{Pa} = \\text{N/m}^2$), $F$ is Force in Newtons ($\\text{N}$), and $A$ is Area in square meters ($\\text{m}^2$).',
    gradeLevel: 'Class 8'
  },
  {
    subject: 'Science',
    topic: 'Sound (Class 8)',
    name: 'Time Period & Frequency Relation',
    latex: '$$f = \\frac{\\text{Number of Oscillations}}{\\text{Time in seconds}} \\quad , \\quad T = \\frac{1}{f}$$',
    notes: 'Frequency $f$ is measured in Hertz ($\\text{Hz}$), and Time Period $T$ in seconds ($\\text{s}$). Loudness is proportional to $(\\text{Amplitude})^2$.',
    gradeLevel: 'Class 8'
  },
  {
    subject: 'Science',
    topic: 'Light (Class 8)',
    name: 'Laws of Reflection & Multiple Images',
    latex: '$$\\angle i = \\angle r \\quad , \\quad n = \\left(\\frac{360^\\circ}{\\theta}\\right) - 1$$',
    notes: 'Angle of incidence equals angle of reflection; $n$ is the number of images formed by two mirrors inclined at angle $\\theta$.',
    gradeLevel: 'Class 8'
  },
  {
    subject: 'Science',
    topic: 'Combustion & Flame (Class 8)',
    name: 'Calorific Value of Fuel',
    latex: '$$\\text{Calorific Value} = \\frac{\\text{Total Heat Produced (in kJ)}}{\\text{Mass of fuel burnt (in kg)}} \\quad [\\text{Unit: kJ/kg}]$$',
    notes: 'Indicates the amount of heat energy released on complete combustion of 1 kg of fuel.',
    gradeLevel: 'Class 8'
  },

  // ==========================================
  // SENIOR CLASSES (Class 9 - 12)
  // ==========================================
  {
    subject: 'Mathematics',
    topic: 'Quadratic Equations (Class 10)',
    name: 'Quadratic Formula',
    latex: '$$x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$$',
    notes: 'Discriminant $D = b^2 - 4ac$. Real roots exist if $D \\ge 0$.',
    gradeLevel: 'Class 10'
  },
  {
    subject: 'Science',
    topic: 'Kinematics (Class 9)',
    name: 'Three Equations of Motion',
    latex: '$$v = u + at \\quad , \\quad s = ut + \\frac{1}{2}at^2 \\quad , \\quad v^2 - u^2 = 2as$$',
    notes: 'Where $u$: initial velocity, $v$: final velocity, $a$: acceleration, $t$: time, $s$: distance.',
    gradeLevel: 'Class 9'
  },
  {
    subject: 'Science',
    topic: 'Electricity (Class 10)',
    name: "Ohm's Law & Power",
    latex: '$$V = IR \\quad , \\quad P = VI = I^2 R = \\frac{V^2}{R} \\quad , \\quad H = I^2 R t$$',
    notes: 'Where $V$: voltage, $I$: current (A), $R$: resistance ($\\Omega$), $H$: heat (J).',
    gradeLevel: 'Class 10'
  }
];

export const FormulaSheetModal: React.FC<FormulaSheetModalProps> = ({
  isOpen,
  onClose,
  onInsertFormula
}) => {
  const [filterSubject, setFilterSubject] = useState<string>('All');
  const [search, setSearch] = useState('');
  const [copiedId, setCopiedId] = useState<number | null>(null);

  if (!isOpen) return null;

  const subjects = ['All', 'Mathematics', 'Science'];

  const filtered = FORMULA_DATABASE.filter((f) => {
    const matchSub = filterSubject === 'All' || f.subject === filterSubject;
    const matchQuery = !search.trim() || 
      f.name.toLowerCase().includes(search.toLowerCase()) || 
      f.topic.toLowerCase().includes(search.toLowerCase()) ||
      f.notes.toLowerCase().includes(search.toLowerCase()) ||
      (f.gradeLevel && f.gradeLevel.toLowerCase().includes(search.toLowerCase()));
    return matchSub && matchQuery;
  });

  const handleCopy = (latex: string, idx: number) => {
    navigator.clipboard.writeText(latex);
    setCopiedId(idx);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-2xl w-full shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[85vh]">
        {/* Modal Header */}
        <div className="p-4 sm:p-5 bg-slate-900 text-white flex items-center justify-between border-b border-slate-800">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-amber-500 text-slate-950 flex items-center justify-center font-bold">
              <Calculator className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-base font-bold">NCERT Class 8 & CBSE Standard Formula Bank</h3>
              <p className="text-xs text-slate-400">
                Official formulas with LaTeX derivations, units & one-click tutor solving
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

        {/* Filter Controls */}
        <div className="p-4 bg-slate-50 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-1 bg-slate-200 p-0.5 rounded-lg text-xs font-semibold">
            {subjects.map((sub) => (
              <button
                key={sub}
                onClick={() => setFilterSubject(sub)}
                className={`px-3 py-1 rounded-md transition-colors ${
                  filterSubject === sub
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {sub}
              </button>
            ))}
          </div>

          <div className="relative flex-1 min-w-[200px]">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Search Class 8 formula (e.g. Trapezium, Pressure, Exponents)..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-3 py-1.5 bg-white text-xs rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-amber-500"
            />
          </div>
        </div>

        {/* Formula Cards */}
        <div className="p-4 overflow-y-auto space-y-4 flex-1">
          {filtered.map((item, idx) => (
            <div
              key={idx}
              className="bg-white rounded-xl border border-slate-200 p-4 hover:border-amber-400 transition-colors shadow-xs"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-bold uppercase tracking-wider bg-amber-100 text-amber-900 px-2 py-0.5 rounded border border-amber-200">
                      {item.gradeLevel || 'NCERT'} • {item.subject} • {item.topic}
                    </span>
                  </div>
                  <h4 className="text-sm font-bold text-slate-900 mt-1">{item.name}</h4>
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    onClick={() => handleCopy(item.latex, idx)}
                    className="text-xs text-slate-600 hover:text-slate-900 p-1.5 rounded-md hover:bg-slate-100 border border-slate-200 flex items-center gap-1 cursor-pointer"
                    title="Copy LaTeX formula"
                  >
                    {copiedId === idx ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                    <span className="text-[11px]">{copiedId === idx ? 'Copied' : 'Copy'}</span>
                  </button>

                  <button
                    onClick={() => {
                      onInsertFormula(item.name, item.latex);
                      onClose();
                    }}
                    className="text-xs bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold px-2.5 py-1.5 rounded-md shadow-xs transition-colors flex items-center gap-1 cursor-pointer"
                    title="Explain and solve with Askncertify"
                  >
                    <BookMarked className="w-3.5 h-3.5" />
                    <span>Explain & Solve</span>
                  </button>
                </div>
              </div>

              {/* KaTeX Formula Box */}
              <div className="my-2.5 p-3 bg-slate-50 border border-slate-200 rounded-lg overflow-x-auto text-center">
                <MathMarkdown content={item.latex} />
              </div>

              <div className="text-xs text-slate-600 mt-1.5">
                <MathMarkdown content={item.notes} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
