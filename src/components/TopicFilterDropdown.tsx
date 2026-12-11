import { useEffect, useMemo, useRef, useState } from 'react';
import { Check, ChevronDown, Minus } from 'lucide-react';
import { CoursePartBundle } from '../types/syllabus';
import { RichText } from './RichText';

interface TopicFilterDropdownProps {
  coursePart: CoursePartBundle;
  selectedIds: string[];
  countsByDotPoint: Record<string, number>;
  totalCount: number;
  onChange: (nextSelectedIds: string[]) => void;
}

export function TopicFilterDropdown({
  coursePart,
  selectedIds,
  countsByDotPoint,
  totalCount,
  onChange,
}: TopicFilterDropdownProps) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    const handleClickOutside = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [open]);

  const selectedSet = useMemo(() => new Set(selectedIds), [selectedIds]);
  const isAllSelected = selectedIds.length === 0;

  const selectedItemCount = useMemo(() => {
    if (isAllSelected) return totalCount;
    return selectedIds.reduce(
      (sum, id) => sum + (countsByDotPoint[id] ?? 0),
      0
    );
  }, [isAllSelected, selectedIds, countsByDotPoint, totalCount]);

  const buttonLabel = useMemo(() => {
    if (isAllSelected) {
      return `All topics (${totalCount})`;
    }
    if (selectedIds.length === 1) {
      const dp = coursePart.dotPoints.find((d) => d.id === selectedIds[0]);
      if (dp) {
        return `${dp.code} ${dp.syllabusTitle}`;
      }
    }
    return `${selectedIds.length} topics (${selectedItemCount})`;
  }, [
    isAllSelected,
    totalCount,
    selectedIds,
    coursePart.dotPoints,
    selectedItemCount,
  ]);

  const toggleDotPoint = (dotPointId: string) => {
    if (selectedSet.has(dotPointId)) {
      const next = selectedIds.filter((id) => id !== dotPointId);
      onChange(next);
    } else {
      const next = [...selectedIds, dotPointId];
      // Selecting every dot-point is equivalent to "All topics"
      if (next.length >= coursePart.dotPoints.length) {
        onChange([]);
      } else {
        onChange(next);
      }
    }
  };

  const toggleGroup = (groupId: string) => {
    const groupDotIds = coursePart.dotPoints
      .filter((dp) => dp.groupId === groupId)
      .map((dp) => dp.id);
    if (groupDotIds.length === 0) return;

    const allInGroupSelected =
      !isAllSelected && groupDotIds.every((id) => selectedSet.has(id));

    if (allInGroupSelected) {
      const next = selectedIds.filter((id) => !groupDotIds.includes(id));
      onChange(next);
    } else {
      const merged = Array.from(new Set([...selectedIds, ...groupDotIds]));
      if (merged.length >= coursePart.dotPoints.length) {
        onChange([]);
      } else {
        onChange(merged);
      }
    }
  };

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label="Filter by syllabus topics"
        className="inline-flex max-w-[260px] items-center justify-between gap-2 rounded-md border border-line bg-surface px-3 py-1.5 text-xs font-medium text-ink-primary transition-colors hover:border-line-strong hover:bg-hover focus:border-line-focus focus:outline-none"
      >
        <span className="truncate">{buttonLabel}</span>
        <ChevronDown
          className={`h-3.5 w-3.5 shrink-0 text-ink-muted transition-transform ${
            open ? 'rotate-180' : ''
          }`}
          strokeWidth={1.75}
        />
      </button>

      {open && (
        <div
          role="listbox"
          aria-multiselectable="true"
          className="absolute right-0 z-40 mt-1.5 w-[310px] sm:w-[340px] overflow-hidden rounded-lg border border-line bg-surface shadow-2xl"
        >
          <div className="flex items-center justify-between border-b border-line px-3 py-2 bg-subtle">
            <span className="font-mono text-[10px] uppercase tracking-wider text-ink-subtle">
              {isAllSelected
                ? 'All syllabus topics'
                : `${selectedIds.length} selected (${selectedItemCount})`}
            </span>
            <div className="flex items-center gap-2">
              {!isAllSelected && (
                <button
                  type="button"
                  onClick={() => onChange([])}
                  className="text-[11px] font-medium text-ink-strong hover:underline"
                >
                  All topics
                </button>
              )}
            </div>
          </div>

          <div className="max-h-[340px] overflow-y-auto p-1.5 space-y-2">
            {coursePart.groups.map((group) => {
              const groupPoints = coursePart.dotPoints.filter(
                (dp) => dp.groupId === group.id
              );
              const selectedInGroup = groupPoints.filter((dp) =>
                selectedSet.has(dp.id)
              ).length;
              const allGroupChecked =
                !isAllSelected &&
                groupPoints.length > 0 &&
                selectedInGroup === groupPoints.length;
              const someGroupChecked =
                !isAllSelected &&
                selectedInGroup > 0 &&
                selectedInGroup < groupPoints.length;

              return (
                <div key={group.id} className="space-y-0.5">
                  <button
                    type="button"
                    onClick={() => toggleGroup(group.id)}
                    className="flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-left text-[11px] font-semibold text-ink-strong hover:bg-hover"
                  >
                    <span
                      className={`flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded border ${
                        allGroupChecked || someGroupChecked
                          ? 'border-accent bg-accent text-accent-fg'
                          : 'border-line-strong bg-faint text-transparent'
                      }`}
                    >
                      {allGroupChecked ? (
                        <Check className="h-2.5 w-2.5" strokeWidth={2.5} />
                      ) : someGroupChecked ? (
                        <Minus className="h-2.5 w-2.5" strokeWidth={2.5} />
                      ) : null}
                    </span>
                    <span className="font-mono text-ink-faint">
                      {group.index}.
                    </span>
                    <span className="truncate">{group.title}</span>
                  </button>

                  <div className="space-y-0.5 pl-3">
                    {groupPoints.map((dp) => {
                      const isChecked = selectedSet.has(dp.id);
                      const count = countsByDotPoint[dp.id] ?? 0;

                      return (
                        <button
                          key={dp.id}
                          type="button"
                          role="option"
                          aria-selected={isChecked}
                          onClick={() => toggleDotPoint(dp.id)}
                          className={`flex w-full items-center justify-between gap-2 rounded-md px-2 py-1.5 text-left text-xs transition-colors ${
                            isChecked
                              ? 'bg-hover-strong text-ink-strong'
                              : 'text-ink-secondary hover:bg-hover hover:text-ink-strong'
                          }`}
                        >
                          <span className="flex min-w-0 items-center gap-2">
                            <span
                              className={`flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded border ${
                                isChecked
                                  ? 'border-accent bg-accent text-accent-fg'
                                  : 'border-line-strong bg-faint text-transparent'
                              }`}
                            >
                              {isChecked && (
                                <Check className="h-2.5 w-2.5" strokeWidth={2.5} />
                              )}
                            </span>
                            <span className="shrink-0 font-mono text-[10px] tabular-nums text-ink-subtle">
                              {dp.code}
                            </span>
                            <span className="truncate">
                              <RichText text={dp.syllabusTitle} />
                            </span>
                          </span>
                          <span className="shrink-0 font-mono text-[10px] tabular-nums text-ink-faint">
                            {count}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
