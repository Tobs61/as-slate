import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  RotateCcw,
  Shuffle,
  XCircle,
} from 'lucide-react';
import {
  CoursePartBundle,
  DifficultyLevel,
  ResolvedMcqQuestion,
} from '../types/syllabus';
import { McqAttemptState } from '../lib/srs';
import { Modal } from './Modal';
import { TopicFilterDropdown } from './TopicFilterDropdown';
import { DIFFICULTY_META, DifficultyFilter } from './DifficultyFilter';
import { RichText } from './RichText';

interface McqQuizViewProps {
  coursePart: CoursePartBundle;
  mcqs: ResolvedMcqQuestion[];
  mcqProgress: Record<string, McqAttemptState>;
  searchQuery: string;
  onRecordAttempt: (
    mcqId: string,
    selectedIndex: number,
    isCorrect: boolean
  ) => void;
  onResetQuiz: (mcqIds: string[]) => void;
}

const OPTION_LETTERS = ['A', 'B', 'C', 'D'] as const;

export function McqQuizView({
  coursePart,
  mcqs,
  mcqProgress,
  searchQuery,
  onRecordAttempt,
  onResetQuiz,
}: McqQuizViewProps) {
  const [selectedTopicIds, setSelectedTopicIds] = useState<string[]>([]);
  const [selectedDifficulties, setSelectedDifficulties] = useState<
    DifficultyLevel[]
  >([]);
  const [missedOnly, setMissedOnly] = useState(false);
  const [shuffleSeed, setShuffleSeed] = useState(1);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [sessionAnswers, setSessionAnswers] = useState<Record<string, number>>(
    {}
  );
  const [resetModalOpen, setResetModalOpen] = useState(false);

  const query = searchQuery.trim().toLowerCase();

  // Keep a ref to latest mcqProgress so building a fresh session queue prioritizes
  // unanswered/missed questions WITHOUT re-sorting mid-question after each click.
  const progressRef = useRef(mcqProgress);
  progressRef.current = mcqProgress;

  const dotPointMap = useMemo(() => {
    const map = new Map<string, { code: string; title: string }>();
    for (const dp of coursePart.dotPoints) {
      map.set(dp.id, { code: dp.code, title: dp.syllabusTitle });
    }
    return map;
  }, [coursePart]);

  const countsByDotPoint = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const q of mcqs) {
      if (
        selectedDifficulties.length > 0 &&
        !selectedDifficulties.includes(q.difficulty)
      ) {
        continue;
      }
      counts[q.dotPointId] = (counts[q.dotPointId] ?? 0) + 1;
    }
    return counts;
  }, [mcqs, selectedDifficulties]);

  const totalTopicFilteredCount = useMemo(() => {
    return mcqs.filter(
      (q) =>
        selectedDifficulties.length === 0 ||
        selectedDifficulties.includes(q.difficulty)
    ).length;
  }, [mcqs, selectedDifficulties]);

  const mcqById = useMemo(() => {
    const map = new Map<string, ResolvedMcqQuestion>();
    for (const q of mcqs) {
      map.set(q.id, q);
    }
    return map;
  }, [mcqs]);

  const selectedTopicSet = useMemo(
    () => new Set(selectedTopicIds),
    [selectedTopicIds]
  );

  const topicAndSearchBase = useMemo(() => {
    return mcqs.filter((q) => {
      if (selectedTopicSet.size > 0 && !selectedTopicSet.has(q.dotPointId)) {
        return false;
      }
      if (!query) return true;
      return (
        q.question.toLowerCase().includes(query) ||
        q.explanation.toLowerCase().includes(query) ||
        q.options.some((o) => o.toLowerCase().includes(query))
      );
    });
  }, [mcqs, selectedTopicSet, query]);

  const countsByDifficulty = useMemo(() => {
    const counts: Record<DifficultyLevel, number> = {
      easy: 0,
      medium: 0,
      hard: 0,
    };
    for (const q of topicAndSearchBase) {
      counts[q.difficulty] += 1;
    }
    return counts;
  }, [topicAndSearchBase]);

  const selectedDifficultySet = useMemo(
    () => new Set(selectedDifficulties),
    [selectedDifficulties]
  );

  const scopedBase = useMemo(() => {
    if (selectedDifficultySet.size === 0) return topicAndSearchBase;
    return topicAndSearchBase.filter((q) =>
      selectedDifficultySet.has(q.difficulty)
    );
  }, [topicAndSearchBase, selectedDifficultySet]);

  const missedCount = useMemo(
    () =>
      scopedBase.filter((q) => {
        const p = mcqProgress[q.id];
        return p && !p.lastAnsweredCorrectly;
      }).length,
    [scopedBase, mcqProgress]
  );

  const attemptedCount = useMemo(
    () => scopedBase.filter((q) => Boolean(mcqProgress[q.id])).length,
    [scopedBase, mcqProgress]
  );

  const correctCount = useMemo(
    () =>
      scopedBase.filter((q) => mcqProgress[q.id]?.lastAnsweredCorrectly).length,
    [scopedBase, mcqProgress]
  );

  const sessionOrderIds = useMemo(() => {
    const progress = progressRef.current;
    const list = missedOnly
      ? scopedBase.filter((q) => {
          const p = progress[q.id];
          return p && !p.lastAnsweredCorrectly;
        })
      : scopedBase;

    const arr = [...list];
    let seed = shuffleSeed * 2654435761;
    for (let i = arr.length - 1; i > 0; i--) {
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
      const j = seed % (i + 1);
      const tmp = arr[i];
      arr[i] = arr[j];
      arr[j] = tmp;
    }

    if (!missedOnly) {
      arr.sort((a, b) => {
        const pa = progress[a.id];
        const pb = progress[b.id];
        const rankA = !pa ? 0 : !pa.lastAnsweredCorrectly ? 1 : 2;
        const rankB = !pb ? 0 : !pb.lastAnsweredCorrectly ? 1 : 2;
        return rankA - rankB;
      });
    }

    return arr.map((q) => q.id);
  }, [scopedBase, missedOnly, shuffleSeed]);

  const activeQuestions = useMemo(
    () =>
      sessionOrderIds
        .map((id) => mcqById.get(id))
        .filter((q): q is ResolvedMcqQuestion => Boolean(q)),
    [sessionOrderIds, mcqById]
  );

  useEffect(() => {
    setSelectedTopicIds([]);
    setSelectedDifficulties([]);
    setMissedOnly(false);
    setCurrentIndex(0);
    setSessionAnswers({});
  }, [coursePart.id]);

  const safeIndex =
    activeQuestions.length === 0
      ? 0
      : Math.min(currentIndex, activeQuestions.length - 1);
  const currentQ = activeQuestions[safeIndex];
  const currentDp = currentQ ? dotPointMap.get(currentQ.dotPointId) : undefined;
  const selectedOption =
    currentQ && sessionAnswers[currentQ.id] !== undefined
      ? sessionAnswers[currentQ.id]
      : null;

  const handleSelectOption = (idx: number) => {
    if (!currentQ || selectedOption !== null) return;
    setSessionAnswers((prev) => ({ ...prev, [currentQ.id]: idx }));
    onRecordAttempt(currentQ.id, idx, idx === currentQ.correctIndex);
  };

  const handlePrev = () => {
    if (activeQuestions.length === 0 || safeIndex <= 0) return;
    setCurrentIndex(safeIndex - 1);
  };

  const handleNext = () => {
    if (activeQuestions.length === 0 || safeIndex >= activeQuestions.length - 1)
      return;
    setCurrentIndex(safeIndex + 1);
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isInput =
        target?.tagName === 'INPUT' ||
        target?.tagName === 'TEXTAREA' ||
        target?.tagName === 'SELECT' ||
        target?.isContentEditable;
      if (isInput || !currentQ || resetModalOpen) return;

      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        handlePrev();
        return;
      }

      if (e.key === 'ArrowRight') {
        e.preventDefault();
        handleNext();
        return;
      }

      if (selectedOption === null) {
        const map: Record<string, number> = {
          '1': 0,
          '2': 1,
          '3': 2,
          '4': 3,
          a: 0,
          b: 1,
          c: 2,
          d: 3,
        };
        const mapped = map[e.key.toLowerCase()];
        if (mapped !== undefined) {
          e.preventDefault();
          handleSelectOption(mapped);
        }
      } else if (e.key === 'Enter') {
        e.preventDefault();
        handleNext();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  const isAnswered = selectedOption !== null;
  const isCorrect =
    currentQ !== undefined && selectedOption === currentQ.correctIndex;
  const accuracyPct =
    attemptedCount === 0 ? 0 : Math.round((correctCount / attemptedCount) * 100);
  const progressPct =
    activeQuestions.length === 0
      ? 0
      : Math.round(((safeIndex + 1) / activeQuestions.length) * 100);

  return (
    <div className="space-y-6">
      <div className="space-y-4 border-b border-line pb-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="font-display text-2xl font-semibold tracking-tight text-ink-strong">
              MCQs
            </h1>
            <p className="mt-1 text-sm text-ink-subtle">
              <span className="font-mono tabular-nums text-ink-strong">
                {scopedBase.length}
              </span>{' '}
              questions ·{' '}
              <span className="font-mono tabular-nums">{attemptedCount}</span>{' '}
              answered
              {attemptedCount > 0 && (
                <>
                  {' '}
                  ·{' '}
                  <span className="font-mono tabular-nums">{accuracyPct}%</span>{' '}
                  accuracy
                </>
              )}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <TopicFilterDropdown
              coursePart={coursePart}
              selectedIds={selectedTopicIds}
              countsByDotPoint={countsByDotPoint}
              totalCount={totalTopicFilteredCount}
              onChange={(nextIds) => {
                setSelectedTopicIds(nextIds);
                setCurrentIndex(0);
                setSessionAnswers({});
              }}
            />

            {missedCount > 0 && (
              <button
                type="button"
                onClick={() => {
                  setMissedOnly((m) => !m);
                  setCurrentIndex(0);
                  setSessionAnswers({});
                }}
                aria-pressed={missedOnly}
                className={`rounded-md border px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  missedOnly
                    ? 'border-accent bg-accent text-accent-fg'
                    : 'border-line bg-surface text-ink-secondary hover:bg-hover hover:text-ink-strong'
                }`}
              >
                Missed ({missedCount})
              </button>
            )}

            <button
              type="button"
              onClick={() => {
                setShuffleSeed((s) => s + 1);
                setCurrentIndex(0);
                setSessionAnswers({});
              }}
              className="inline-flex items-center gap-1.5 rounded-md border border-line px-3 py-1.5 text-xs font-medium text-ink-secondary hover:bg-hover hover:text-ink-strong whitespace-nowrap shrink-0"
            >
              <Shuffle className="h-3.5 w-3.5" strokeWidth={1.75} />
              <span>Shuffle</span>
            </button>

            {attemptedCount > 0 && (
              <button
                type="button"
                onClick={() => setResetModalOpen(true)}
                aria-label="Reset MCQ score"
                className="inline-flex items-center gap-1.5 rounded-md border border-line px-3 py-1.5 text-xs font-medium text-ink-muted hover:bg-hover hover:text-ink-strong whitespace-nowrap shrink-0"
              >
                <RotateCcw className="h-3.5 w-3.5" strokeWidth={1.75} />
                <span>Reset</span>
              </button>
            )}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2">
          <DifficultyFilter
            selectedDifficulties={selectedDifficulties}
            countsByDifficulty={countsByDifficulty}
            onChange={(next) => {
              setSelectedDifficulties(next);
              setCurrentIndex(0);
              setSessionAnswers({});
            }}
          />
        </div>
      </div>

      {!currentQ ? (
        <div className="rounded-lg border border-line bg-surface p-8 text-center">
          <p className="text-sm font-medium text-ink-strong">
            No questions match this filter.
          </p>
          <button
            type="button"
            onClick={() => {
              setMissedOnly(false);
              setSelectedTopicIds([]);
              setSelectedDifficulties([]);
              setCurrentIndex(0);
            }}
            className="mt-4 rounded-md border border-line px-3.5 py-1.5 text-xs font-medium text-ink-primary hover:bg-hover"
          >
            Show All Questions
          </button>
        </div>
      ) : (
        <div className="overflow-hidden rounded-lg border border-line bg-surface">
          <div className="h-1 w-full bg-subtle">
            <div
              className="h-full bg-ink-strong transition-all duration-200"
              style={{ width: `${progressPct}%` }}
            />
          </div>

          <div className="p-6 sm:p-8">
            <div className="flex items-center justify-between gap-3 text-xs text-ink-subtle">
              <span className="truncate">
                {currentDp && (
                  <>
                    <span className="font-mono tabular-nums text-ink-strong">
                      {currentDp.code}
                    </span>{' '}
                    · <RichText text={currentDp.title} />
                  </>
                )}
              </span>
              <div className="flex items-center gap-2 shrink-0">
                <span
                  className={`rounded border px-1.5 py-0.5 font-mono text-[10px] font-medium ${
                    DIFFICULTY_META[currentQ.difficulty].badgeClass
                  }`}
                >
                  {DIFFICULTY_META[currentQ.difficulty].label}
                </span>
                <span className="font-mono tabular-nums">
                  {safeIndex + 1} / {activeQuestions.length}
                </span>
              </div>
            </div>

            <div className="mt-5 space-y-5">
              <h2 className="font-display text-lg font-semibold leading-snug text-ink-strong sm:text-xl">
                <RichText text={currentQ.question} />
              </h2>

              <div className="space-y-2.5">
                {currentQ.options.map((opt, idx) => {
                  const isThisSelected = selectedOption === idx;
                  const isThisCorrect = idx === currentQ.correctIndex;

                  let stateClasses =
                    'border-line bg-surface text-ink-primary hover:bg-hover';
                  let badgeText = '';

                  if (isAnswered) {
                    if (isThisCorrect) {
                      stateClasses =
                        'border-emerald-400/60 bg-emerald-950/40 text-ink-strong';
                      badgeText = 'Correct answer';
                    } else if (isThisSelected) {
                      stateClasses =
                        'border-rose-400/60 bg-rose-950/40 text-ink-strong';
                      badgeText = 'Your pick';
                    } else {
                      stateClasses =
                        'border-line-subtle bg-faint text-ink-muted opacity-65';
                    }
                  }

                  return (
                    <button
                      key={idx}
                      type="button"
                      disabled={isAnswered}
                      onClick={() => handleSelectOption(idx)}
                      className={`flex w-full items-start justify-between gap-4 rounded-lg border px-4 py-3 text-left text-sm transition-colors ${stateClasses}`}
                    >
                      <span className="flex items-start gap-3">
                        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded border border-line-strong font-mono text-[11px] font-medium text-ink-strong">
                          {OPTION_LETTERS[idx]}
                        </span>
                        <span className="leading-relaxed">
                          <RichText text={opt} />
                        </span>
                      </span>
                      {badgeText && (
                        <span
                          className={`shrink-0 pt-0.5 font-mono text-xs font-medium ${
                            isThisCorrect ? 'text-emerald-300' : 'text-rose-300'
                          }`}
                        >
                          {badgeText}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>

              {isAnswered && (
                <div
                  className={`rounded-lg border px-4 py-3.5 ${
                    isCorrect
                      ? 'border-emerald-400/40 bg-emerald-950/25'
                      : 'border-rose-400/40 bg-rose-950/25'
                  }`}
                >
                  <div className="flex items-center gap-2 text-sm font-semibold text-ink-strong">
                    {isCorrect ? (
                      <CheckCircle2
                        className="h-4 w-4 shrink-0 text-emerald-400"
                        strokeWidth={2}
                      />
                    ) : (
                      <XCircle
                        className="h-4 w-4 shrink-0 text-rose-400"
                        strokeWidth={2}
                      />
                    )}
                    <span>
                      {isCorrect
                        ? 'Right! Correct answer'
                        : `Wrong — Correct answer is ${OPTION_LETTERS[currentQ.correctIndex]}`}
                    </span>
                  </div>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-secondary">
                    <RichText text={currentQ.explanation} />
                  </p>
                </div>
              )}

              <div className="flex items-center justify-between gap-3 border-t border-line-subtle pt-4">
                <button
                  type="button"
                  onClick={handlePrev}
                  disabled={safeIndex <= 0}
                  className="inline-flex items-center gap-1.5 rounded-md border border-line px-3.5 py-2 text-xs font-medium text-ink-secondary transition-colors hover:bg-hover hover:text-ink-strong disabled:pointer-events-none disabled:opacity-40"
                >
                  <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.75} />
                  <span>Previous</span>
                </button>

                <span className="hidden font-mono text-[11px] text-ink-faint sm:inline">
                  {isAnswered ? 'Enter / → for next' : 'Keys A–D or 1–4'}
                </span>

                <button
                  type="button"
                  onClick={handleNext}
                  disabled={safeIndex >= activeQuestions.length - 1}
                  className={`inline-flex items-center gap-1.5 rounded-md px-4 py-2 text-xs font-medium transition-colors disabled:pointer-events-none disabled:opacity-40 ${
                    isAnswered
                      ? 'bg-accent text-accent-fg hover:bg-accent-hover'
                      : 'border border-line text-ink-secondary hover:bg-hover hover:text-ink-strong'
                  }`}
                >
                  <span>Next Question</span>
                  <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.75} />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <Modal
        open={resetModalOpen}
        onClose={() => setResetModalOpen(false)}
        subtitle={coursePart.shortLabel}
        title="Reset MCQ progress?"
        maxWidthClass="max-w-sm"
      >
        <div className="space-y-4">
          <p className="text-sm leading-relaxed text-ink-secondary">
            This clears your answered history and accuracy score for the{' '}
            <span className="font-mono text-ink-strong">{scopedBase.length}</span>{' '}
            questions currently in scope.
          </p>
          <div className="flex items-center justify-end gap-2.5">
            <button
              type="button"
              onClick={() => setResetModalOpen(false)}
              className="rounded-md border border-line px-3.5 py-1.5 text-xs font-medium text-ink-secondary hover:bg-hover hover:text-ink-strong"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={() => {
                onResetQuiz(scopedBase.map((q) => q.id));
                setCurrentIndex(0);
                setMissedOnly(false);
                setSessionAnswers({});
                setResetModalOpen(false);
              }}
              className="rounded-md bg-rose-600 px-3.5 py-1.5 text-xs font-medium text-white hover:bg-rose-500"
            >
              Reset Score
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
