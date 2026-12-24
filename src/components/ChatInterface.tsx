import React, { useState, useRef, useEffect } from 'react';
import { 
  Send, 
  Image as ImageIcon, 
  X, 
  Sparkles, 
  Volume2, 
  VolumeX, 
  Trash2, 
  FileText, 
  BookOpen, 
  Lightbulb, 
  Calculator, 
  Award,
  Layers,
  CheckCircle,
  HelpCircle,
  Camera,
  Zap,
  ChevronDown,
  ChevronUp
} from 'lucide-react';
import { ChatMessage, NCERTChapter, ClassGrade, SubjectName } from '../types';
import { MathMarkdown } from './MathMarkdown';
import { SocraticTestBox } from './SocraticTestBox';
import { useTheme } from '../context/ThemeContext';

interface ChatInterfaceProps {
  messages: ChatMessage[];
  onSendMessage: (text: string, imageBase64?: string) => void;
  isLoading: boolean;
  onClearChat: () => void;
  selectedGrade: ClassGrade;
  selectedSubject: SubjectName;
  selectedChapter: NCERTChapter | null;
  onOpenChapterDrawer: () => void;
  onOpenFormulaModal: () => void;
  onOpenNotes?: (tab: 'short' | 'long') => void;
  customNotes: string;
}

export const ChatInterface: React.FC<ChatInterfaceProps> = ({
  messages,
  onSendMessage,
  isLoading,
  onClearChat,
  selectedGrade,
  selectedSubject,
  selectedChapter,
  onOpenChapterDrawer,
  onOpenFormulaModal,
  onOpenNotes,
  customNotes
}) => {
  const { isDark } = useTheme();
  const [inputText, setInputText] = useState('');
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [speakingMessageId, setSpeakingMessageId] = useState<string | null>(null);
  const [expandedCitations, setExpandedCitations] = useState<Record<string, boolean>>({});
  const fileInputRef = useRef<HTMLInputElement>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if ((!inputText.trim() && !selectedImage) || isLoading) return;

    onSendMessage(inputText.trim(), selectedImage || undefined);
    setInputText('');
    setSelectedImage(null);
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      setSelectedImage(event.target?.result as string);
    };
    reader.readAsDataURL(file);
  };

  const handleSpeech = (id: string, text: string) => {
    if (!('speechSynthesis' in window)) return;

    if (speakingMessageId === id) {
      window.speechSynthesis.cancel();
      setSpeakingMessageId(null);
      return;
    }

    window.speechSynthesis.cancel();
    // Clean text of markdown and latex symbols for smoother speech
    const cleanText = text
      .replace(/\$\$[\s\S]*?\$\$/g, ' equation omitted ')
      .replace(/\$([^\$]+)\$/g, '$1')
      .replace(/[#*_`]/g, '');

    const utterance = new SpeechSynthesisUtterance(cleanText);
    utterance.rate = 1.0;
    utterance.onend = () => setSpeakingMessageId(null);
    utterance.onerror = () => setSpeakingMessageId(null);

    setSpeakingMessageId(id);
    window.speechSynthesis.speak(utterance);
  };

  // Helper to extract the "Test Your Understanding" question from assistant response
  const extractSocraticQuestion = (content: string) => {
    const marker = '### 💡 Test Your Understanding';
    const markerAlt = 'Test Your Understanding';
    const index = content.indexOf(marker);
    if (index !== -1) {
      return content.substring(index + marker.length).trim();
    }
    const indexAlt = content.indexOf(markerAlt);
    if (indexAlt !== -1) {
      return content.substring(indexAlt + markerAlt.length).trim();
    }
    return null;
  };

  return (
    <div className={`flex-1 flex flex-col min-h-[calc(100dvh-8rem)] sm:h-[calc(100vh-112px)] max-w-5xl mx-auto w-full px-2 sm:px-6 py-1.5 sm:py-3 transition-colors ${
      isDark ? 'text-slate-100' : 'text-slate-900'
    }`}>
      {/* Context Chip Banner */}
      <div className={`rounded-xl border px-3 sm:px-4 py-1.5 mb-2 flex flex-wrap items-center justify-between gap-1.5 sm:gap-2 text-xs transition-colors ${
        isDark 
          ? 'bg-slate-900/90 border-slate-800 shadow-md' 
          : 'bg-white/95 border-slate-200 shadow-xs'
      }`}>
        <div className="flex items-center gap-2 flex-wrap">
          <span className={`font-bold flex items-center gap-1 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
            <BookOpen className={`w-3.5 h-3.5 ${isDark ? 'text-amber-400' : 'text-amber-600'}`} />
            <span>Target Syllabus:</span>
          </span>
          <span className={`font-bold px-2 py-0.5 rounded border ${
            isDark 
              ? 'bg-slate-800 text-slate-200 border-slate-700' 
              : 'bg-slate-100 text-slate-800 border-slate-200 font-semibold'
          }`}>
            {selectedGrade}
          </span>
          <span className={`font-bold px-2 py-0.5 rounded border ${
            isDark 
              ? 'bg-slate-800 text-slate-200 border-slate-700' 
              : 'bg-slate-100 text-slate-800 border-slate-200 font-semibold'
          }`}>
            {selectedSubject}
          </span>
          {selectedChapter && (
            <button
              onClick={onOpenChapterDrawer}
              className={`font-bold px-2.5 py-0.5 rounded border flex items-center gap-1 cursor-pointer transition-colors ${
                isDark 
                  ? 'bg-amber-500/15 hover:bg-amber-500/25 text-amber-300 border-amber-500/40' 
                  : 'bg-amber-100 hover:bg-amber-200 text-amber-900 border-amber-300'
              }`}
              title="Click to open chapter repository and switch chapters"
            >
              <Layers className="w-3 h-3 text-amber-500" />
              <span>Ch {selectedChapter.chapterNumber}: {selectedChapter.title}</span>
            </button>
          )}
          {selectedChapter && onOpenNotes && (
            <div className="flex items-center gap-1">
              <button
                id="context-short-notes-btn"
                onClick={() => onOpenNotes('short')}
                className={`font-bold px-2 py-0.5 rounded border flex items-center gap-1 cursor-pointer transition-colors text-[11px] ${
                  isDark 
                    ? 'bg-amber-500/10 hover:bg-amber-500/20 text-amber-300 border-amber-500/30' 
                    : 'bg-amber-50 hover:bg-amber-100 text-amber-800 border-amber-300'
                }`}
                title="Open Short Revision Notes (5-Minute Cheat Sheet)"
              >
                <Zap className="w-3 h-3 text-amber-500" />
                <span>Short Notes</span>
              </button>
              <button
                id="context-long-notes-btn"
                onClick={() => onOpenNotes('long')}
                className={`font-bold px-2 py-0.5 rounded border flex items-center gap-1 cursor-pointer transition-colors text-[11px] ${
                  isDark 
                    ? 'bg-slate-800 hover:bg-slate-700 text-slate-200 border-slate-700' 
                    : 'bg-slate-100 hover:bg-slate-200 text-slate-700 border-slate-200'
                }`}
                title="Open Detailed NCERT Long Notes (Full In-Depth Breakdown)"
              >
                <FileText className={`w-3 h-3 ${isDark ? 'text-slate-300' : 'text-slate-600'}`} />
                <span>Long Notes</span>
              </button>
            </div>
          )}
          {customNotes && (
            <span className={`font-semibold px-2 py-0.5 rounded border flex items-center gap-1 ${
              isDark 
                ? 'bg-blue-900/40 text-blue-300 border-blue-700/50' 
                : 'bg-blue-50 text-blue-800 border-blue-200'
            }`}>
              <FileText className="w-3 h-3 text-blue-500" />
              Custom Notes Active
            </span>
          )}
        </div>

        <div className="flex items-center gap-2">
          {messages.length > 0 && (
            <button
              id="clear-chat-btn"
              onClick={onClearChat}
              className={`flex items-center gap-1 transition-colors px-2 py-0.5 rounded cursor-pointer ${
                isDark 
                  ? 'text-slate-400 hover:text-rose-400 hover:bg-slate-800' 
                  : 'text-slate-500 hover:text-rose-600 hover:bg-slate-100'
              }`}
              title="Clear discussion"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Clear Chat</span>
            </button>
          )}
        </div>
      </div>

      {/* Messages Container */}
      <div className="flex-1 overflow-y-auto space-y-3.5 pr-1 scroll-smooth">
        {messages.length === 0 ? (
          /* Welcome Screen - Askncertify */
          <div className={`h-full flex flex-col items-center justify-center text-center p-5 sm:p-7 rounded-2xl border max-w-3xl mx-auto my-auto transition-colors ${
            isDark 
              ? 'bg-slate-900/90 border-slate-800 shadow-xl' 
              : 'bg-white border-slate-200 shadow-sm'
          }`}>
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-amber-400 via-amber-500 to-amber-600 text-slate-950 flex items-center justify-center shadow-lg shadow-amber-500/25 ring-1 ring-amber-300/40 mb-3">
              <Award className="w-6 h-6" />
            </div>

            <div className={`inline-flex items-center gap-1.5 font-bold px-3 py-0.5 rounded-full text-xs mb-2 border ${
              isDark 
                ? 'bg-amber-500/15 border-amber-400/30 text-amber-300' 
                : 'bg-amber-100 border-amber-300 text-amber-900'
            }`}>
              <Sparkles className="w-3.5 h-3.5 text-amber-500" />
              <span>Official Academic Learning Platform • NEP 2025–27</span>
            </div>

            <h2 className={`text-xl sm:text-2xl font-black mb-1.5 tracking-tight ${
              isDark ? 'text-white' : 'text-slate-950'
            }`}>
              Welcome to Askncertify
            </h2>
            <p className={`text-xs sm:text-sm max-w-xl mb-5 leading-relaxed ${
              isDark ? 'text-slate-300' : 'text-slate-600'
            }`}>
              The verified NCERT & CBSE Academic Platform for {selectedGrade}. Aligned verbatim with <strong>Ganita Prakash</strong>, <strong>Curiosity</strong>, <strong>Exploring Society: India and Beyond</strong>, and <strong>Poorvi</strong>. Access comprehensive chapter notes, step-by-step mathematical proofs, and board-marking solutions.
            </p>

            {/* Protocol Pillars Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 w-full text-left mb-4">
              <div className={`border rounded-xl p-3 transition-colors ${
                isDark ? 'bg-slate-950/80 border-slate-800' : 'bg-slate-50 border-slate-200'
              }`}>
                <div className={`font-bold text-xs flex items-center gap-1.5 mb-1 ${isDark ? 'text-white' : 'text-slate-950'}`}>
                  <Calculator className="w-4 h-4 text-amber-500" />
                  <span>Mathematics & Numericals</span>
                </div>
                <p className={`text-[11px] leading-normal ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                  Given Data & Units → Standard Formula → Step-by-Step LaTeX Derivation → Final Boxed Result.
                </p>
              </div>

              <div className={`border rounded-xl p-3 transition-colors ${
                isDark ? 'bg-slate-950/80 border-slate-800' : 'bg-slate-50 border-slate-200'
              }`}>
                <div className={`font-bold text-xs flex items-center gap-1.5 mb-1 ${isDark ? 'text-white' : 'text-slate-950'}`}>
                  <Award className="w-4 h-4 text-emerald-500" />
                  <span>CBSE Board Protocols</span>
                </div>
                <p className={`text-[11px] leading-normal ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                  Crisp textbook definitions → Point-wise marking keys with bold keywords → Diagram labels.
                </p>
              </div>

              <div className={`border rounded-xl p-3 transition-colors ${
                isDark ? 'bg-slate-950/80 border-slate-800' : 'bg-slate-50 border-slate-200'
              }`}>
                <div className={`font-bold text-xs flex items-center gap-1.5 mb-1 ${isDark ? 'text-white' : 'text-slate-950'}`}>
                  <FileText className="w-4 h-4 text-blue-500" />
                  <span>Notes (Short & Long)</span>
                </div>
                <p className={`text-[11px] leading-normal ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                  5-Minute rapid revision cheat sheets and full in-depth chapter notes with HOTS questions.
                </p>
              </div>
            </div>

            {/* Quick Action Banner: Short & Long Notes */}
            {selectedChapter && (
              <div className={`w-full mb-4 p-3 border rounded-xl flex flex-wrap items-center justify-between gap-2.5 transition-colors ${
                isDark ? 'bg-slate-950/90 border-slate-800' : 'bg-amber-50/60 border-amber-200'
              }`}>
                <div className="flex items-center gap-2.5 text-left">
                  <div className="w-8 h-8 rounded-lg bg-amber-500 text-slate-950 flex items-center justify-center font-black shrink-0">
                    <FileText className="w-4.5 h-4.5" />
                  </div>
                  <div>
                    <div className="flex items-center gap-1.5">
                      <span className={`text-[9px] font-bold px-1.5 py-0.2 rounded uppercase ${
                        isDark ? 'bg-amber-500/20 text-amber-300' : 'bg-amber-200 text-amber-900'
                      }`}>
                        Active Chapter
                      </span>
                      <h3 className={`text-xs sm:text-sm font-extrabold truncate max-w-xs ${
                        isDark ? 'text-white' : 'text-slate-950'
                      }`}>
                        Ch {selectedChapter.chapterNumber}: {selectedChapter.title}
                      </h3>
                    </div>
                    <p className={`text-[10px] ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                      Official NCERT curriculum notes available in both formats:
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-1.5 flex-wrap">
                  {onOpenNotes && (
                    <>
                      <button
                        id="welcome-short-notes-btn"
                        onClick={() => onOpenNotes('short')}
                        className="text-xs font-bold bg-amber-500 hover:bg-amber-400 text-slate-950 px-3 py-1 rounded-lg flex items-center gap-1 shadow-xs transition-all cursor-pointer"
                        title="Open 5-Minute Short Revision Notes"
                      >
                        <Zap className="w-3 h-3" />
                        <span>Short Notes</span>
                      </button>
                      <button
                        id="welcome-long-notes-btn"
                        onClick={() => onOpenNotes('long')}
                        className={`text-xs font-bold px-3 py-1 rounded-lg flex items-center gap-1 border shadow-xs transition-all cursor-pointer ${
                          isDark 
                            ? 'bg-slate-800 hover:bg-slate-700 text-slate-200 border-slate-700' 
                            : 'bg-white hover:bg-slate-100 text-slate-800 border-slate-300'
                        }`}
                        title="Open Full In-Depth Textbook Chapter Notes"
                      >
                        <BookOpen className="w-3 h-3" />
                        <span>Long Notes</span>
                      </button>
                    </>
                  )}
                </div>
              </div>
            )}

            {/* Quick Practice Prompts */}
            <div className="w-full">
              <div className={`text-xs font-bold uppercase tracking-wider mb-2 flex items-center justify-center gap-1.5 ${
                isDark ? 'text-slate-400' : 'text-slate-600'
              }`}>
                <HelpCircle className="w-3.5 h-3.5 text-amber-500" />
                <span>Explore authentic {selectedGrade} questions:</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-left">
                {selectedChapter?.sampleQuestions && selectedChapter.sampleQuestions.length > 0 ? (
                  selectedChapter.sampleQuestions.map((q, idx) => (
                    <button
                      key={idx}
                      id={`sample-prompt-btn-${idx}`}
                      onClick={() => onSendMessage(q)}
                      className={`p-2.5 rounded-xl border text-xs font-medium transition-all text-left group cursor-pointer ${
                        isDark 
                          ? 'border-slate-800 bg-slate-950/80 hover:bg-slate-900 hover:border-amber-500/50 text-slate-300' 
                          : 'border-slate-200 bg-slate-50 hover:bg-white hover:border-amber-400 text-slate-700 shadow-2xs'
                      }`}
                    >
                      <span className={`font-bold text-[10px] block ${isDark ? 'text-amber-400' : 'text-amber-700'}`}>
                        {selectedGrade} Question {idx + 1}
                      </span>
                      <span className={`line-clamp-2 leading-relaxed ${isDark ? 'group-hover:text-white' : 'group-hover:text-slate-950'}`}>
                        {q}
                      </span>
                    </button>
                  ))
                ) : (
                  [
                    'State the fundamental NCERT law/theorem with formulas and SI units.',
                    'Solve a high-yield step-by-step CBSE board numerical with Given Data.',
                    'Explain the core concept using point-wise subheadings and diagrams.',
                    'Provide 3 high-yield questions expected in CBSE board examinations.'
                  ].map((q, idx) => (
                    <button
                      key={idx}
                      id={`sample-prompt-btn-${idx}`}
                      onClick={() => onSendMessage(q)}
                      className={`p-2.5 rounded-xl border text-xs font-medium transition-all text-left group cursor-pointer ${
                        isDark 
                          ? 'border-slate-800 bg-slate-950/80 hover:bg-slate-900 hover:border-amber-500/50 text-slate-300' 
                          : 'border-slate-200 bg-slate-50 hover:bg-white hover:border-amber-400 text-slate-700 shadow-2xs'
                      }`}
                    >
                      <span className={`font-bold text-[10px] block ${isDark ? 'text-amber-400' : 'text-amber-700'}`}>
                        Sample Question {idx + 1}
                      </span>
                      <span className={`line-clamp-2 leading-relaxed ${isDark ? 'group-hover:text-white' : 'group-hover:text-slate-950'}`}>
                        {q}
                      </span>
                    </button>
                  ))
                )}
              </div>
            </div>
          </div>
        ) : (
          messages.map((msg) => {
            const isUser = msg.role === 'user';
            const socraticQuestion = !isUser ? extractSocraticQuestion(msg.content) : null;

            return (
              <div
                key={msg.id}
                className={`flex gap-3 ${isUser ? 'justify-end' : 'justify-start'}`}
              >
                {/* Assistant Avatar - Askncertify Emblem */}
                {!isUser && (
                  <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-amber-400 via-amber-500 to-amber-600 text-slate-950 flex items-center justify-center font-black shrink-0 mt-1 shadow-xs ring-1 ring-amber-300/30">
                    <Award className="w-4 h-4" />
                  </div>
                )}

                {/* Message Box */}
                <div
                  className={`max-w-[92%] sm:max-w-[85%] rounded-2xl p-3.5 sm:p-4 shadow-xs transition-colors ${
                    isUser
                      ? isDark
                        ? 'bg-amber-500/15 border border-amber-500/30 text-amber-100 rounded-tr-xs'
                        : 'bg-amber-50 border border-amber-200 text-amber-950 rounded-tr-xs font-medium'
                      : isDark
                        ? 'bg-slate-900 border border-slate-800 text-slate-100 rounded-tl-xs'
                        : 'bg-white border border-slate-200 text-slate-900 rounded-tl-xs shadow-xs'
                  }`}
                >
                  {/* User Image Attachment if any */}
                  {isUser && msg.image && (
                    <div className={`mb-2.5 rounded-lg overflow-hidden border max-w-sm ${
                      isDark ? 'border-slate-700' : 'border-slate-200'
                    }`}>
                      <img
                        src={msg.image}
                        alt="Uploaded problem"
                        className="w-full h-auto object-cover max-h-60"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                  )}

                  {/* Header info */}
                  <div className={`flex items-center justify-between gap-3 mb-1.5 pb-1 border-b text-[11px] ${
                    isDark ? 'border-slate-800/80' : 'border-slate-100'
                  }`}>
                    <span className={`font-bold ${
                      isUser 
                        ? isDark ? 'text-amber-400' : 'text-amber-800'
                        : isDark ? 'text-slate-300' : 'text-slate-700'
                    }`}>
                      {isUser ? 'You (Student)' : 'Askncertify Academic Platform'}
                    </span>
                    
                    <div className="flex items-center gap-2">
                      <span className={`text-[10px] ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>
                        {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </span>
                      {!isUser && (
                        <button
                          onClick={() => handleSpeech(msg.id, msg.content)}
                          className={`transition-colors p-1 cursor-pointer ${
                            isDark ? 'text-slate-400 hover:text-amber-400' : 'text-slate-500 hover:text-amber-600'
                          }`}
                          title="Read aloud"
                        >
                          {speakingMessageId === msg.id ? (
                            <VolumeX className="w-3.5 h-3.5 text-amber-500" />
                          ) : (
                            <Volume2 className="w-3.5 h-3.5" />
                          )}
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Content */}
                  {isUser ? (
                    <p className="text-xs sm:text-sm whitespace-pre-wrap leading-relaxed">
                      {msg.content}
                    </p>
                  ) : (
                    <div>
                      <MathMarkdown content={msg.content} isDark={isDark} />

                      {/* Verbatim NCERT PDF Citations from Python ChromaDB RAG */}
                      {msg.citations && msg.citations.length > 0 && (
                        <div className={`mt-3 rounded-xl border p-2.5 text-xs ${
                          isDark
                            ? 'bg-slate-950/70 border-slate-800 text-slate-200'
                            : 'bg-amber-50/60 border-amber-200 text-slate-800'
                        }`}>
                          <button
                            type="button"
                            onClick={() =>
                              setExpandedCitations((prev) => ({
                                ...prev,
                                [msg.id]: !prev[msg.id],
                              }))
                            }
                            className="w-full flex items-center justify-between gap-2 text-left font-semibold cursor-pointer"
                          >
                            <span className="flex items-center gap-1.5 flex-wrap">
                              <BookOpen className={`w-3.5 h-3.5 shrink-0 ${isDark ? 'text-amber-400' : 'text-amber-700'}`} />
                              <span>NCERT Sources ({msg.citations.length})</span>
                              {msg.citations.map((c, idx) => (
                                <span
                                  key={c.chunk_id || idx}
                                  className={`px-1.5 py-0.5 rounded text-[10px] font-medium border ${
                                    isDark
                                      ? 'bg-slate-900 border-slate-700 text-amber-300'
                                      : 'bg-white border-amber-300 text-amber-900'
                                  }`}
                                >
                                  {c.source_file}, p. {c.page}
                                </span>
                              ))}
                            </span>
                            {expandedCitations[msg.id] ? (
                              <ChevronUp className="w-3.5 h-3.5 shrink-0 opacity-70" />
                            ) : (
                              <ChevronDown className="w-3.5 h-3.5 shrink-0 opacity-70" />
                            )}
                          </button>

                          {expandedCitations[msg.id] && (
                            <div className={`mt-2.5 space-y-2 pt-2 border-t ${
                              isDark ? 'border-slate-800' : 'border-amber-200/70'
                            }`}>
                              {msg.citations.map((c, idx) => (
                                <div
                                  key={c.chunk_id || idx}
                                  className={`rounded-lg p-2.5 border text-[11px] leading-relaxed ${
                                    isDark
                                      ? 'bg-slate-900/90 border-slate-800 text-slate-300'
                                      : 'bg-white border-amber-200/80 text-slate-700'
                                  }`}
                                >
                                  <div className="flex items-center justify-between gap-2 mb-1 font-semibold">
                                    <span className={isDark ? 'text-amber-300' : 'text-amber-900'}>
                                      {c.source_file} — Page {c.page}
                                      {c.chapter ? ` • ${c.chapter}` : ''}
                                    </span>
                                    <span className="text-[10px] opacity-75">
                                      {Math.round(c.score * 100)}% match
                                    </span>
                                  </div>
                                  <blockquote className="italic opacity-90 whitespace-pre-wrap">
                                    “{c.text}”
                                  </blockquote>
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                      )}
                      
                      {/* Integrated Socratic Test Box if question detected */}
                      {socraticQuestion && (
                        <SocraticTestBox
                          questionText={socraticQuestion}
                          topic={selectedChapter?.title || 'Current Concept'}
                          grade={selectedGrade}
                          subject={selectedSubject}
                        />
                      )}
                    </div>
                  )}
                </div>
              </div>
            );
          })
        )}

        {/* Loading Indicator */}
        {isLoading && (
          <div className="flex gap-3 justify-start items-start animate-pulse">
            <div className="w-8 h-8 rounded-lg bg-amber-500 text-slate-950 flex items-center justify-center font-bold shrink-0 shadow-xs">
              <Sparkles className="w-4 h-4 animate-spin" />
            </div>
            <div className={`border rounded-2xl rounded-tl-xs p-3.5 shadow-xs text-xs sm:text-sm flex items-center gap-2 ${
              isDark 
                ? 'bg-slate-900 border-slate-800 text-slate-300' 
                : 'bg-white border-slate-200 text-slate-700'
            }`}>
              <span className="w-2 h-2 rounded-full bg-amber-500 animate-ping" />
              <span>Askncertify is generating verified solution with LaTeX equations...</span>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className={`mt-2.5 rounded-2xl border p-2.5 transition-colors ${
        isDark 
          ? 'bg-slate-900/95 border-slate-800 shadow-xl' 
          : 'bg-white border-slate-200 shadow-sm'
      }`}>
        {/* Selected Image Preview */}
        {selectedImage && (
          <div className={`mb-2 p-2 border rounded-xl flex items-center justify-between ${
            isDark ? 'bg-slate-950 border-slate-800' : 'bg-slate-50 border-slate-200'
          }`}>
            <div className="flex items-center gap-2">
              <img
                src={selectedImage}
                alt="Selected question problem"
                className={`w-10 h-10 object-cover rounded-md border ${
                  isDark ? 'border-slate-700' : 'border-slate-300'
                }`}
                referrerPolicy="no-referrer"
              />
              <div className="text-xs">
                <span className={`font-bold block ${isDark ? 'text-slate-200' : 'text-slate-800'}`}>
                  Question Image Attached
                </span>
                <span className={`text-[10px] ${isDark ? 'text-slate-500' : 'text-slate-500'}`}>
                  Photo / handwritten notes
                </span>
              </div>
            </div>
            <button
              onClick={() => setSelectedImage(null)}
              className={`p-1 rounded-md transition-colors cursor-pointer ${
                isDark 
                  ? 'text-slate-400 hover:text-rose-400 hover:bg-slate-800' 
                  : 'text-slate-500 hover:text-rose-600 hover:bg-slate-100'
              }`}
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        <form onSubmit={handleSubmit} className="flex flex-col gap-1.5">
          <div className="flex items-end gap-2">
            {/* Image upload button */}
            <button
              id="upload-question-image-btn"
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className={`p-2 rounded-xl border transition-colors shrink-0 cursor-pointer ${
                isDark 
                  ? 'border-slate-700 bg-slate-950 hover:bg-slate-800 text-slate-400 hover:text-white' 
                  : 'border-slate-300 bg-slate-100 hover:bg-slate-200 text-slate-600 hover:text-slate-950'
              }`}
              title="Upload photo of textbook question or formula"
            >
              <Camera className="w-4.5 h-4.5" />
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              className="hidden"
            />

            {/* Textarea Input */}
            <textarea
              id="tutor-chat-input"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  handleSubmit(e);
                }
              }}
              placeholder="Ask Askncertify anything from your syllabus, enter a numerical, or paste equations (Press Enter to solve)..."
              rows={2}
              className={`flex-1 text-xs sm:text-sm p-2 bg-transparent border-0 focus:outline-none resize-none font-sans leading-relaxed ${
                isDark 
                  ? 'text-slate-100 placeholder:text-slate-500' 
                  : 'text-slate-900 placeholder:text-slate-400'
              }`}
            />

            {/* Send Button */}
            <button
              id="send-tutor-message-btn"
              type="submit"
              disabled={(!inputText.trim() && !selectedImage) || isLoading}
              className="p-2.5 bg-amber-500 hover:bg-amber-400 disabled:opacity-30 text-slate-950 font-bold rounded-xl transition-all shadow-xs shrink-0 cursor-pointer disabled:cursor-not-allowed flex items-center justify-center"
              title="Submit to Askncertify"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>

          {/* Quick Action Helpers */}
          <div className={`flex items-center justify-between pt-1.5 border-t text-[10px] sm:text-[11px] ${
            isDark ? 'border-slate-800 text-slate-400' : 'border-slate-200 text-slate-600'
          }`}>
            <div className="flex items-center gap-1.5 flex-wrap">
              <span className={`font-semibold hidden sm:inline ${isDark ? 'text-slate-500' : 'text-slate-500'}`}>Shortcuts:</span>
              <button
                type="button"
                onClick={() => setInputText((prev) => `${prev} Solve step-by-step with given data, formula, LaTeX derivation, and final boxed answer: `)}
                className={`px-2 py-0.5 rounded border transition-colors cursor-pointer ${
                  isDark 
                    ? 'bg-slate-800 hover:bg-slate-700 text-slate-300 border-slate-700' 
                    : 'bg-slate-100 hover:bg-slate-200 text-slate-700 border-slate-200'
                }`}
              >
                + Math Derivation
              </button>
              <button
                type="button"
                onClick={() => setInputText((prev) => `${prev} Format as a CBSE 100% mark-scoring answer key with definition and bullet points: `)}
                className={`px-2 py-0.5 rounded border transition-colors cursor-pointer ${
                  isDark 
                    ? 'bg-slate-800 hover:bg-slate-700 text-slate-300 border-slate-700' 
                    : 'bg-slate-100 hover:bg-slate-200 text-slate-700 border-slate-200'
                }`}
              >
                + CBSE Marking Key
              </button>
            </div>

            <span className={`text-[10px] hidden md:inline ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>
              Shift + Enter for newline • KaTeX LaTeX Support
            </span>
          </div>
        </form>
      </div>
    </div>
  );
};
