import { Check, Moon, Sun, X } from 'lucide-react';
import {
  CoursePartBundle,
  CoursePartId,
} from '../types/syllabus';

interface SidebarProps {
  coursePart: CoursePartBundle;
  activePartId: CoursePartId;
  activeGroup: string;
  activeDotPointId: string | null;
  reviewedIds: Set<string>;
  isDark: boolean;
  mobileOpen: boolean;
  onSelectPart: (partId: CoursePartId) => void;
  onSelectGroup: (group: string) => void;
  onSelectDotPoint: (id: string) => void;
  onToggleTheme: () => void;
  onCloseMobile: () => void;
}

export function Sidebar({
  coursePart,
  activePartId,
  activeGroup,
  activeDotPointId,
  reviewedIds,
  isDark,
  mobileOpen,
  onSelectPart,
  onSelectGroup,
  onSelectDotPoint,
  onToggleTheme,
  onCloseMobile,
}: SidebarProps) {
  const totalCount = coursePart.dotPoints.length;
  const reviewedCount = coursePart.dotPoints.filter((dp) =>
    reviewedIds.has(dp.id)
  ).length;

  const navContent = (
    <aside className="flex h-full w-[280px] flex-col border-r border-line bg-sidebar">
      <div className="flex h-14 items-center justify-between border-b border-line px-5">
        <button
          type="button"
          onClick={() => {
            onSelectGroup('all');
            onCloseMobile();
          }}
          className="text-left font-display text-base font-semibold tracking-tight text-ink-strong whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-line-focus"
        >
          HSC Legal Studies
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

      <div className="border-b border-line-subtle px-4 py-3 space-y-3">
        <div
          role="tablist"
          aria-label="Core Syllabus Part"
          className="grid grid-cols-2 gap-1 rounded-lg bg-subtle p-1"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activePartId === 'crime'}
            onClick={() => {
              onSelectPart('crime');
              onCloseMobile();
            }}
            className={`rounded-md px-2 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
              activePartId === 'crime'
                ? 'bg-elevated text-ink-strong shadow-xs'
                : 'text-ink-muted hover:text-ink-strong'
            }`}
          >
            Part I: Crime
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activePartId === 'human-rights'}
            onClick={() => {
              onSelectPart('human-rights');
              onCloseMobile();
            }}
            className={`rounded-md px-2 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
              activePartId === 'human-rights'
                ? 'bg-elevated text-ink-strong shadow-xs'
                : 'text-ink-muted hover:text-ink-strong'
            }`}
          >
            Human Rights
          </button>
        </div>

        <div>
          <div className="flex items-center justify-between text-xs text-ink-subtle">
            <span>{coursePart.shortLabel}</span>
            <span className="font-mono tabular-nums text-ink-primary">
              {reviewedCount} / {totalCount}
            </span>
          </div>
          <div className="mt-1.5 h-1 w-full overflow-hidden rounded-sm bg-subtle">
            <div
              className="h-full bg-accent transition-transform duration-200 origin-left"
              style={{
                transform: `scaleX(${totalCount === 0 ? 0 : reviewedCount / totalCount})`,
              }}
            />
          </div>
        </div>
      </div>

      <nav
        aria-label="Syllabus sections"
        className="flex-1 overflow-y-auto px-3 py-4 space-y-5"
      >
        <div>
          <button
            type="button"
            onClick={() => {
              onSelectGroup('all');
              onCloseMobile();
            }}
            className={`flex w-full items-center justify-between rounded-md px-3 py-2 text-left text-sm transition-colors ${
              activeGroup === 'all' && !activeDotPointId
                ? 'bg-hover-strong font-medium text-ink-strong'
                : 'text-ink-muted hover:bg-hover hover:text-ink-primary'
            }`}
          >
            <span className="truncate">All Syllabus Sections</span>
            <span className="ml-2 font-mono text-xs tabular-nums text-ink-subtle">
              {totalCount}
            </span>
          </button>
        </div>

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
                className={`flex w-full items-baseline gap-2 rounded-md px-3 py-1.5 text-left text-xs font-medium transition-colors ${
                  isGroupActive
                    ? 'text-ink-strong'
                    : 'text-ink-subtle hover:text-ink-primary'
                }`}
              >
                <span className="font-mono tabular-nums text-ink-faint">
                  {group.index}.
                </span>
                <span className="leading-snug">{group.title}</span>
              </button>

              <div className="space-y-0.5 pl-2">
                {groupPoints.map((dp) => {
                  const isActive = activeDotPointId === dp.id;
                  const isReviewed = reviewedIds.has(dp.id);

                  return (
                    <button
                      key={dp.id}
                      type="button"
                      onClick={() => {
                        onSelectDotPoint(dp.id);
                        onCloseMobile();
                      }}
                      className={`group flex w-full items-center justify-between gap-2 rounded-md px-2.5 py-1.5 text-left text-[13px] leading-snug transition-colors ${
                        isActive
                          ? 'bg-hover-strong font-medium text-ink-strong'
                          : 'text-ink-muted hover:bg-hover hover:text-ink-primary'
                      }`}
                    >
                      <span className="flex min-w-0 items-baseline gap-2">
                        <span className="shrink-0 font-mono text-[11px] tabular-nums text-ink-subtle">
                          {dp.code}
                        </span>
                        <span className="truncate">{dp.syllabusTitle}</span>
                      </span>
                      {isReviewed && (
                        <Check
                          className="h-3.5 w-3.5 shrink-0 text-ink-strong"
                          strokeWidth={2}
                          aria-label="Reviewed"
                        />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </nav>

      <div className="border-t border-line p-3">
        <button
          type="button"
          onClick={onToggleTheme}
          className="flex w-full items-center justify-between rounded-md px-3 py-2 text-sm text-ink-muted transition-colors hover:bg-hover hover:text-ink-strong"
        >
          <span className="flex items-center gap-2.5 whitespace-nowrap">
            {isDark ? (
              <Sun className="h-4 w-4" strokeWidth={1.75} />
            ) : (
              <Moon className="h-4 w-4" strokeWidth={1.75} />
            )}
            <span>{isDark ? 'Light Mode' : 'Dark Mode'}</span>
          </span>
          <span className="font-mono text-[11px] text-ink-faint">
            {isDark ? 'Dark' : 'Light'}
          </span>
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
