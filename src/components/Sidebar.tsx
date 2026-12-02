import { Moon, Sun, X } from 'lucide-react';
import { COURSE_PARTS, SUBJECTS } from '../data/syllabusIndex';
import {
  CoursePartBundle,
  CoursePartId,
  SubjectId,
} from '../types/syllabus';

interface SidebarProps {
  coursePart: CoursePartBundle;
  activeSubjectId: SubjectId;
  activePartId: CoursePartId;
  activeGroup: string;
  activeDotPointId: string | null;
  isDark: boolean;
  mobileOpen: boolean;
  onSelectSubject: (subjectId: SubjectId) => void;
  onSelectPart: (partId: CoursePartId) => void;
  onSelectGroup: (group: string) => void;
  onSelectDotPoint: (groupId: string, dotPointId: string) => void;
  onToggleTheme: () => void;
  onCloseMobile: () => void;
}

export function Sidebar({
  coursePart,
  activeSubjectId,
  activePartId,
  activeGroup,
  activeDotPointId,
  isDark,
  mobileOpen,
  onSelectSubject,
  onSelectPart,
  onSelectGroup,
  onSelectDotPoint,
  onToggleTheme,
  onCloseMobile,
}: SidebarProps) {
  const subjectParts = Object.values(COURSE_PARTS).filter(
    (part) => part.subjectId === activeSubjectId
  );

  const navContent = (
    <aside className="flex h-full w-[264px] flex-col border-r border-line bg-sidebar">
      <div className="flex h-14 shrink-0 items-center justify-between border-b border-line px-5">
        <span className="font-display text-base font-semibold tracking-tight text-ink-strong whitespace-nowrap">
          HSC Study Notes
        </span>
        <button
          type="button"
          onClick={onCloseMobile}
          aria-label="Close navigation"
          className="flex h-9 w-9 items-center justify-center rounded-md text-ink-muted hover:bg-hover hover:text-ink-strong lg:hidden"
        >
          <X className="h-4 w-4" strokeWidth={1.75} />
        </button>
      </div>

      <div className="shrink-0 border-b border-line-subtle px-4 py-3 space-y-3">
        <div
          role="tablist"
          aria-label="Subject"
          className="grid grid-cols-2 gap-1 rounded-lg bg-subtle p-1"
        >
          {SUBJECTS.map((subj) => (
            <button
              key={subj.id}
              type="button"
              role="tab"
              aria-selected={activeSubjectId === subj.id}
              onClick={() => {
                onSelectSubject(subj.id);
                onCloseMobile();
              }}
              className={`rounded-md px-2 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                activeSubjectId === subj.id
                  ? 'bg-elevated text-ink-strong shadow-xs'
                  : 'text-ink-muted hover:text-ink-strong'
              }`}
            >
              {subj.label}
            </button>
          ))}
        </div>

        {subjectParts.length > 1 && (
          <div
            role="tablist"
            aria-label="Topic"
            className="flex items-center gap-4 border-b border-line-subtle px-1"
          >
            {subjectParts.map((part) => (
              <button
                key={part.id}
                type="button"
                role="tab"
                aria-selected={activePartId === part.id}
                onClick={() => {
                  onSelectPart(part.id);
                  onCloseMobile();
                }}
                className={`-mb-px border-b-2 pb-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  activePartId === part.id
                    ? 'border-ink-strong text-ink-strong'
                    : 'border-transparent text-ink-muted hover:text-ink-strong'
                }`}
              >
                {part.id === 'human-rights' ? 'Human Rights' : 'Crime'}
              </button>
            ))}
          </div>
        )}
      </div>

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
                <span className="leading-snug">{group.title}</span>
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
                      <span className="truncate">{dp.syllabusTitle}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </nav>

      <div className="shrink-0 border-t border-line p-3">
        <button
          type="button"
          onClick={onToggleTheme}
          className="flex w-full items-center gap-2.5 rounded-md px-3 py-2 text-sm text-ink-muted transition-colors hover:bg-hover hover:text-ink-strong"
        >
          {isDark ? (
            <Sun className="h-4 w-4" strokeWidth={1.75} />
          ) : (
            <Moon className="h-4 w-4" strokeWidth={1.75} />
          )}
          <span>{isDark ? 'Light Mode' : 'Dark Mode'}</span>
        </button>
      </div>
    </aside>
  );

  return (
    <>
      <div className="hidden lg:block lg:shrink-0">{navContent}</div>

      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-black/40 backdrop-blur-[1px]"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <div className="relative z-10 h-full">{navContent}</div>
        </div>
      )}
    </>
  );
}
