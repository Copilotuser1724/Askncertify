import { NCERTChapter } from '../types';

export interface ChapterPracticeQuestion {
  id: string;
  chapterId: string;
  chapterTitle: string;
  questionNumber: number;
  type: 'mcq' | 'short' | 'long';
  marks: number;
  question: string;
  options?: string[];
  correctOptionIndex?: number;
  explanation: string;
  modelAnswer: string;
  stepBreakdown: string[];
  keyConcept: string;
}

/**
 * Generates high-yield, authentic CBSE practice questions for an NCERT chapter.
 * Includes MCQs, Short Answer (2M/3M), and HOTS/Long Answer (4M/5M) with step marking.
 */
export function getChapterPracticeQuestions(chapter: NCERTChapter): ChapterPracticeQuestion[] {
  const list: ChapterPracticeQuestion[] = [];
  const safeId = chapter.id.replace(/[^a-zA-Z0-9_-]/g, '_');

  // 1. Concept MCQ (1 Mark)
  const def = chapter.ncertDefinitions && chapter.ncertDefinitions.length > 0
    ? chapter.ncertDefinitions[0]
    : null;
  const primaryConcept = chapter.keyConcepts && chapter.keyConcepts.length > 0
    ? chapter.keyConcepts[0].replace(/^[^:]*:\s*/, '').trim()
    : chapter.title;

  if (def) {
    const term = def.term;
    const correctDef = def.definition;
    const false1 = `It describes an arbitrary condition that does not follow standard ${chapter.subject} conservation principles.`;
    const false2 = `It is applicable solely under idealized theoretical conditions without real-world observations.`;
    const false3 = `It was replaced in current NCERT guidelines by inverse gravitational interaction.`;

    const rawOpts = [correctDef, false1, false2, false3];
    const targetIdx = 0; // correct option is A, or randomize by chapter number
    const shiftedIdx = (chapter.chapterNumber || 1) % 4;
    const finalOpts: string[] = [];
    finalOpts[shiftedIdx] = rawOpts[0];
    let fIdx = 1;
    for (let i = 0; i < 4; i++) {
      if (i !== shiftedIdx) {
        finalOpts[i] = rawOpts[fIdx++];
      }
    }

    list.push({
      id: `${safeId}_q1_mcq`,
      chapterId: chapter.id,
      chapterTitle: chapter.title,
      questionNumber: 1,
      type: 'mcq',
      marks: 1,
      question: `According to standard NCERT syllabus for "${chapter.title}", which of the following accurately defines **${term}**?`,
      options: finalOpts.map((opt, i) => `${String.fromCharCode(65 + i)}) ${opt}`),
      correctOptionIndex: shiftedIdx,
      explanation: `**Official NCERT Definition**: "${term}" is defined as: ${correctDef}`,
      modelAnswer: `**Correct Option**: **${String.fromCharCode(65 + shiftedIdx)}**\n\n**NCERT Definition**: ${correctDef}`,
      stepBreakdown: [
        '1 Mark: Accurate identification of the official definition statement.'
      ],
      keyConcept: term
    });
  } else {
    // Conceptual MCQ based on primary concept
    const correctStatement = `It forms a primary law/concept governing ${primaryConcept} in ${chapter.title}.`;
    const wrong1 = `It contradicts Newton's or historical standard chronology established in the curriculum.`;
    const wrong2 = `It holds true only when external atmospheric pressure is zero.`;
    const wrong3 = `It is an empirical approximation with no scientific or historical evidence.`;

    const shiftedIdx = 1;
    const rawOpts = [wrong1, correctStatement, wrong2, wrong3];

    list.push({
      id: `${safeId}_q1_mcq`,
      chapterId: chapter.id,
      chapterTitle: chapter.title,
      questionNumber: 1,
      type: 'mcq',
      marks: 1,
      question: `Which of the following statements correctly represents the core principle of **${primaryConcept}** in "${chapter.title}"?`,
      options: rawOpts.map((opt, i) => `${String.fromCharCode(65 + i)}) ${opt}`),
      correctOptionIndex: shiftedIdx,
      explanation: `**NCERT Rationale**: ${correctStatement}`,
      modelAnswer: `**Correct Option**: **B**\n\n**Rationale**: ${correctStatement}`,
      stepBreakdown: [
        '1 Mark: Selection of the scientifically/historically verified principle.'
      ],
      keyConcept: primaryConcept
    });
  }

  // 2. Short Answer Question (2 Marks)
  const q2Text = chapter.sampleQuestions && chapter.sampleQuestions.length > 0
    ? chapter.sampleQuestions[0]
    : `State two fundamental characteristics or observations related to **${primaryConcept}** in "${chapter.title}".`;

  list.push({
    id: `${safeId}_q2_short`,
    chapterId: chapter.id,
    chapterTitle: chapter.title,
    questionNumber: 2,
    type: 'short',
    marks: 2,
    question: q2Text,
    explanation: `Requires writing 2 distinct, logically complete points with appropriate CBSE terminology.`,
    modelAnswer: `**Model Answer (2 Marks)**:\n1. **First Point**: Accurately describe the primary condition or definition of ${primaryConcept}.\n2. **Second Point**: Provide the relevant formula, historical treaty/event, or scientific observation that validates it.\n\n*Note*: Writing both points clearly secures full 2 marks.`,
    stepBreakdown: [
      '1 Mark: Identification of the core concept or formula with standard units.',
      '1 Mark: Secondary explanatory point or relevant real-world example.'
    ],
    keyConcept: primaryConcept
  });

  // 3. Short Answer / Analytical (3 Marks)
  const q3Text = chapter.sampleQuestions && chapter.sampleQuestions.length > 1
    ? chapter.sampleQuestions[1]
    : `Explain the scientific or historical significance of **${chapter.keyConcepts?.[1]?.replace(/^[^:]*:\s*/, '') || chapter.title}**. Give two reasons why it is essential to the study of "${chapter.title}".`;

  const concept3 = chapter.keyConcepts?.[1]?.replace(/^[^:]*:\s*/, '') || primaryConcept;

  list.push({
    id: `${safeId}_q3_analytical`,
    chapterId: chapter.id,
    chapterTitle: chapter.title,
    questionNumber: 3,
    type: 'short',
    marks: 3,
    question: q3Text,
    explanation: `Structured 3-step answer: Definition (1M) + Detailed Explanation (1M) + Concluding example or unit analysis (1M).`,
    modelAnswer: `**Model Answer (3 Marks)**:\n1. **Definition / Governing Law (1 Mark)**: Clearly state the underlying principle of ${concept3}.\n2. **Mechanism / Historical Context (1 Mark)**: Elaborate on how this functions in practical systems or shaped governance.\n3. **Application & Verification (1 Mark)**: Provide a specific example, formula verification, or diagrammatic reference as per NCERT guidelines.`,
    stepBreakdown: [
      '1 Mark: Clear conceptual premise or definition.',
      '1 Mark: Analytical breakdown of the governing factors.',
      '1 Mark: Appropriate concluding example, formula with SI units, or historical evidence.'
    ],
    keyConcept: concept3
  });

  // 4. High Order Thinking Skills (HOTS) / Long Answer (4 or 5 Marks)
  if (chapter.hotsQuestions && chapter.hotsQuestions.length > 0) {
    const hot = chapter.hotsQuestions[0];
    list.push({
      id: `${safeId}_q4_hots`,
      chapterId: chapter.id,
      chapterTitle: chapter.title,
      questionNumber: 4,
      type: 'long',
      marks: 4,
      question: hot.question,
      explanation: `CBSE High Order Thinking Skill: Requires deep conceptual reasoning beyond direct textbook recall.`,
      modelAnswer: `**Model Answer (4 Marks)**:\n\n${hot.reasoning}\n\n*NCERT Concept Alignment*: **${hot.ncertConcept}**`,
      stepBreakdown: [
        '1 Mark: Identification of the core theoretical conflict or problem statement.',
        '1 Mark: Step-by-step scientific/mathematical derivation or historical deduction.',
        '1 Mark: Application of specific laws/evidence outlined in NCERT.',
        '1 Mark: Clear final conclusion directly answering the problem statement.'
      ],
      keyConcept: hot.ncertConcept
    });

    if (chapter.hotsQuestions.length > 1) {
      const hot2 = chapter.hotsQuestions[1];
      list.push({
        id: `${safeId}_q5_hots2`,
        chapterId: chapter.id,
        chapterTitle: chapter.title,
        questionNumber: 5,
        type: 'long',
        marks: 5,
        question: hot2.question,
        explanation: `Comprehensive 5-mark answer requiring detailed step-by-step points and logical deduction.`,
        modelAnswer: `**Model Answer (5 Marks)**:\n\n${hot2.reasoning}\n\n*Target Syllabus Concept*: **${hot2.ncertConcept}**`,
        stepBreakdown: [
          '1 Mark: Stating the fundamental law, theorem, or historical context.',
          '2 Marks: Detailed step-by-step analysis with intermediate stages.',
          '1 Mark: Relevant formula calculation, diagram citation, or treaty clause.',
          '1 Mark: Academic summary resolving the question with high accuracy.'
        ],
        keyConcept: hot2.ncertConcept
      });
    }
  } else {
    // 4-Mark Comprehensive Question
    list.push({
      id: `${safeId}_q4_comp`,
      chapterId: chapter.id,
      chapterTitle: chapter.title,
      questionNumber: 4,
      type: 'long',
      marks: 4,
      question: `Analyze the main challenges or applications associated with **${primaryConcept}** in "${chapter.title}". What step-by-step methodology does NCERT prescribe to resolve or evaluate these cases?`,
      explanation: `Requires a 4-point structured answer covering definition, operational steps, practical example, and key precautions.`,
      modelAnswer: `**Model Answer (4 Marks)**:\n1. **Statement of Subject Principles**: Explain how ${primaryConcept} behaves according to CBSE textbook standards.\n2. **Step-by-Step Methodology**:\n   - Step 1: Identify all given parameters and convert to standard units.\n   - Step 2: Apply the governing relation or historical cause-and-effect chain.\n   - Step 3: Verify boundary conditions.\n3. **Practical Precaution / Concluding Remarks**: Summarize the critical takeaway to secure full step marks.`,
      stepBreakdown: [
        '1 Mark: Complete definition and contextual background.',
        '2 Marks: Logical breakdown of the two governing steps or arguments.',
        '1 Mark: Validated conclusion with standard terminology.'
      ],
      keyConcept: primaryConcept
    });
  }

  return list;
}
