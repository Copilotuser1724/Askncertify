# Askncertify

> An **independent, student-built** NCERT & CBSE academic learning platform for **Classes 6–12**, aligned with the latest **NEP 2020** and **NCF-SE** curriculum standards.

*Disclaimer: Askncertify is an independent educational project and is not affiliated with, endorsed by, or officially connected to NCERT or CBSE.*

---

## What It Solves

Preparing for Indian school and board examinations often means juggling scattered PDFs, bare final answers without working steps, and generic AI chats that ignore textbook terminology or CBSE marking schemes.

**Askncertify** brings everything into one focused study workspace:

- **Step-by-step derivations, not just answers** — math and science numericals follow the standard CBSE layout (*Given Data → Formula → Step-by-Step Calculation → Final Answer with SI Units*).
- **Marking-scheme feedback** — theoretical and written answers are checked for key terms and step marks rather than simple pass/fail grading.
- **Revised syllabus structure** — organized directly around the latest NEP/NCF textbooks across Classes 6–12, with built-in local fallbacks so core practice works even without an API key.

---

## Features

- **Socratic Tutor & Study Room**
  - Streaming, grade-appropriate explanations with **KaTeX/LaTeX** math rendering.
  - Photo upload support for textbook questions and handwritten notes.
  - Ends explanations with an interactive **Test Your Understanding** Socratic check where students submit their working for step-by-step evaluation.
  - Built-in text-to-speech read-aloud and custom notes context.

- **CBSE Test Mode & Board Exam Evaluator**
  - Generates custom multi-question mock papers across any combination of chapters with configurable question count, max marks, and difficulty.
  - Includes a live countdown timer, question palette, **Flag for Review** filtering, printable layouts, and saved test history (via `localStorage`).
  - Standalone **Answer Sheet Evaluator** for pasting any question and student response to receive mark breakdowns, keyword feedback, and model solutions.

- **NEP / NCF-SE Aligned Curriculum (Classes 6–12)**
  - Structured around the latest textbooks including **Ganita Prakash** (Mathematics), **Curiosity** (Science), **Exploring Society: India and Beyond** (Social Science), and **Poorvi** (English).
  - Fast **Global Search** (`/`) across chapters, concepts, and formulas.

- **Revision Notes, Visuals & Formula Bank**
  - **Short Notes** (quick revision cheat sheets) and **Long Notes** (in-depth chapter breakdowns) plus **Exam Prep** practice questions and visual chapter figures.
  - Dedicated **Formula Sheet & Identities Bank** with rendered LaTeX equations and one-click copy.

- **Light & Dark UI**
  - High-contrast light mode by default with a one-click toggle to dark mode in the header.

- **Graceful Local Fallback**
  - Built-in local generators and evaluators keep the tutor, test builder, and answer checker usable when `GEMINI_API_KEY` is not set or rate-limited.

---

## Tech Stack

- **Frontend:** React 19, TypeScript, Vite 6, Tailwind CSS v4, Lucide Icons, Motion, KaTeX (`react-markdown`, `remark-math`, `rehype-katex`), `canvas-confetti`
- **Backend:** Node.js, Express 4, `tsx`, `@google/genai` (Gemini API)
- **Persistence:** Browser `localStorage` for theme preference, custom notes, and test history

---

## Project Structure

```text
├── server.ts            # Express server + Gemini API routes + Vite middleware
├── index.html           # HTML entry point
├── metadata.json        # App metadata
├── .env.example         # Environment variable template
└── src/
    ├── App.tsx          # App shell & view routing
    ├── context/         # Theme context (light/dark)
    ├── components/      # Header, Home, Study Room, Test Mode, Exam Prep, Modals
    ├── data/            # NCERT/CBSE curriculum data, exam generator & fallbacks
    └── utils/           # Subject matching helpers
```

---

## Getting Started

### Prerequisites

- **Node.js** 18+ or **Bun** 1.0+
- A **Gemini API key** (optional — local fallback mode works without it, while live AI responses require it)

### 1. Install dependencies

Using **npm**:

```bash
npm install
```

Or using **Bun**:

```bash
bun install
```

### 2. Configure environment variables

Copy `.env.example` to `.env` and set your values:

```bash
cp .env.example .env
```

```env
GEMINI_API_KEY="MY_GEMINI_API_KEY"
APP_URL="http://localhost:3000"
```

### 3. Run the development server

Using **npm**:

```bash
npm run dev
```

Or using **Bun**:

```bash
bun run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` / `bun run dev` | Starts the Express + Vite development server on port `3000` |
| `npm run build` / `bun run build` | Builds the Vite frontend and bundles the server to `dist/server.cjs` |
| `npm run start` / `bun run start` | Runs the production server from `dist/server.cjs` |
| `npm run lint` / `bun run lint` | Runs TypeScript type-checking (`tsc --noEmit`) |
| `npm run clean` / `bun run clean` | Removes build output (`dist/`) |

---

## Production Build

```bash
npm run build
npm run start
```

Or with Bun:

```bash
bun run build
bun run start
```

---

## Contributions

Feedback, bug reports, and pull requests are welcome. Please run `npm run lint` and `npm run build` before submitting changes.
