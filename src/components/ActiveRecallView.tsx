import { useEffect, useMemo, useRef, useState } from 'react';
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
import { DifficultyBadge, DifficultyFilter } from './DifficultyFilter';
import { Modal } from './Modal';
import { TopicFilterDropdown } from './TopicFilterDropdown';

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
  const [sessionVersion, setSessionVersion] = useState(1);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [typedResponses, setTypedResponses] = useState<Record<string, string>>(
    {}
  );
  const [revealedMap, setRevealedMap] = useState<Record<string, boolean>>({});
  const [editingMap, setEditingMap] = useState<Record<string, boolean>>({});
  const [sessionRatings, setSessionRatings] = useState<
    Record<string, SrsRating>
  >({});
  const [resetModalOpen, setResetModalOpen] = useState(false);

  const now = Date.now();
  const query = searchQuery.trim().toLowerCase();

  // Snapshot srsMap when building a session queue so rating a card keeps it
  // in place for backward/forward review during the current pass.
  const srsRef = useRef(srsMap);
  srsRef.current = srsMap;

  useEffect(() => {
    setSelectedTopicIds([]);
    setPracticeAhead(false);
    setCurrentIndex(0);
    setRevealedMap({});
    setEditingMap({});
    setSessionRatings({});
    setSessionVersion((v) => v + 1);
  }, [coursePart.id]);

  const cardById = useMemo(() => {
    const map = new Map<string, RecallCard>();
    for (const c of cards) {
      map.set(c.id, c);
    }
    return map;
  }, [cards]);

  const selectedDifficultySet = useMemo(
    () => new Set(selectedDifficulties),
    [selectedDifficulties]
  );

  const countsByDotPoint = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const c of cards) {
      if (
        selectedDifficultySet.size > 0 &&
        !selectedDifficultySet.has(c.difficulty)
      ) {
        continue;
      }
      counts[c.dotPointId] = (counts[c.dotPointId] ?? 0) + 1;
    }
    return counts;
  }, [cards, selectedDifficultySet]);

  const totalTopicFilteredCount = useMemo(() => {
    if (selectedDifficultySet.size === 0) return cards.length;
    return cards.filter((c) => selectedDifficultySet.has(c.difficulty)).length;
  }, [cards, selectedDifficultySet]);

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

  const difficultyCounts = useMemo(() => {
    const counts: Record<DifficultyLevel, number> = {
      easy: 0,
      medium: 0,
      hard: 0,
    };
    for (const c of topicAndSearchCards) {
      counts[c.difficulty]++;
    }
    return counts;
  }, [topicAndSearchCards]);

  const scopedCards = useMemo(() => {
    if (selectedDifficultySet.size === 0) return topicAndSearchCards;
    return topicAndSearchCards.filter((c) =>
      selectedDifficultySet.has(c.difficulty)
    );
  }, [topicAndSearchCards, selectedDifficultySet]);

  const reviewedCount = useMemo(
    () => scopedCards.filter((c) => Boolean(srsMap[c.id])).length,
    [scopedCards, srsMap]
  );

  const dueNowCount = useMemo(
    () =>
      scopedCards.filter((c) => {
        const st = srsMap[c.id];
        return !st || st.dueAt <= now;
      }).length,
    [scopedCards, srsMap, now]
  );

  const sessionOrderIds = useMemo(() => {
    const snapshot = srsRef.current;
    const snapshotNow = Date.now();
    const list = practiceAhead
      ? scopedCards
      : scopedCards.filter((c) => {
          const st = snapshot[c.id];
          return !st || st.dueAt <= snapshotNow;
        });
    return list.map((c) => c.id);
    // sessionVersion intentionally forces a fresh due queue when starting a new pass
  }, [scopedCards, practiceAhead, sessionVersion]);

  const activeCards = useMemo(
    () =>
      sessionOrderIds
        .map((id) => cardById.get(id))
        .filter((c): c is RecallCard => Boolean(c)),
    [sessionOrderIds, cardById]
  );

  const safeIndex =
    activeCards.length === 0
      ? 0
      : Math.min(currentIndex, activeCards.length - 1);
  const activeCard = activeCards[safeIndex];
  const activeState = activeCard ? srsMap[activeCard.id] : undefined;
  const isRevealed = activeCard ? Boolean(revealedMap[activeCard.id]) : false;
  const isEditing = activeCard ? Boolean(editingMap[activeCard.id]) : false;
  const currentTyped = activeCard ? (typedResponses[activeCard.id] ?? '') : '';
  const currentSessionRating = activeCard
    ? sessionRatings[activeCard.id]
    : undefined;

  const allSessionRated =
    activeCards.length > 0 &&
    activeCards.every((c) => sessionRatings[c.id] !== undefined);

  const handleReveal = () => {
    if (!activeCard) return;
    setRevealedMap((prev) => ({ ...prev, [activeCard.id]: true }));
    setEditingMap((prev) => ({ ...prev, [activeCard.id]: false }));
  };

  const handlePrev = () => {
    if (activeCards.length === 0 || safeIndex <= 0) return;
    setCurrentIndex(safeIndex - 1);
  };

  const handleNext = () => {
    if (activeCards.length === 0 || safeIndex >= activeCards.length - 1) return;
    setCurrentIndex(safeIndex + 1);
  };

  const handleRate = (rating: SrsRating) => {
    if (!activeCard) return;
    onRateCard(activeCard.id, rating);
    setSessionRatings((prev) => ({ ...prev, [activeCard.id]: rating }));
    if (safeIndex < activeCards.length - 1) {
      setCurrentIndex(safeIndex + 1);
    }
  };

  const startFreshDuePass = () => {
    setPracticeAhead(false);
    setCurrentIndex(0);
    setRevealedMap({});
    setEditingMap({});
    setSessionRatings({});
    setSessionVersion((v) => v + 1);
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
        handleReveal();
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

  const progressPct =
    activeCards.length === 0
      ? 0
      : Math.round(((safeIndex + 1) / activeCards.length) * 100);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-line pb-5">
        <div>
          <h1 className="font-display text-2xl font-semibold tracking-tight text-ink-strong">
            Short Answers
          </h1>
          <p className="mt-1 text-sm text-ink-subtle">
            <span className="font-mono tabular-nums text-ink-strong">
              {dueNowCount}
            </span>{' '}
            due now out of{' '}
            <span className="font-mono tabular-nums">{scopedCards.length}</span>{' '}
            questions
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <DifficultyFilter
            selected={selectedDifficulties}
            counts={difficultyCounts}
            onChange={(nextDiffs) => {
              setSelectedDifficulties(nextDiffs);
              setPracticeAhead(false);
              setCurrentIndex(0);
              setSessionRatings({});
              setSessionVersion((v) => v + 1);
            }}
          />

          <TopicFilterDropdown
            coursePart={coursePart}
            selectedIds={selectedTopicIds}
            countsByDotPoint={countsByDotPoint}
            totalCount={totalTopicFilteredCount}
            onChange={(nextIds) => {
              setSelectedTopicIds(nextIds);
              setPracticeAhead(false);
              setCurrentIndex(0);
              setSessionRatings({});
              setSessionVersion((v) => v + 1);
            }}
          />

          {reviewedCount > 0 && (
            <button
              type="button"
              onClick={() => setResetModalOpen(true)}
              aria-label="Reset short answer schedule"
              className="inline-flex items-center gap-1.5 rounded-md border border-line px-3 py-1.5 text-xs font-medium text-ink-muted hover:bg-hover hover:text-ink-strong whitespace-nowrap shrink-0"
            >
              <RotateCcw className="h-3.5 w-3.5" strokeWidth={1.75} />
              <span>Reset</span>
            </button>
          )}
        </div>
      </div>

      {scopedCards.length === 0 ? (
        <div className="rounded-lg border border-line bg-surface p-8 text-center">
          <p className="text-sm font-medium text-ink-strong">
            No short answer questions match this filter.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedTopicIds([]);
              setSelectedDifficulties([]);
              setPracticeAhead(false);
              setCurrentIndex(0);
              setSessionVersion((v) => v + 1);
            }}
            className="mt-4 rounded-md border border-line px-3.5 py-1.5 text-xs font-medium text-ink-primary hover:bg-hover"
          >
            Show All Questions
          </button>
        </div>
      ) : !activeCard ? (
        <div className="rounded-lg border border-line bg-surface p-8 text-center">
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
                setCurrentIndex(0);
                setRevealedMap({});
                setEditingMap({});
                setSessionRatings({});
              }}
              className="rounded-md bg-accent px-4 py-2 text-xs font-medium text-accent-fg hover:bg-accent-hover"
            >
              Practice All Questions ({scopedCards.length})
            </button>
            <button
              type="button"
              onClick={() => setResetModalOpen(true)}
              className="rounded-md border border-line px-4 py-2 text-xs font-medium text-ink-secondary hover:bg-hover hover:text-ink-strong"
            >
              Reset Schedule
            </button>
          </div>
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
              <div className="flex min-w-0 items-center gap-2">
                <span className="truncate">
                  <span className="font-mono tabular-nums text-ink-strong">
                    {activeCard.dotPointCode}
                  </span>{' '}
                  · {activeCard.category} · {activeCard.dotPointTitle}
                </span>
                <DifficultyBadge difficulty={activeCard.difficulty} />
              </div>
              <span className="font-mono tabular-nums shrink-0">
                {safeIndex + 1} / {activeCards.length}
              </span>
            </div>

            <div className="pt-6">
              <h2 className="font-display text-xl font-semibold leading-snug text-ink-strong sm:text-2xl">
                {activeCard.prompt}
              </h2>

              {!isRevealed ? (
                <div className="mt-6 space-y-4">
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between">
                      <label
                        htmlFor={`response-${activeCard.id}`}
                        className="font-mono text-[11px] uppercase tracking-wider text-ink-subtle"
                      >
                        Your Response
                      </label>
                      <span className="font-mono text-[11px] text-ink-faint">
                        Optional · Cmd/Ctrl + Enter to check
                      </span>
                    </div>
                    <textarea
                      id={`response-${activeCard.id}`}
                      rows={4}
                      value={currentTyped}
                      onChange={(e) => {
                        const value = e.target.value;
                        setTypedResponses((prev) => ({
                          ...prev,
                          [activeCard.id]: value,
                        }));
                      }}
                      onKeyDown={(e) => {
                        if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') {
                          e.preventDefault();
                          handleReveal();
                        }
                      }}
                      placeholder="Type your own short answer here to compare against the sample answer..."
                      className="min-h-[108px] w-full resize-y rounded-lg border border-line bg-subtle px-4 py-3 text-sm leading-relaxed text-ink-primary placeholder:text-ink-faint focus:border-line-focus focus:bg-surface focus:outline-none"
                    />
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={handleReveal}
                      className="rounded-md bg-accent px-5 py-2.5 text-sm font-medium text-accent-fg transition-colors hover:bg-accent-hover"
                    >
                      Show Sample Answer
                    </button>
                  </div>
                </div>
              ) : (
                <div className="mt-6 space-y-6 border-t border-line-subtle pt-6">
                  {currentTyped.trim().length > 0 || isEditing ? (
                    <div className="grid gap-4 md:grid-cols-2">
                      <div className="rounded-lg border border-line bg-subtle p-4">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono text-[11px] uppercase tracking-wider text-ink-subtle">
                            Your Response
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              setEditingMap((prev) => ({
                                ...prev,
                                [activeCard.id]: !isEditing,
                              }))
                            }
                            className="inline-flex items-center gap-1 rounded px-2 py-0.5 text-[11px] font-medium text-ink-muted hover:bg-hover hover:text-ink-strong"
                          >
                            <Pencil className="h-3 w-3" strokeWidth={1.75} />
                            <span>{isEditing ? 'Done' : 'Edit'}</span>
                          </button>
                        </div>

                        {isEditing ? (
                          <textarea
                            rows={5}
                            value={currentTyped}
                            onChange={(e) => {
                              const value = e.target.value;
                              setTypedResponses((prev) => ({
                                ...prev,
                                [activeCard.id]: value,
                              }));
                            }}
                            className="mt-2.5 min-h-[112px] w-full resize-y rounded-md border border-line-strong bg-surface px-3 py-2 text-sm leading-relaxed text-ink-primary focus:border-line-focus focus:outline-none"
                          />
                        ) : (
                          <p className="mt-2.5 whitespace-pre-wrap text-sm leading-relaxed text-ink-primary">
                            {currentTyped}
                          </p>
                        )}
                      </div>

                      <div className="rounded-lg border border-line-strong bg-faint p-4">
                        <div className="font-mono text-[11px] uppercase tracking-wider text-ink-subtle">
                          Sample Answer
                        </div>
                        <p className="mt-2.5 text-sm leading-relaxed text-ink-primary">
                          {activeCard.answer}
                        </p>
                      </div>
                    </div>
                  ) : (
                    <div className="rounded-lg border border-line-strong bg-faint p-4">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-[11px] uppercase tracking-wider text-ink-subtle">
                          Sample Answer
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            setEditingMap((prev) => ({
                              ...prev,
                              [activeCard.id]: true,
                            }))
                          }
                          className="inline-flex items-center gap-1 rounded px-2 py-0.5 text-[11px] font-medium text-ink-muted hover:bg-hover hover:text-ink-strong"
                        >
                          <Pencil className="h-3 w-3" strokeWidth={1.75} />
                          <span>Add response</span>
                        </button>
                      </div>
                      <p className="mt-2.5 max-w-[68ch] text-base leading-relaxed text-ink-primary">
                        {activeCard.answer}
                      </p>
                    </div>
                  )}

                  <div className="space-y-2 pt-1">
                    <div className="flex items-center justify-between text-xs text-ink-faint">
                      <span>How did your response compare?</span>
                      {currentSessionRating && (
                        <span className="font-mono text-[11px] capitalize text-ink-subtle">
                          Rated: {currentSessionRating}
                        </span>
                      )}
                    </div>
                    <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                      {ratingButtons.map((btn) => {
                        const isPicked = currentSessionRating === btn.rating;
                        return (
                          <button
                            key={btn.rating}
                            type="button"
                            onClick={() => handleRate(btn.rating)}
                            className={`flex items-center justify-between rounded-md border px-3.5 py-2.5 text-xs font-medium transition-colors ${
                              isPicked
                                ? 'border-accent bg-accent text-accent-fg hover:bg-accent-hover'
                                : btn.primary && !currentSessionRating
                                  ? 'border-line-strong bg-elevated text-ink-strong hover:bg-hover-strong'
                                  : 'border-line bg-surface text-ink-primary hover:bg-hover'
                            }`}
                          >
                            <span>{btn.label}</span>
                            <span className="font-mono tabular-nums opacity-75">
                              {previewIntervalLabel(activeState, btn.rating)}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {!practiceAhead && allSessionRated && (
                    <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-line bg-subtle px-4 py-3">
                      <span className="text-xs text-ink-secondary">
                        {dueNowCount > 0
                          ? `${dueNowCount} question${dueNowCount === 1 ? '' : 's'} marked Again or still due.`
                          : 'All questions in this session have been rated.'}
                      </span>
                      <button
                        type="button"
                        onClick={startFreshDuePass}
                        className="rounded-md bg-accent px-3.5 py-1.5 text-xs font-medium text-accent-fg hover:bg-accent-hover"
                      >
                        {dueNowCount > 0
                          ? `Continue Due (${dueNowCount})`
                          : 'Finish Session'}
                      </button>
                    </div>
                  )}
                </div>
              )}

              <div className="mt-6 flex items-center justify-between gap-3 border-t border-line-subtle pt-4">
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
                  {isRevealed
                    ? '1–4 to rate · ← / → to navigate'
                    : 'Space / Enter to reveal · ← / → to navigate'}
                </span>

                <button
                  type="button"
                  onClick={handleNext}
                  disabled={safeIndex >= activeCards.length - 1}
                  className="inline-flex items-center gap-1.5 rounded-md border border-line px-4 py-2 text-xs font-medium text-ink-secondary transition-colors hover:bg-hover hover:text-ink-strong disabled:pointer-events-none disabled:opacity-40"
                >
                  <span>Next</span>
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
        title="Reset short answer schedule?"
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
                setCurrentIndex(0);
                setRevealedMap({});
                setEditingMap({});
                setSessionRatings({});
                setSessionVersion((v) => v + 1);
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
