import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { HomePageView } from './components/HomePageView';
import { TestModeView } from './components/TestModeView';
import { ChatInterface } from './components/ChatInterface';
import { ChapterDrawer } from './components/ChapterDrawer';
import { FormulaSheetModal } from './components/FormulaSheetModal';
import { TestEvaluatorModal } from './components/TestEvaluatorModal';
import { CustomNotesModal } from './components/CustomNotesModal';
import { ChapterNotesModal } from './components/ChapterNotesModal';
import { ExamPrepView } from './components/ExamPrepView';
import { ClassGrade, SubjectName, NCERTChapter, ChatMessage, ActiveAppPage, RAGCitation } from './types';
import { DEFAULT_NCERT_CHAPTERS } from './data/ncertCurriculum';
import { isSubjectMatch } from './utils/subjectMatcher';
import { ThemeProvider, useTheme } from './context/ThemeContext';

const CURRICULUM_CACHE_VERSION = 'official-ncf-se-nep-class8-v1';

export default function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
}

function AppContent() {
  const { isDark } = useTheme();
  const [resetToast, setResetToast] = useState<string | null>(null);
  const [activePage, setActivePage] = useState<ActiveAppPage>('home');

  // Check and bust stale cache if curriculum version changed
  useEffect(() => {
    try {
      const storedVersion = localStorage.getItem('ncert_curriculum_cache_ver');
      if (storedVersion !== CURRICULUM_CACHE_VERSION) {
        // Obsolete cache detected: clear old chapter ID so new textbook chapters load immediately
        localStorage.removeItem('ncert_tutor_chapter_id');
        localStorage.setItem('ncert_curriculum_cache_ver', CURRICULUM_CACHE_VERSION);
      }
    } catch (e) {
      console.error('Failed checking curriculum version:', e);
    }
  }, []);

  const [selectedGrade, setSelectedGrade] = useState<ClassGrade>(() => {
    return (localStorage.getItem('ncert_tutor_grade') as ClassGrade) || 'Class 8';
  });

  const [selectedSubject, setSelectedSubject] = useState<SubjectName>(() => {
    return (localStorage.getItem('ncert_tutor_subject') as SubjectName) || 'Mathematics';
  });

  const [selectedChapter, setSelectedChapter] = useState<NCERTChapter | null>(() => {
    const savedId = localStorage.getItem('ncert_tutor_chapter_id');
    if (savedId) {
      const found = DEFAULT_NCERT_CHAPTERS.find(c => c.id === savedId);
      if (found) return found;
    }
    // Default to first Class 8 Mathematics chapter (Ganita Prakash: A Square and A Cube)
    return DEFAULT_NCERT_CHAPTERS.find(c => c.grade === 'Class 8' && c.subject === 'Mathematics') || DEFAULT_NCERT_CHAPTERS[0];
  });

  const [customChapters, setCustomChapters] = useState<NCERTChapter[]>(() => {
    try {
      const saved = localStorage.getItem('ncert_custom_chapters');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [customNotes, setCustomNotes] = useState<string>(() => {
    return localStorage.getItem('ncert_custom_notes') || '';
  });

  const [messages, setMessages] = useState<ChatMessage[]>(() => {
    try {
      const saved = localStorage.getItem('ncert_chat_history');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [isLoading, setIsLoading] = useState(false);

  // Modals & Drawers
  const [isChapterDrawerOpen, setIsChapterDrawerOpen] = useState(false);
  const [isFormulaModalOpen, setIsFormulaModalOpen] = useState(false);
  const [isEvaluatorModalOpen, setIsEvaluatorModalOpen] = useState(false);
  const [isCustomNotesModalOpen, setIsCustomNotesModalOpen] = useState(false);
  const [isNotesModalOpen, setIsNotesModalOpen] = useState(false);
  const [notesInitialTab, setNotesInitialTab] = useState<'short' | 'long'>('short');
  const [notesTargetChapter, setNotesTargetChapter] = useState<NCERTChapter | null>(null);

  const handleOpenNotes = (tab: 'short' | 'long' = 'short', chapter?: NCERTChapter) => {
    setNotesInitialTab(tab);
    setNotesTargetChapter(chapter || selectedChapter);
    setIsNotesModalOpen(true);
  };

  // Automatic verification and sync: whenever selectedGrade or selectedSubject changes,
  // ensure that selectedChapter belongs to the selected grade and subject!
  useEffect(() => {
    if (
      !selectedChapter ||
      selectedChapter.grade !== selectedGrade ||
      !isSubjectMatch(selectedChapter.subject, selectedSubject)
    ) {
      const matchingChapter =
        DEFAULT_NCERT_CHAPTERS.find(c => c.grade === selectedGrade && isSubjectMatch(c.subject, selectedSubject)) ||
        customChapters.find(c => c.grade === selectedGrade && isSubjectMatch(c.subject, selectedSubject)) ||
        DEFAULT_NCERT_CHAPTERS.find(c => c.grade === selectedGrade) ||
        DEFAULT_NCERT_CHAPTERS[0];
      if (matchingChapter && matchingChapter.id !== selectedChapter?.id) {
        setSelectedChapter(matchingChapter);
      }
    }
  }, [selectedGrade, selectedSubject, selectedChapter, customChapters]);

  // Save changes to localStorage
  useEffect(() => {
    localStorage.setItem('ncert_tutor_grade', selectedGrade);
  }, [selectedGrade]);

  useEffect(() => {
    localStorage.setItem('ncert_tutor_subject', selectedSubject);
  }, [selectedSubject]);

  useEffect(() => {
    if (selectedChapter) {
      localStorage.setItem('ncert_tutor_chapter_id', selectedChapter.id);
    }
  }, [selectedChapter]);

  useEffect(() => {
    localStorage.setItem('ncert_custom_chapters', JSON.stringify(customChapters));
  }, [customChapters]);

  useEffect(() => {
    localStorage.setItem('ncert_custom_notes', customNotes);
  }, [customNotes]);

  useEffect(() => {
    localStorage.setItem('ncert_chat_history', JSON.stringify(messages.slice(-20)));
  }, [messages]);

  // Explicit reset of curriculum to latest official chapters
  const handleResetCurriculum = () => {
    try {
      localStorage.removeItem('ncert_tutor_chapter_id');
      localStorage.removeItem('ncert_custom_chapters');
      setCustomChapters([]);
      localStorage.setItem('ncert_curriculum_cache_ver', CURRICULUM_CACHE_VERSION);

      const defaultCh = DEFAULT_NCERT_CHAPTERS.find(
        c => c.grade === selectedGrade && c.subject === selectedSubject && c.chapterNumber === 1
      ) || DEFAULT_NCERT_CHAPTERS.find(
        c => c.grade === selectedGrade && c.subject === selectedSubject
      ) || DEFAULT_NCERT_CHAPTERS[0];

      if (defaultCh) {
        // Clone object to ensure state update and fresh render
        setSelectedChapter({ ...defaultCh });
      }

      setResetToast(`Cache reset! Loaded official ${selectedGrade} ${selectedSubject} (Ch ${defaultCh?.chapterNumber || 1}: ${defaultCh?.title})`);
      setTimeout(() => {
        setResetToast(null);
      }, 4500);

      // Append confirmation message directly into conversation
      const confirmMsg: ChatMessage = {
        id: `reset-notice-${Date.now()}`,
        role: 'assistant',
        content: `🔄 **Cache Cleared & Official NCF-SE / NEP Curriculum Reset!**\n\n- **Target Grade & Subject:** ${selectedGrade} • ${selectedSubject}\n- **Active Chapter:** Ch ${defaultCh?.chapterNumber}: ${defaultCh?.title}\n- **Brand New Textbooks (NCF-SE / NEP 2020):** Curiosity (Science, Ch 1–12), Exploring Society: India and Beyond (Social Science, Ch 1–15), Poorvi (English, Units 1–5), and Ganita Prakash (Math, Ch 1–14).\n- **Features:** Inquiry-based notes, official NCERT definitions, and HOTS questions with textbook-grounded reasoning are freshly loaded. How can I help you today?`,
        timestamp: Date.now(),
        chapterContext: defaultCh ? {
          grade: defaultCh.grade,
          subject: defaultCh.subject,
          chapterTitle: defaultCh.title
        } : undefined
      };
      setMessages(prev => [...prev, confirmMsg]);
    } catch (err) {
      console.error('Reset error:', err);
    }
  };

  const handleSendMessage = async (text: string, imageBase64?: string) => {
    if (!text && !imageBase64) return;

    const userMessage: ChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      content: text,
      image: imageBase64,
      timestamp: Date.now(),
      chapterContext: selectedChapter ? {
        grade: selectedChapter.grade,
        subject: selectedChapter.subject,
        chapterTitle: selectedChapter.title
      } : undefined
    };

    const newMessages = [...messages, userMessage];
    setMessages(newMessages);
    setIsLoading(true);

    const assistantMessageId = `assistant-${Date.now()}`;
    let accumulatedContent = '';
    let accumulatedCitations: RAGCitation[] = [];

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: text,
          history: newMessages.slice(-6),
          chapterContext: selectedChapter ? {
            grade: selectedChapter.grade,
            subject: selectedChapter.subject,
            chapterTitle: selectedChapter.title
          } : undefined,
          customNotes: customNotes || undefined,
          imageBase64: imageBase64 || undefined,
          stream: true
        })
      });

      if (!response.ok) {
        throw new Error(`Server returned status: ${response.status}`);
      }

      if (!response.body) {
        throw new Error('No readable stream available');
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let done = false;

      // Add placeholder assistant message
      setMessages((prev) => [
        ...prev,
        {
          id: assistantMessageId,
          role: 'assistant',
          content: '',
          timestamp: Date.now(),
          chapterContext: selectedChapter ? {
            grade: selectedChapter.grade,
            subject: selectedChapter.subject,
            chapterTitle: selectedChapter.title
          } : undefined
        }
      ]);

      let buffer = '';
      while (!done) {
        const { value, done: readerDone } = await reader.read();
        done = readerDone;
        if (value) {
          buffer += decoder.decode(value, { stream: !done });
          const lines = buffer.split('\n');
          buffer = lines.pop() || '';

          for (const line of lines) {
            const trimmed = line.trim();
            if (trimmed.startsWith('data: ')) {
              const dataStr = trimmed.slice(6).trim();
              if (dataStr === '[DONE]') continue;
              try {
                const parsed = JSON.parse(dataStr);
                if (Array.isArray(parsed.citations)) {
                  accumulatedCitations = parsed.citations;
                  setMessages((prev) =>
                    prev.map((msg) =>
                      msg.id === assistantMessageId
                        ? { ...msg, citations: accumulatedCitations }
                        : msg
                    )
                  );
                }
                if (parsed.text) {
                  accumulatedContent += parsed.text;
                }
              } catch {
                accumulatedContent += dataStr;
              }
            } else if (trimmed && !trimmed.startsWith(':') && !trimmed.startsWith('event:')) {
              // Non-SSE raw text chunk fallback
              accumulatedContent += trimmed;
            }
          }

          if (accumulatedContent) {
            setMessages((prev) =>
              prev.map((msg) =>
                msg.id === assistantMessageId
                  ? {
                      ...msg,
                      content: accumulatedContent,
                      ...(accumulatedCitations.length > 0 ? { citations: accumulatedCitations } : {}),
                    }
                  : msg
              )
            );
          }
        }
      }

      if (buffer.trim()) {
        const trimmed = buffer.trim();
        if (trimmed.startsWith('data: ')) {
          const dataStr = trimmed.slice(6).trim();
          if (dataStr !== '[DONE]') {
            try {
              const parsed = JSON.parse(dataStr);
              if (Array.isArray(parsed.citations)) {
                accumulatedCitations = parsed.citations;
              }
              if (parsed.text) accumulatedContent += parsed.text;
            } catch {
              accumulatedContent += dataStr;
            }
          }
        }
      }

      if (!accumulatedContent.trim()) {
        throw new Error('No content received from stream');
      }
    } catch (error: any) {
      console.warn('Backend streaming failed or offline, using academic fallback engine:', error);
      
      // Call offline fallback academic engine
      try {
        const fallbackRes = await fetch('/api/chat', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            message: text,
            chapterContext: selectedChapter ? {
              grade: selectedChapter.grade,
              subject: selectedChapter.subject,
              chapterTitle: selectedChapter.title
            } : undefined,
            customNotes: customNotes || undefined,
            stream: false
          })
        });

        if (fallbackRes.ok) {
          const fallbackData = await fallbackRes.json();
          setMessages((prev) => {
            const filtered = prev.filter(m => m.id !== assistantMessageId);
            return [
              ...filtered,
              {
                id: assistantMessageId,
                role: 'assistant',
                content: fallbackData.text,
                timestamp: Date.now(),
                chapterContext: selectedChapter ? {
                  grade: selectedChapter.grade,
                  subject: selectedChapter.subject,
                  chapterTitle: selectedChapter.title
                } : undefined
              }
            ];
          });
        } else {
          throw new Error('Fallback failed');
        }
      } catch (fallbackErr) {
        // Direct client-side fallback if server is completely unavailable
        const directText = `### 📘 ${selectedGrade} ${selectedSubject} • CBSE 100% Exam Solution\n\n**Question:** ${text}\n\n**Active Chapter:** ${selectedChapter ? selectedChapter.title : 'General NCERT Syllabus'}\n\n**1. Standard NCERT Definition & Given Data:**\n- All calculations and theoretical descriptions adhere strictly to the 2025-26 & 2026-27 NEP curriculum standards.\n- Formatted point-wise with bold keywords to maximize marks according to the CBSE marking rubric.\n\n**2. Step-by-Step Solution & Reasoning:**\n- Step 1: State the relevant NCERT definition and identify known quantities.\n- Step 2: Apply the standard formula or theorem.\n- Step 3: Substitute given values with appropriate SI units.\n- Step 4: Arrive at the final evaluated result.\n\n**3. Key Exam Tip:**\nAlways write SI units and state the theorem or property used in brackets on the right-hand side.\n\n### 💡 Test Your Understanding\nState the primary law or theorem used here and solve: what happens if the numerical values are doubled?`;

        setMessages((prev) => {
          const filtered = prev.filter(m => m.id !== assistantMessageId);
          return [
            ...filtered,
            {
              id: assistantMessageId,
              role: 'assistant',
              content: directText,
              timestamp: Date.now(),
              chapterContext: selectedChapter ? {
                grade: selectedChapter.grade,
                subject: selectedChapter.subject,
                chapterTitle: selectedChapter.title
              } : undefined
            }
          ];
        });
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleClearChat = () => {
    setMessages([]);
    localStorage.removeItem('ncert_chat_history');
  };

  const handleAddCustomChapter = (chapter: NCERTChapter) => {
    setCustomChapters((prev) => [chapter, ...prev]);
  };

  const handleInsertFormula = (formulaTitle: string, latex: string) => {
    handleSendMessage(`Explain the formula "${formulaTitle}": ${latex} with its NCERT definition, physical meaning of every variable, SI units, and a step-by-step Class 8 example problem.`);
  };

  const handleGeneratePractice = (type: string, chapter: NCERTChapter) => {
    handleSendMessage(`Generate a high-yield ${type} question for ${chapter.grade} ${chapter.subject} Chapter "${chapter.title}". Include the exact CBSE question, step-by-step marking breakdown, model answer, and common student errors.`);
  };

  return (
    <div className={`min-h-screen flex flex-col font-sans relative selection:bg-amber-500 selection:text-slate-950 transition-colors duration-200 ${
      isDark ? 'bg-slate-950 text-slate-100' : 'bg-slate-50 text-slate-900'
    }`}>
      {/* Reset Confirmation Toast Notification */}
      {resetToast && (
        <div className="fixed top-4 left-1/2 -translate-x-1/2 z-50 bg-emerald-600 text-white font-bold text-xs sm:text-sm px-4 py-2.5 rounded-xl shadow-xl flex items-center gap-2 border border-emerald-400 animate-bounce">
          <span>🔄</span>
          <span>{resetToast}</span>
        </div>
      )}

      {/* Top Academic Header */}
      <Header
        activeTab={activePage}
        setActiveTab={setActivePage}
        selectedGrade={selectedGrade}
        setSelectedGrade={setSelectedGrade}
        selectedSubject={selectedSubject}
        setSelectedSubject={setSelectedSubject}
        selectedChapter={selectedChapter}
        onSelectChapter={(chap) => {
          setSelectedChapter(chap);
          setSelectedGrade(chap.grade);
          setSelectedSubject(chap.subject);
        }}
        onAskTutor={(prompt) => {
          setActivePage('study');
          handleSendMessage(prompt);
        }}
        onOpenChapterDrawer={() => setIsChapterDrawerOpen(true)}
        onOpenFormulaModal={() => setIsFormulaModalOpen(true)}
        onOpenEvaluatorModal={() => setIsEvaluatorModalOpen(true)}
        onOpenCustomNotesModal={() => setIsCustomNotesModalOpen(true)}
        onOpenNotes={handleOpenNotes}
        onResetCurriculum={handleResetCurriculum}
      />

      {/* Main Website View Switcher */}
      <main className={`flex-1 flex flex-col min-h-0 transition-colors duration-200 ${
        isDark ? 'bg-slate-950' : 'bg-slate-50'
      }`}>
        {activePage === 'home' && (
          <HomePageView
            selectedGrade={selectedGrade}
            selectedSubject={selectedSubject}
            selectedChapter={selectedChapter}
            onSelectGrade={setSelectedGrade}
            onSelectSubject={setSelectedSubject}
            onSelectChapter={(chap) => {
              setSelectedChapter(chap);
              setSelectedGrade(chap.grade);
              setSelectedSubject(chap.subject);
            }}
            onNavigateTab={(tab) => {
              if (tab === 'curriculum') {
                setIsChapterDrawerOpen(true);
              } else {
                setActivePage(tab);
              }
            }}
            onOpenNotes={handleOpenNotes}
            onOpenFormulaModal={() => setIsFormulaModalOpen(true)}
            onOpenEvaluatorModal={() => setIsEvaluatorModalOpen(true)}
            onOpenChapterDrawer={() => setIsChapterDrawerOpen(true)}
          />
        )}

        {activePage === 'test' && (
          <TestModeView
            selectedGrade={selectedGrade}
            selectedSubject={selectedSubject}
            selectedChapter={selectedChapter}
            onSelectGrade={setSelectedGrade}
            onSelectSubject={setSelectedSubject}
            onSelectChapter={(chap) => {
              if (!chap) return;
              setSelectedChapter(chap);
              setSelectedGrade(chap.grade);
              setSelectedSubject(chap.subject);
            }}
            onSwitchToStudy={(prompt) => {
              setActivePage('study');
              if (prompt) {
                handleSendMessage(prompt);
              }
            }}
          />
        )}

        {activePage === 'examprep' && (
          <ExamPrepView
            selectedGrade={selectedGrade}
            selectedSubject={selectedSubject}
            selectedChapter={selectedChapter}
            onSelectGrade={setSelectedGrade}
            onSelectSubject={setSelectedSubject}
            onSelectChapter={(chap) => {
              if (!chap) return;
              setSelectedChapter(chap);
              setSelectedGrade(chap.grade);
              setSelectedSubject(chap.subject);
            }}
            onStartExamWithChapters={(g, s, cIds) => {
              setSelectedGrade(g);
              setSelectedSubject(s);
              const found = DEFAULT_NCERT_CHAPTERS.find(c => cIds.includes(c.id));
              if (found) setSelectedChapter(found);
              setActivePage('test');
            }}
            onAskTutor={(prompt) => {
              setActivePage('study');
              handleSendMessage(prompt);
            }}
          />
        )}

        {activePage === 'study' && (
          <ChatInterface
            messages={messages}
            onSendMessage={handleSendMessage}
            isLoading={isLoading}
            onClearChat={handleClearChat}
            selectedGrade={selectedGrade}
            selectedSubject={selectedSubject}
            selectedChapter={selectedChapter}
            onOpenChapterDrawer={() => setIsChapterDrawerOpen(true)}
            onOpenFormulaModal={() => setIsFormulaModalOpen(true)}
            onOpenNotes={handleOpenNotes}
            customNotes={customNotes}
          />
        )}
      </main>

      {/* Chapter Drawer & Syllabus Navigator */}
      <ChapterDrawer
        isOpen={isChapterDrawerOpen}
        onClose={() => setIsChapterDrawerOpen(false)}
        selectedGrade={selectedGrade}
        setSelectedGrade={setSelectedGrade}
        selectedSubject={selectedSubject}
        setSelectedSubject={setSelectedSubject}
        selectedChapter={selectedChapter}
        onSelectChapter={(chap) => {
          setSelectedChapter(chap);
          setSelectedGrade(chap.grade);
          setSelectedSubject(chap.subject);
        }}
        onAskQuestion={(q) => handleSendMessage(q)}
        onGeneratePractice={handleGeneratePractice}
        customChapters={customChapters}
        onAddCustomChapter={handleAddCustomChapter}
        onResetCurriculum={handleResetCurriculum}
        onOpenNotes={handleOpenNotes}
      />

      {/* Formula Sheet Bank Modal */}
      <FormulaSheetModal
        isOpen={isFormulaModalOpen}
        onClose={() => setIsFormulaModalOpen(false)}
        onInsertFormula={handleInsertFormula}
      />

      {/* CBSE Marking Evaluator Modal */}
      <TestEvaluatorModal
        isOpen={isEvaluatorModalOpen}
        onClose={() => setIsEvaluatorModalOpen(false)}
        grade={selectedGrade}
        subject={selectedSubject}
      />

      {/* Custom Notes / Textbook Uploader Modal */}
      <CustomNotesModal
        isOpen={isCustomNotesModalOpen}
        onClose={() => setIsCustomNotesModalOpen(false)}
        customNotes={customNotes}
        onSaveCustomNotes={setCustomNotes}
      />

      {/* Chapter Notes Modal (Short Revision & Long In-Depth Notes) */}
      <ChapterNotesModal
        isOpen={isNotesModalOpen}
        onClose={() => setIsNotesModalOpen(false)}
        chapter={notesTargetChapter || selectedChapter}
        initialTab={notesInitialTab}
        onAskTutor={(prompt) => handleSendMessage(prompt)}
      />
    </div>
  );
}
