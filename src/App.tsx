import { useEffect, useMemo, useRef, useState } from 'react';
import { Menu, Search, X } from 'lucide-react';
import { COURSE_PARTS } from './data/syllabusIndex';
import { CoursePartId } from './types/syllabus';
import { Sidebar } from './components/Sidebar';
import { DotPointArticle } from './components/DotPointArticle';
import { CasesStatutesView } from './components/CasesStatutesView';
import { ExamPracticeView } from './components/ExamPracticeView';

type WorkspaceTab = 'notes' | 'authority' | 'practice';

const THEME_STORAGE_KEY = 'hsc_hr_theme';
const REVIEWED_STORAGE_KEY = 'hsc_hr_reviewed';

export function App() {
  const [activePartId, setActivePartId] = useState<CoursePartId>('crime');
  const [activeTab, setActiveTab] = useState<WorkspaceTab>('notes');
  const [activeGroup, setActiveGroup] = useState<string>('all');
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

  const [reviewedIds, setReviewedIds] = useState<Set<string>>(() => {
    try {
      const raw = localStorage.getItem(REVIEWED_STORAGE_KEY);
      if (!raw) return new Set();
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? new Set(parsed) : new Set();
    } catch {
      return new Set();
    }
  });

  const searchInputRef = useRef<HTMLInputElement>(null);
  const mainScrollRef = useRef<HTMLElement>(null);

  const coursePart = COURSE_PARTS[activePartId];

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
      // Ignore storage errors in restricted environments
    }
  }, [isDark]);

  useEffect(() => {
    try {
      localStorage.setItem(
        REVIEWED_STORAGE_KEY,
        JSON.stringify(Array.from(reviewedIds))
      );
    } catch {
      // Ignore storage errors
    }
  }, [reviewedIds]);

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
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const filteredDotPoints = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return coursePart.dotPoints.filter((dp) => {
      if (activeGroup !== 'all' && dp.groupId !== activeGroup) {
        return false;
      }
      if (!query) return true;
      const haystack = [
        dp.code,
        dp.syllabusTitle,
        dp.summary,
        dp.learnTo,
        dp.tensionAnalysis ?? '',
        ...dp.nesaKeywords,
        ...dp.keyConcepts.flatMap((k) => [k.heading, ...k.points]),
        ...(dp.comparisonTable
          ? [
              dp.comparisonTable.title,
              ...dp.comparisonTable.columns,
              ...dp.comparisonTable.rows.flat(),
            ]
          : []),
        ...dp.legislationAndInstruments.flatMap((l) => [l.name, l.detail]),
        ...dp.cases.flatMap((c) => [c.citation, c.principle]),
        ...dp.nonLegalResponses.flatMap((r) => [r.actor, r.impact]),
        dp.nesaFraming.judgement,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(query);
    });
  }, [coursePart, activeGroup, searchQuery]);

  const handleSelectPart = (partId: CoursePartId) => {
    setActivePartId(partId);
    setActiveGroup('all');
    setActiveDotPointId(null);
    setSearchQuery('');
    mainScrollRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectGroup = (group: string) => {
    setActiveTab('notes');
    setActiveGroup(group);
    setActiveDotPointId(null);
    mainScrollRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectDotPoint = (id: string) => {
    const found = coursePart.dotPoints.find((dp) => dp.id === id);
    if (!found) return;
    setActiveTab('notes');
    setActiveGroup('all');
    setSearchQuery('');
    setActiveDotPointId(id);

    window.requestAnimationFrame(() => {
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  };

  const handleToggleReviewed = (id: string) => {
    setReviewedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  const partReviewedCount = coursePart.dotPoints.filter((dp) =>
    reviewedIds.has(dp.id)
  ).length;

  const tabs: { id: WorkspaceTab; label: string }[] = [
    { id: 'notes', label: 'Study Notes' },
    { id: 'authority', label: 'Cases & Statutes' },
    { id: 'practice', label: 'Exam Practice' },
  ];

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-canvas text-ink-primary">
      <Sidebar
        coursePart={coursePart}
        activePartId={activePartId}
        activeGroup={activeGroup}
        activeDotPointId={activeDotPointId}
        reviewedIds={reviewedIds}
        isDark={isDark}
        mobileOpen={mobileOpen}
        onSelectPart={handleSelectPart}
        onSelectGroup={handleSelectGroup}
        onSelectDotPoint={handleSelectDotPoint}
        onToggleTheme={() => setIsDark((prev) => !prev)}
        onCloseMobile={() => setMobileOpen(false)}
      />

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex flex-wrap items-center justify-between gap-4 border-b border-line bg-canvas px-4 py-3 sm:px-8">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open syllabus navigation"
              className="flex h-9 w-9 items-center justify-center rounded-md border border-line text-ink-secondary hover:bg-hover lg:hidden"
            >
              <Menu className="h-4 w-4" strokeWidth={1.75} />
            </button>

            <div
              role="tablist"
              aria-label="Workspace sections"
              className="flex items-center gap-1 rounded-lg bg-subtle p-1 overflow-x-auto"
            >
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={activeTab === tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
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

          <div className="flex flex-1 items-center justify-end gap-3 sm:flex-initial">
            <div className="relative w-full max-w-[260px]">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-ink-faint"
                strokeWidth={1.75}
              />
              <input
                ref={searchInputRef}
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search notes or cases (/)"
                aria-label="Search syllabus notes, cases, or statutes"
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
          </div>
        </header>

        <main ref={mainScrollRef} className="flex-1 overflow-y-auto">
          <div className="mx-auto max-w-4xl px-5 py-8 sm:px-8 sm:py-10">
            {activeTab === 'notes' && (
              <div className="space-y-12">
                {activeGroup === 'all' && !searchQuery.trim() && (
                  <header className="border-b border-line pb-10">
                    <div className="text-xs text-ink-subtle">
                      NSW HSC Legal Studies · {coursePart.overview.weighting} ·{' '}
                      <span className="font-mono tabular-nums">
                        {partReviewedCount} / {coursePart.dotPoints.length}
                      </span>{' '}
                      reviewed
                    </div>
                    <h1 className="mt-2 font-display text-3xl font-semibold tracking-tight text-ink-strong sm:text-4xl">
                      {coursePart.overview.coursePart}
                    </h1>
                    <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-ink-secondary">
                      {coursePart.overview.principalFocus}
                    </p>

                    <div className="mt-7 border-t border-line-subtle pt-5">
                      <h2 className="font-display text-sm font-semibold text-ink-strong">
                        Themes & Challenges
                      </h2>
                      <ul className="mt-3 grid gap-2 text-sm text-ink-secondary sm:grid-cols-2">
                        {coursePart.overview.themesAndChallenges.map(
                          (theme) => (
                            <li key={theme} className="flex gap-2.5">
                              <span
                                aria-hidden="true"
                                className="mt-2 h-1 w-1 shrink-0 rounded-full bg-ink-faint"
                              />
                              <span>{theme}</span>
                            </li>
                          )
                        )}
                      </ul>
                    </div>
                  </header>
                )}

                {filteredDotPoints.length === 0 ? (
                  <div className="rounded-lg border border-line bg-faint p-8 text-center">
                    <p className="text-sm font-medium text-ink-strong">
                      No syllabus dot-points matched &ldquo;{searchQuery}&rdquo;
                    </p>
                    <p className="mt-1 text-xs text-ink-subtle">
                      Try searching for a statute (LEPRA, CSPA, Bail Act), case
                      (Dietrich, Bugmy, RP v R), or syllabus topic.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSearchQuery('');
                        setActiveGroup('all');
                      }}
                      className="mt-4 rounded-md border border-line bg-surface px-3.5 py-1.5 text-xs font-medium text-ink-primary hover:bg-hover"
                    >
                      Reset Filters
                    </button>
                  </div>
                ) : (
                  <div className="space-y-12">
                    {filteredDotPoints.map((dp) => (
                      <DotPointArticle
                        key={dp.id}
                        dotPoint={dp}
                        isReviewed={reviewedIds.has(dp.id)}
                        onToggleReviewed={handleToggleReviewed}
                      />
                    ))}
                  </div>
                )}
              </div>
            )}

            {activeTab === 'authority' && (
              <CasesStatutesView
                coursePart={coursePart}
                searchQuery={searchQuery}
                onNavigateDotPoint={handleSelectDotPoint}
              />
            )}

            {activeTab === 'practice' && (
              <ExamPracticeView
                coursePart={coursePart}
                searchQuery={searchQuery}
                onNavigateDotPoint={handleSelectDotPoint}
              />
            )}
          </div>
        </main>
      </div>
    </div>
  );
}

export default App;
