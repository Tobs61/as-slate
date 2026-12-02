import { useMemo, useState } from 'react';
import { CoursePartBundle } from '../types/syllabus';

interface CasesStatutesViewProps {
  coursePart: CoursePartBundle;
  searchQuery: string;
  onNavigateDotPoint: (id: string) => void;
}

type JurisdictionFilter =
  | 'All'
  | 'International'
  | 'Commonwealth'
  | 'NSW'
  | 'Comparative';

export function CasesStatutesView({
  coursePart,
  searchQuery,
  onNavigateDotPoint,
}: CasesStatutesViewProps) {
  const [jurisdiction, setJurisdiction] = useState<JurisdictionFilter>('All');

  const query = searchQuery.trim().toLowerCase();

  const instruments = useMemo(() => {
    const items = coursePart.dotPoints.flatMap((dp) =>
      dp.legislationAndInstruments.map((inst) => ({
        ...inst,
        dotPointId: dp.id,
        dotPointCode: dp.code,
        dotPointTitle: dp.syllabusTitle,
      }))
    );

    return items.filter((item) => {
      if (jurisdiction !== 'All' && item.jurisdiction !== jurisdiction) {
        return false;
      }
      if (!query) return true;
      return (
        item.name.toLowerCase().includes(query) ||
        item.detail.toLowerCase().includes(query) ||
        item.dotPointTitle.toLowerCase().includes(query)
      );
    });
  }, [coursePart, jurisdiction, query]);

  const cases = useMemo(() => {
    const items = coursePart.dotPoints.flatMap((dp) =>
      dp.cases.map((c) => ({
        ...c,
        dotPointId: dp.id,
        dotPointCode: dp.code,
        dotPointTitle: dp.syllabusTitle,
      }))
    );

    return items.filter((item) => {
      if (!query) return true;
      return (
        item.citation.toLowerCase().includes(query) ||
        item.principle.toLowerCase().includes(query) ||
        item.dotPointTitle.toLowerCase().includes(query)
      );
    });
  }, [coursePart, query]);

  const filters: JurisdictionFilter[] = [
    'All',
    'NSW',
    'Commonwealth',
    'International',
    'Comparative',
  ];

  return (
    <div className="space-y-10">
      <div className="border-b border-line pb-6">
        <div className="text-xs text-ink-subtle">
          {coursePart.shortLabel} ·{' '}
          <span className="font-mono tabular-nums">{instruments.length}</span>{' '}
          Instruments ·{' '}
          <span className="font-mono tabular-nums">{cases.length}</span> Cases
        </div>
        <h1 className="mt-2 font-display text-3xl font-semibold tracking-tight text-ink-strong">
          Cases, Legislation & Treaties
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink-secondary">
          Consolidated legal authority across {coursePart.overview.coursePart}.
          Select any section link to jump straight to its full syllabus notes.
        </p>
      </div>

      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2 className="font-display text-lg font-semibold text-ink-strong">
            Legislation & International Instruments
          </h2>

          <div
            role="tablist"
            aria-label="Filter by jurisdiction"
            className="flex flex-wrap items-center gap-1 rounded-lg bg-subtle p-1"
          >
            {filters.map((item) => (
              <button
                key={item}
                type="button"
                role="tab"
                aria-selected={jurisdiction === item}
                onClick={() => setJurisdiction(item)}
                className={`rounded-md px-3 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  jurisdiction === item
                    ? 'bg-elevated text-ink-strong shadow-xs'
                    : 'text-ink-muted hover:text-ink-strong'
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        {instruments.length === 0 ? (
          <div className="rounded-lg border border-line bg-faint p-6 text-sm text-ink-muted">
            No legislation or treaties match your current filter.
          </div>
        ) : (
          <div className="divide-y divide-line-subtle rounded-lg border border-line bg-surface">
            {instruments.map((inst) => (
              <div
                key={`${inst.dotPointId}-${inst.name}`}
                className="grid gap-2 px-4 py-3.5 md:grid-cols-[260px_1fr_auto] md:items-start md:gap-4"
              >
                <div>
                  <div className="text-sm font-medium text-ink-strong">
                    {inst.name}
                  </div>
                  <div className="text-xs text-ink-subtle">
                    {inst.jurisdiction}
                  </div>
                </div>
                <p className="text-sm leading-relaxed text-ink-secondary">
                  {inst.detail}
                </p>
                <button
                  type="button"
                  onClick={() => onNavigateDotPoint(inst.dotPointId)}
                  className="justify-self-start font-mono text-xs tabular-nums text-ink-muted underline-offset-4 hover:text-ink-strong hover:underline whitespace-nowrap shrink-0"
                >
                  Section {inst.dotPointCode}
                </button>
              </div>
            ))}
          </div>
        )}
      </section>

      <section className="space-y-4">
        <h2 className="font-display text-lg font-semibold text-ink-strong">
          Landmark Cases
        </h2>

        {cases.length === 0 ? (
          <div className="rounded-lg border border-line bg-faint p-6 text-sm text-ink-muted">
            No landmark cases match your search query.
          </div>
        ) : (
          <div className="divide-y divide-line-subtle rounded-lg border border-line bg-surface">
            {cases.map((c) => (
              <div
                key={`${c.dotPointId}-${c.citation}`}
                className="grid gap-2 px-4 py-3.5 md:grid-cols-[1fr_auto] md:items-start md:gap-4"
              >
                <div>
                  <div className="text-sm font-medium italic text-ink-strong">
                    {c.citation}
                  </div>
                  <p className="mt-1 text-sm leading-relaxed text-ink-secondary">
                    {c.principle}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigateDotPoint(c.dotPointId)}
                  className="justify-self-start font-mono text-xs tabular-nums text-ink-muted underline-offset-4 hover:text-ink-strong hover:underline whitespace-nowrap shrink-0"
                >
                  Section {c.dotPointCode}
                </button>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
