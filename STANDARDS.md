# Slate: Content, Architecture & Quality Standards

This document defines the exact standards used across **Slate** so any new NSW HSC subject or topic can be built to the same Band 6 depth, UI integration, and technical quality.

When asked to *"Look at STANDARDS.md and complete [SUBJECT] [TOPIC] to the same standard"*, follow every rule below without skipping steps.

---

## 1. Curriculum Scope & Pedagogical Standard

1. **Sole Source of Truth**: Use the official **NSW NESA Stage 6 Syllabus** for the requested subject and module/topic as the strict curriculum boundary.
2. **Zero Omissions or Merging**: Never skip, merge, or summarise away any syllabus heading, inquiry question, dot-point, or indented sub-point. Every syllabus item must appear in **exact sequential order**.
3. **Australian English**: Use Australian English throughout all notes, tables, scaffolds, flashcards, and MCQs (e.g. *analyse, organisation, customisation, standardise, labour, behaviour, maximisation*).
4. **NESA Key Word Framing**: Align explanations and exam prompts explicitly with NESA’s *Glossary of Key Words* (`Calculate`, `Describe`, `Distinguish`, `Outline`, `Identify`, `Investigate`, `Examine`, `Explain`, `Discuss`, `Analyse`, `Compare`, `Justify`, `Assess`, `Evaluate`).
5. **Evidence & Quantitative Rigour**:
   - **Business Studies / Quantitative Subjects**: Include exact formulas, worked numerical examples, and real-world Australian/global business case studies (e.g. Qantas, Woolworths, Coles, Bunnings, Apple, Afterpay, Atlassian, ACCC rulings, Fair Work cases).
   - **Legal Studies / Humanities**: Include exact NSW/Commonwealth legislation (with section numbers), international treaties/instruments, landmark cases with citations, media/NGO responses, and explicit legal tension analysis (e.g. community interests vs individual rights; state sovereignty vs universal rights).

---

## 2. How Topics Are Broken Up

### A. Chapters (`groups: SyllabusGroupMeta[]`)
Map the syllabus’s top-level numbered sections 1:1 to `groups`:
```ts
export const TOPIC_GROUPS: SyllabusGroupMeta[] = [
  { id: 'role', index: '01', title: 'Role of ...' },
  { id: 'influences', index: '02', title: 'Influences on ...' },
  // ...
];
```

### B. Dot-Points (`dotPoints: SyllabusDotPoint[]`)
- Target **18–40 dot-points** per full 25% HSC topic.
- Use sequential dot-point codes matching chapter order (`1.1`, `1.2`, ..., `2.1`, ..., or `1.2a` where the syllabus lists parallel named sub-topics).
- **Splitting Rule**: Never merge two distinct syllabus dot-points. Conversely, if a single syllabus bullet contains 5+ heavy sub-topics (e.g. *Financial ratios* covering liquidity, gearing, 3 profitability ratios, 2 efficiency ratios, and comparative analysis; or *Legal framework* covering contracts, NES, awards, EAs, WHS, workers comp, and EEO), split it cleanly into sequential dot-points so each article stays focused and scannable.
- **ID Convention**: Prefix every dot-point ID with a short topic slug (`ops-`, `mkt-`, `fin-`, `hr-`, `crime-`) in lowercase kebab-case, e.g. `fin-ratios-liquidity-gearing`.

---

## 3. Where Content Goes (`SyllabusDotPoint` Contract)

Every dot-point lives inside `src/data/<subject>/<topic>.md` and is parsed cleanly via `src/lib/markdownNotes.ts` into **Notes** (`DotPointArticle.tsx`) and the global **Syllabus Overview Popup**.

### Required Fields & Formatting Rules

| Field | Standard & Constraints | Where It Renders |
| :--- | :--- | :--- |
| `id`, `code`, `groupId`, `groupTitle` | Unique kebab-case ID, sequential `code`, matching `groupId`. | Sidebar navigation, Syllabus Overview popup, scroll anchors. |
| `syllabusTitle` | Exact (or clean sequential) NESA syllabus dot-point title. | Article `<h2>`, Sidebar item, Syllabus Overview popup. |
| `learnTo` | Matching syllabus "Learn to" / inquiry outcome. | Metadata / curriculum alignment. |
| `nesaKeywords` | 1–3 NESA verbs from `NesaDirective` in `src/types/syllabus.ts`. *(Add new official NESA verbs to `NesaDirective` if needed.)* | Curriculum alignment. |
| `summary` | **1 concise sentence (15–28 words)** stating the core Band 6 definition or thesis. | Top paragraph of Notes. |
| `keyConcepts` | **1–2 blocks** (`heading` + **3–6 single-line bullets**). Use `"Term: concise explanation"` formatting (see critical rule below). | Main Notes bullet lists. |
| `comparisonTable` *(optional)* | Include whenever a dot-point compares 2+ types, stages, methods, or structures (`title`, 3 `columns`, crisp `rows`). | Scannable comparison table inside Notes. |
| `tensionAnalysis` *(optional)* | 1 crisp sentence capturing the central trade-off, conflict, or tension. | Curriculum depth metadata. |
| `legislationAndInstruments` | Array of `{ name, jurisdiction, detail }`. Use exact `jurisdiction` values: `'Formula'`, `'Worked Example'`, `'Commonwealth'`, `'NSW'`, `'International'`, `'Regulation'`, `'Framework'`, `'Comparative'`. | *"Key Examples, Laws & Formulas"* table (`Formula` renders monospace). |
| `cases` | Array of `{ citation, principle }`. Use real, syllabus-relevant cases, experiments, problem archetypes, or business studies evidence. | *"Key Examples, Laws & Formulas"* table. |
| `nonLegalResponses` | Array of `{ actor, type, impact }` covering NGOs, regulators, media, unions, or stakeholders. | Curriculum completeness. |
| `nesaFraming` | `{ directive, judgement }`: 1-sentence Band 6 evaluative takeaway. | Curriculum alignment metadata. |

### Critical Bullet Formatting Rule (`"Term: body"`)
`DotPointArticle.tsx` bolds the prefix before `:` automatically for single-line bullets in `"Term: Explanation"` format (keep `Term` `<= 52` chars with balanced parentheses and keep `*italics*` restricted to statute/case titles such as `*Crimes Act 1900*`). Use `\(...\)` for inline KaTeX and `$$...$$` for display KaTeX math in `.md` files (single backslashes, no double-escaping needed).

---

## 4. Adding a New Subject or Topic (Wiring Checklist)

When adding a new module (e.g. `src/data/<subject>/<topic>.md`):

1. **Create Markdown File**: `src/data/<subject>/<topic>.md` with YAML frontmatter (`coursePart`, `weighting`, `principalFocus`, `themesAndChallenges`, `groups`) and structured Markdown sections (`# 01. Chapter {#id}`, `## 1.1 Title {#dp-id}`, `### Key Concepts`, etc.).
2. **Update Types (`src/types/syllabus.ts`)**:
   - Add new `SubjectId` if introducing a new subject (e.g. `'economics'`).
   - Add new `CoursePartId` slug (e.g. `'global-economy'`).
   - Extend `NesaDirective`, `LegalInstrument['jurisdiction']`, or `NonLegalResponse['type']` only if strictly needed.
3. **Register Bundle (`src/data/syllabusIndex.ts`)**:
   - Import the `.md?raw` file and spread `parseMarkdownTopic(raw)` into `COURSE_PARTS`.
   - If a new subject, add `{ id, label, defaultPartId }` to `SUBJECTS`.
   - Add the `CoursePartBundle` entry to `COURSE_PARTS` with subject-appropriate headings (`authorityTabLabel`, `instrumentsHeading`, `casesHeading`, `nonLegalHeading`, `tensionHeading`).
4. **Update Sidebar (`src/components/Sidebar.tsx`)**:
   - Add the new `CoursePartId` label (without parenthetical syllabus codes) to `PART_DROPDOWN_LABELS`.
   - Subject selection uses a code-only pill bar (`BS`, `LS`, `PY`, `MA ADV`) and Topic selection uses a `<select>` dropdown.
5. **Update Meta Tags (`index.html`)**:
   - Update `<meta name="description">` and `<meta property="og:description">` to reflect the newly supported subject/topic.

---

## 5. UI, Styling & Interaction Standards

- **App Name & Theme**: Always keep the brand name **Slate** and **dark-mode only** (`<html lang="en" class="dark">`, `:root` dark CSS variables in `src/index.css`). Never re-introduce light mode, theme toggles, or `dark:` utility variants.
- **No Browser Dialogs**: Never use `window.alert`, `window.confirm`, or `window.open`. Use the reusable `<Modal>` component (`src/components/Modal.tsx`) for the unified Syllabus Overview popup (accessible via the single icon button in the horizontal navbar) and keyboard shortcuts.
- **Canonical Subject Codes**: `ma adv` (Mathematics Advanced), `ls` (Legal Studies), `bs` (Business Studies), `py` (Physics), `ec` (Enterprise Computing), `en` (EN).
- **Sidebar**: Must remain toggleable on desktop (`desktopOpen` persisted to `localStorage`) and mobile (`mobileOpen` drawer), with Subject as a code-only pill bar and Topic as a dropdown.
- **Clean Notes Workspace**: Focused study notes experience without Sample Exam Questions, Short Answers tabs, MCQ quizzes, AI chatbots, or telemetry clutter. Inline SVG diagrams in `src/components/SyllabusDiagram.tsx` visually support key Physics and Mathematics Advanced dot points.

---

## 6. Mandatory Verification Before Finishing

Before reporting any new topic as complete, run and pass all of the following checks:

1. **Build & Type Check** (run in parallel):
   - `compile_applet` (Vite production build succeeds)
   - `lint_applet` (`tsc --noEmit` exits `0` with zero TypeScript errors)
2. **Data & KaTeX Integrity Audit** (via Vite SSR check):
   - Every dot-point has valid `id`, `groupId`, `keyConcepts`, and non-empty fields.
   - All KaTeX expressions (`\\(...\\)` and `$$...$$`) parse cleanly with zero errors and zero stray single `$` math delimiters.
3. **Live Server Check**:
   - Restart dev server (`restart_dev_server`) and verify `http://localhost:3000/` returns `HTTP 200`.
