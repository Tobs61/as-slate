import {
  CoursePartBundle,
  DifficultyLevel,
  McqQuestion,
  RecallCard,
  ResolvedMcqQuestion,
  SyllabusDotPoint,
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

function classifyKeyConceptDifficulty(
  dp: SyllabusDotPoint,
  bIdx: number,
  pIdx: number,
  point: string
): DifficultyLevel {
  const hasAnalyticalSignal =
    /\b(trade-off|tension|conflict|limitation|risk|criticism|disadvantage|challenge|ineffective|weakness|versus|vs\.)\b/i.test(
      point
    );
  if (
    hasAnalyticalSignal ||
    (['Assess', 'Evaluate', 'Analyse', 'Justify'].includes(
      dp.nesaFraming.directive
    ) &&
      bIdx >= 1 &&
      pIdx >= 2)
  ) {
    return 'hard';
  }
  if (bIdx === 0 && pIdx < 2 && point.length < 155) {
    return 'easy';
  }
  return 'medium';
}

function classifyHandcraftedMcqDifficulty(
  mcq: McqQuestion,
  dp?: SyllabusDotPoint
): DifficultyLevel {
  if (mcq.difficulty) return mcq.difficulty;

  const q = mcq.question;

  const isQuantCalc =
    (/\$\d|\b(calculate|determine|velocity|acceleration|max(?:imum)? height|time of flight|horizontal range|centripetal|torque|orbital period|orbital speed|escape velocity|potential energy|kinetic energy|gravitational force|field strength|unit cost|total profit|current ratio|debt[- ]to[- ]equity|gross profit|net profit|return on equity|expense ratio|turnover|working capital|break[- ]even|ROI)\b/i.test(
      q
    ) &&
      /\d/.test(q)) ||
    /^\s*(A|An)\s+.*\b(incurs|sells|earns|generates|reports|records|has|launched|projected|orbits|travels|rotates|drops)\b.*\d/i.test(
      q
    );

  if (isQuantCalc) {
    return 'hard';
  }

  const isEvaluativeOrSynthesis =
    /\b(conflict|trade[- ]off|main long[- ]term risk|discourage|why does|why is|why are|distinguish|contrast|tension|except|least likely|most likely consequence|inconsistent|limitation|weakness|critic|fails to|cannot)\b/i.test(
      q
    ) ||
    (/^how (can|does|do)\b/i.test(q) &&
      dp !== undefined &&
      ['Evaluate', 'Assess', 'Analyse', 'Justify'].includes(
        dp.nesaFraming.directive
      ));

  if (isEvaluativeOrSynthesis) {
    return 'hard';
  }

  const hasCaseOrStatutoryRef =
    /\bv\b|\b\(\d{4}\)\b|\bs\s+\d+|\bdiv\s+\d+|\bsection\s+\d+/i.test(q);
  const isDirectRecall =
    /^(what is|what are|which four|which characteristic|which term|which financial objective|which objective|which level of|which landmark|which uk statute|which statute|which act|when does|what does ["“])/i.test(
      q
    );

  if (isDirectRecall && !hasCaseOrStatutoryRef && q.length <= 135) {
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
      prompt: 'Explain the core meaning',
      answer: cleanText(dp.summary),
      context: dp.groupTitle,
    });

    dp.keyConcepts.forEach((block, bIdx) => {
      block.points.forEach((rawPoint, pIdx) => {
        const point = cleanText(rawPoint);
        const split = splitColonPoint(point);
        cards.push({
          id: `${part.id}::${dp.id}::kc-${bIdx}-${pIdx}`,
          dotPointId: dp.id,
          dotPointCode: dp.code,
          dotPointTitle: dp.syllabusTitle,
          groupId: dp.groupId,
          category: 'Concept',
          difficulty: classifyKeyConceptDifficulty(dp, bIdx, pIdx, point),
          prompt: split
            ? `Explain "${split.lead}"`
            : `Key point: ${block.heading}`,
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
      const difficulty: DifficultyLevel =
        inst.jurisdiction === 'Worked Example'
          ? 'hard'
          : inst.detail.length > 155
            ? 'hard'
            : 'medium';
      cards.push({
        id: `${part.id}::${dp.id}::inst-${iIdx}`,
        dotPointId: dp.id,
        dotPointCode: dp.code,
        dotPointTitle: dp.syllabusTitle,
        groupId: dp.groupId,
        category: 'Statute / Formula',
        difficulty,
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
        difficulty: c.principle.length > 145 ? 'hard' : 'medium',
        prompt:
          part.subjectId === 'business-studies'
            ? `Case Study Evidence: ${c.citation}`
            : part.subjectId === 'physics'
              ? `Physical Context / Mission: ${c.citation}`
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

export function buildMcqBankForPart(
  part: CoursePartBundle
): ResolvedMcqQuestion[] {
  const generated: ResolvedMcqQuestion[] = [];
  const dpMap = new Map(part.dotPoints.map((dp) => [dp.id, dp]));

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
          difficulty:
            bIdx === 0 && split.body.length < 115 ? 'easy' : 'medium',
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
        difficulty: inst.jurisdiction === 'Formula' ? 'hard' : 'medium',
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
            : part.subjectId === 'physics'
              ? `Which physical system, experiment, or mission demonstrates: "${cleanText(c.principle)}"`
              : `Which landmark case established: "${cleanText(c.principle)}"`,
        options: shuffled as [string, string, string, string],
        correctIndex,
        explanation: `${dp.code} ${dp.syllabusTitle} — ${c.citation}.`,
        difficulty: 'hard',
      });
    });
  }

  const handcrafted: ResolvedMcqQuestion[] = part.mcqs.map((mcq) => ({
    ...mcq,
    difficulty: classifyHandcraftedMcqDifficulty(mcq, dpMap.get(mcq.dotPointId)),
  }));

  return [...handcrafted, ...generated];
}
