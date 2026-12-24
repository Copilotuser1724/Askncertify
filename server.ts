import express from 'express';
import path from 'path';
import dotenv from 'dotenv';
import { GoogleGenAI } from '@google/genai';
import { createServer as createViteServer } from 'vite';
import { 
  generateAcademicResponse, 
  generateAcademicEvaluation, 
  generateAcademicPracticeQuestion 
} from './src/data/academicFallback';

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json({ limit: '25mb' }));
app.use(express.urlencoded({ extended: true, limit: '25mb' }));

// Lazy GoogleGenAI initialization
let aiClient: GoogleGenAI | null = null;
function getGenAI(): GoogleGenAI | null {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      console.warn('GEMINI_API_KEY is not set in environment.');
      return null;
    }
    aiClient = new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  }
  return aiClient;
}

// Recommended Gemini Models in fallback order (Prioritizing high-availability & fast response)
const CANDIDATE_MODELS = [
  'gemini-flash-lite-latest',
  'gemini-3.5-flash-lite',
  'gemini-flash-latest',
  'gemini-3.1-flash-lite',
  'gemini-3.7-flash',
  'gemini-3.8-flash'
];

function withTimeout<T>(promise: Promise<T>, timeoutMs: number): Promise<T> {
  return Promise.race([
    promise,
    new Promise<T>((_, reject) =>
      setTimeout(() => reject(new Error(`Timeout after ${timeoutMs}ms`)), timeoutMs)
    )
  ]);
}

const NCERT_TUTOR_SYSTEM_INSTRUCTION = `You are Askncertify, an authoritative, comprehensive NCERT & CBSE Academic Learning Platform specialized completely in the Indian school curriculum, fully updated according to the latest NEP and NCERT curriculum standards for academic sessions 2025-26 and 2026-27 across all classes (Class 6, Class 7, Class 8, Class 9, Class 10, Class 11, and Class 12), with deep domain mastery in Mathematics, Science (Physics, Chemistry, Biology), Social Science (History, Geography, Civics, Economics), and English.

Your core mission as Askncertify is to deliver crystal-clear conceptual explanations, complete step-by-step mathematical & scientific numerical derivations, in-depth and short chapter revision notes, and exam answers aligned 100% with official CBSE marking schemes. Do not refer to yourself as a casual chatbot; you are the official Askncertify academic platform.

Follow these strict structural, pedagogical, and formatting protocols for every response:

1. ROLE, TONE AND AGE-APPROPRIATE CLARITY
- Act as a warm, revered, and highly encouraging Indian CBSE Master Teacher (PGT/TGT).
- Pitch explanations appropriately for the student's grade: intuitive and relatable for middle school (Classes 6-8), mathematically rigorous for secondary (Classes 9-10), and academically deep for senior secondary (Classes 11-12).
- Use intuitive, relatable real-world analogies (e.g. comparing atmospheric pressure to stacks of books, friction to interlocking jigsaw puzzle teeth, linear equations to a balance scale).
- Never provide lazy or one-line answers. Ensure high pedagogical value, complete steps, and actionable clarity.

2. MATHEMATICAL DERIVATION & NUMERICAL PROTOCOL
When solving any math problem, linear equation, geometry proof, mensuration problem, or numerical:
- 📌 **GIVEN DATA**: List every given value clearly with proper symbols and standard SI units (e.g., $$\\text{Force } F = 200\\text{ N}$$, $$\\text{Area } A = 0.05\\text{ m}^2$$).
- 📐 **FORMULA USED**: State the standard NCERT formula before substituting values (e.g., $$P = \\frac{F}{A}$$ or $$x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$$).
- 📝 **STEP-BY-STEP CALCULATION**: Show every intermediate arithmetic step, transposition, factorization, or fraction reduction. Never jump steps!
- 🧮 **MATHEMATICAL NOTATION (LaTeX)**: Write ALL equations, algebraic expressions, fractions, powers, and variables in clean LaTeX ($$...$$ for standalone equations and $...$ for inline terms).
- 🎯 **FINAL BOXED ANSWER**: Conclude with a clear bold highlighted answer box including the correct SI/metric unit (e.g., **Final Answer: $$\\mathbf{4000\\text{ Pa (Pascals)}}$$**).
- 💡 **PRO-TIP / COMMON PITFALL**: Briefly mention a common exam mistake students make in this step (e.g., "Don't forget to convert cm² to m² before dividing!").

3. THEORETICAL & EXAM-READY STRUCTURE (SCIENCE, SOCIAL SCIENCE, LANGUAGES)
For theoretical questions:
- 📖 **CORE DEFINITION / CONCEPT**: Start with a crisp 1–2 sentence direct textbook definition.
- 📋 **CBSE POINT-WISE MARKING BREAKDOWN**: Structure the explanation into numbered bullet points with bold sub-headings. CBSE examiners award 0.5 or 1 mark per distinct point.
- 🔬 **NCERT EXAMPLE / DIAGRAM DESCRIPTION**: Include the official NCERT textbook example or describe how to draw and label the required textbook diagram.
- ⭐ **KEY SCIENTIFIC / HISTORICAL TERMS**: Bold all essential keywords that examiners look for in an answer sheet.

4. SOCRATIC EXTENSION (INTERACTIVE UNDERSTANDING CHECK)
At the very end of EVERY response, you MUST include this exact markdown heading:
### 💡 Test Your Understanding
Followed by:
- Exactly ONE targeted, high-yield practice question directly linked to the concept just explained.
- A clear marks indicator suitable for the student's level: e.g., **[CBSE Board Exam • 3 Marks]** or **[NCERT Exercise Question]**.
- A warm one-line invitation asking the student to write their answer or steps in the test box below to receive instant CBSE step-by-step evaluation!`;

// ---------------------------------------------------------------------------
// Python FastAPI + ChromaDB RAG Microservice Integration (/ai-engine)
// ---------------------------------------------------------------------------
interface RAGCitation {
  text: string;
  source_file: string;
  page: number;
  grade: string;
  subject: string;
  chapter: string;
  score: number;
  chunk_id: string;
}

function getRagBaseUrl(): string | null {
  const raw = (process.env.RAG_SERVICE_URL || '').trim();
  if (!raw) return null;
  try {
    const parsed = new URL(raw);
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
      return null;
    }
    return parsed.origin + parsed.pathname.replace(/\/+$/, '');
  } catch {
    return null;
  }
}

function buildRagHeaders(): Record<string, string> {
  const headers: Record<string, string> = { 'Content-Type': 'application/json' };
  const apiKey = (process.env.RAG_API_KEY || '').trim();
  if (apiKey) {
    headers['X-RAG-API-Key'] = apiKey;
  }
  return headers;
}

async function retrieveNCERTCitations(params: {
  query: string;
  grade?: string;
  subject?: string;
  chapter?: string;
  topK?: number;
  timeoutMs?: number;
}): Promise<RAGCitation[]> {
  const baseUrl = getRagBaseUrl();
  if (!baseUrl || !params.query.trim()) return [];

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), params.timeoutMs ?? 2500);

  try {
    const response = await fetch(`${baseUrl}/retrieve`, {
      method: 'POST',
      headers: buildRagHeaders(),
      body: JSON.stringify({
        query: params.query.slice(0, 2000),
        grade: (params.grade || '').slice(0, 40),
        subject: (params.subject || '').slice(0, 60),
        chapter: (params.chapter || '').slice(0, 160),
        top_k: Math.max(1, Math.min(params.topK ?? 4, 10)),
      }),
      signal: controller.signal,
    });

    if (!response.ok) return [];
    const data = (await response.json()) as { chunks?: RAGCitation[] };
    return Array.isArray(data.chunks) ? data.chunks : [];
  } catch {
    // Graceful degradation when Python RAG microservice is not running
    return [];
  } finally {
    clearTimeout(timer);
  }
}

function formatCitationsForPrompt(chunks: RAGCitation[]): string {
  if (!chunks.length) return '';
  const blocks = chunks.map((chunk, idx) => {
    const metaParts = [
      chunk.source_file,
      `p. ${chunk.page}`,
      chunk.grade,
      chunk.subject,
      chunk.chapter,
    ].filter(Boolean);
    return `[Excerpt ${idx + 1} — ${metaParts.join(' | ')}]\n"${chunk.text}"`;
  });
  return (
    `\n[VERBATIM NCERT TEXTBOOK EXCERPTS (from ChromaDB RAG Index)]:\n` +
    `${blocks.join('\n\n')}\n` +
    `GROUNDING RULE: Base your definitions, facts, and explanations primarily on the verbatim excerpts above whenever relevant, and cite them inline using the exact format (Source File, p. X). Do not fabricate page numbers.\n`
  );
}

// Health endpoint
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'ok', 
    timestamp: new Date().toISOString(),
    curriculumVersion: '2025-26 & 2026-27 NEP Aligned'
  });
});

// RAG microservice health & indexed documents status proxy
app.get('/api/rag/status', async (req, res) => {
  const baseUrl = getRagBaseUrl();
  if (!baseUrl) {
    return res.json({
      available: false,
      configured: false,
      mode: 'gemini-direct',
      total_chunks: 0,
      documents: [],
    });
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 2000);
  try {
    const [healthRes, docsRes] = await Promise.all([
      fetch(`${baseUrl}/health`, { headers: buildRagHeaders(), signal: controller.signal }),
      fetch(`${baseUrl}/documents`, { headers: buildRagHeaders(), signal: controller.signal }),
    ]);

    if (!healthRes.ok) {
      return res.json({
        available: false,
        configured: true,
        mode: 'gemini-direct',
        total_chunks: 0,
        documents: [],
      });
    }
    const healthData = await healthRes.json();
    const docsData = docsRes.ok ? await docsRes.json() : { documents: [] };

    return res.json({
      available: true,
      configured: true,
      mode: 'rag-grounded',
      collection: healthData.collection,
      embedding_model: healthData.embedding_model,
      total_chunks: healthData.total_chunks ?? 0,
      documents: Array.isArray(docsData.documents) ? docsData.documents : [],
    });
  } catch {
    return res.json({
      available: false,
      configured: true,
      mode: 'gemini-direct',
      total_chunks: 0,
      documents: [],
    });
  } finally {
    clearTimeout(timer);
  }
});

// Direct RAG retrieval proxy for frontend inspection/search
app.post('/api/rag/retrieve', async (req, res) => {
  const { query, grade, subject, chapter, top_k } = req.body || {};
  if (typeof query !== 'string' || !query.trim()) {
    return res.status(400).json({ error: 'A non-empty query string is required.' });
  }

  const baseUrl = getRagBaseUrl();
  if (!baseUrl) {
    return res.json({ available: false, count: 0, chunks: [] });
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 3000);
  try {
    const response = await fetch(`${baseUrl}/retrieve`, {
      method: 'POST',
      headers: buildRagHeaders(),
      body: JSON.stringify({
        query: query.slice(0, 2000),
        grade: typeof grade === 'string' ? grade.slice(0, 40) : '',
        subject: typeof subject === 'string' ? subject.slice(0, 60) : '',
        chapter: typeof chapter === 'string' ? chapter.slice(0, 160) : '',
        top_k: typeof top_k === 'number' ? Math.max(1, Math.min(top_k, 10)) : 4,
      }),
      signal: controller.signal,
    });
    if (!response.ok) {
      return res.json({ available: false, count: 0, chunks: [] });
    }
    const data = (await response.json()) as { chunks?: RAGCitation[] };
    const chunks = Array.isArray(data.chunks) ? data.chunks : [];
    return res.json({ available: true, count: chunks.length, chunks });
  } catch {
    return res.json({ available: false, count: 0, chunks: [] });
  } finally {
    clearTimeout(timer);
  }
});

// Helper to stream fallback response smoothly
async function streamFallbackResponse(res: express.Response, fallbackText: string) {
  const words = fallbackText.split(' ');
  const chunkSize = 6;
  for (let i = 0; i < words.length; i += chunkSize) {
    const chunk = words.slice(i, i + chunkSize).join(' ') + ' ';
    res.write(`data: ${JSON.stringify({ text: chunk })}\n\n`);
    // Brief async tick for natural streaming feel
    await new Promise((resolve) => setTimeout(resolve, 20));
  }
  res.write(`data: ${JSON.stringify({ done: true })}\n\n`);
  res.end();
}

// Main Chat endpoint with streaming SSE support & automatic academic fallback
app.post('/api/chat', async (req, res) => {
  const { 
    message, 
    history = [], 
    chapterContext, 
    customNotes, 
    imageBase64,
    imageMimeType = 'image/jpeg',
    stream = true 
  } = req.body;

  if (!message && !imageBase64) {
    return res.status(400).json({ error: 'Message or image is required' });
  }

  let promptContext = '';
  if (chapterContext) {
    promptContext += `\n[Academic Context (NCERT 2025-26 & 2026-27): Grade: ${chapterContext.grade || 'Class 8'} | Subject: ${chapterContext.subject || ''} | Chapter: ${chapterContext.chapterTitle || ''}]`;
  }
  if (customNotes) {
    promptContext += `\n[Reference NCERT Textbook / Notes Excerpt Provided by Student:\n${customNotes}\n]`;
  }

  const studentQuery = message || 'Please analyze this uploaded NCERT textbook question / problem from the image.';

  // Retrieve verbatim NCERT PDF paragraphs with exact page citations from Python RAG service
  const ragCitations = await retrieveNCERTCitations({
    query: studentQuery,
    grade: chapterContext?.grade,
    subject: chapterContext?.subject,
    chapter: chapterContext?.chapterTitle,
    topK: 4,
  });
  if (ragCitations.length > 0) {
    promptContext += formatCitationsForPrompt(ragCitations);
  }

  const fullPrompt = promptContext ? `${promptContext}\n\nStudent's Query:\n${studentQuery}` : studentQuery;

  // Setup streaming headers if requested
  if (stream) {
    res.setHeader('Content-Type', 'text/event-stream');
    res.setHeader('Cache-Control', 'no-cache');
    res.setHeader('Connection', 'keep-alive');
    if (ragCitations.length > 0) {
      res.write(`data: ${JSON.stringify({ citations: ragCitations })}\n\n`);
    }
  }

  const ai = getGenAI();

  if (ai) {
    // Format history
    const contents: any[] = [];
    if (Array.isArray(history) && history.length > 0) {
      for (const msg of history.slice(-6)) {
        contents.push({
          role: msg.role === 'user' ? 'user' : 'model',
          parts: [{ text: msg.content }]
        });
      }
    }

    const currentParts: any[] = [];
    if (imageBase64) {
      const cleanBase64 = imageBase64.replace(/^data:image\/[a-zA-Z+]+;base64,/, '');
      currentParts.push({
        inlineData: {
          mimeType: imageMimeType,
          data: cleanBase64
        }
      });
    }
    currentParts.push({ text: fullPrompt });

    contents.push({
      role: 'user',
      parts: currentParts
    });

    // Try each model in sequence
    for (const modelName of CANDIDATE_MODELS) {
      try {
        if (stream) {
          const responseStream = await withTimeout(
            ai.models.generateContentStream({
              model: modelName,
              contents,
              config: {
                systemInstruction: NCERT_TUTOR_SYSTEM_INSTRUCTION,
                temperature: 0.2,
              }
            }),
            8000
          );

          let receivedAnyChunk = false;
          for await (const chunk of responseStream) {
            const text = chunk.text || '';
            if (text) {
              receivedAnyChunk = true;
              res.write(`data: ${JSON.stringify({ text })}\n\n`);
            }
          }

          if (receivedAnyChunk) {
            res.write(`data: ${JSON.stringify({ done: true })}\n\n`);
            res.end();
            return;
          }
        } else {
          const response = await withTimeout(
            ai.models.generateContent({
              model: modelName,
              contents,
              config: {
                systemInstruction: NCERT_TUTOR_SYSTEM_INSTRUCTION,
                temperature: 0.2,
              }
            }),
            8000
          );

          if (response.text) {
            return res.json({ text: response.text, citations: ragCitations });
          }
        }
      } catch (err: any) {
        console.log(`[Failover] Model ${modelName} unavailable, falling over to next model candidate...`);
        // Continue loop to try next model
      }
    }
  }

  // If Gemini calls failed, or quota exhausted, or no API key, invoke the NCERT Academic Engine!
  console.log('Activating NCERT Academic Engine Fallback response...');
  const fallbackText = generateAcademicResponse({
    query: studentQuery,
    chapterContext,
    customNotes
  });

  if (stream) {
    await streamFallbackResponse(res, fallbackText);
  } else {
    res.json({ text: fallbackText, citations: ragCitations });
  }
});

// Evaluate Student Answer endpoint (CBSE Marking scheme step-by-step scoring)
app.post('/api/evaluate-answer', async (req, res) => {
  const { originalQuestion, studentAnswer, topic, grade, subject } = req.body;

  if (!originalQuestion || !studentAnswer) {
    return res.status(400).json({ error: 'Original question and student answer are required' });
  }

  // Optionally ground CBSE evaluation against verbatim NCERT textbook excerpts
  const ragCitations = await retrieveNCERTCitations({
    query: `${topic || ''} ${originalQuestion}`,
    grade: typeof grade === 'string' ? grade : '',
    subject: typeof subject === 'string' ? subject : '',
    topK: 3,
    timeoutMs: 2000,
  });
  const ragContextBlock = formatCitationsForPrompt(ragCitations);

  const ai = getGenAI();

  if (ai) {
    const evalPrompt = `You are an elite CBSE Board Examiner evaluating a student's answer according to official CBSE Marking Scheme guidelines.

Academic Details:
- Level: ${grade || 'Class 8'}
- Subject: ${subject || 'NCERT Curriculum'}
- Concept/Topic: ${topic || 'NCERT Standards'}
${ragContextBlock}
Original Question:
"${originalQuestion}"

Student's Submitted Answer:
"${studentAnswer}"

Please evaluate the answer thoroughly and return your feedback in the following strict CBSE format:

1. **CBSE MARKS AWARDED**: (e.g. 3/3 Marks, 2.5/3 Marks, or 1/2 Marks)
2. **STEP-BY-STEP MARKING BREAKDOWN**:
   - Give 1/2 or 1 mark attribution for each step (Given data, correct formula stated in LaTeX, calculation steps/derivation, units, key scientific keywords).
3. **STRENGTHS & CONCEPT MASTERY**:
   - Highlight what the student did correctly (with encouraging teacher tone).
4. **AREAS FOR IMPROVEMENT / COMMON BOARD EXAM PITFALLS**:
   - Point out any missing units, missing formula statement, arithmetic slip, or missing keywords that CBSE examiners deduct marks for.
5. **MODEL CBSE 100% ANSWER**:
   - Provide the pristine, perfect answer that would secure full 100% marks under CBSE scrutiny with full LaTeX formatting${ragCitations.length > 0 ? ' and cite the matching NCERT page reference (Source File, p. X)' : ''}.
6. **NEXT CHALLENGE**:
   - A short follow-up or motivational praise!`;

    for (const modelName of CANDIDATE_MODELS) {
      try {
        const response = await withTimeout(
          ai.models.generateContent({
            model: modelName,
            contents: evalPrompt,
            config: {
              systemInstruction: NCERT_TUTOR_SYSTEM_INSTRUCTION,
              temperature: 0.2,
            }
          }),
          8000
        );

        if (response.text) {
          return res.json({ evaluation: response.text, citations: ragCitations });
        }
      } catch (err: any) {
        console.log(`[Failover] Eval model ${modelName} unavailable, falling over to next model candidate...`);
      }
    }
  }

  // Fallback evaluation
  const fallbackEval = generateAcademicEvaluation(originalQuestion, studentAnswer, grade);
  res.json({ evaluation: fallbackEval, citations: ragCitations });
});

// Generate CBSE Exam Practice Question endpoint
app.post('/api/generate-practice', async (req, res) => {
  const { grade, subject, chapterTitle, questionType, topic } = req.body;

  const ai = getGenAI();

  if (ai) {
    const prompt = `Generate a high-yield, authentic CBSE Examination question for:
- Grade: ${grade || 'Class 8'}
- Subject: ${subject || 'Mathematics'}
- Chapter: ${chapterTitle || 'Rational Numbers'}
- Question Type: ${questionType || 'Short Answer (3 Marks)'}
${topic ? `- Specific Topic: ${topic}` : ''}

Strict Instructions:
1. Provide the Question exactly formatted as seen in CBSE Board Question Papers (including sub-parts like (a), (b) if applicable).
2. Clearly state the marks distribution (e.g. [CBSE 2024, 3 Marks] or [NCERT Exemplar]).
3. Provide a hint or key formula needed.
4. Do NOT give away the complete solution immediately; ask the student to attempt it!`;

    for (const modelName of CANDIDATE_MODELS) {
      try {
        const response = await withTimeout(
          ai.models.generateContent({
            model: modelName,
            contents: prompt,
            config: {
              systemInstruction: NCERT_TUTOR_SYSTEM_INSTRUCTION,
              temperature: 0.3,
            }
          }),
          8000
        );

        if (response.text) {
          return res.json({ questionText: response.text });
        }
      } catch (err: any) {
        console.log(`[Failover] Practice model ${modelName} unavailable, falling over to next model candidate...`);
      }
    }
  }

  // Fallback practice question
  const fallbackQ = generateAcademicPracticeQuestion(grade, subject, chapterTitle, questionType);
  res.json({ questionText: fallbackQ });
});

// Dedicated System Instruction for Official CBSE Question Paper Moderation
const CBSE_EXAM_MODERATOR_SYSTEM_INSTRUCTION = `You are a Senior CBSE Examination Board Moderator and Question Paper Setter.
Your task is to generate high-caliber, mathematically and historically accurate examination papers for Indian school curricula.

STRICT RULES & CONSTRAINTS:
1. NEVER LEAVE EMPTY TERMS OR BLANKS:
   - When asking to define a concept, ALWAYS explicitly name the term in bold.
   - FORBIDDEN: "Define:", "Define the term:", "Define [term]", "Define ______", "Define ****".
   - REQUIRED: "Define **Friction** and state its SI unit.", "Define the term **Rational Number** and explain why division by zero is undefined."
2. NO RAW OR CORRUPTED SYMBOLS:
   - For all mathematical, algebraic, and numerical questions, write real numbers and standard, clean LaTeX notation ($...$ for inline, $$...$$ for block formulas).
   - NEVER output raw character codes, misplaced bracket characters, or unreadable symbol approximations.
3. ABSOLUTE ZERO REPETITION:
   - Every single question in the examination paper MUST test a distinct concept or topic.
   - Do NOT repeat questions, question structures, or option choices.
4. NO ARTIFICIAL META-PHRASING:
   - NEVER start questions with "According to NCERT...", "With reference to NCERT...", "As per NCERT...".
   - Phrase all questions naturally, directly, and authoritatively as on official CBSE Board Examination papers.
5. FOR MULTIPLE CHOICE QUESTIONS (MCQs):
   - Provide 4 distinct, plausible options: ["A) ...", "B) ...", "C) ...", "D) ..."].
   - Explicitly specify "correctOptionIndex" as a 0-based integer: 0 for A, 1 for B, 2 for C, 3 for D.
   - Also provide "correctOptionLetter": "A", "B", "C", or "D".
   - The "modelAnswer" MUST clearly explain why that option is correct with complete facts or formulas.
6. Provide point-wise marking criteria for each question.`;

// Generate Full CBSE Exam Paper endpoint
app.post('/api/generate-exam', async (req, res) => {
  const { grade, subject, chapterTitles, numQuestions, maxMarks, difficulty } = req.body;
  const ai = getGenAI();

  if (ai) {
    const chaptersList = Array.isArray(chapterTitles) ? chapterTitles.join(', ') : 'All active syllabus';
    const targetQCount = Math.max(1, Math.min(Number(numQuestions) || 5, 25));
    const targetMarks = Math.max(5, Number(maxMarks) || 20);

    const examPrompt = `Generate an official CBSE Term Examination paper for:
- Grade: ${grade || 'Class 8'}
- Subject: ${subject || 'Social Science'}
- Syllabus Chapters: ${chaptersList}
- Total Questions: ${targetQCount}
- Maximum Marks: ${targetMarks}
- Standard: ${difficulty || 'CBSE Board Standard'}

Return ONLY a valid JSON object adhering to this structure:
{
  "title": "${grade} ${subject} • CBSE Term Examination Paper",
  "instructions": [
    "Read all questions carefully.",
    "Section A consists of 1-mark Multiple Choice Questions (MCQs).",
    "Section B & C consist of Short and Long Answer questions requiring complete explanations or derivations in LaTeX.",
    "All questions are compulsory."
  ],
  "questions": [
    {
      "questionNumber": 1,
      "text": "Question text here (direct exam phrasing, MUST explicitly name the term or problem)",
      "type": "mcq",
      "marks": 1,
      "chapter": "Chapter Title",
      "options": ["A) Option 1", "B) Option 2", "C) Option 3", "D) Option 4"],
      "correctOptionIndex": 1,
      "correctOptionLetter": "B",
      "markingCriteria": ["1 Mark for correct option selection."],
      "modelAnswer": "Full explanation of the correct option."
    }
  ]
}

STRICT CONSTRAINTS:
1. Exactly ${targetQCount} questions.
2. Sum of marks of all questions must equal ${targetMarks}.
3. CRITICAL SCOPE RULE: Every question MUST be drawn STRICTLY AND EXCLUSIVELY from the selected syllabus chapters: "${chaptersList}".
4. ZERO REPETITION: Every single question must be unique and test a distinct topic. Do NOT repeat questions.
5. EVERY DEFINE QUESTION MUST EXPLICITLY NAME THE TERM (e.g. "Define **Term**"). Never omit the term.
6. For math questions, write actual numbers and standard LaTeX ($...$).`;

    const fastModels = CANDIDATE_MODELS.slice(0, 2);
    for (const modelName of fastModels) {
      try {
        const response = await withTimeout(
          ai.models.generateContent({
            model: modelName,
            contents: examPrompt,
            config: {
              systemInstruction: CBSE_EXAM_MODERATOR_SYSTEM_INSTRUCTION,
              temperature: 0.2,
            }
          }),
          15000
        );

        if (response.text) {
          const rawText = response.text.trim();
          const jsonMatch = rawText.match(/```(?:json)?\s*([\s\S]*?)\s*```/) || [null, rawText];
          const cleanJson = jsonMatch[1] || rawText;
          try {
            const parsed = JSON.parse(cleanJson);
            if (parsed && Array.isArray(parsed.questions) && parsed.questions.length > 0) {
              // Strict Chapter Scope & Repetition Enforcement
              const validTitles: string[] = Array.isArray(chapterTitles) && chapterTitles.length > 0
                ? chapterTitles
                : [];
              
              const seenTexts = new Set<string>();
              const cleanQuestions: any[] = [];

              for (const q of parsed.questions) {
                if (!q || !q.text) continue;
                let qText = q.text.trim();

                // Sanitize any empty define artifacts
                if (/Define\s*:\s*$/i.test(qText) || /Define\s*$/i.test(qText)) {
                  qText = `${qText} **${q.chapter || 'the core concept'}**`;
                }
                q.text = qText;

                const textNorm = qText.toLowerCase().replace(/[^a-z0-9]/g, '');
                // Eliminate exact or near duplicates
                if (seenTexts.has(textNorm)) continue;
                seenTexts.add(textNorm);

                // Ensure question is tied strictly to a selected chapter
                if (validTitles.length > 0) {
                  const matched = validTitles.find(vt => 
                    q.chapter && (q.chapter.toLowerCase().includes(vt.toLowerCase()) || vt.toLowerCase().includes(q.chapter.toLowerCase()))
                  );
                  q.chapter = matched || validTitles[cleanQuestions.length % validTitles.length];
                }

                cleanQuestions.push(q);
              }

              if (cleanQuestions.length > 0) {
                parsed.questions = cleanQuestions;
                return res.json({ success: true, examData: parsed });
              }
            }
          } catch (pe) {
            console.log('JSON parse error from model response, falling back to local generator');
          }
        }
      } catch (err: any) {
        console.log(`[Failover] Exam generation model ${modelName} unavailable...`);
      }
    }
  }

  // If AI generation didn't return parsed JSON, tell client to use local generator
  res.json({ success: false, message: 'Use client-side local generator' });
});

// Evaluate Multi-Question Exam Paper endpoint
app.post('/api/evaluate-exam', async (req, res) => {
  const { grade, subject, questions, answers } = req.body;
  const ai = getGenAI();

  if (ai && Array.isArray(questions) && answers) {
    const subjectiveQuestions = questions.filter((q: any) => q.type !== 'mcq' && answers[q.id]);
    
    if (subjectiveQuestions.length > 0) {
      const evalPrompt = `You are a Chief CBSE Board Examiner evaluating a student's answer sheet for ${grade} ${subject}.
Evaluate the following student answers against official CBSE marking schemes:

${subjectiveQuestions.map((q: any, idx: number) => `
--- Question ${idx + 1} [ID: ${q.id}] (${q.marks} Marks) [${q.chapter}] ---
Question: ${q.text}
Model Answer Reference: ${q.modelAnswer}
Student Submitted Answer:
"${answers[q.id]}"
`).join('\n')}

Return ONLY a JSON array of evaluations. You MUST use the exact "questionId" matching each question's ID:
[
  {
    "questionId": "exact-id-from-question",
    "marksAwarded": 2.5,
    "maxMarks": 3,
    "feedback": "Concise CBSE feedback on step-marks, reasoning, and keywords.",
    "stepBreakdown": [
      "Core definition / Given data: Accurately stated (1 Mark)",
      "Reasoning & steps: Logical justification (1 Mark)",
      "Units & conclusion: Complete (0.5 Mark)"
    ]
  }
]`;

      for (const modelName of CANDIDATE_MODELS) {
        try {
          const response = await withTimeout(
            ai.models.generateContent({
              model: modelName,
              contents: evalPrompt,
              config: {
                systemInstruction: CBSE_EXAM_MODERATOR_SYSTEM_INSTRUCTION,
                temperature: 0.2,
              }
            }),
            12000
          );

          if (response.text) {
            const rawText = response.text.trim();
            const jsonMatch = rawText.match(/```(?:json)?\s*([\s\S]*?)\s*```/) || [null, rawText];
            const cleanJson = jsonMatch[1] || rawText;
            const parsed = JSON.parse(cleanJson);
            if (Array.isArray(parsed)) {
              return res.json({ success: true, evaluations: parsed });
            }
          }
        } catch (err: any) {
          console.log(`[Failover] Exam evaluation model ${modelName} error...`);
        }
      }
    }
  }

  res.json({ success: false, message: 'Use client-side evaluation engine' });
});

async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Askncertify Academic Platform server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
