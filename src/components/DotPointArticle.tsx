import { useState } from 'react';
import { Check, ChevronDown, ChevronUp } from 'lucide-react';
import { SyllabusDotPoint } from '../types/syllabus';

interface DotPointArticleProps {
  dotPoint: SyllabusDotPoint;
  isReviewed: boolean;
  onToggleReviewed: (id: string) => void;
}

export function DotPointArticle({
  dotPoint,
  isReviewed,
  onToggleReviewed,
}: DotPointArticleProps) {
  const [scaffoldOpen, setScaffoldOpen] = useState(false);

  return (
    <article
      id={dotPoint.id}
      className="scroll-mt-8 border-b border-line pb-12 last:border-b-0"
    >
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-2 text-xs text-ink-subtle">
          <span className="font-mono tabular-nums font-medium text-ink-strong">
            {dotPoint.code}
          </span>
          <span aria-hidden="true">·</span>
          <span>{dotPoint.groupTitle}</span>
          <span aria-hidden="true">·</span>
          <span>NESA: {dotPoint.nesaKeywords.join(' / ')}</span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onToggleReviewed(dotPoint.id)}
            aria-pressed={isReviewed}
            className={`inline-flex items-center gap-1.5 rounded-md border px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
              isReviewed
                ? 'border-accent bg-accent text-accent-fg'
                : 'border-line bg-surface text-ink-secondary hover:bg-hover hover:text-ink-strong'
            }`}
          >
            <Check className="h-3.5 w-3.5" strokeWidth={2} />
            <span>{isReviewed ? 'Reviewed' : 'Mark Reviewed'}</span>
          </button>
        </div>
      </div>

      <h2 className="mt-3 font-display text-2xl font-semibold tracking-tight text-ink-strong">
        {dotPoint.syllabusTitle}
      </h2>

      <p className="mt-2 text-xs text-ink-subtle">
        <span className="font-medium text-ink-muted">Students learn to:</span>{' '}
        {dotPoint.learnTo}
      </p>

      <p className="mt-4 text-[15px] leading-relaxed text-ink-primary">
        {dotPoint.summary}
      </p>

      <div className="mt-7 space-y-6">
        {dotPoint.keyConcepts.map((block) => (
          <section key={block.heading} className="space-y-2.5">
            <h3 className="font-display text-base font-semibold text-ink-strong">
              {block.heading}
            </h3>
            <ul className="space-y-2 text-sm leading-relaxed text-ink-secondary">
              {block.points.map((point) => (
                <li key={point} className="flex gap-3">
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1 w-1 shrink-0 rounded-full bg-ink-faint"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </section>
        ))}

        {dotPoint.comparisonTable && (
          <section className="space-y-3 pt-1">
            <h3 className="font-display text-base font-semibold text-ink-strong">
              {dotPoint.comparisonTable.title}
            </h3>
            <div className="overflow-x-auto rounded-lg border border-line bg-surface">
              <table className="w-full border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-line bg-subtle">
                    {dotPoint.comparisonTable.columns.map((col) => (
                      <th
                        key={col}
                        className="px-4 py-2.5 text-xs font-semibold text-ink-strong whitespace-nowrap"
                      >
                        {col}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-line-subtle">
                  {dotPoint.comparisonTable.rows.map((row, rIdx) => (
                    <tr key={rIdx}>
                      {row.map((cell, cIdx) => (
                        <td
                          key={cIdx}
                          className={`px-4 py-3 align-top leading-relaxed ${
                            cIdx === 0
                              ? 'font-medium text-ink-strong'
                              : 'text-ink-secondary'
                          }`}
                        >
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {dotPoint.tensionAnalysis && (
          <section className="rounded-lg border border-line bg-surface p-4">
            <div className="text-xs font-medium text-ink-subtle">
              Tension · Community Interests vs Individual Rights & Freedoms
            </div>
            <p className="mt-1.5 text-sm leading-relaxed text-ink-secondary">
              {dotPoint.tensionAnalysis}
            </p>
          </section>
        )}

        {dotPoint.legislationAndInstruments.length > 0 && (
          <section className="space-y-3 pt-1">
            <h3 className="font-display text-base font-semibold text-ink-strong">
              Legislation & International Instruments
            </h3>
            <div className="divide-y divide-line-subtle rounded-lg border border-line bg-surface">
              {dotPoint.legislationAndInstruments.map((inst) => (
                <div
                  key={inst.name}
                  className="grid gap-1 px-4 py-3 sm:grid-cols-[240px_1fr] sm:gap-4"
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
                </div>
              ))}
            </div>
          </section>
        )}

        {dotPoint.cases.length > 0 && (
          <section className="space-y-3 pt-1">
            <h3 className="font-display text-base font-semibold text-ink-strong">
              Landmark Cases
            </h3>
            <div className="divide-y divide-line-subtle rounded-lg border border-line bg-surface">
              {dotPoint.cases.map((c) => (
                <div key={c.citation} className="px-4 py-3">
                  <div className="text-sm font-medium italic text-ink-strong">
                    {c.citation}
                  </div>
                  <p className="mt-1 text-sm leading-relaxed text-ink-secondary">
                    {c.principle}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        {dotPoint.nonLegalResponses.length > 0 && (
          <section className="space-y-3 pt-1">
            <h3 className="font-display text-base font-semibold text-ink-strong">
              Media & Non-Legal Responses
            </h3>
            <div className="divide-y divide-line-subtle rounded-lg border border-line bg-surface">
              {dotPoint.nonLegalResponses.map((resp) => (
                <div
                  key={resp.actor}
                  className="grid gap-1 px-4 py-3 sm:grid-cols-[240px_1fr] sm:gap-4"
                >
                  <div>
                    <div className="text-sm font-medium text-ink-strong">
                      {resp.actor}
                    </div>
                    <div className="text-xs text-ink-subtle">{resp.type}</div>
                  </div>
                  <p className="text-sm leading-relaxed text-ink-secondary">
                    {resp.impact}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        <section className="rounded-lg border border-line bg-faint p-4">
          <div className="text-xs font-medium text-ink-subtle">
            NESA Exam Judgement · {dotPoint.nesaFraming.directive}
          </div>
          <p className="mt-1.5 text-sm leading-relaxed text-ink-primary">
            {dotPoint.nesaFraming.judgement}
          </p>
        </section>

        <section className="rounded-lg border border-line bg-surface p-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <div className="text-xs text-ink-subtle">
                Practice Question · {dotPoint.examPractice.directive} ·{' '}
                <span className="font-mono tabular-nums">
                  {dotPoint.examPractice.marks} marks
                </span>
              </div>
              <p className="mt-1 text-sm font-medium text-ink-strong">
                {dotPoint.examPractice.question}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setScaffoldOpen((prev) => !prev)}
              className="inline-flex items-center gap-1.5 rounded-md border border-line px-3 py-1.5 text-xs font-medium text-ink-secondary transition-colors hover:bg-hover hover:text-ink-strong whitespace-nowrap shrink-0"
            >
              <span>{scaffoldOpen ? 'Hide Scaffold' : 'Show Scaffold'}</span>
              {scaffoldOpen ? (
                <ChevronUp className="h-3.5 w-3.5" strokeWidth={1.75} />
              ) : (
                <ChevronDown className="h-3.5 w-3.5" strokeWidth={1.75} />
              )}
            </button>
          </div>

          {scaffoldOpen && (
            <ol className="mt-4 space-y-1.5 border-t border-line-subtle pt-3 text-sm text-ink-secondary">
              {dotPoint.examPractice.scaffold.map((step, idx) => (
                <li key={step} className="flex gap-2.5">
                  <span className="font-mono text-xs tabular-nums text-ink-subtle pt-0.5">
                    0{idx + 1}.
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          )}
        </section>
      </div>
    </article>
  );
}
