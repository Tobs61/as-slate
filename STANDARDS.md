# Slate — Content, Architecture & Quality Standards

This document defines the exact standards used across **Slate** so any new NSW HSC subject or topic can be built to the same Band 6 depth, UI integration, flashcard/MCQ density, and technical quality.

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

Every dot-point lives inside `src/data/<topic>Notes.ts` and feeds **four surfaces simultaneously**: Notes (`DotPointArticle.tsx`), Practice Modals, Active Recall Flashcards (`srs.ts`), and Auto-Generated MCQs (`srs.ts`).

### Required Fields & Formatting Rules

| Field | Standard & Constraints | Where It Renders |
| :--- | :--- | :--- |
| `id`, `code`, `groupId`, `groupTitle` | Unique kebab-case ID, sequential `code`, matching `groupId`. | Sidebar navigation, scroll anchors, Quiz/Flashcard badges. |
| `syllabusTitle` | Exact (or clean sequential) NESA syllabus dot-point title. | Article `<h2>`, Sidebar item, Topic filter dropdown. |
| `learnTo` | Matching syllabus "Learn to" / inquiry outcome. | Metadata / curriculum alignment. |
| `nesaKeywords` | 1–3 NESA verbs from `NesaDirective` in `src/types/syllabus.ts`. *(Add new official NESA verbs to `NesaDirective` if needed.)* | Exam framing & directive alignment. |
| `summary` | **1 concise sentence (15–28 words)** stating the core Band 6 definition or thesis. | Top paragraph of Notes + `"Core meaning:"` Flashcard. |
| `keyConcepts` | **1–2 blocks** (`heading` + **3–6 single-line bullets**). Use `"Term: concise explanation"` formatting (see critical rule below). | Main Notes bullet lists + auto Flashcards + auto Term MCQs. |
| `comparisonTable` *(optional)* | Include whenever a dot-point compares 2+ types, stages, methods, or structures (`title`, 3 `columns`, crisp `rows`). | Scannable comparison table inside Notes. |
| `tensionAnalysis` *(optional)* | 1 crisp sentence capturing the central trade-off, conflict, or tension. | **Sample Exam Question Modal** + `"Core Tension"` Flashcard. |
| `legislationAndInstruments` | Array of `{ name, jurisdiction, detail }`. Keep `name.length <= 76`. Use exact `jurisdiction` values: `'Formula'`, `'Worked Example'`, `'Commonwealth'`, `'NSW'`, `'International'`, `'Regulation'`, `'Framework'`, `'Comparative'`. | *"Key Examples, Laws & Formulas"* table (`Formula` renders monospace) + Flashcards + auto Statute/Formula MCQs *(except `'Worked Example'`, which generates Flashcards only)*. |
| `cases` | Array of `{ citation, principle }`. Keep `citation.length <= 82`. Use real, syllabus-relevant cases or business studies evidence. | *"Key Examples, Laws & Formulas"* table + Case Flashcards + auto Case MCQs. |
| `nonLegalResponses` | Array of `{ actor, type, impact }` covering NGOs, regulators, media, unions, or stakeholders. | Curriculum completeness & exam depth. *(Note: `DotPointArticle` does not render `nonLegalResponses`, so never write MCQs that rely solely on `nonLegalResponses`.)* |
| `nesaFraming` | `{ directive, judgement }` — 1-sentence Band 6 evaluative takeaway. | **Sample Exam Question Modal** (`Takeaway`) + `"Band 6 Takeaway"` Flashcard. |
| `examPractice` | `{ directive, question, marks, scaffold: string[] }` — authentic HSC question with mark value and 2–4 step Band 6 scaffold. | **Sample Exam Question Modal** (`Sample Exam Question (Xm)`). |

### Critical Bullet Formatting Rule (`"Term: body"`)
`DotPointArticle.tsx` bolds the prefix before `:` and `src/lib/srs.ts` automatically extracts both **Concept Flashcards** and **Term Recall MCQs** from bullets matching:
- Single line in `"Term: Explanation"` format (no multi-line paragraphs).
- `Term` length before `:` is **4–44 characters** (never above 52, never starting with `1.`, `2.`, etc., and with balanced parentheses).
- `Explanation` after `:` is **at least 24 characters**.
- Avoid repeating the exact `Term` word inside `Explanation`, and keep `*italics*` restricted to statute/case titles (`*Crimes Act 1900*`).

---

## 4. What Is a Flashcard vs What Is an MCQ

### A. Flashcards (`buildRecallCardsForPart` in `src/lib/srs.ts`)
Flashcards are **100% auto-generated** from `SyllabusDotPoint` data (do not hand-write separate flashcard files). Each well-formed dot-point produces ~8–12 SM-2 spaced-repetition cards:
- `Core meaning` (`summary`)
- `Concept` (`keyConcepts` bullets)
- `Statute / Formula` (`legislationAndInstruments` — formulas ask *"State the formula:"*, worked examples ask *"Walk through:"*, statutes ask *"What does X establish?"*)
- `Case` (`cases` — business evidence or legal principle)
- `Exam Focus` (`tensionAnalysis` + `nesaFraming.judgement`)

### B. MCQs (`src/data/<topic>Mcqs.ts` + Auto-Generated Bank)
The Quiz combines **handcrafted MCQs** (`<TOPIC>_MCQS`) with **auto-generated recall MCQs** (`buildMcqBankForPart`):
1. **Handcrafted Volume**: Write **2–4+ handcrafted MCQs per dot-point** (typically **50–80+ handcrafted MCQs** per module, combining with auto-generated MCQs for **200–350 total MCQs** per topic).
2. **ID & Linking Contract**:
   - Unique ID format: `<prefix>-mcq-1`, `<prefix>-mcq-2`, ...
   - `dotPointId` **must exactly match** a `SyllabusDotPoint.id` in that module (`0` orphan MCQs).
   - `options`: Exactly **4** plausible choices (`[string, string, string, string]`), balanced `correctIndex` (`0 | 1 | 2 | 3`) varied across questions.
   - `explanation`: 1–2 concise sentences explaining *why* the answer is right (and showing full step-by-step arithmetic for calculations).
3. **Question Design Mix**:
   - **Conceptual Application & Scenarios**: Realistic business/legal scenarios rather than pure word-matching.
   - **Numerical Calculations** *(Business Studies / Economics / Quantitative topics)*: Test every syllabus formula (e.g. Unit Cost, Market Share %, Marketing ROI %, Cost-Plus Price, COGS, Gross/Net Profit, Current Ratio, Debt-to-Equity, ROE, Expense Ratio, AR Turnover & Debtor Days, Net Working Capital, Company Tax, FX conversions, Staff Turnover %, Absenteeism %, LTIFR).
   - **Distinctions & Contrasts**: Frequently confused syllabus pairs (e.g. *liquidity vs solvency*, *mediation vs arbitration*, *rights issue vs placement*, *summary vs unfair dismissal*, *dualist vs monist*).
   - **Case & Statute Application**: Applying real authorities (*ACCC v Coles*, *Qantas v TWU*, *Mabo*, *Toonen*, *Dietrich*, *LEPRA*, *Fair Work Act*).
4. **Strict Answerability Rule (Zero Unwritten Trivia)**:
   - **Every handcrafted MCQ must be 100% answerable solely from the rendered Notes of its matching `dotPointId`** (`summary`, `keyConcepts`, `comparisonTable`, `legislationAndInstruments`, or `cases`).
   - Never test a statute section number, year, acronym, percentage, or case holding in an MCQ unless that exact detail is explicitly written inside the corresponding dot-point’s rendered notes.

---

## 5. Adding a New Subject or Topic (Wiring Checklist)

When adding a new module (e.g. `src/data/<topic>Notes.ts` and `src/data/<topic>Mcqs.ts`):

1. **Create Notes File**: `src/data/<topic>Notes.ts` exporting `<TOPIC>_OVERVIEW`, `<TOPIC>_GROUPS`, and `<TOPIC>_DOT_POINTS`.
2. **Create MCQ File**: `src/data/<topic>Mcqs.ts` exporting `<TOPIC>_MCQS: McqQuestion[]`.
3. **Update Types (`src/types/syllabus.ts`)**:
   - Add new `SubjectId` if introducing a new subject (e.g. `'economics'`).
   - Add new `CoursePartId` slug (e.g. `'global-economy'`).
   - Extend `NesaDirective`, `LegalInstrument['jurisdiction']`, or `NonLegalResponse['type']` only if strictly needed.
4. **Register Bundle (`src/data/syllabusIndex.ts`)**:
   - Import `<TOPIC>_*` and `<TOPIC>_MCQS`.
   - If a new subject, add `{ id, label, defaultPartId }` to `SUBJECTS`.
   - Add the `CoursePartBundle` entry to `COURSE_PARTS` with subject-appropriate headings (`authorityTabLabel`, `instrumentsHeading`, `casesHeading`, `nonLegalHeading`, `tensionHeading`).
5. **Update Sidebar (`src/components/Sidebar.tsx`)**:
   - Add the new `CoursePartId` label to `PART_DROPDOWN_LABELS`.
   - Both Subject and Topic selectors in the sidebar are `<select>` dropdowns—do not revert them to horizontal tabs.
6. **Update Meta Tags (`index.html`)**:
   - Update `<meta name="description">` and `<meta property="og:description">` to reflect the newly supported subject/topic.

---

## 6. UI, Styling & Interaction Standards

- **App Name & Theme**: Always keep the brand name **Slate** and **dark-mode only** (`<html lang="en" class="dark">`, `:root` dark CSS variables in `src/index.css`). Never re-introduce light mode, theme toggles, or `dark:` utility variants.
- **No Browser Dialogs**: Never use `window.alert`, `window.confirm`, or `window.open`. Use the reusable `<Modal>` component (`src/components/Modal.tsx`) for confirmations, practice scaffolds, and overviews.
- **Sidebar**: Must remain toggleable on desktop (`desktopOpen` persisted to `localStorage`) and mobile (`mobileOpen` drawer), with Subject and Topic as dropdowns.
- **Flashcards & Quiz Filtering**: Both views use `<TopicFilterDropdown>` (`src/components/TopicFilterDropdown.tsx`) supporting multi-select dot-points and whole-chapter selection.
- **Quiz Feedback & Navigation**: `McqQuizView.tsx` must freeze question order per session (never re-sorting mid-question upon answering), show immediate Right/Wrong feedback + explanation before moving on, and support **Previous** and **Next Question** navigation preserving selected answers.
- **Clean Workspace**: No AI chatbots, analytics/telemetry logs, "mark reviewed" clutter, or export buttons.

---

## 7. Mandatory Verification Before Finishing

Before reporting any new topic as complete, run and pass all of the following checks:

1. **Build & Type Check** (run in parallel):
   - `compile_applet` (Vite production build succeeds)
   - `lint_applet` (`tsc --noEmit` exits `0` with zero TypeScript errors)
2. **Data & Syllabus Integrity Audit** (via `npx tsx -e` script):
   - `0` orphan MCQs (`mcq.dotPointId` matches a valid `dotPoint.id`).
   - `100%` unique MCQ IDs across the module.
   - All `legislationAndInstruments[].name` `<= 76` chars and `cases[].citation` `<= 82` chars where auto-MCQs apply.
   - Verify every handcrafted MCQ’s key statutes, years, sections, acronyms, and core facts appear in its dot-point’s rendered notes.
3. **Live Server Check**:
   - Restart dev server (`restart_dev_server`) and verify `http://localhost:3000/` returns `HTTP 200`.
