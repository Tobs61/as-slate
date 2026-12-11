import { ReactNode, useState } from 'react';
import { FileText } from 'lucide-react';
import { SyllabusDotPoint } from '../types/syllabus';
import { Modal } from './Modal';
import { RichText } from './RichText';

interface DotPointArticleProps {
  dotPoint: SyllabusDotPoint;
}

function renderBulletPoint(text: string): ReactNode {
  const colonIdx = text.indexOf(':');
  if (colonIdx > 0 && colonIdx <= 52) {
    const lead = text.slice(0, colonIdx + 1);
    const rest = text.slice(colonIdx + 1);
    const hasUnbalancedParens =
      (lead.match(/\(/g)?.length ?? 0) !== (lead.match(/\)/g)?.length ?? 0);

    if (!hasUnbalancedParens && rest.trim().length > 0) {
      return (
        <>
          <span className="font-medium text-ink-strong">
            <RichText text={lead} />
          </span>{' '}
          <RichText text={rest.trim()} />
        </>
      );
    }
  }
  return <RichText text={text} />;
}

export function DotPointArticle({ dotPoint }: DotPointArticleProps) {
  const [questionModalOpen, setQuestionModalOpen] = useState(false);

  const hasExamples =
    dotPoint.legislationAndInstruments.length > 0 || dotPoint.cases.length > 0;

  return (
    <article
      id={dotPoint.id}
      className="scroll-mt-6 border-b border-line pb-10 last:border-b-0"
    >
      <div className="font-mono text-xs tabular-nums text-ink-subtle">
        {dotPoint.code}
      </div>

      <h2 className="mt-1.5 font-display text-2xl font-semibold tracking-tight text-ink-strong">
        <RichText text={dotPoint.syllabusTitle} />
      </h2>

      <p className="mt-3 max-w-[68ch] text-[15px] leading-relaxed text-ink-primary">
        <RichText text={dotPoint.summary} />
      </p>

      <div className="mt-6 space-y-5">
        {dotPoint.keyConcepts.map((block) => (
          <section key={block.heading} className="space-y-2">
            <h3 className="font-display text-sm font-semibold text-ink-strong">
              {block.heading}
            </h3>
            <ul className="space-y-2 text-sm leading-relaxed text-ink-secondary">
              {block.points.map((point) => (
                <li key={point} className="flex gap-3">
                  <span
                    aria-hidden="true"
                    className="mt-[9px] h-1 w-1 shrink-0 rounded-full bg-ink-faint"
                  />
                  <span>{renderBulletPoint(point)}</span>
                </li>
              ))}
            </ul>
          </section>
        ))}

        {dotPoint.comparisonTable && (
          <section className="space-y-2 pt-1">
            <h3 className="font-display text-sm font-semibold text-ink-strong">
              {dotPoint.comparisonTable.title}
            </h3>
            <div className="overflow-x-auto rounded-lg border border-line bg-surface">
              <table className="w-full border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-line bg-subtle">
                    {dotPoint.comparisonTable.columns.map((col) => (
                      <th
                        key={col}
                        className="px-4 py-2 text-xs font-semibold text-ink-strong whitespace-nowrap"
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
                          className={`px-4 py-2.5 align-top leading-relaxed ${
                            cIdx === 0
                              ? 'font-medium text-ink-strong'
                              : 'text-ink-secondary'
                          }`}
                        >
                          <RichText text={cell} />
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {hasExamples && (
          <section className="space-y-2 pt-1">
            <h3 className="font-display text-sm font-semibold text-ink-strong">
              Key Examples, Laws &amp; Formulas
            </h3>
            <dl className="divide-y divide-line-subtle border-y border-line-subtle">
              {dotPoint.legislationAndInstruments.map((inst) => (
                <div
                  key={inst.name}
                  className="grid gap-1 py-2.5 sm:grid-cols-[210px_1fr] sm:gap-4"
                >
                  <dt className="text-sm font-medium text-ink-strong">
                    <RichText text={inst.name} />
                  </dt>
                  <dd
                    className={`text-sm leading-relaxed text-ink-secondary ${
                      inst.jurisdiction === 'Formula'
                        ? 'font-mono text-[13px] tabular-nums text-ink-primary'
                        : ''
                    }`}
                  >
                    <RichText text={inst.detail} />
                  </dd>
                </div>
              ))}

              {dotPoint.cases.map((c) => (
                <div
                  key={c.citation}
                  className="grid gap-1 py-2.5 sm:grid-cols-[210px_1fr] sm:gap-4"
                >
                  <dt className="text-sm font-medium italic text-ink-strong">
                    <RichText text={c.citation} />
                  </dt>
                  <dd className="text-sm leading-relaxed text-ink-secondary">
                    <RichText text={c.principle} />
                  </dd>
                </div>
              ))}
            </dl>
          </section>
        )}

        <div className="pt-1">
          <button
            type="button"
            onClick={() => setQuestionModalOpen(true)}
            className="inline-flex items-center gap-2 rounded-md border border-line bg-surface px-3 py-1.5 text-xs font-medium text-ink-secondary transition-colors hover:border-line-strong hover:bg-hover hover:text-ink-strong"
          >
            <FileText className="h-3.5 w-3.5" strokeWidth={1.75} />
            <span>
              Sample Exam Question ({dotPoint.examPractice.marks}m)
            </span>
          </button>
        </div>
      </div>

      <Modal
        open={questionModalOpen}
        onClose={() => setQuestionModalOpen(false)}
        subtitle={`${dotPoint.code} · NESA ${dotPoint.examPractice.directive} · ${dotPoint.examPractice.marks} Marks`}
        title={dotPoint.syllabusTitle}
        maxWidthClass="max-w-xl"
      >
        <div className="space-y-5">
          <div className="rounded-lg border border-line bg-subtle p-4">
            <div className="font-mono text-[11px] uppercase tracking-wider text-ink-subtle">
              Exam Question
            </div>
            <p className="mt-1.5 text-sm font-medium leading-relaxed text-ink-strong">
              <RichText text={dotPoint.examPractice.question} />
            </p>
          </div>

          <div className="space-y-2.5">
            <div className="font-mono text-[11px] uppercase tracking-wider text-ink-subtle">
              Band 6 Response Scaffold
            </div>
            <ol className="space-y-2 text-sm leading-relaxed text-ink-secondary">
              {dotPoint.examPractice.scaffold.map((step, idx) => (
                <li key={step} className="flex gap-3">
                  <span className="mt-0.5 font-mono text-xs tabular-nums text-ink-subtle">
                    {String(idx + 1).padStart(2, '0')}.
                  </span>
                  <span>
                    <RichText text={step} />
                  </span>
                </li>
              ))}
            </ol>
          </div>

          {dotPoint.tensionAnalysis && (
            <div className="rounded-lg border border-line-subtle bg-faint p-3.5">
              <div className="font-mono text-[11px] uppercase tracking-wider text-ink-subtle">
                Key Strategic / Legal Tension
              </div>
              <p className="mt-1 text-xs leading-relaxed text-ink-secondary">
                <RichText text={dotPoint.tensionAnalysis} />
              </p>
            </div>
          )}

          <div className="border-t border-line-subtle pt-3 text-xs leading-relaxed text-ink-muted">
            <span className="font-semibold text-ink-strong">
              NESA {dotPoint.nesaFraming.directive} Takeaway:
            </span>{' '}
            <RichText text={dotPoint.nesaFraming.judgement} />
          </div>
        </div>
      </Modal>
    </article>
  );
}
