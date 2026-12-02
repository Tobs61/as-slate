import { useMemo, useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { CoursePartBundle, NesaDirective } from '../types/syllabus';

interface ExamPracticeViewProps {
  coursePart: CoursePartBundle;
  searchQuery: string;
  onNavigateDotPoint: (id: string) => void;
}

export function ExamPracticeView({
  coursePart,
  searchQuery,
  onNavigateDotPoint,
}: ExamPracticeViewProps) {
  const [directiveFilter, setDirectiveFilter] = useState<'All' | NesaDirective>(
    'All'
  );
  const [openIds, setOpenIds] = useState<Set<string>>(new Set());

  const directives = useMemo<('All' | NesaDirective)[]>(() => {
    const present = new Set<NesaDirective>();
    for (const dp of coursePart.dotPoints) {
      present.add(dp.examPractice.directive);
      for (const kw of dp.nesaKeywords) {
        present.add(kw);
      }
    }
    return ['All', ...Array.from(present)];
  }, [coursePart]);

  const query = searchQuery.trim().toLowerCase();

  const prompts = useMemo(() => {
    return coursePart.dotPoints.filter((dp) => {
      if (
        directiveFilter !== 'All' &&
        dp.examPractice.directive !== directiveFilter &&
        !dp.nesaKeywords.includes(directiveFilter)
      ) {
        return false;
      }
      if (!query) return true;
      return (
        dp.examPractice.question.toLowerCase().includes(query) ||
        dp.syllabusTitle.toLowerCase().includes(query) ||
        dp.examPractice.scaffold.some((s) => s.toLowerCase().includes(query))
      );
    });
  }, [coursePart, directiveFilter, query]);

  const toggleOpen = (id: string) => {
    setOpenIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  return (
    <div className="space-y-8">
      <div className="border-b border-line pb-6">
        <div className="text-xs text-ink-subtle">
          {coursePart.shortLabel} · NESA Key-Word Practice ·{' '}
          <span className="font-mono tabular-nums">{prompts.length}</span>{' '}
          Questions
        </div>
        <h1 className="mt-2 font-display text-3xl font-semibold tracking-tight text-ink-strong">
          Exam Practice & Band 6 Scaffolds
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink-secondary">
          Practice HSC short-answer and extended-response questions mapped
          directly to each syllabus dot-point and NESA directive verb.
        </p>
      </div>

      <div
        role="tablist"
        aria-label="Filter by NESA directive"
        className="flex flex-wrap items-center gap-1 rounded-lg bg-subtle p-1 w-fit"
      >
        {directives.map((dir) => (
          <button
            key={dir}
            type="button"
            role="tab"
            aria-selected={directiveFilter === dir}
            onClick={() => setDirectiveFilter(dir)}
            className={`rounded-md px-3 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
              directiveFilter === dir
                ? 'bg-elevated text-ink-strong shadow-xs'
                : 'text-ink-muted hover:text-ink-strong'
            }`}
          >
            {dir}
          </button>
        ))}
      </div>

      {prompts.length === 0 ? (
        <div className="rounded-lg border border-line bg-faint p-6 text-sm text-ink-muted">
          No practice questions match this NESA directive or search filter.
        </div>
      ) : (
        <div className="space-y-4">
          {prompts.map((dp) => {
            const isOpen = openIds.has(dp.id);

            return (
              <div
                key={dp.id}
                className="rounded-lg border border-line bg-surface p-5"
              >
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="space-y-1">
                    <div className="text-xs text-ink-subtle">
                      <span className="font-mono tabular-nums font-medium text-ink-strong">
                        {dp.code}
                      </span>{' '}
                      <span aria-hidden="true">·</span>{' '}
                      <span>{dp.examPractice.directive}</span>{' '}
                      <span aria-hidden="true">·</span>{' '}
                      <span className="font-mono tabular-nums">
                        {dp.examPractice.marks} marks
                      </span>
                    </div>
                    <h2 className="font-display text-base font-semibold text-ink-strong">
                      {dp.examPractice.question}
                    </h2>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => onNavigateDotPoint(dp.id)}
                      className="rounded-md border border-line px-3 py-1.5 text-xs font-medium text-ink-secondary transition-colors hover:bg-hover hover:text-ink-strong whitespace-nowrap shrink-0"
                    >
                      Open Notes
                    </button>
                    <button
                      type="button"
                      onClick={() => toggleOpen(dp.id)}
                      className="inline-flex items-center gap-1.5 rounded-md bg-accent px-3 py-1.5 text-xs font-medium text-accent-fg transition-colors hover:bg-accent-hover whitespace-nowrap shrink-0"
                    >
                      <span>{isOpen ? 'Hide Scaffold' : 'Show Scaffold'}</span>
                      {isOpen ? (
                        <ChevronUp className="h-3.5 w-3.5" strokeWidth={1.75} />
                      ) : (
                        <ChevronDown
                          className="h-3.5 w-3.5"
                          strokeWidth={1.75}
                        />
                      )}
                    </button>
                  </div>
                </div>

                {isOpen && (
                  <div className="mt-4 space-y-3 border-t border-line-subtle pt-4">
                    <ol className="space-y-1.5 text-sm text-ink-secondary">
                      {dp.examPractice.scaffold.map((step, idx) => (
                        <li key={step} className="flex gap-2.5">
                          <span className="font-mono text-xs tabular-nums text-ink-subtle pt-0.5">
                            0{idx + 1}.
                          </span>
                          <span>{step}</span>
                        </li>
                      ))}
                    </ol>
                    <div className="border-t border-line-subtle pt-3 text-xs leading-relaxed text-ink-muted">
                      <span className="font-medium text-ink-strong">
                        Band 6 Judgement:
                      </span>{' '}
                      {dp.nesaFraming.judgement}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
