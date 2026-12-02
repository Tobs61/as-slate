import { useEffect, useMemo, useState } from 'react';
import { ArrowRight, Shuffle } from 'lucide-react';
import { CoursePartBundle, McqQuestion } from '../types/syllabus';
import { McqAttemptState } from '../lib/srs';

interface McqQuizViewProps {
  coursePart: CoursePartBundle;
  mcqs: McqQuestion[];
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
  const [topicFilter, setTopicFilter] = useState<string>('all');
  const [missedOnly, setMissedOnly] = useState(false);
  const [shuffleSeed, setShuffleSeed] = useState(1);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);

  const query = searchQuery.trim().toLowerCase();

  const dotPointMap = useMemo(() => {
    const map = new Map<string, { code: string; title: string }>();
    for (const dp of coursePart.dotPoints) {
      map.set(dp.id, { code: dp.code, title: dp.syllabusTitle });
    }
    return map;
  }, [coursePart]);

  const scopedBase = useMemo(() => {
    return mcqs.filter((q) => {
      if (topicFilter !== 'all' && q.dotPointId !== topicFilter) {
        return false;
      }
      if (!query) return true;
      return (
        q.question.toLowerCase().includes(query) ||
        q.explanation.toLowerCase().includes(query) ||
        q.options.some((o) => o.toLowerCase().includes(query))
      );
    });
  }, [mcqs, topicFilter, query]);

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

  const activeQuestions = useMemo(() => {
    const list = missedOnly
      ? scopedBase.filter((q) => {
          const p = mcqProgress[q.id];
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

    // Put unanswered/missed questions first unless user manually filtered missedOnly
    if (!missedOnly) {
      arr.sort((a, b) => {
        const pa = mcqProgress[a.id];
        const pb = mcqProgress[b.id];
        const rankA = !pa ? 0 : !pa.lastAnsweredCorrectly ? 1 : 2;
        const rankB = !pb ? 0 : !pb.lastAnsweredCorrectly ? 1 : 2;
        return rankA - rankB;
      });
    }
    return arr;
  }, [scopedBase, missedOnly, shuffleSeed, mcqProgress]);

  const safeIndex =
    activeQuestions.length === 0
      ? 0
      : Math.min(currentIndex, activeQuestions.length - 1);
  const currentQ = activeQuestions[safeIndex];
  const currentDp = currentQ ? dotPointMap.get(currentQ.dotPointId) : undefined;

  useEffect(() => {
    setSelectedOption(null);
  }, [currentQ?.id, shuffleSeed, topicFilter, missedOnly]);

  const handleSelectOption = (idx: number) => {
    if (!currentQ || selectedOption !== null) return;
    setSelectedOption(idx);
    onRecordAttempt(currentQ.id, idx, idx === currentQ.correctIndex);
  };

  const handleNext = () => {
    if (activeQuestions.length === 0) return;
    setSelectedOption(null);
    setCurrentIndex((idx) => (idx + 1) % activeQuestions.length);
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isInput =
        target?.tagName === 'INPUT' ||
        target?.tagName === 'TEXTAREA' ||
        target?.tagName === 'SELECT' ||
        target?.isContentEditable;
      if (isInput || !currentQ) return;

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
      } else if (e.key === 'Enter' || e.key === 'ArrowRight') {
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

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-line pb-5">
        <div>
          <h1 className="font-display text-2xl font-semibold tracking-tight text-ink-strong">
            Quiz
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
          <select
            aria-label="Filter by topic"
            value={topicFilter}
            onChange={(e) => {
              setTopicFilter(e.target.value);
              setCurrentIndex(0);
            }}
            className="max-w-[230px] rounded-md border border-line bg-surface px-3 py-1.5 text-xs text-ink-primary focus:border-line-focus focus:outline-none"
          >
            <option value="all">All topics ({mcqs.length})</option>
            {coursePart.dotPoints.map((dp) => (
              <option key={dp.id} value={dp.id}>
                {dp.code} {dp.syllabusTitle}
              </option>
            ))}
          </select>

          {missedCount > 0 && (
            <button
              type="button"
              onClick={() => {
                setMissedOnly((m) => !m);
                setCurrentIndex(0);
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
            }}
            className="inline-flex items-center gap-1.5 rounded-md border border-line px-3 py-1.5 text-xs font-medium text-ink-secondary hover:bg-hover hover:text-ink-strong whitespace-nowrap shrink-0"
          >
            <Shuffle className="h-3.5 w-3.5" strokeWidth={1.75} />
            <span>Shuffle</span>
          </button>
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
              setTopicFilter('all');
              setCurrentIndex(0);
            }}
            className="mt-4 rounded-md border border-line px-3.5 py-1.5 text-xs font-medium text-ink-primary hover:bg-hover"
          >
            Show All Questions
          </button>
        </div>
      ) : (
        <div className="rounded-lg border border-line bg-surface p-6 sm:p-8">
          <div className="flex items-center justify-between gap-3 text-xs text-ink-subtle">
            <span className="truncate">
              {currentDp && (
                <>
                  <span className="font-mono tabular-nums text-ink-strong">
                    {currentDp.code}
                  </span>{' '}
                  · {currentDp.title}
                </>
              )}
            </span>
            <span className="font-mono tabular-nums shrink-0">
              {safeIndex + 1} / {activeQuestions.length}
            </span>
          </div>

          <div className="mt-5 space-y-5">
            <h2 className="font-display text-lg font-semibold leading-snug text-ink-strong sm:text-xl">
              {currentQ.question}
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
                      'border-emerald-600/60 bg-emerald-50/70 text-ink-strong dark:border-emerald-400/50 dark:bg-emerald-950/30';
                    badgeText = 'Correct';
                  } else if (isThisSelected) {
                    stateClasses =
                      'border-rose-600/60 bg-rose-50/70 text-ink-strong dark:border-rose-400/50 dark:bg-rose-950/30';
                    badgeText = 'Incorrect';
                  } else {
                    stateClasses =
                      'border-line-subtle bg-faint text-ink-muted opacity-75';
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
                      <span className="leading-relaxed">{opt}</span>
                    </span>
                    {badgeText && (
                      <span className="shrink-0 pt-0.5 font-mono text-xs font-medium text-ink-strong">
                        {badgeText}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            {isAnswered && (
              <div className="space-y-4 border-t border-line-subtle pt-5">
                <div className="rounded-lg bg-subtle px-4 py-3">
                  <div className="text-xs font-medium text-ink-strong">
                    {isCorrect
                      ? 'Correct'
                      : `Incorrect — Answer is ${OPTION_LETTERS[currentQ.correctIndex]}`}
                  </div>
                  <p className="mt-1 text-sm leading-relaxed text-ink-secondary">
                    {currentQ.explanation}
                  </p>
                </div>

                <div className="flex items-center justify-between gap-3">
                  {attemptedCount > 0 ? (
                    <button
                      type="button"
                      onClick={() => {
                        onResetQuiz(scopedBase.map((q) => q.id));
                        setCurrentIndex(0);
                        setMissedOnly(false);
                      }}
                      className="text-xs text-ink-muted hover:text-ink-strong"
                    >
                      Reset score
                    </button>
                  ) : (
                    <span />
                  )}

                  <button
                    type="button"
                    onClick={handleNext}
                    className="inline-flex items-center gap-1.5 rounded-md bg-accent px-4 py-2 text-xs font-medium text-accent-fg hover:bg-accent-hover"
                  >
                    <span>Next Question</span>
                    <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.75} />
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
