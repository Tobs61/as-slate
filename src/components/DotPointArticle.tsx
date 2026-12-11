import { ReactNode } from 'react';
import { SyllabusDotPoint } from '../types/syllabus';
import { BusinessInteractive } from './BusinessInteractive';
import { MathPhysicsInteractive } from './MathPhysicsInteractive';
import { RichText } from './RichText';
import { SyllabusDiagram } from './SyllabusDiagram';

interface DotPointArticleProps {
  dotPoint: SyllabusDotPoint;
}

function splitVerticalSteps(text: string): string[] {
  const lines: string[] = [];
  let buf = '';
  let inInlineMath = false;
  let inDisplayMath = false;
  let parenDepth = 0;

  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    const next = text[i + 1] ?? '';

    if (!inDisplayMath && ch === '\\' && next === '(') {
      inInlineMath = true;
      buf += '\\(';
      i += 1;
      continue;
    }
    if (inInlineMath && ch === '\\' && next === ')') {
      inInlineMath = false;
      buf += '\\)';
      i += 1;
      continue;
    }
    if (!inInlineMath && ch === '$' && next === '$') {
      inDisplayMath = !inDisplayMath;
      buf += '$$';
      i += 1;
      continue;
    }

    if (!inInlineMath && !inDisplayMath) {
      if (ch === '(') parenDepth += 1;
      else if (ch === ')' && parenDepth > 0) parenDepth -= 1;
    }

    buf += ch;

    if (
      !inInlineMath &&
      !inDisplayMath &&
      parenDepth === 0 &&
      ch === '.' &&
      next === ' '
    ) {
      const rest = text.slice(i + 2);
      const startsNewStep =
        /^(?:[A-Z]|\\\(|\$\$)/.test(rest) &&
        !/^(?:e\.g\.|i\.e\.|p\.a\.|vs\.)$/i.test(buf.trim().slice(-4));
      if (startsNewStep && buf.trim().length > 18) {
        lines.push(buf.trim());
        buf = '';
        i += 1;
      }
    }
  }

  if (buf.trim()) lines.push(buf.trim());
  return lines.length > 0 ? lines : [text];
}

function splitVerticalBlocks(text: string, autoSplitSentences: boolean): string[] {
  const blocks: string[] = [];
  const mathRegex = /\$\$[\s\S]+?\$\$/g;
  let lastIdx = 0;

  const pushTextChunk = (chunk: string) => {
    const rawLines = chunk.split('\n');
    for (const raw of rawLines) {
      const line = raw.trim();
      if (!line) continue;
      if (autoSplitSentences && !/^\d+\.\s+/.test(line) && !line.startsWith('- ')) {
        blocks.push(...splitVerticalSteps(line));
      } else {
        blocks.push(line);
      }
    }
  };

  for (const match of text.matchAll(mathRegex)) {
    const idx = match.index ?? 0;
    if (idx > lastIdx) {
      pushTextChunk(text.slice(lastIdx, idx));
    }
    blocks.push(match[0].trim());
    lastIdx = idx + match[0].length;
  }

  if (lastIdx < text.length) {
    pushTextChunk(text.slice(lastIdx));
  }

  return blocks.length > 0 ? blocks : [text];
}

function renderFormattedText(text: string): ReactNode {
  const colonIdx = text.indexOf(':');
  if (colonIdx > 0 && colonIdx <= 52) {
    const lead = text.slice(0, colonIdx + 1);
    const rest = text.slice(colonIdx + 1);
    const hasUnbalancedParens =
      (lead.match(/\(/g)?.length ?? 0) !== (lead.match(/\)/g)?.length ?? 0);
    const containsMathOrEq =
      lead.includes('\\(') || lead.includes('$$') || lead.includes('=');

    if (!hasUnbalancedParens && !containsMathOrEq && rest.trim().length > 0) {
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

function renderVerticalStepBlocks(
  text: string,
  autoSplitSentences: boolean
): ReactNode {
  const blocks = splitVerticalBlocks(text, autoSplitSentences);
  if (blocks.length === 1 && !blocks[0].startsWith('$$')) {
    return renderFormattedText(blocks[0]);
  }

  return (
    <div className="katex-left space-y-2">
      {blocks.map((block, idx) => {
        if (block.startsWith('$$') && block.endsWith('$$')) {
          return (
            <div
              key={idx}
              className="overflow-x-auto rounded-md border border-line-subtle bg-surface/60 px-3 py-1.5 text-ink-strong"
            >
              <RichText text={block} />
            </div>
          );
        }

        const numMatch = block.match(/^(\d+)\.\s+([\s\S]+)$/);
        if (numMatch) {
          return (
            <div key={idx} className="flex items-baseline gap-2.5">
              <span className="w-5 shrink-0 font-mono text-xs tabular-nums text-ink-subtle">
                {numMatch[1]}.
              </span>
              <div className="min-w-0 flex-1">
                {renderFormattedText(numMatch[2])}
              </div>
            </div>
          );
        }

        if (block.startsWith('- ')) {
          return (
            <div key={idx} className="flex gap-2.5 pl-1">
              <span
                aria-hidden="true"
                className="mt-[9px] h-1 w-1 shrink-0 rounded-full bg-ink-faint"
              />
              <div className="min-w-0 flex-1">
                {renderFormattedText(block.slice(2).trim())}
              </div>
            </div>
          );
        }

        return <div key={idx}>{renderFormattedText(block)}</div>;
      })}
    </div>
  );
}

function renderConceptItem(item: string, idx: number): ReactNode {
  if (item.startsWith('¶ ')) {
    return (
      <p
        key={idx}
        className="max-w-[68ch] text-sm leading-relaxed text-ink-secondary"
      >
        <RichText text={item.slice(2)} />
      </p>
    );
  }

  if (item.startsWith('> ')) {
    return (
      <div
        key={idx}
        className="rounded-lg border border-line bg-subtle px-4 py-3 text-sm leading-relaxed text-ink-secondary"
      >
        {renderFormattedText(item.slice(2).trim())}
      </div>
    );
  }

  if (item.startsWith('$$')) {
    return (
      <div
        key={idx}
        className="katex-left rounded-lg border border-line bg-surface px-4 py-2.5 text-sm text-ink-strong"
      >
        <RichText text={item} />
      </div>
    );
  }

  const numberedMatch = item.match(/^(\d+)\.\s+(.+)$/);
  if (numberedMatch) {
    return (
      <div key={idx} className="flex gap-3 text-sm leading-relaxed text-ink-secondary">
        <span className="mt-0.5 w-5 shrink-0 font-mono text-xs tabular-nums text-ink-subtle">
          {numberedMatch[1]}.
        </span>
        <span>{renderFormattedText(numberedMatch[2])}</span>
      </div>
    );
  }

  return (
    <div key={idx} className="flex gap-3 text-sm leading-relaxed text-ink-secondary">
      <span
        aria-hidden="true"
        className="mt-[9px] h-1 w-1 shrink-0 rounded-full bg-ink-faint"
      />
      <span>{renderFormattedText(item)}</span>
    </div>
  );
}

export function DotPointArticle({ dotPoint }: DotPointArticleProps) {
  const isStem =
    dotPoint.id.startsWith('ma-') || dotPoint.id.startsWith('phys-');

  const formulas = dotPoint.legislationAndInstruments.filter(
    (inst) => inst.jurisdiction === 'Formula'
  );
  const workedExamples = dotPoint.legislationAndInstruments.filter(
    (inst) => inst.jurisdiction === 'Worked Example'
  );
  const otherInstruments = dotPoint.legislationAndInstruments.filter(
    (inst) =>
      inst.jurisdiction !== 'Formula' && inst.jurisdiction !== 'Worked Example'
  );
  const hasReferences =
    otherInstruments.length > 0 || dotPoint.cases.length > 0;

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

      <SyllabusDiagram dotPointId={dotPoint.id} />
      <BusinessInteractive dotPointId={dotPoint.id} />
      <MathPhysicsInteractive dotPointId={dotPoint.id} />

      <div className="mt-6 space-y-6">
        {dotPoint.keyConcepts.map((block) => (
          <section key={block.heading} className="space-y-2.5">
            <h3 className="font-display text-sm font-semibold text-ink-strong">
              {block.heading}
            </h3>
            <div className="space-y-2">
              {block.points.map((point, idx) => renderConceptItem(point, idx))}
            </div>
          </section>
        ))}

        {formulas.length > 0 && (
          <section className="space-y-2.5 pt-1">
            <h3 className="font-display text-sm font-semibold text-ink-strong">
              Formulas
            </h3>
            <div className="space-y-2.5">
              {formulas.map((f) => {
                const formulaBlocks = splitVerticalBlocks(f.detail, false);
                return (
                  <div
                    key={f.name}
                    className="rounded-lg border border-line bg-surface px-4 py-3"
                  >
                    <div className="text-xs font-medium text-ink-subtle">
                      <RichText text={f.name} />
                    </div>
                    <div className="katex-left mt-2 space-y-1.5 font-mono text-[13px] tabular-nums leading-relaxed text-ink-strong">
                      {formulaBlocks.map((blk, bIdx) => (
                        <div key={bIdx} className="overflow-x-auto">
                          <RichText text={blk} />
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {workedExamples.length > 0 && (
          <section className="space-y-2.5 pt-1">
            <h3 className="font-display text-sm font-semibold text-ink-strong">
              Worked Examples
            </h3>
            <div className="space-y-2.5">
              {workedExamples.map((ex) => (
                <div
                  key={ex.name}
                  className="rounded-lg border border-line bg-subtle px-4 py-3.5"
                >
                  <div className="text-sm font-semibold text-ink-strong">
                    <RichText text={ex.name} />
                  </div>
                  <div className="mt-2 border-t border-line-subtle pt-2.5 text-sm leading-relaxed text-ink-secondary">
                    {isStem ? (
                      renderVerticalStepBlocks(ex.detail, true)
                    ) : (
                      <RichText text={ex.detail} />
                    )}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {dotPoint.comparisonTable && (
          <section className="space-y-2.5 pt-1">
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

        {hasReferences && (
          <section className="space-y-2 pt-1">
            <h3 className="font-display text-sm font-semibold text-ink-strong">
              {isStem
                ? 'Key Problem Archetypes & Proofs'
                : 'Key Evidence, Laws & Cases'}
            </h3>
            <dl className="divide-y divide-line-subtle border-y border-line-subtle">
              {otherInstruments.map((inst) => (
                <div
                  key={inst.name}
                  className={
                    isStem
                      ? 'space-y-1.5 py-3'
                      : 'grid gap-1 py-2.5 sm:grid-cols-[210px_1fr] sm:gap-4'
                  }
                >
                  <dt className="text-sm font-medium text-ink-strong">
                    <RichText text={inst.name} />
                  </dt>
                  <dd className="text-sm leading-relaxed text-ink-secondary">
                    {isStem ? (
                      renderVerticalStepBlocks(inst.detail, true)
                    ) : (
                      <RichText text={inst.detail} />
                    )}
                  </dd>
                </div>
              ))}

              {dotPoint.cases.map((c) => (
                <div
                  key={c.citation}
                  className={
                    isStem
                      ? 'space-y-1.5 py-3'
                      : 'grid gap-1 py-2.5 sm:grid-cols-[210px_1fr] sm:gap-4'
                  }
                >
                  <dt
                    className={`text-sm font-medium text-ink-strong ${
                      isStem ? '' : 'italic'
                    }`}
                  >
                    <RichText text={c.citation} />
                  </dt>
                  <dd className="text-sm leading-relaxed text-ink-secondary">
                    {isStem ? (
                      renderVerticalStepBlocks(c.principle, true)
                    ) : (
                      <RichText text={c.principle} />
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          </section>
        )}
      </div>
    </article>
  );
}
