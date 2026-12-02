import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Menu, Search, X } from 'lucide-react';
import { COURSE_PARTS, SUBJECTS } from './data/syllabusIndex';
import { CoursePartId, SubjectId } from './types/syllabus';
import {
  McqAttemptState,
  SrsCardState,
  SrsRating,
  buildMcqBankForPart,
  buildRecallCardsForPart,
  calculateNextSrsState,
} from './lib/srs';
import { Sidebar } from './components/Sidebar';
import { DotPointArticle } from './components/DotPointArticle';
import { ActiveRecallView } from './components/ActiveRecallView';
import { McqQuizView } from './components/McqQuizView';

type WorkspaceTab = 'notes' | 'recall' | 'quiz';

const THEME_STORAGE_KEY = 'hsc_hr_theme';
const SRS_STORAGE_KEY = 'hsc_srs_state_v1';
const MCQ_STORAGE_KEY = 'hsc_mcq_state_v1';

export function App() {
  const [activeSubjectId, setActiveSubjectId] =
    useState<SubjectId>('business-studies');
  const [activePartId, setActivePartId] = useState<CoursePartId>('operations');
  const [activeTab, setActiveTab] = useState<WorkspaceTab>('notes');
  const [activeGroup, setActiveGroup] = useState<string>(
    COURSE_PARTS.operations.groups[0].id
  );
  const [activeDotPointId, setActiveDotPointId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileOpen, setMobileOpen] = useState(false);

  const [isDark, setIsDark] = useState<boolean>(() => {
    try {
      return localStorage.getItem(THEME_STORAGE_KEY) === 'dark';
    } catch {
      return false;
    }
  });

  const [srsMap, setSrsMap] = useState<Record<string, SrsCardState>>(() => {
    try {
      const raw = localStorage.getItem(SRS_STORAGE_KEY);
      return raw ? (JSON.parse(raw) as Record<string, SrsCardState>) : {};
    } catch {
      return {};
    }
  });

  const [mcqProgress, setMcqProgress] = useState<
    Record<string, McqAttemptState>
  >(() => {
    try {
      const raw = localStorage.getItem(MCQ_STORAGE_KEY);
      return raw ? (JSON.parse(raw) as Record<string, McqAttemptState>) : {};
    } catch {
      return {};
    }
  });

  const searchInputRef = useRef<HTMLInputElement>(null);
  const mainScrollRef = useRef<HTMLElement>(null);

  const coursePart = COURSE_PARTS[activePartId];

  const recallCards = useMemo(
    () => buildRecallCardsForPart(coursePart),
    [coursePart]
  );

  const mcqs = useMemo(() => buildMcqBankForPart(coursePart), [coursePart]);

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem(THEME_STORAGE_KEY, isDark ? 'dark' : 'light');
    } catch {
      // Ignore storage errors
    }
  }, [isDark]);

  useEffect(() => {
    try {
      localStorage.setItem(SRS_STORAGE_KEY, JSON.stringify(srsMap));
    } catch {
      // Ignore storage errors
    }
  }, [srsMap]);

  useEffect(() => {
    try {
      localStorage.setItem(MCQ_STORAGE_KEY, JSON.stringify(mcqProgress));
    } catch {
      // Ignore storage errors
    }
  }, [mcqProgress]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      const isInput =
        target?.tagName === 'INPUT' ||
        target?.tagName === 'TEXTAREA' ||
        target?.isContentEditable;
      if (event.key === '/' && !isInput) {
        event.preventDefault();
        searchInputRef.current?.focus();
      }
      if (
        event.key === 'Escape' &&
        document.activeElement === searchInputRef.current
      ) {
        setSearchQuery('');
        searchInputRef.current?.blur();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const query = searchQuery.trim().toLowerCase();

  const visibleDotPoints = useMemo(() => {
    return coursePart.dotPoints.filter((dp) => {
      if (!query && dp.groupId !== activeGroup) {
        return false;
      }
      if (!query) return true;
      const haystack = [
        dp.code,
        dp.syllabusTitle,
        dp.summary,
        ...dp.keyConcepts.flatMap((k) => [k.heading, ...k.points]),
        ...dp.legislationAndInstruments.flatMap((l) => [l.name, l.detail]),
        ...dp.cases.flatMap((c) => [c.citation, c.principle]),
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(query);
    });
  }, [coursePart, activeGroup, query]);

  const activeGroupIndex = coursePart.groups.findIndex(
    (g) => g.id === activeGroup
  );
  const currentGroupMeta = coursePart.groups[activeGroupIndex];
  const prevGroup =
    activeGroupIndex > 0 ? coursePart.groups[activeGroupIndex - 1] : null;
  const nextGroup =
    activeGroupIndex >= 0 && activeGroupIndex < coursePart.groups.length - 1
      ? coursePart.groups[activeGroupIndex + 1]
      : null;

  const handleSelectSubject = (subjectId: SubjectId) => {
    const meta = SUBJECTS.find((s) => s.id === subjectId);
    if (!meta) return;
    const part = COURSE_PARTS[meta.defaultPartId];
    setActiveSubjectId(subjectId);
    setActivePartId(meta.defaultPartId);
    setActiveTab('notes');
    setActiveGroup(part.groups[0].id);
    setActiveDotPointId(null);
    setSearchQuery('');
    mainScrollRef.current?.scrollTo({ top: 0 });
  };

  const handleSelectPart = (partId: CoursePartId) => {
    const part = COURSE_PARTS[partId];
    setActivePartId(partId);
    setActiveGroup(part.groups[0].id);
    setActiveDotPointId(null);
    setSearchQuery('');
    mainScrollRef.current?.scrollTo({ top: 0 });
  };

  const handleSelectGroup = (groupId: string) => {
    setActiveTab('notes');
    setActiveGroup(groupId);
    setActiveDotPointId(null);
    setSearchQuery('');
    mainScrollRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectDotPoint = (groupId: string, dotPointId: string) => {
    setActiveTab('notes');
    setActiveGroup(groupId);
    setSearchQuery('');
    setActiveDotPointId(dotPointId);

    window.requestAnimationFrame(() => {
      const el = document.getElementById(dotPointId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  };

  const handleRateCard = (cardId: string, rating: SrsRating) => {
    setSrsMap((prev) => ({
      ...prev,
      [cardId]: calculateNextSrsState(prev[cardId], rating),
    }));
  };

  const handleResetSrs = (cardIds: string[]) => {
    setSrsMap((prev) => {
      const next = { ...prev };
      for (const id of cardIds) {
        delete next[id];
      }
      return next;
    });
  };

  const handleRecordMcqAttempt = (
    mcqId: string,
    selectedIndex: number,
    isCorrect: boolean
  ) => {
    setMcqProgress((prev) => {
      const existing = prev[mcqId];
      return {
        ...prev,
        [mcqId]: {
          attempts: (existing?.attempts ?? 0) + 1,
          correct: (existing?.correct ?? 0) + (isCorrect ? 1 : 0),
          lastSelectedIndex: selectedIndex,
          lastAnsweredCorrectly: isCorrect,
        },
      };
    });
  };

  const handleResetQuiz = (mcqIds: string[]) => {
    setMcqProgress((prev) => {
      const next = { ...prev };
      for (const id of mcqIds) {
        delete next[id];
      }
      return next;
    });
  };

  const tabs: { id: WorkspaceTab; label: string }[] = [
    { id: 'notes', label: 'Notes' },
    { id: 'recall', label: 'Flashcards' },
    { id: 'quiz', label: 'Quiz' },
  ];

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-canvas text-ink-primary">
      <Sidebar
        coursePart={coursePart}
        activeSubjectId={activeSubjectId}
        activePartId={activePartId}
        activeGroup={activeGroup}
        activeDotPointId={activeDotPointId}
        isDark={isDark}
        mobileOpen={mobileOpen}
        onSelectSubject={handleSelectSubject}
        onSelectPart={handleSelectPart}
        onSelectGroup={handleSelectGroup}
        onSelectDotPoint={handleSelectDotPoint}
        onToggleTheme={() => setIsDark((prev) => !prev)}
        onCloseMobile={() => setMobileOpen(false)}
      />

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex h-14 shrink-0 items-center justify-between gap-4 border-b border-line bg-canvas px-4 sm:px-8">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-line text-ink-secondary hover:bg-hover lg:hidden"
            >
              <Menu className="h-4 w-4" strokeWidth={1.75} />
            </button>

            <div
              role="tablist"
              aria-label="Study mode"
              className="flex items-center gap-1 rounded-lg bg-subtle p-1"
            >
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={activeTab === tab.id}
                  onClick={() => {
                    setActiveTab(tab.id);
                    mainScrollRef.current?.scrollTo({ top: 0 });
                  }}
                  className={`rounded-md px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    activeTab === tab.id
                      ? 'bg-elevated text-ink-strong shadow-xs'
                      : 'text-ink-muted hover:text-ink-strong'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="relative hidden w-full max-w-[220px] sm:block">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-ink-faint"
              strokeWidth={1.75}
            />
            <input
              ref={searchInputRef}
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search"
              aria-label="Search notes, flashcards, or quiz"
              className="w-full rounded-md border border-line bg-subtle py-1.5 pl-8 pr-8 text-xs text-ink-primary placeholder:text-ink-faint focus:border-line-focus focus:bg-surface focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
                className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-0.5 text-ink-faint hover:text-ink-strong"
              >
                <X className="h-3.5 w-3.5" strokeWidth={1.75} />
              </button>
            )}
          </div>
        </header>

        <main ref={mainScrollRef} className="flex-1 overflow-y-auto">
          <div className="mx-auto max-w-3xl px-5 py-8 sm:px-8 sm:py-10">
            {activeTab === 'notes' && (
              <div className="space-y-10">
                <div className="border-b border-line pb-5">
                  <div className="text-xs text-ink-subtle">
                    {coursePart.subjectLabel} · {coursePart.shortLabel}
                  </div>
                  <h1 className="mt-1.5 font-display text-3xl font-semibold tracking-tight text-ink-strong">
                    {query
                      ? `Search: "${searchQuery.trim()}"`
                      : `${currentGroupMeta?.index}. ${currentGroupMeta?.title}`}
                  </h1>
                </div>

                {visibleDotPoints.length === 0 ? (
                  <div className="rounded-lg border border-line bg-faint p-8 text-center">
                    <p className="text-sm font-medium text-ink-strong">
                      No notes matched &ldquo;{searchQuery}&rdquo;
                    </p>
                    <button
                      type="button"
                      onClick={() => setSearchQuery('')}
                      className="mt-4 rounded-md border border-line bg-surface px-3.5 py-1.5 text-xs font-medium text-ink-primary hover:bg-hover"
                    >
                      Clear Search
                    </button>
                  </div>
                ) : (
                  <div className="space-y-10">
                    {visibleDotPoints.map((dp) => (
                      <DotPointArticle key={dp.id} dotPoint={dp} />
                    ))}
                  </div>
                )}

                {!query && (
                  <div className="flex items-center justify-between border-t border-line pt-6">
                    {prevGroup ? (
                      <button
                        type="button"
                        onClick={() => handleSelectGroup(prevGroup.id)}
                        className="inline-flex items-center gap-2 rounded-md border border-line px-3.5 py-2 text-xs font-medium text-ink-secondary hover:bg-hover hover:text-ink-strong"
                      >
                        <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.75} />
                        <span>
                          {prevGroup.index}. {prevGroup.title}
                        </span>
                      </button>
                    ) : (
                      <span />
                    )}

                    {nextGroup ? (
                      <button
                        type="button"
                        onClick={() => handleSelectGroup(nextGroup.id)}
                        className="inline-flex items-center gap-2 rounded-md bg-accent px-4 py-2 text-xs font-medium text-accent-fg hover:bg-accent-hover"
                      >
                        <span>
                          {nextGroup.index}. {nextGroup.title}
                        </span>
                        <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.75} />
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setActiveTab('quiz')}
                        className="inline-flex items-center gap-2 rounded-md bg-accent px-4 py-2 text-xs font-medium text-accent-fg hover:bg-accent-hover"
                      >
                        <span>Take the Quiz</span>
                        <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.75} />
                      </button>
                    )}
                  </div>
                )}
              </div>
            )}

            {activeTab === 'recall' && (
              <ActiveRecallView
                coursePart={coursePart}
                cards={recallCards}
                srsMap={srsMap}
                searchQuery={searchQuery}
                onRateCard={handleRateCard}
                onResetSrs={handleResetSrs}
              />
            )}

            {activeTab === 'quiz' && (
              <McqQuizView
                coursePart={coursePart}
                mcqs={mcqs}
                mcqProgress={mcqProgress}
                searchQuery={searchQuery}
                onRecordAttempt={handleRecordMcqAttempt}
                onResetQuiz={handleResetQuiz}
              />
            )}
          </div>
        </main>
      </div>
    </div>
  );
}

export default App;
