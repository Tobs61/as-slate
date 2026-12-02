import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  HelpCircle,
  Menu,
  PanelLeftOpen,
  Search,
  X,
} from 'lucide-react';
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
import { Modal } from './components/Modal';

type WorkspaceTab = 'notes' | 'recall' | 'quiz';

const SRS_STORAGE_KEY = 'hsc_srs_state_v1';
const MCQ_STORAGE_KEY = 'hsc_mcq_state_v1';
const SIDEBAR_STORAGE_KEY = 'slate_sidebar_open_v1';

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
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [desktopSidebarOpen, setDesktopSidebarOpen] = useState<boolean>(() => {
    try {
      const raw = localStorage.getItem(SIDEBAR_STORAGE_KEY);
      return raw === null ? true : raw === 'true';
    } catch {
      return true;
    }
  });
  const [overviewModalOpen, setOverviewModalOpen] = useState(false);
  const [shortcutsModalOpen, setShortcutsModalOpen] = useState(false);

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
    try {
      localStorage.setItem(
        SIDEBAR_STORAGE_KEY,
        String(desktopSidebarOpen)
      );
    } catch {
      // Ignore storage errors
    }
  }, [desktopSidebarOpen]);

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
        target?.tagName === 'SELECT' ||
        target?.isContentEditable;

      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'b') {
        event.preventDefault();
        setDesktopSidebarOpen((prev) => !prev);
        return;
      }

      if (event.key === '[' && !isInput) {
        event.preventDefault();
        setDesktopSidebarOpen((prev) => !prev);
        return;
      }

      if (event.key === '?' && !isInput) {
        event.preventDefault();
        setShortcutsModalOpen((prev) => !prev);
        return;
      }

      if (event.key === '/' && !isInput) {
        event.preventDefault();
        setMobileSearchOpen(true);
        window.requestAnimationFrame(() => {
          searchInputRef.current?.focus();
        });
      }

      if (
        event.key === 'Escape' &&
        document.activeElement === searchInputRef.current
      ) {
        setSearchQuery('');
        setMobileSearchOpen(false);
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
    { id: 'recall', label: 'Short Answers' },
    { id: 'quiz', label: 'MCQs' },
  ];

  const shortcutItems = [
    { keys: '[  /  ⌘B', action: 'Toggle sidebar' },
    { keys: '/', action: 'Focus search' },
    { keys: '?', action: 'Open keyboard shortcuts' },
    { keys: 'Space / Enter', action: 'Reveal sample short answer' },
    { keys: '⌘ / Ctrl + Enter', action: 'Check typed short answer' },
    { keys: '1 – 4', action: 'Rate short answer (Again → Easy)' },
    { keys: 'A – D / 1 – 4', action: 'Pick MCQ option' },
    { keys: '←  /  →', action: 'Previous or next question' },
  ];

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-canvas text-ink-primary">
      <Sidebar
        coursePart={coursePart}
        activeSubjectId={activeSubjectId}
        activePartId={activePartId}
        activeGroup={activeGroup}
        activeDotPointId={activeDotPointId}
        desktopOpen={desktopSidebarOpen}
        mobileOpen={mobileOpen}
        onSelectSubject={handleSelectSubject}
        onSelectPart={handleSelectPart}
        onSelectGroup={handleSelectGroup}
        onSelectDotPoint={handleSelectDotPoint}
        onToggleDesktop={() => setDesktopSidebarOpen((prev) => !prev)}
        onCloseMobile={() => setMobileOpen(false)}
      />

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex h-14 shrink-0 items-center justify-between gap-3 border-b border-line bg-canvas px-4 sm:px-8">
          <div className="flex items-center gap-2.5 sm:gap-3">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-line text-ink-secondary hover:bg-hover lg:hidden"
            >
              <Menu className="h-4 w-4" strokeWidth={1.75} />
            </button>

            {!desktopSidebarOpen && (
              <button
                type="button"
                onClick={() => setDesktopSidebarOpen(true)}
                aria-label="Open sidebar"
                title="Open sidebar ([)"
                className="hidden h-9 w-9 shrink-0 items-center justify-center rounded-md border border-line text-ink-secondary hover:bg-hover hover:text-ink-strong lg:flex"
              >
                <PanelLeftOpen className="h-4 w-4" strokeWidth={1.75} />
              </button>
            )}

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
                  className={`rounded-md px-3 sm:px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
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

          <div className="flex items-center gap-2">
            <div
              className={`relative ${
                mobileSearchOpen
                  ? 'w-44 sm:w-[220px]'
                  : 'hidden w-full max-w-[220px] sm:block'
              }`}
            >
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
                aria-label="Search notes, short answers, or MCQs"
                className="w-full rounded-md border border-line bg-subtle py-1.5 pl-8 pr-8 text-xs text-ink-primary placeholder:text-ink-faint focus:border-line-focus focus:bg-surface focus:outline-none"
              />
              {(searchQuery || mobileSearchOpen) && (
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    setMobileSearchOpen(false);
                  }}
                  aria-label="Clear search"
                  className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-0.5 text-ink-faint hover:text-ink-strong"
                >
                  <X className="h-3.5 w-3.5" strokeWidth={1.75} />
                </button>
              )}
            </div>

            {!mobileSearchOpen && (
              <button
                type="button"
                onClick={() => {
                  setMobileSearchOpen(true);
                  window.requestAnimationFrame(() => {
                    searchInputRef.current?.focus();
                  });
                }}
                aria-label="Search"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-line text-ink-secondary hover:bg-hover sm:hidden"
              >
                <Search className="h-4 w-4" strokeWidth={1.75} />
              </button>
            )}

            <button
              type="button"
              onClick={() => setShortcutsModalOpen(true)}
              aria-label="Keyboard shortcuts"
              title="Keyboard shortcuts (?)"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-line text-ink-muted transition-colors hover:bg-hover hover:text-ink-strong"
            >
              <HelpCircle className="h-4 w-4" strokeWidth={1.75} />
            </button>
          </div>
        </header>

        <main ref={mainScrollRef} className="flex-1 overflow-y-auto">
          <div className="mx-auto max-w-3xl px-5 py-8 sm:px-8 sm:py-10">
            {activeTab === 'notes' && (
              <div className="space-y-10">
                <div className="flex flex-wrap items-end justify-between gap-4 border-b border-line pb-5">
                  <div>
                    <div className="text-xs text-ink-subtle">
                      {coursePart.subjectLabel} · {coursePart.shortLabel}
                    </div>
                    <h1 className="mt-1.5 font-display text-3xl font-semibold tracking-tight text-ink-strong">
                      {query
                        ? `Search: "${searchQuery.trim()}"`
                        : `${currentGroupMeta?.index}. ${currentGroupMeta?.title}`}
                    </h1>
                  </div>

                  <button
                    type="button"
                    onClick={() => setOverviewModalOpen(true)}
                    className="inline-flex items-center gap-1.5 rounded-md border border-line bg-surface px-3 py-1.5 text-xs font-medium text-ink-secondary transition-colors hover:border-line-strong hover:bg-hover hover:text-ink-strong whitespace-nowrap shrink-0"
                  >
                    <BookOpen className="h-3.5 w-3.5" strokeWidth={1.75} />
                    <span>Syllabus Overview</span>
                  </button>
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
                        <span>Practice MCQs</span>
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

      <Modal
        open={overviewModalOpen}
        onClose={() => setOverviewModalOpen(false)}
        subtitle={`${coursePart.subjectLabel} · ${coursePart.overview.weighting}`}
        title={coursePart.overview.coursePart}
        maxWidthClass="max-w-xl"
      >
        <div className="space-y-5">
          <div className="grid grid-cols-3 gap-2.5">
            <div className="rounded-lg border border-line bg-subtle p-3">
              <div className="font-mono text-lg font-semibold tabular-nums text-ink-strong">
                {coursePart.dotPoints.length}
              </div>
              <div className="text-[11px] text-ink-muted">Syllabus Dot-Points</div>
            </div>
            <div className="rounded-lg border border-line bg-subtle p-3">
              <div className="font-mono text-lg font-semibold tabular-nums text-ink-strong">
                {recallCards.length}
              </div>
              <div className="text-[11px] text-ink-muted">Short Answers</div>
            </div>
            <div className="rounded-lg border border-line bg-subtle p-3">
              <div className="font-mono text-lg font-semibold tabular-nums text-ink-strong">
                {mcqs.length}
              </div>
              <div className="text-[11px] text-ink-muted">MCQs</div>
            </div>
          </div>

          <div className="space-y-1.5">
            <div className="font-mono text-[11px] uppercase tracking-wider text-ink-subtle">
              NESA Principal Focus
            </div>
            <p className="text-sm leading-relaxed text-ink-primary">
              {coursePart.overview.principalFocus}
            </p>
          </div>

          <div className="space-y-2">
            <div className="font-mono text-[11px] uppercase tracking-wider text-ink-subtle">
              Core Themes &amp; Outcomes
            </div>
            <ul className="space-y-1.5 text-sm text-ink-secondary">
              {coursePart.overview.themesAndChallenges.map((item) => (
                <li key={item} className="flex gap-2.5">
                  <span
                    aria-hidden="true"
                    className="mt-[8px] h-1 w-1 shrink-0 rounded-full bg-ink-faint"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-2 border-t border-line-subtle pt-4">
            <div className="font-mono text-[11px] uppercase tracking-wider text-ink-subtle">
              Jump to Chapter
            </div>
            <div className="grid gap-1.5 sm:grid-cols-2">
              {coursePart.groups.map((grp) => (
                <button
                  key={grp.id}
                  type="button"
                  onClick={() => {
                    handleSelectGroup(grp.id);
                    setOverviewModalOpen(false);
                  }}
                  className={`flex items-center gap-2 rounded-md border px-3 py-2 text-left text-xs font-medium transition-colors ${
                    activeGroup === grp.id
                      ? 'border-line-strong bg-hover text-ink-strong'
                      : 'border-line bg-faint text-ink-secondary hover:bg-hover hover:text-ink-strong'
                  }`}
                >
                  <span className="font-mono text-ink-subtle">{grp.index}.</span>
                  <span className="truncate">{grp.title}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </Modal>

      <Modal
        open={shortcutsModalOpen}
        onClose={() => setShortcutsModalOpen(false)}
        subtitle="Slate Workspace"
        title="Keyboard Shortcuts"
        maxWidthClass="max-w-md"
      >
        <dl className="divide-y divide-line-subtle">
          {shortcutItems.map((item) => (
            <div
              key={item.action}
              className="flex items-center justify-between gap-4 py-2.5 text-sm"
            >
              <dt className="text-ink-secondary">{item.action}</dt>
              <dd className="shrink-0 rounded border border-line bg-subtle px-2 py-0.5 font-mono text-xs text-ink-strong">
                {item.keys}
              </dd>
            </div>
          ))}
        </dl>
      </Modal>
    </div>
  );
}

export default App;
