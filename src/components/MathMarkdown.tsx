import React from 'react';
import ReactMarkdown from 'react-markdown';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import { Check, Copy } from 'lucide-react';

interface MathMarkdownProps {
  content?: string;
  children?: string;
  className?: string;
  isDark?: boolean;
}

export const MathMarkdown: React.FC<MathMarkdownProps> = ({ content, children, className = '', isDark }) => {
  const [copied, setCopied] = React.useState(false);
  const rawText = content !== undefined ? content : (children !== undefined ? children : '');

  // Detect dark context from explicit prop, document class, or className hints
  const docIsDark = typeof document !== 'undefined' && document.documentElement.classList.contains('dark');
  const effectiveDark = isDark ?? (
    docIsDark ||
    className.includes('text-slate-100') ||
    className.includes('text-white') ||
    className.includes('prose-invert') ||
    className.includes('dark')
  );

  const handleCopy = () => {
    navigator.clipboard.writeText(rawText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Pre-process content to fix potential LaTeX dollar sign spacing or double-escaped slashes
  const normalizedContent = React.useMemo(() => {
    if (!rawText) return '';
    let text = rawText;
    // Fix double-escaped slashes from JSON serialization: e.g. \\frac -> \frac
    text = text.replace(/\\\\([a-zA-Z]+)/g, '\\$1');
    // Fix spaces inside dollar math delimiters: e.g. $ x $ -> $x$
    text = text.replace(/\$\s+([^$\n]+?)\s+\$/g, '$$1$');
    return text;
  }, [rawText]);

  // Helper to safely extract string from React children
  const extractTextContent = (val: any): string => {
    if (typeof val === 'string') return val;
    if (typeof val === 'number') return String(val);
    if (Array.isArray(val)) return val.map(extractTextContent).join('');
    if (val && typeof val === 'object' && val.props?.children) {
      return extractTextContent(val.props.children);
    }
    return '';
  };

  return (
    <div className={`relative group font-sans leading-relaxed ${className}`}>
      <button
        id="copy-solution-btn"
        onClick={handleCopy}
        className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity bg-slate-800/80 hover:bg-slate-700 text-slate-200 px-2.5 py-1 rounded-md text-xs font-medium flex items-center gap-1.5 shadow-sm border border-slate-700 z-10 cursor-pointer"
        title="Copy Solution"
      >
        {copied ? (
          <>
            <Check className="w-3.5 h-3.5 text-emerald-400" />
            <span className="text-emerald-300">Copied!</span>
          </>
        ) : (
          <>
            <Copy className="w-3.5 h-3.5" />
            <span>Copy Text</span>
          </>
        )}
      </button>

      <div className={`prose max-w-none text-[15px] leading-relaxed ${
        effectiveDark 
          ? 'prose-invert text-slate-100 prose-headings:text-amber-300 prose-p:text-slate-100 prose-p:my-2 prose-li:text-slate-200 prose-li:my-0.5 prose-strong:text-amber-300 prose-strong:font-bold'
          : 'prose-slate text-slate-900 prose-headings:text-slate-950 prose-p:text-slate-900 prose-p:my-2 prose-li:text-slate-900 prose-li:my-0.5 prose-strong:text-slate-950 prose-strong:font-extrabold'
      }`}>
        <ReactMarkdown
          remarkPlugins={[remarkMath]}
          rehypePlugins={[[rehypeKatex, { throwOnError: false }]]}
          components={{
            h2: ({ node, ...props }) => (
              <h2 className={`text-lg font-bold mt-4 mb-2 pb-1 border-b flex items-center gap-2 ${
                effectiveDark ? 'text-amber-300 border-slate-800' : 'text-indigo-950 border-indigo-100'
              }`} {...props} />
            ),
            h3: ({ node, ...props }) => {
              const text = extractTextContent(props.children);
              const isTest = text.includes('Test Your Understanding');
              return (
                <h3 
                  className={`text-base font-bold mt-4 mb-2 ${
                    isTest 
                      ? effectiveDark
                        ? 'text-amber-300 bg-amber-950/60 p-2.5 rounded-lg border border-amber-600/40 flex items-center gap-2'
                        : 'text-amber-900 bg-amber-50 p-2.5 rounded-lg border border-amber-200 flex items-center gap-2' 
                      : effectiveDark ? 'text-slate-100' : 'text-slate-900'
                  }`} 
                  {...props} 
                />
              );
            },
            strong: ({ node, ...props }) => {
              const text = extractTextContent(props.children);
              if (text.includes('GIVEN DATA') || text.includes('GIVEN')) {
                return (
                  <span className={`inline-block px-2 py-0.5 rounded text-xs font-bold uppercase tracking-wide mr-1.5 border ${
                    effectiveDark ? 'bg-blue-950 text-blue-200 border-blue-600' : 'bg-blue-50 text-blue-800 border-blue-200'
                  }`}>
                    {props.children}
                  </span>
                );
              }
              if (text.includes('FORMULA USED') || text.includes('FORMULA')) {
                return (
                  <span className={`inline-block px-2 py-0.5 rounded text-xs font-bold uppercase tracking-wide mr-1.5 border ${
                    effectiveDark ? 'bg-purple-950 text-purple-200 border-purple-600' : 'bg-purple-50 text-purple-800 border-purple-200'
                  }`}>
                    {props.children}
                  </span>
                );
              }
              if (text.includes('STEP-BY-STEP') || text.includes('DERIVATION') || text.includes('CALCULATION')) {
                return (
                  <span className={`inline-block px-2 py-0.5 rounded text-xs font-bold uppercase tracking-wide mr-1.5 border ${
                    effectiveDark ? 'bg-indigo-950 text-indigo-200 border-indigo-600' : 'bg-indigo-50 text-indigo-800 border-indigo-200'
                  }`}>
                    {props.children}
                  </span>
                );
              }
              if (text.includes('FINAL ANSWER') || text.includes('Final Answer')) {
                return (
                  <span className={`inline-block px-2.5 py-1 rounded-md text-sm font-extrabold mr-1.5 border shadow-sm ${
                    effectiveDark ? 'bg-emerald-950 text-emerald-200 border-emerald-500' : 'bg-emerald-100 text-emerald-900 border-emerald-300'
                  }`}>
                    {props.children}
                  </span>
                );
              }
              if (text.includes('DEFINITION') || text.includes('INTRODUCTION')) {
                return (
                  <span className={`inline-block px-2 py-0.5 rounded text-xs font-bold uppercase tracking-wide mr-1.5 border ${
                    effectiveDark ? 'bg-teal-950 text-teal-200 border-teal-600' : 'bg-teal-50 text-teal-800 border-teal-200'
                  }`}>
                    {props.children}
                  </span>
                );
              }
              if (text.includes('CBSE MARKS') || text.includes('MARKING BREAKDOWN')) {
                return (
                  <span className={`inline-block px-2 py-0.5 rounded text-xs font-bold uppercase tracking-wide mr-1.5 border ${
                    effectiveDark ? 'bg-amber-950 text-amber-200 border-amber-600' : 'bg-amber-100 text-amber-900 border-amber-300'
                  }`}>
                    {props.children}
                  </span>
                );
              }
              return (
                <strong className={`font-bold ${
                  effectiveDark ? 'text-amber-300 font-extrabold' : 'text-slate-900'
                }`} {...props} />
              );
            },
            ul: ({ node, ...props }) => (
              <ul className={`list-disc pl-5 my-2 space-y-1.5 ${effectiveDark ? 'text-slate-200' : 'text-slate-800'}`} {...props} />
            ),
            ol: ({ node, ...props }) => (
              <ol className={`list-decimal pl-5 my-2 space-y-1.5 font-medium ${effectiveDark ? 'text-slate-200' : 'text-slate-800'}`} {...props} />
            ),
            blockquote: ({ node, ...props }) => (
              <blockquote className={`border-l-4 pl-3 py-1.5 my-3 italic rounded-r ${
                effectiveDark 
                  ? 'border-amber-400 bg-slate-950/60 text-slate-200' 
                  : 'border-amber-500 bg-amber-50/50 text-slate-800'
              }`} {...props} />
            ),
            table: ({ node, ...props }) => (
              <div className="overflow-x-auto my-3">
                <table className={`min-w-full text-sm border-collapse border rounded-md ${
                  effectiveDark ? 'border-slate-800 bg-slate-950 text-slate-100' : 'border-slate-300 bg-white text-slate-800'
                }`} {...props} />
              </div>
            ),
            th: ({ node, ...props }) => (
              <th className={`border px-3 py-2 text-left font-semibold ${
                effectiveDark ? 'border-slate-800 bg-slate-900 text-slate-200' : 'border-slate-300 bg-slate-100 text-slate-800'
              }`} {...props} />
            ),
            td: ({ node, ...props }) => (
              <td className={`border px-3 py-1.5 ${
                effectiveDark ? 'border-slate-800 text-slate-200' : 'border-slate-300 text-slate-700'
              }`} {...props} />
            ),
            code: ({ node, className, children, ...props }) => {
              return (
                <code className={`px-1.5 py-0.5 rounded text-[13px] font-mono border ${
                  effectiveDark 
                    ? 'bg-slate-950 text-amber-300 border-slate-800' 
                    : 'bg-slate-100 text-slate-800 border-slate-200'
                }`} {...props}>
                  {children}
                </code>
              );
            }
          }}
        >
          {normalizedContent}
        </ReactMarkdown>
      </div>
    </div>
  );
};
