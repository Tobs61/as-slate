import { ChevronDown, PanelLeftClose, X } from 'lucide-react';
import { COURSE_PARTS, SUBJECTS } from '../data/syllabusIndex';
import { stripSyllabusCodes } from '../lib/syllabusLabels';
import {
  CoursePartBundle,
  CoursePartId,
  SubjectId,
} from '../types/syllabus';
import { RichText } from './RichText';

interface SidebarProps {
  coursePart: CoursePartBundle | null;
  activeSubjectId: SubjectId | null;
  activePartId: CoursePartId | null;
  activeGroup: string | null;
  activeDotPointId: string | null;
  desktopOpen: boolean;
  mobileOpen: boolean;
  onSelectSubject: (subjectId: SubjectId) => void;
  onSelectPart: (partId: CoursePartId) => void;
  onSelectGroup: (group: string) => void;
  onSelectDotPoint: (groupId: string, dotPointId: string) => void;
  onToggleDesktop: () => void;
  onCloseMobile: () => void;
}

const PART_DROPDOWN_LABELS: Record<CoursePartId, string> = {
  operations: 'Year 12 · Topic 1 · Operations',
  marketing: 'Year 12 · Topic 2 · Marketing',
  finance: 'Year 12 · Topic 3 · Finance',
  'human-resources': 'Year 12 · Topic 4 · Human Resources',
  crime: 'Year 12 · Part I · Crime',
  'human-rights': 'Year 12 · Part II · Human Rights',
  'module-5-advanced-mechanics': 'Year 12 · Module 5 · Advanced Mechanics',
  'ma-f1-functions': 'Year 11 · Functions',
  'ma-t1-t2-trig': 'Year 11 · Trigonometry',
  'ma-c1-calculus': 'Year 11 · Calculus',
  'ma-e1-exp-logs': 'Year 11 · Exp & Logs',
  'ma-s1-probability': 'Year 11 · Probability & RV',
  'ma-f2-graphing': 'Year 12 · Graphing Techniques',
  'ma-t3-trig-graphs': 'Year 12 · Trig Graphs',
  'ma-c2-c3-diff-calculus': 'Year 12 · Diff Calculus',
  'ma-c4-integral-calculus': 'Year 12 · Integral Calculus',
  'ma-m1-financial-maths': 'Year 12 · Financial Maths',
  'ma-s2-s3-statistics': 'Year 12 · Statistics & Normal',
};

export function Sidebar({
  coursePart,
  activeSubjectId,
  activePartId,
  activeGroup,
  activeDotPointId,
  desktopOpen,
  mobileOpen,
  onSelectSubject,
  onSelectPart,
  onSelectGroup,
  onSelectDotPoint,
  onToggleDesktop,
  onCloseMobile,
}: SidebarProps) {
  const subjectParts = activeSubjectId
    ? Object.values(COURSE_PARTS).filter(
        (part) => part.subjectId === activeSubjectId
      )
    : [];

  const navContent = (
    <aside className="flex h-full w-[268px] flex-col border-r border-line bg-sidebar">
      <div className="flex h-14 shrink-0 items-center justify-between border-b border-line px-5">
        <span className="font-display text-base font-semibold tracking-tight text-ink-strong whitespace-nowrap">
          Slate
        </span>
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={onToggleDesktop}
            aria-label="Collapse sidebar"
            title="Collapse sidebar ([)"
            className="hidden h-8 w-8 items-center justify-center rounded-md text-ink-muted hover:bg-hover hover:text-ink-strong lg:flex"
          >
            <PanelLeftClose className="h-4 w-4" strokeWidth={1.75} />
          </button>
          <button
            type="button"
            onClick={onCloseMobile}
            aria-label="Close navigation"
            className="flex h-9 w-9 items-center justify-center rounded-md text-ink-muted hover:bg-hover hover:text-ink-strong lg:hidden"
          >
            <X className="h-4 w-4" strokeWidth={1.75} />
          </button>
        </div>
      </div>

      <div className="shrink-0 border-b border-line-subtle px-4 py-3.5 space-y-3">
        <div className="space-y-1.5">
          <div className="font-mono text-[10px] uppercase tracking-wider text-ink-faint">
            Subject
          </div>
          <div
            role="group"
            aria-label="Select subject"
            className="flex flex-wrap items-center gap-1.5"
          >
            {SUBJECTS.map((subj) => {
              const isActive = subj.id === activeSubjectId;
              return (
                <button
                  key={subj.id}
                  type="button"
                  aria-pressed={isActive}
                  aria-label={
                    isActive ? `Unselect ${subj.label}` : subj.label
                  }
                  title={
                    isActive
                      ? `${subj.label} (click to unselect)`
                      : subj.label
                  }
                  onClick={() => {
                    onSelectSubject(subj.id);
                    onCloseMobile();
                  }}
                  className={`rounded-full px-2.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-wide transition-colors whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'bg-accent text-accent-fg'
                      : 'border border-line bg-surface text-ink-muted hover:border-line-strong hover:text-ink-primary'
                  }`}
                >
                  {subj.code}
                </button>
              );
            })}
          </div>
        </div>

        {activeSubjectId && activePartId && (
          <div className="space-y-1">
            <label
              htmlFor="sidebar-topic-select"
              className="block font-mono text-[10px] uppercase tracking-wider text-ink-faint"
            >
              Topic
            </label>
            <div className="relative">
              <select
                id="sidebar-topic-select"
                aria-label="Select topic"
                value={activePartId}
                onChange={(e) => {
                  onSelectPart(e.target.value as CoursePartId);
                  onCloseMobile();
                }}
                className="w-full appearance-none rounded-md border border-line bg-surface py-2 pl-3 pr-8 text-xs font-medium text-ink-strong transition-colors hover:border-line-strong focus:border-line-focus focus:outline-none"
              >
                {subjectParts.map((part) => (
                  <option key={part.id} value={part.id}>
                    {PART_DROPDOWN_LABELS[part.id]}
                  </option>
                ))}
              </select>
              <ChevronDown
                className="pointer-events-none absolute right-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-ink-muted"
                strokeWidth={1.75}
              />
            </div>
          </div>
        )}
      </div>

      {coursePart && (
        <nav
          aria-label="Chapters"
          className="flex-1 overflow-y-auto px-3 py-4 space-y-5"
        >
          {coursePart.groups.map((group) => {
            const groupPoints = coursePart.dotPoints.filter(
              (dp) => dp.groupId === group.id
            );
            const isGroupActive = activeGroup === group.id;

            return (
              <div key={group.id} className="space-y-1">
                <button
                  type="button"
                  onClick={() => {
                    onSelectGroup(group.id);
                    onCloseMobile();
                  }}
                  className={`flex w-full items-baseline gap-2 rounded-md px-2.5 py-1.5 text-left text-xs font-semibold transition-colors ${
                    isGroupActive
                      ? 'text-ink-strong'
                      : 'text-ink-subtle hover:text-ink-primary'
                  }`}
                >
                  <span className="shrink-0 font-mono tabular-nums text-ink-faint">
                    {group.index}.
                  </span>
                  <span className="leading-snug">
                    {stripSyllabusCodes(group.title)}
                  </span>
                </button>

                <div className="space-y-0.5 pl-2">
                  {groupPoints.map((dp) => {
                    const isActive = activeDotPointId === dp.id;

                    return (
                      <button
                        key={dp.id}
                        type="button"
                        onClick={() => {
                          onSelectDotPoint(group.id, dp.id);
                          onCloseMobile();
                        }}
                        className={`flex w-full items-baseline gap-2 rounded-md px-2.5 py-1.5 text-left text-[13px] leading-snug transition-colors ${
                          isActive
                            ? 'bg-hover-strong font-medium text-ink-strong'
                            : 'text-ink-muted hover:bg-hover hover:text-ink-primary'
                        }`}
                      >
                        <span className="shrink-0 font-mono text-[11px] tabular-nums text-ink-subtle">
                          {dp.code}
                        </span>
                        <span className="truncate">
                          <RichText text={dp.syllabusTitle} />
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </nav>
      )}
    </aside>
  );

  return (
    <>
      {desktopOpen && (
        <div className="hidden lg:block lg:shrink-0">{navContent}</div>
      )}

      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-[1px]"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <div className="relative z-10 h-full">{navContent}</div>
        </div>
      )}
    </>
  );
}
