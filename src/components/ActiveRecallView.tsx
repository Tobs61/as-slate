import { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, Pencil, RotateCcw } from 'lucide-react';
import {
  CoursePartBundle,
  DifficultyLevel,
  RecallCard,
} from '../types/syllabus';
import {
  SrsCardState,
  SrsRating,
  previewIntervalLabel,
} from '../lib/srs';
import { Modal } from './Modal';
import { TopicFilterDropdown } from './TopicFilterDropdown';
import { DIFFICULTY_META, DifficultyFilter } from './DifficultyFilter';
import { RichText } from './RichText';

interface ActiveRecallViewProps {
  coursePart: CoursePartBundle;
  cards: RecallCard[];
  srsMap: Record<string, SrsCardState>;
  searchQuery: string;
  onRateCard: (cardId: string, rating: SrsRating) => void;
  onResetSrs: (cardIds: string[]) => void;
}

export function ActiveRecallView({
  coursePart,
  cards,
  srsMap,
  searchQuery,
  onRateCard,
  onResetSrs,
}: ActiveRecallViewProps) {
  const [selectedTopicIds, setSelectedTopicIds] = useState<string[]>([]);
  const [selectedDifficulties, setSelectedDifficulties] = useState<
    DifficultyLevel[]
  >([]);
  const [practiceAhead, setPracticeAhead] = useState(false);
  const [cramIndex, setCramIndex] = useState(0);
  const [historyIds, setHistoryIds] = useState<string[]>([]);
  const [historyPos, setHistoryPos] = useState<number | null>(null);
  const [queueBump, setQueueBump] = useState<Record<string, number>>({});
  const [bumpSeq, setBumpSeq] = useState(1);
  const [typedResponses, setTypedResponses] = useState<Record<string, string>>(
    {}
  );
  const [revealedMap, setRevealedMap] = useState<Record<string, boolean>>({});
  const [resetModalOpen, setResetModalOpen] = useState(false);

  const now = Date.now();
  const query = searchQuery.trim().toLowerCase();

  useEffect(() => {
    setSelectedTopicIds([]);
    setSelectedDifficulties([]);
    setPracticeAhead(false);
    setCramIndex(0);
    setHistoryIds([]);
    setHistoryPos(null);
    setQueueBump({});
  }, [coursePart.id]);

  const countsByDotPoint = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const c of cards) {
      if (
        selectedDifficulties.length > 0 &&
        !selectedDifficulties.includes(c.difficulty)
      ) {
        continue;
      }
      counts[c.dotPointId] = (counts[c.dotPointId] ?? 0) + 1;
    }
    return counts;
  }, [cards, selectedDifficulties]);

  const selectedTopicSet = useMemo(
    () => new Set(selectedTopicIds),
    [selectedTopicIds]
  );

  const topicAndSearchCards = useMemo(() => {
    return cards.filter((c) => {
      if (selectedTopicSet.size > 0 && !selectedTopicSet.has(c.dotPointId)) {
        return false;
      }
      if (!query) return true;
      return (
        c.prompt.toLowerCase().includes(query) ||
        c.answer.toLowerCase().includes(query) ||
        c.dotPointTitle.toLowerCase().includes(query)
      );
    });
  }, [cards, selectedTopicSet, query]);

  const countsByDifficulty = useMemo(() => {
    const counts: Record<DifficultyLevel, number> = {
      easy: 0,
      medium: 0,
      hard: 0,
    };
    for (const c of topicAndSearchCards) {
      counts[c.difficulty] += 1;
    }
    return counts;
  }, [topicAndSearchCards]);

  const selectedDifficultySet = useMemo(
    () => new Set(selectedDifficulties),
    [selectedDifficulties]
  );

  const scopedCards = useMemo(() => {
    if (selectedDifficultySet.size === 0) return topicAndSearchCards;
    return topicAndSearchCards.filter((c) =>
      selectedDifficultySet.has(c.difficulty)
    );
  }, [topicAndSearchCards, selectedDifficultySet]);

  const cardById = useMemo(() => {
    const map = new Map<string, RecallCard>();
    for (const c of scopedCards) {
      map.set(c.id, c);
    }
    return map;
  }, [scopedCards]);

  const reviewedCount = useMemo(
    () => scopedCards.filter((c) => Boolean(srsMap[c.id])).length,
    [scopedCards, srsMap]
  );

  const dueQueue = useMemo(() => {
    const dueList = scopedCards.filter((c) => {
      const st = srsMap[c.id];
      return !st || st.dueAt <= now;
    });
    return [...dueList].sort(
      (a, b) => (queueBump[a.id] ?? 0) - (queueBump[b.id] ?? 0)
    );
  }, [scopedCards, srsMap, now, queueBump]);

  const safeCramIndex =
    scopedCards.length === 0
      ? 0
      : Math.min(cramIndex, scopedCards.length - 1);

  const activeCard = useMemo(() => {
    if (practiceAhead) {
      return scopedCards[safeCramIndex];
    }
    if (historyPos !== null) {
      const id = historyIds[historyPos];
      if (id) {
        return cardById.get(id) ?? dueQueue[0];
      }
    }
    return dueQueue[0];
  }, [practiceAhead, scopedCards, safeCramIndex, historyPos, historyIds, cardById, dueQueue]);

  const activeState = activeCard ? srsMap[activeCard.id] : undefined;
  const isRevealed = activeCard ? Boolean(revealedMap[activeCard.id]) : false;
  const typedText = activeCard ? (typedResponses[activeCard.id] ?? '') : '';

  const canGoPrev = practiceAhead
    ? safeCramIndex > 0
    : historyPos !== null
      ? historyPos > 0
      : historyIds.length > 0;

  const canGoNext = practiceAhead
    ? safeCramIndex < scopedCards.length - 1
    : historyPos !== null
      ? historyPos < historyIds.length - 1 || dueQueue.length > 0
      : dueQueue.length > 1;

  const resetNavigation = () => {
    setHistoryIds([]);
    setHistoryPos(null);
    setCramIndex(0);
    setQueueBump({});
  };

  const pushHistory = (cardId: string) => {
    setHistoryIds((prev) =>
      prev[prev.length - 1] === cardId ? prev : [...prev, cardId]
    );
  };

  const handlePrev = () => {
    if (!canGoPrev) return;
    if (practiceAhead) {
      setCramIndex(Math.max(0, safeCramIndex - 1));
      return;
    }
    if (historyPos !== null) {
      if (historyPos > 0) setHistoryPos(historyPos - 1);
    } else if (historyIds.length > 0) {
      setHistoryPos(historyIds.length - 1);
    }
  };

  const handleNext = () => {
    if (!canGoNext) return;
    if (practiceAhead) {
      setCramIndex(Math.min(scopedCards.length - 1, safeCramIndex + 1));
      return;
    }
    if (historyPos !== null) {
      if (historyPos < historyIds.length - 1) {
        setHistoryPos(historyPos + 1);
      } else {
        setHistoryPos(null);
      }
      return;
    }
    if (dueQueue[0]) {
      const currentId = dueQueue[0].id;
      pushHistory(currentId);
      setQueueBump((prev) => ({ ...prev, [currentId]: bumpSeq }));
      setBumpSeq((n) => n + 1);
    }
  };

  const handleRate = (rating: SrsRating) => {
    if (!activeCard) return;
    onRateCard(activeCard.id, rating);

    if (rating === 'again') {
      setQueueBump((prev) => ({ ...prev, [activeCard.id]: bumpSeq }));
      setBumpSeq((n) => n + 1);
    }

    if (practiceAhead) {
      if (safeCramIndex < scopedCards.length - 1) {
        setCramIndex(safeCramIndex + 1);
      }
      return;
    }

    if (historyPos !== null) {
      if (historyPos < historyIds.length - 1) {
        setHistoryPos(historyPos + 1);
      } else {
        setHistoryPos(null);
      }
    } else {
      pushHistory(activeCard.id);
    }
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isInput =
        target?.tagName === 'INPUT' ||
        target?.tagName === 'TEXTAREA' ||
        target?.tagName === 'SELECT' ||
        target?.isContentEditable;
      if (isInput || !activeCard || resetModalOpen) return;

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

      if (!isRevealed && (e.key === ' ' || e.key === 'Enter')) {
        e.preventDefault();
        setRevealedMap((prev) => ({ ...prev, [activeCard.id]: true }));
        return;
      }

      if (isRevealed) {
        if (e.key === '1') {
          e.preventDefault();
          handleRate('again');
        } else if (e.key === '2') {
          e.preventDefault();
          handleRate('hard');
        } else if (e.key === '3') {
          e.preventDefault();
          handleRate('good');
        } else if (e.key === '4') {
          e.preventDefault();
          handleRate('easy');
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  const ratingButtons: {
    rating: SrsRating;
    label: string;
    primary?: boolean;
  }[] = [
    { rating: 'again', label: 'Again' },
    { rating: 'hard', label: 'Hard' },
    { rating: 'good', label: 'Good', primary: true },
    { rating: 'easy', label: 'Easy' },
  ];

  const totalTopicFilteredCount = useMemo(() => {
    return cards.filter(
      (c) =>
        selectedDifficulties.length === 0 ||
        selectedDifficulties.includes(c.difficulty)
    ).length;
  }, [cards, selectedDifficulties]);

  return (
    <div className="space-y-6">
      <div className="space-y-4 border-b border-line pb-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="font-display text-2xl font-semibold tracking-tight text-ink-strong">
              Short Answers
            </h1>
            <p className="mt-1 text-sm text-ink-subtle">
              <span className="font-mono tabular-nums text-ink-strong">
                {dueQueue.length}
              </span>{' '}
              due now out of{' '}
              <span className="font-mono tabular-nums">
                {scopedCards.length}
              </span>{' '}
              questions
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
                setPracticeAhead(false);
                resetNavigation();
              }}
            />

            {reviewedCount > 0 && (
              <button
                type="button"
                onClick={() => setResetModalOpen(true)}
                aria-label="Reset short answers schedule"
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
              setPracticeAhead(false);
              resetNavigation();
            }}
          />
        </div>
      </div>

      {!activeCard ? (
        <div className="rounded-lg border border-line bg-surface p-8 text-center">
          {scopedCards.length === 0 ? (
            <>
              <h2 className="font-display text-xl font-semibold text-ink-strong">
                No questions match this filter
              </h2>
              <p className="mt-2 text-sm text-ink-secondary">
                Try selecting additional topics or difficulty levels.
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setSelectedTopicIds([]);
                    setSelectedDifficulties([]);
                    resetNavigation();
                  }}
                  className="rounded-md border border-line px-4 py-2 text-xs font-medium text-ink-secondary hover:bg-hover hover:text-ink-strong"
                >
                  Clear Filters
                </button>
              </div>
            </>
          ) : (
            <>
              <h2 className="font-display text-xl font-semibold text-ink-strong">
                You&rsquo;re all caught up
              </h2>
              <p className="mt-2 text-sm text-ink-secondary">
                Questions will reappear automatically when it&rsquo;s time to
                review them again.
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setPracticeAhead(true);
                    setCramIndex(0);
                  }}
                  className="rounded-md bg-accent px-4 py-2 text-xs font-medium text-accent-fg hover:bg-accent-hover"
                >
                  Practice All Questions ({scopedCards.length})
                </button>
                {historyIds.length > 0 && (
                  <button
                    type="button"
                    onClick={handlePrev}
                    className="rounded-md border border-line px-4 py-2 text-xs font-medium text-ink-secondary hover:bg-hover hover:text-ink-strong"
                  >
                    Review Previous
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setResetModalOpen(true)}
                  className="rounded-md border border-line px-4 py-2 text-xs font-medium text-ink-secondary hover:bg-hover hover:text-ink-strong"
                >
                  Reset Schedule
                </button>
              </div>
            </>
          )}
        </div>
      ) : (
        <div className="rounded-lg border border-line bg-surface p-6 sm:p-8">
          <div className="flex items-center justify-between gap-3 text-xs text-ink-subtle">
            <span className="truncate">
              <span className="font-mono tabular-nums text-ink-strong">
                {activeCard.dotPointCode}
              </span>{' '}
              · {activeCard.category} · <RichText text={activeCard.dotPointTitle} />
            </span>
            <div className="flex items-center gap-2 shrink-0">
              <span
                className={`rounded border px-1.5 py-0.5 font-mono text-[10px] font-medium ${
                  DIFFICULTY_META[activeCard.difficulty].badgeClass
                }`}
              >
                {DIFFICULTY_META[activeCard.difficulty].label}
              </span>
              <span className="font-mono tabular-nums">
                {practiceAhead
                  ? `${safeCramIndex + 1} / ${scopedCards.length}`
                  : historyPos !== null
                    ? `History ${historyPos + 1} / ${historyIds.length}`
                    : `${dueQueue.length} left`}
              </span>
            </div>
          </div>

          <div className="pt-6 pb-2">
            <h2 className="font-display text-xl font-semibold leading-snug text-ink-strong sm:text-2xl">
              <RichText text={activeCard.prompt} />
            </h2>

            {!isRevealed ? (
              <div className="mt-6 space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <label
                      htmlFor="short-answer-input"
                      className="font-mono text-[11px] uppercase tracking-wider text-ink-subtle"
                    >
                      Your Response
                    </label>
                    <span className="hidden font-mono text-[11px] text-ink-faint sm:inline">
                      ⌘/Ctrl + Enter to compare
                    </span>
                  </div>
                  <textarea
                    id="short-answer-input"
                    rows={4}
                    value={typedText}
                    onChange={(e) =>
                      setTypedResponses((prev) => ({
                        ...prev,
                        [activeCard.id]: e.target.value,
                      }))
                    }
                    onKeyDown={(e) => {
                      if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') {
                        e.preventDefault();
                        setRevealedMap((prev) => ({
                          ...prev,
                          [activeCard.id]: true,
                        }));
                      } else if (e.key === 'Escape') {
                        e.currentTarget.blur();
                      }
                    }}
                    placeholder="Type your own response here, then compare it against the sample answer..."
                    className="w-full resize-y rounded-lg border border-line bg-subtle px-3.5 py-2.5 text-sm leading-relaxed text-ink-primary placeholder:text-ink-faint focus:border-line-focus focus:bg-surface focus:outline-none"
                  />
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() =>
                      setRevealedMap((prev) => ({
                        ...prev,
                        [activeCard.id]: true,
                      }))
                    }
                    className="rounded-md bg-accent px-5 py-2.5 text-sm font-medium text-accent-fg transition-colors hover:bg-accent-hover"
                  >
                    {typedText.trim().length > 0
                      ? 'Compare with Sample Answer'
                      : 'Show Sample Answer'}
                  </button>
                </div>
              </div>
            ) : (
              <div className="mt-6 space-y-6 border-t border-line-subtle pt-6">
                {typedText.trim().length > 0 ? (
                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="flex flex-col rounded-lg border border-line bg-subtle p-4">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-[11px] uppercase tracking-wider text-ink-subtle">
                          Your Response
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            setRevealedMap((prev) => ({
                              ...prev,
                              [activeCard.id]: false,
                            }))
                          }
                          className="inline-flex items-center gap-1 rounded px-1.5 py-0.5 text-[11px] font-medium text-ink-muted hover:bg-hover hover:text-ink-strong"
                        >
                          <Pencil className="h-3 w-3" strokeWidth={1.75} />
                          <span>Edit</span>
                        </button>
                      </div>
                      <p className="mt-2.5 whitespace-pre-wrap text-sm leading-relaxed text-ink-primary">
                        {typedText}
                      </p>
                    </div>

                    <div className="flex flex-col rounded-lg border border-line-strong bg-faint p-4">
                      <span className="font-mono text-[11px] uppercase tracking-wider text-ink-subtle">
                        Sample Answer
                      </span>
                      <p className="mt-2.5 text-sm leading-relaxed text-ink-primary">
                        <RichText text={activeCard.answer} />
                      </p>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[11px] uppercase tracking-wider text-ink-subtle">
                        Sample Answer
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          setRevealedMap((prev) => ({
                            ...prev,
                            [activeCard.id]: false,
                          }))
                        }
                        className="inline-flex items-center gap-1 rounded px-2 py-0.5 text-[11px] font-medium text-ink-muted hover:bg-hover hover:text-ink-strong"
                      >
                        <Pencil className="h-3 w-3" strokeWidth={1.75} />
                        <span>Write a response</span>
                      </button>
                    </div>
                    <p className="max-w-[68ch] text-base leading-relaxed text-ink-primary">
                      <RichText text={activeCard.answer} />
                    </p>
                  </div>
                )}

                <div className="space-y-2 pt-1">
                  <div className="font-mono text-[11px] uppercase tracking-wider text-ink-faint">
                    Self-assess to schedule review
                  </div>
                  <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                    {ratingButtons.map((btn) => (
                      <button
                        key={btn.rating}
                        type="button"
                        onClick={() => handleRate(btn.rating)}
                        className={`flex items-center justify-between rounded-md border px-3.5 py-2.5 text-xs font-medium transition-colors ${
                          btn.primary
                            ? 'border-accent bg-accent text-accent-fg hover:bg-accent-hover'
                            : 'border-line bg-surface text-ink-primary hover:bg-hover'
                        }`}
                      >
                        <span>{btn.label}</span>
                        <span className="font-mono tabular-nums opacity-75">
                          {previewIntervalLabel(activeState, btn.rating)}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            <div className="mt-6 flex items-center justify-between gap-3 border-t border-line-subtle pt-4">
              <button
                type="button"
                onClick={handlePrev}
                disabled={!canGoPrev}
                className="inline-flex items-center gap-1.5 rounded-md border border-line px-3.5 py-2 text-xs font-medium text-ink-secondary transition-colors hover:bg-hover hover:text-ink-strong disabled:pointer-events-none disabled:opacity-40"
              >
                <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.75} />
                <span>Previous</span>
              </button>

              <span className="hidden font-mono text-[11px] text-ink-faint sm:inline">
                {isRevealed ? 'Keys 1–4 to rate · ← / →' : '← / → to navigate'}
              </span>

              <button
                type="button"
                onClick={handleNext}
                disabled={!canGoNext}
                className="inline-flex items-center gap-1.5 rounded-md border border-line px-4 py-2 text-xs font-medium text-ink-secondary transition-colors hover:bg-hover hover:text-ink-strong disabled:pointer-events-none disabled:opacity-40"
              >
                <span>Next Question</span>
                <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.75} />
              </button>
            </div>
          </div>
        </div>
      )}

      <Modal
        open={resetModalOpen}
        onClose={() => setResetModalOpen(false)}
        subtitle={coursePart.shortLabel}
        title="Reset short answers schedule?"
        maxWidthClass="max-w-sm"
      >
        <div className="space-y-4">
          <p className="text-sm leading-relaxed text-ink-secondary">
            This resets spaced-repetition intervals so all{' '}
            <span className="font-mono text-ink-strong">
              {scopedCards.length}
            </span>{' '}
            questions in scope become due immediately.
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
                onResetSrs(scopedCards.map((c) => c.id));
                setPracticeAhead(false);
                resetNavigation();
                setRevealedMap({});
                setResetModalOpen(false);
              }}
              className="rounded-md bg-rose-600 px-3.5 py-1.5 text-xs font-medium text-white hover:bg-rose-500"
            >
              Reset Schedule
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
