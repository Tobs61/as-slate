# Slate: Content, Architecture & Quality Standards

This document defines the standards used across **Slate** so every NSW HSC subject, topic, and dot point stays cleanly organised, accurate to NESA syllabi, and readable without unnecessary rigidity or UI bloat.

---

## 1. Non-Negotiable Syllabus Alignment & Navigation Contract

While the internal layout of each dot-point page is flexible, **where content sits in the syllabus must always be explicit and consistent**:

1. **Topic -> Sub-topic (Optional) -> Bullet Point Mapping**:
   - Every piece of study content must clearly belong to a **Topic** (`CoursePartId`), an optional **Sub-topic / Chapter** (`groups`), and a numbered **Syllabus Bullet Point** (`code` + `syllabusTitle`).
   - Navbars (the vertical sidebar pill bar + topic dropdown + chapter tree, and the Syllabus Overview directory) must stay strictly aligned with this hierarchy in chronological order (e.g., all Year 11 modules before Year 12 modules, Topic 1 -> Topic 4).
2. **Official NESA Curriculum Boundary**:
   - Use the official **NSW NESA Stage 6 Syllabus** as the strict boundary so no syllabus dot points are skipped, silently merged, or invented off-syllabus.
   - Break oversized syllabus bullets into sequential numbered dot points when needed so each article stays focused and easy to navigate.
3. **Canonical Subject Codes**:
   - `ma adv` = Mathematics Advanced
   - `ls` = Legal Studies
   - `bs` = Business Studies
   - `py` = Physics
   - `ec` = Enterprise Computing
   - `en` = EN
4. **Australian English & Zero Em Dashes**:
   - Use Australian English throughout (*analyse, organisation, customisation, standardise, labour, behaviour, maximisation*).
   - Never use em dashes (U+2014) anywhere in headings, prose, tables, or UI copy.

---

## 2. Flexible Page Content Standard

Inside the reading view (`DotPointArticle.tsx`), **there is no single forced content recipe**. Present each syllabus bullet point using whichever structure makes that specific concept clearest:

- **Prose Paragraphs**: Natural explanatory prose when narrative flow works better than fragmented bullets.
- **Structured Bullet Lists**: `"Term: Explanation"` bullets (prefixes before `:` auto-bold when `<= 52` chars) or plain bullets.
- **Numbered Step-by-Step Sequences**: Ideal for multi-step mathematical proofs, physics derivations, legal processes, or accounting procedures (`1. ...`, `2. ...`).
- **Callout Notes**: Subtle highlighted notes (`> ...`) for key exam traps, assumptions, or definitions.
- **Comparison Tables**: Clean markdown tables whenever contrasting two or more methods, laws, structures, or cases.
- **Formulas & Worked Examples**: Dedicated visual blocks for key equations (`[Formula]`) and worked calculations (`[Worked Example]`), separate from statutes and cases.
- **Visual Diagrams & Purposeful Dynamic Tools**: Inline SVG diagrams (`src/components/SyllabusDiagram.tsx`) or targeted interactive visualizers/inputs when they genuinely clarify a dynamic concept (such as graph transformations, wave parameters, normal distributions, or financial compounding). **Avoid UI bloat**: only add interactive widgets where interaction actually teaches something static text or SVG cannot.
- **Optional Metadata**: Fields such as `learnTo`, `nesaKeywords`, `comparisonTable`, `tensionAnalysis`, `legislationAndInstruments`, `cases`, `nonLegalResponses`, and `nesaFraming` are optional and should only be authored when genuinely useful for that syllabus item.

---

## 3. Markdown Content Format (`src/data/<subject-code>/yr<11|12>-<order>-<subject-code>-<topic>.md`)

Each topic file starts with YAML frontmatter mapping its Topic and optional Sub-topics:

```yaml
---
coursePart: "Year 11 · Functions (MA-F1)"
weighting: "Syllabus weighting or hours (optional)"
principalFocus: "1-2 sentence overview shown in Syllabus Overview."
groups:
  - id: "f1-algebraic"
    index: "01"
    title: "Algebraic Techniques (F1.1)"
---
```

Body sections map directly to Sub-topics (`# 01. Title {#group-id}`) and Syllabus Bullet Points (`## 1.1 Bullet Title {#dot-point-id}`):

- Summary text directly below `## ...` renders as the lead explanation.
- `### Notes` or `### Key Concepts` (with optional `#### Subheading` blocks) supports:
  - Plain prose paragraphs
  - `- Bullet item` or `- Term: Explanation`
  - `1. Numbered step`
  - `> Callout note`
  - `$$Display Math$$` and inline `\(Math\)`
- `### Comparison: Table Title` parses standard Markdown pipe tables (escape literal pipes inside cells as `\|`).
- `### Key Examples, Laws & Formulas` supports:
  - `- **[Formula] Name:** detail` (renders as formula reference block)
  - `- **[Worked Example] Title:** step-by-step detail` (renders as worked example block)
  - `- **[Commonwealth | NSW | International | Regulation | Framework | Comparative] Name:** detail`
- `### Cases & Evidence` supports `- **Citation / Experiment:** detail`.

---

## 4. Wiring Checklist for Adding a Subject or Topic

1. **Create Markdown File**: Add `src/data/<subject-code>/yr<11|12>-<order>-<subject-code>-<topic>.md` (using `bs`, `ls`, `py`, `ma-adv`, `ec`, `en`) in chronological syllabus order with aligned Topic/Sub-topic/Bullet Point structure.
2. **Update Types (`src/types/syllabus.ts`)**: Add any new `SubjectId` or `CoursePartId`.
3. **Register Bundle (`src/data/syllabusIndex.ts`)**: Import the `.md?raw` file and place its `CoursePartBundle` in exact chronological order inside `COURSE_PARTS`, including `Year 11 · ...` or `Year 12 · ...` in `shortLabel` and `coursePart`.
4. **Update Sidebar (`src/components/Sidebar.tsx`)**: Add the clean `Year 11 · ...` / `Year 12 · ...` topic label (without parenthetical codes like `(MA-F1)`) to `PART_DROPDOWN_LABELS` in matching chronological order.
5. **Update Meta Tags (`index.html`)**: Keep page description aligned with covered subjects.

---

## 5. UI & Workspace Rules

- **Theme**: **Slate** is dark-mode only (`:root` variables in `src/index.css`). Never add light mode toggles or `dark:` classes.
- **No Browser Dialogs**: Use `<Modal>` (`src/components/Modal.tsx`) for dialogs; never use `window.alert`, `window.confirm`, or `window.open`.
- **Clean Workspace**: Keep the workspace focused on notes without Sample Exam Questions, Short Answer tabs, MCQ quizzes, search clutter, keyboard shortcut buttons, or telemetry badges.
- **Initial State & Navigation**: Starts blank until a subject pill or Syllabus Overview item is selected; clicking an active subject pill unselects back to blank. Subject selection is a code-only pill bar (`BS`, `LS`, `PY`, `MA ADV`), Syllabus Overview is a single vertical-rectangle popup button in the top bar, and parenthetical syllabus codes appear only inside Syllabus Overview.

---

## 6. Verification Before Finishing

1. Run `compile_applet` and `lint_applet` (`tsc --noEmit`) with zero errors.
2. Run a Vite SSR + KaTeX audit verifying valid group/dot-point ordering, zero em dashes, and zero KaTeX syntax errors.
3. Restart the dev server (`restart_dev_server`) and confirm `http://localhost:3000/` returns `HTTP 200`.
