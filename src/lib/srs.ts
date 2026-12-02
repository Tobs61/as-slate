import {
  CoursePartBundle,
  DifficultyLevel,
  McqQuestion,
  RecallCard,
} from '../types/syllabus';

export type SrsRating = 'again' | 'hard' | 'good' | 'easy';

export interface SrsCardState {
  repetitions: number;
  intervalDays: number;
  easeFactor: number;
  dueAt: number;
  lastReviewedAt?: number;
  lapses: number;
}

export interface McqAttemptState {
  attempts: number;
  correct: number;
  lastSelectedIndex: number;
  lastAnsweredCorrectly: boolean;
}

const DAY_MS = 24 * 60 * 60 * 1000;

export const DEFAULT_SRS_STATE: SrsCardState = {
  repetitions: 0,
  intervalDays: 0,
  easeFactor: 2.5,
  dueAt: 0,
  lapses: 0,
};

export function calculateNextSrsState(
  prev: SrsCardState | undefined,
  rating: SrsRating,
  now: number = Date.now()
): SrsCardState {
  const current = prev ?? DEFAULT_SRS_STATE;

  if (rating === 'again') {
    return {
      repetitions: 0,
      intervalDays: 0,
      easeFactor: Math.max(1.3, Number((current.easeFactor - 0.2).toFixed(2))),
      dueAt: now,
      lastReviewedAt: now,
      lapses: current.lapses + 1,
    };
  }

  let intervalDays = 1;
  let easeFactor = current.easeFactor;

  if (rating === 'hard') {
    intervalDays =
      current.repetitions === 0
        ? 1
        : Math.max(1, Math.round(current.intervalDays * 1.2));
    easeFactor = Math.max(1.3, Number((current.easeFactor - 0.15).toFixed(2)));
  } else if (rating === 'good') {
    if (current.repetitions === 0) {
      intervalDays = 1;
    } else if (current.repetitions === 1) {
      intervalDays = 6;
    } else {
      intervalDays = Math.max(
        current.intervalDays + 1,
        Math.round(current.intervalDays * current.easeFactor)
      );
    }
  } else if (rating === 'easy') {
    if (current.repetitions === 0) {
      intervalDays = 4;
    } else if (current.repetitions === 1) {
      intervalDays = 10;
    } else {
      intervalDays = Math.max(
        current.intervalDays + 2,
        Math.round(current.intervalDays * current.easeFactor * 1.3)
      );
    }
    easeFactor = Math.min(3.0, Number((current.easeFactor + 0.15).toFixed(2)));
  }

  return {
    repetitions: current.repetitions + 1,
    intervalDays,
    easeFactor,
    dueAt: now + intervalDays * DAY_MS,
    lastReviewedAt: now,
    lapses: current.lapses,
  };
}

export function previewIntervalLabel(
  prev: SrsCardState | undefined,
  rating: SrsRating
): string {
  if (rating === 'again') return 'Now';
  const next = calculateNextSrsState(prev, rating, 0);
  if (next.intervalDays < 30) {
    return `${next.intervalDays}d`;
  }
  const months = Math.round(next.intervalDays / 30);
  return `${months}mo`;
}

function splitColonPoint(
  text: string
): { lead: string; body: string } | null {
  const colonIdx = text.indexOf(':');
  if (colonIdx <= 0 || colonIdx > 56) return null;
  const lead = text.slice(0, colonIdx).trim();
  const body = text.slice(colonIdx + 1).trim();
  const parensBalanced =
    (lead.match(/\(/g)?.length ?? 0) === (lead.match(/\)/g)?.length ?? 0);
  if (!parensBalanced || body.length === 0) return null;
  return { lead, body };
}

function cleanText(text: string): string {
  return text.replace(/\*([^*]+)\*/g, '$1');
}

function hashCode(str: string): number {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function deterministicShuffle<T>(items: T[], seedStr: string): T[] {
  const arr = [...items];
  let seed = hashCode(seedStr);
  for (let i = arr.length - 1; i > 0; i--) {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    const j = seed % (i + 1);
    const tmp = arr[i];
    arr[i] = arr[j];
    arr[j] = tmp;
  }
  return arr;
}

const ANALYTICAL_CONCEPT_PATTERN =
  /(distinguish|versus|\bvs\b|however|limitation|disadvantage|risk|conflict|tension|critique|challenge|trade-off|unlike|whereas)/i;

const HARD_MCQ_CALC_PATTERN =
  /(\$|\bcalculate\b|%|\bratio\b|\bunit cost\b|\bmargin\b|\bturnover\b|\bworking capital\b|\btax\b|\broe\b|\broi\b|\bltifr\b|\babsenteeism\b|\bdays\b|\bprofit\b|\bcost\b|\bprice\b)/i;

const HARD_MCQ_ANALYSIS_PATTERN =
  /\b(conflict|tension|trade-off|limitation|critic|critique|evaluat|assess|most effective|least likely|except|fail|paradox|threshold|onus|burden|coincide|causation|discretion|hedging|arbitration|sovereignty|enforceability|jus cogens|dualist|monist|constitutional|inadmissible|interdependence|economies of scale|disadvantage|risk|challenge)\b/i;

const HARD_MCQ_REASONING_PREFIX =
  /^(why (does|do|is|are|might|did|would)|how (can|does|do)|what happens when|under (s |section |article |chapter |r v ))/i;

const EASY_MCQ_PREFIX =
  /^(what is |what are |which (four|statute|act|nsw |uk |un |item|pair|entity|level|pillar|document|treaty|court|body|term|characteristic|example|offence is classified))/i;

const EASY_MCQ_PHRASE =
  /\b(defined as|refers to|primary aim|main purpose|classified as|stands for)\b/i;

export function classifyMcqDifficulty(q: McqQuestion): DifficultyLevel {
  if (q.difficulty) return q.difficulty;
  const text = q.question;
  if (
    (/\d/.test(text) && HARD_MCQ_CALC_PATTERN.test(text)) ||
    HARD_MCQ_ANALYSIS_PATTERN.test(text) ||
    HARD_MCQ_REASONING_PREFIX.test(text)
  ) {
    return 'hard';
  }
  if (EASY_MCQ_PREFIX.test(text) || EASY_MCQ_PHRASE.test(text)) {
    return 'easy';
  }
  return 'medium';
}

export function buildRecallCardsForPart(part: CoursePartBundle): RecallCard[] {
  const cards: RecallCard[] = [];

  for (const dp of part.dotPoints) {
    cards.push({
      id: `${part.id}::${dp.id}::summary`,
      dotPointId: dp.id,
      dotPointCode: dp.code,
      dotPointTitle: dp.syllabusTitle,
      groupId: dp.groupId,
      category: 'Concept',
      difficulty: 'easy',
      prompt: 'Core meaning',
      answer: cleanText(dp.summary),
      context: dp.groupTitle,
    });

    dp.keyConcepts.forEach((block, bIdx) => {
      block.points.forEach((rawPoint, pIdx) => {
        const point = cleanText(rawPoint);
        const split = splitColonPoint(point);
        const isEasyConcept =
          bIdx === 0 && !ANALYTICAL_CONCEPT_PATTERN.test(point);
        cards.push({
          id: `${part.id}::${dp.id}::kc-${bIdx}-${pIdx}`,
          dotPointId: dp.id,
          dotPointCode: dp.code,
          dotPointTitle: dp.syllabusTitle,
          groupId: dp.groupId,
          category: 'Concept',
          difficulty: isEasyConcept ? 'easy' : 'medium',
          prompt: split
            ? `Explain "${split.lead}"`
            : `${block.heading}: Key point`,
          answer: split ? split.body : point,
          context: block.heading,
        });
      });
    });

    dp.legislationAndInstruments.forEach((inst, iIdx) => {
      const prompt =
        inst.jurisdiction === 'Formula'
          ? `State the formula: ${inst.name}`
          : inst.jurisdiction === 'Worked Example'
            ? `Walk through: ${inst.name}`
            : `What does ${inst.name} establish?`;
      cards.push({
        id: `${part.id}::${dp.id}::inst-${iIdx}`,
        dotPointId: dp.id,
        dotPointCode: dp.code,
        dotPointTitle: dp.syllabusTitle,
        groupId: dp.groupId,
        category: 'Statute / Formula',
        difficulty: inst.jurisdiction === 'Worked Example' ? 'hard' : 'medium',
        prompt,
        answer: cleanText(inst.detail),
        context: inst.jurisdiction,
      });
    });

    dp.cases.forEach((c, cIdx) => {
      cards.push({
        id: `${part.id}::${dp.id}::case-${cIdx}`,
        dotPointId: dp.id,
        dotPointCode: dp.code,
        dotPointTitle: dp.syllabusTitle,
        groupId: dp.groupId,
        category: 'Case',
        difficulty: 'medium',
        prompt:
          part.subjectId === 'business-studies'
            ? `Case Study Evidence: ${c.citation}`
            : `Legal Principle: ${c.citation}`,
        answer: cleanText(c.principle),
        context: dp.syllabusTitle,
      });
    });

    if (dp.tensionAnalysis) {
      cards.push({
        id: `${part.id}::${dp.id}::tension`,
        dotPointId: dp.id,
        dotPointCode: dp.code,
        dotPointTitle: dp.syllabusTitle,
        groupId: dp.groupId,
        category: 'Exam Focus',
        difficulty: 'hard',
        prompt: part.tensionHeading,
        answer: cleanText(dp.tensionAnalysis),
        context: 'Core Tension',
      });
    }

    cards.push({
      id: `${part.id}::${dp.id}::judgement`,
      dotPointId: dp.id,
      dotPointCode: dp.code,
      dotPointTitle: dp.syllabusTitle,
      groupId: dp.groupId,
      category: 'Exam Focus',
      difficulty: 'hard',
      prompt: `Band 6 Takeaway (${dp.nesaFraming.directive})`,
      answer: cleanText(dp.nesaFraming.judgement),
      context: `NESA ${dp.nesaFraming.directive}`,
    });
  }

  return cards;
}

export function buildMcqBankForPart(part: CoursePartBundle): McqQuestion[] {
  const generated: McqQuestion[] = [];

  const casePool = Array.from(
    new Set(
      part.dotPoints.flatMap((dp) =>
        dp.cases.map((c) => c.citation).filter((s) => s.length <= 82)
      )
    )
  );

  const instPool = Array.from(
    new Set(
      part.dotPoints.flatMap((dp) =>
        dp.legislationAndInstruments
          .filter((i) => i.jurisdiction !== 'Worked Example' && i.name.length <= 76)
          .map((i) => i.name)
      )
    )
  );

  const termPool = Array.from(
    new Set(
      part.dotPoints.flatMap((dp) =>
        dp.keyConcepts.flatMap((b) =>
          b.points
            .map((p) => splitColonPoint(cleanText(p)))
            .filter(
              (s): s is { lead: string; body: string } =>
                s !== null &&
                s.lead.length >= 4 &&
                s.lead.length <= 44 &&
                !/^\d+\./.test(s.lead) &&
                s.body.length >= 24
            )
            .map((s) => s.lead)
        )
      )
    )
  );

  const pickDistractors = (
    pool: string[],
    answer: string,
    seed: string
  ): string[] | null => {
    const answerLower = answer.toLowerCase();
    const candidates = pool.filter(
      (item) =>
        item.toLowerCase() !== answerLower &&
        !item.toLowerCase().includes(answerLower.slice(0, 14)) &&
        !answerLower.includes(item.toLowerCase().slice(0, 14))
    );
    if (candidates.length < 3) return null;
    return deterministicShuffle(candidates, seed).slice(0, 3);
  };

  for (const dp of part.dotPoints) {
    // 1. Recall MCQs for key terms
    dp.keyConcepts.forEach((block, bIdx) => {
      block.points.forEach((rawPoint, pIdx) => {
        const clean = cleanText(rawPoint);
        const split = splitColonPoint(clean);
        if (
          !split ||
          split.lead.length < 4 ||
          split.lead.length > 44 ||
          /^\d+\./.test(split.lead) ||
          split.body.length < 24
        ) {
          return;
        }
        const seed = `${part.id}::${dp.id}::term::${bIdx}-${pIdx}`;
        const distractors = pickDistractors(termPool, split.lead, seed);
        if (!distractors) return;

        // Avoid giving away the answer inside the question stem or dot-point title
        const maskedBody = split.body.replace(
          new RegExp(split.lead.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'gi'),
          'this concept'
        );
        const titleLeaks = dp.syllabusTitle
          .toLowerCase()
          .includes(split.lead.toLowerCase());
        const scopeLabel = titleLeaks
          ? `${dp.code} (${dp.groupTitle})`
          : `"${dp.syllabusTitle}"`;

        const rawOptions = [split.lead, ...distractors];
        const shuffled = deterministicShuffle(rawOptions, seed + '::opt');
        const correctIndex = shuffled.indexOf(split.lead) as 0 | 1 | 2 | 3;

        generated.push({
          id: `${seed}::mcq`,
          dotPointId: dp.id,
          question: `Which term in ${scopeLabel} is described as: "${maskedBody}"`,
          options: shuffled as [string, string, string, string],
          correctIndex,
          explanation: `${dp.code} ${dp.syllabusTitle} — ${split.lead}: ${split.body}`,
          difficulty: 'easy',
        });
      });
    });

    // 2. Recall MCQs for statutes, instruments & formulas
    dp.legislationAndInstruments.forEach((inst, iIdx) => {
      if (inst.jurisdiction === 'Worked Example' || inst.name.length > 76) {
        return;
      }
      const seed = `${part.id}::${dp.id}::inst::${iIdx}`;
      const distractors = pickDistractors(instPool, inst.name, seed);
      if (!distractors) return;

      const rawOptions = [inst.name, ...distractors];
      const shuffled = deterministicShuffle(rawOptions, seed + '::opt');
      const correctIndex = shuffled.indexOf(inst.name) as 0 | 1 | 2 | 3;

      generated.push({
        id: `${seed}::mcq`,
        dotPointId: dp.id,
        question:
          inst.jurisdiction === 'Formula'
            ? `Which formula or benchmark matches: "${cleanText(inst.detail)}"`
            : `Which statute, instrument, or framework matches: "${cleanText(inst.detail)}"`,
        options: shuffled as [string, string, string, string],
        correctIndex,
        explanation: `${dp.code} ${dp.syllabusTitle} — ${inst.name} (${inst.jurisdiction}).`,
        difficulty: 'medium',
      });
    });

    // 3. Recall MCQs for cases / business case studies
    dp.cases.forEach((c, cIdx) => {
      if (c.citation.length > 82) return;
      const seed = `${part.id}::${dp.id}::case::${cIdx}`;
      const distractors = pickDistractors(casePool, c.citation, seed);
      if (!distractors) return;

      const rawOptions = [c.citation, ...distractors];
      const shuffled = deterministicShuffle(rawOptions, seed + '::opt');
      const correctIndex = shuffled.indexOf(c.citation) as 0 | 1 | 2 | 3;

      generated.push({
        id: `${seed}::mcq`,
        dotPointId: dp.id,
        question:
          part.subjectId === 'business-studies'
            ? `Which business case study demonstrates: "${cleanText(c.principle)}"`
            : `Which landmark case established: "${cleanText(c.principle)}"`,
        options: shuffled as [string, string, string, string],
        correctIndex,
        explanation: `${dp.code} ${dp.syllabusTitle} — ${c.citation}.`,
        difficulty: 'medium',
      });
    });
  }

  const handcrafted = part.mcqs.map((q) => ({
    ...q,
    difficulty: classifyMcqDifficulty(q),
  }));

  return [...handcrafted, ...generated];
}
