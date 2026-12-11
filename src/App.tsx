import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Menu,
  PanelLeftOpen,
} from 'lucide-react';
import { COURSE_PARTS, SUBJECTS } from './data/syllabusIndex';
import { stripSyllabusCodes } from './lib/syllabusLabels';
import { CoursePartId, SubjectId } from './types/syllabus';
import { Sidebar } from './components/Sidebar';
import { DotPointArticle } from './components/DotPointArticle';
import { SyllabusOverviewModal } from './components/SyllabusOverviewModal';

const SIDEBAR_STORAGE_KEY = 'slate_sidebar_open_v1';

export function App() {
  const [activeSubjectId, setActiveSubjectId] = useState<SubjectId | null>(
    null
  );
  const [activePartId, setActivePartId] = useState<CoursePartId | null>(null);
  const [activeGroup, setActiveGroup] = useState<string | null>(null);
  const [activeDotPointId, setActiveDotPointId] = useState<string | null>(null);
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

  const mainScrollRef = useRef<HTMLElement>(null);

  const coursePart = activePartId ? COURSE_PARTS[activePartId] : null;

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

      if (event.key.toLowerCase() === 'o' && !isInput) {
        event.preventDefault();
        setOverviewModalOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const visibleDotPoints = useMemo(() => {
    if (!coursePart || !activeGroup) return [];
    return coursePart.dotPoints.filter((dp) => dp.groupId === activeGroup);
  }, [coursePart, activeGroup]);

  const activeGroupIndex =
    coursePart && activeGroup
      ? coursePart.groups.findIndex((g) => g.id === activeGroup)
      : -1;
  const currentGroupMeta =
    coursePart && activeGroupIndex >= 0
      ? coursePart.groups[activeGroupIndex]
      : null;
  const prevGroup =
    coursePart && activeGroupIndex > 0
      ? coursePart.groups[activeGroupIndex - 1]
      : null;
  const nextGroup =
    coursePart &&
    activeGroupIndex >= 0 &&
    activeGroupIndex < coursePart.groups.length - 1
      ? coursePart.groups[activeGroupIndex + 1]
      : null;

  const handleSelectSubject = (subjectId: SubjectId) => {
    if (subjectId === activeSubjectId) {
      setActiveSubjectId(null);
      setActivePartId(null);
      setActiveGroup(null);
      setActiveDotPointId(null);
      mainScrollRef.current?.scrollTo({ top: 0 });
      return;
    }

    const meta = SUBJECTS.find((s) => s.id === subjectId);
    if (!meta) return;
    const part = COURSE_PARTS[meta.defaultPartId];
    setActiveSubjectId(subjectId);
    setActivePartId(meta.defaultPartId);
    setActiveGroup(part.groups[0].id);
    setActiveDotPointId(null);
    mainScrollRef.current?.scrollTo({ top: 0 });
  };

  const handleSelectPart = (partId: CoursePartId) => {
    const part = COURSE_PARTS[partId];
    setActivePartId(partId);
    setActiveGroup(part.groups[0].id);
    setActiveDotPointId(null);
    mainScrollRef.current?.scrollTo({ top: 0 });
  };

  const handleSelectGroup = (groupId: string) => {
    setActiveGroup(groupId);
    setActiveDotPointId(null);
    mainScrollRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectDotPoint = (groupId: string, dotPointId: string) => {
    setActiveGroup(groupId);
    setActiveDotPointId(dotPointId);

    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        const el = document.getElementById(dotPointId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    });
  };

  const handleSelectFromOverview = (
    subjectId: SubjectId,
    partId: CoursePartId,
    groupId: string,
    dotPointId?: string
  ) => {
    setActiveSubjectId(subjectId);
    setActivePartId(partId);
    setActiveGroup(groupId);
    setActiveDotPointId(dotPointId ?? null);
    setOverviewModalOpen(false);

    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        if (dotPointId) {
          const el = document.getElementById(dotPointId);
          if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'start' });
            return;
          }
        }
        mainScrollRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
      });
    });
  };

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
          <div className="flex min-w-0 items-center gap-2.5 sm:gap-3">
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
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setOverviewModalOpen(true)}
              aria-label="Syllabus overview"
              title="Syllabus overview (O)"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-line text-ink-muted transition-colors hover:bg-hover hover:text-ink-strong"
            >
              <BookOpen className="h-4 w-4" strokeWidth={1.75} />
            </button>
          </div>
        </header>

        <main ref={mainScrollRef} className="flex-1 overflow-y-auto">
          {coursePart && currentGroupMeta && (
            <div className="mx-auto max-w-3xl px-5 py-8 sm:px-8 sm:py-10">
              <div className="space-y-10">
                <div className="border-b border-line pb-5">
                  <h1 className="font-display text-3xl font-semibold tracking-tight text-ink-strong">
                    {currentGroupMeta.index}. {stripSyllabusCodes(currentGroupMeta.title)}
                  </h1>
                </div>

                <div className="space-y-10">
                  {visibleDotPoints.map((dp) => (
                    <DotPointArticle key={dp.id} dotPoint={dp} />
                  ))}
                </div>

                {(prevGroup || nextGroup) && (
                  <div className="flex items-center justify-between border-t border-line pt-6">
                    {prevGroup ? (
                      <button
                        type="button"
                        onClick={() => handleSelectGroup(prevGroup.id)}
                        className="inline-flex items-center gap-2 rounded-md border border-line px-3.5 py-2 text-xs font-medium text-ink-secondary hover:bg-hover hover:text-ink-strong"
                      >
                        <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.75} />
                        <span>
                          {prevGroup.index}. {stripSyllabusCodes(prevGroup.title)}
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
                          {nextGroup.index}. {stripSyllabusCodes(nextGroup.title)}
                        </span>
                        <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.75} />
                      </button>
                    ) : (
                      <span />
                    )}
                  </div>
                )}
              </div>
            </div>
          )}
        </main>
      </div>

      <SyllabusOverviewModal
        open={overviewModalOpen}
        activeSubjectId={activeSubjectId}
        activePartId={activePartId}
        activeGroup={activeGroup}
        activeDotPointId={activeDotPointId}
        onClose={() => setOverviewModalOpen(false)}
        onSelectLocation={handleSelectFromOverview}
      />
    </div>
  );
}

export default App;
