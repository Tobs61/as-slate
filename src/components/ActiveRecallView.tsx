import { useEffect, useMemo, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { CoursePartBundle, RecallCard } from '../types/syllabus';
import {
  SrsCardState,
  SrsRating,
  previewIntervalLabel,
} from '../lib/srs';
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
  const [practiceAhead, setPracticeAhead] = useState(false);
  const [revealed, setRevealed] = useState(false);
  const [cramIndex, setCramIndex] = useState(0);
  const [againBump, setAgainBump] = useState<Record<string, number>>({});
  const [bumpSeq, setBumpSeq] = useState(1);
  const [resetModalOpen, setResetModalOpen] = useState(false);

  const now = Date.now();
  const query = searchQuery.trim().toLowerCase();

  useEffect(() => {
    setSelectedTopicIds([]);
    setPracticeAhead(false);
    setCramIndex(0);
    setRevealed(false);
  }, [coursePart.id]);

  const countsByDotPoint = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const c of cards) {
      counts[c.dotPointId] = (counts[c.dotPointId] ?? 0) + 1;
    }
    return counts;
  }, [cards]);

  const selectedTopicSet = useMemo(
    () => new Set(selectedTopicIds),
    [selectedTopicIds]
  );

  const scopedCards = useMemo(() => {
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
      (a, b) => (againBump[a.id] ?? 0) - (againBump[b.id] ?? 0)
    );
  }, [scopedCards, srsMap, now, againBump]);

  const activeCard = practiceAhead
    ? scopedCards[cramIndex % Math.max(1, scopedCards.length)]
    : dueQueue[0];

  const activeState = activeCard ? srsMap[activeCard.id] : undefined;

  const handleRate = (rating: SrsRating) => {
    if (!activeCard) return;
    onRateCard(activeCard.id, rating);
    if (rating === 'again') {
      setAgainBump((prev) => ({ ...prev, [activeCard.id]: bumpSeq }));
      setBumpSeq((n) => n + 1);
    }
    if (practiceAhead) {
      setCramIndex((idx) => idx + 1);
    }
    setRevealed(false);
  };

  useEffect(() => {
    setRevealed(false);
  }, [activeCard?.id]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isInput =
        target?.tagName === 'INPUT' ||
        target?.tagName === 'TEXTAREA' ||
        target?.tagName === 'SELECT' ||
        target?.isContentEditable;
      if (isInput || !activeCard || resetModalOpen) return;

      if (!revealed && (e.key === ' ' || e.key === 'Enter')) {
        e.preventDefault();
        setRevealed(true);
        return;
      }

      if (revealed) {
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

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-line pb-5">
        <div>
          <h1 className="font-display text-2xl font-semibold tracking-tight text-ink-strong">
            Flashcards
          </h1>
          <p className="mt-1 text-sm text-ink-subtle">
            <span className="font-mono tabular-nums text-ink-strong">
              {dueQueue.length}
            </span>{' '}
            due now out of{' '}
            <span className="font-mono tabular-nums">{scopedCards.length}</span>{' '}
            cards
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <TopicFilterDropdown
            coursePart={coursePart}
            selectedIds={selectedTopicIds}
            countsByDotPoint={countsByDotPoint}
            totalCount={cards.length}
            onChange={(nextIds) => {
              setSelectedTopicIds(nextIds);
              setPracticeAhead(false);
              setCramIndex(0);
            }}
          />

          {reviewedCount > 0 && (
            <button
              type="button"
              onClick={() => setResetModalOpen(true)}
              aria-label="Reset flashcard schedule"
              className="inline-flex items-center gap-1.5 rounded-md border border-line px-3 py-1.5 text-xs font-medium text-ink-muted hover:bg-hover hover:text-ink-strong whitespace-nowrap shrink-0"
            >
              <RotateCcw className="h-3.5 w-3.5" strokeWidth={1.75} />
              <span>Reset</span>
            </button>
          )}
        </div>
      </div>

      {!activeCard ? (
        <div className="rounded-lg border border-line bg-surface p-8 text-center">
          <h2 className="font-display text-xl font-semibold text-ink-strong">
            You&rsquo;re all caught up
          </h2>
          <p className="mt-2 text-sm text-ink-secondary">
            Cards will reappear automatically when it&rsquo;s time to review
            them again.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            {scopedCards.length > 0 && (
              <button
                type="button"
                onClick={() => {
                  setPracticeAhead(true);
                  setCramIndex(0);
                }}
                className="rounded-md bg-accent px-4 py-2 text-xs font-medium text-accent-fg hover:bg-accent-hover"
              >
                Practice All Cards ({scopedCards.length})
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
        </div>
      ) : (
        <div className="rounded-lg border border-line bg-surface p-6 sm:p-8">
          <div className="flex items-center justify-between gap-3 text-xs text-ink-subtle">
            <span className="truncate">
              <span className="font-mono tabular-nums text-ink-strong">
                {activeCard.dotPointCode}
              </span>{' '}
              · {activeCard.category} · {activeCard.dotPointTitle}
            </span>
            <span className="font-mono tabular-nums shrink-0">
              {practiceAhead
                ? `${(cramIndex % scopedCards.length) + 1} / ${scopedCards.length}`
                : `${dueQueue.length} left`}
            </span>
          </div>

          <div className="py-8">
            <h2 className="font-display text-xl font-semibold leading-snug text-ink-strong sm:text-2xl">
              {activeCard.prompt}
            </h2>

            {!revealed ? (
              <div className="mt-8">
                <button
                  type="button"
                  onClick={() => setRevealed(true)}
                  className="rounded-md bg-accent px-5 py-2.5 text-sm font-medium text-accent-fg transition-colors hover:bg-accent-hover"
                >
                  Show Answer
                </button>
              </div>
            ) : (
              <div className="mt-6 space-y-6 border-t border-line-subtle pt-6">
                <p className="max-w-[68ch] text-base leading-relaxed text-ink-primary">
                  {activeCard.answer}
                </p>

                <div className="grid grid-cols-2 gap-2 pt-2 sm:grid-cols-4">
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
            )}
          </div>
        </div>
      )}

      <Modal
        open={resetModalOpen}
        onClose={() => setResetModalOpen(false)}
        subtitle={coursePart.shortLabel}
        title="Reset flashcard schedule?"
        maxWidthClass="max-w-sm"
      >
        <div className="space-y-4">
          <p className="text-sm leading-relaxed text-ink-secondary">
            This resets spaced-repetition intervals so all{' '}
            <span className="font-mono text-ink-strong">
              {scopedCards.length}
            </span>{' '}
            cards in scope become due immediately.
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
                setAgainBump({});
                setPracticeAhead(false);
                setCramIndex(0);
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
