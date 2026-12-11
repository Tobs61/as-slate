import { Fragment, useLayoutEffect, useRef } from 'react';
import katex from 'katex';

interface KatexNodeProps {
  expr: string;
  displayMode: boolean;
}

function KatexNode({ expr, displayMode }: KatexNodeProps) {
  const elRef = useRef<HTMLSpanElement>(null);

  useLayoutEffect(() => {
    if (!elRef.current) return;
    katex.render(expr, elRef.current, {
      displayMode,
      throwOnError: false,
      trust: false,
      strict: false,
    });
  }, [expr, displayMode]);

  if (displayMode) {
    return (
      <span
        ref={elRef}
        className="my-2 block overflow-x-auto py-1 text-ink-strong"
      />
    );
  }

  return (
    <span
      ref={elRef}
      className="inline-block align-baseline text-ink-primary"
    />
  );
}

interface RichTextProps {
  text: string;
  italicClassName?: string;
}

const TOKEN_REGEX =
  /(\$\$[\s\S]+?\$\$|\\\[[\s\S]+?\\\]|\\\([\s\S]+?\\\)|\*[^*\n]+\*)/g;

export function RichText({
  text,
  italicClassName = 'italic text-ink-primary',
}: RichTextProps) {
  if (
    !text.includes('\\(') &&
    !text.includes('\\[') &&
    !text.includes('$$') &&
    !text.includes('*')
  ) {
    return <>{text}</>;
  }

  const parts = text.split(TOKEN_REGEX);

  return (
    <>
      {parts.map((part, idx) => {
        if (!part) return null;

        if (part.startsWith('$$') && part.endsWith('$$') && part.length > 4) {
          return (
            <KatexNode
              key={idx}
              expr={part.slice(2, -2).trim()}
              displayMode={true}
            />
          );
        }

        if (part.startsWith('\\[') && part.endsWith('\\]') && part.length > 4) {
          return (
            <KatexNode
              key={idx}
              expr={part.slice(2, -2).trim()}
              displayMode={true}
            />
          );
        }

        if (part.startsWith('\\(') && part.endsWith('\\)') && part.length > 4) {
          return (
            <KatexNode
              key={idx}
              expr={part.slice(2, -2).trim()}
              displayMode={false}
            />
          );
        }

        if (part.startsWith('*') && part.endsWith('*') && part.length > 2) {
          return (
            <em key={idx} className={italicClassName}>
              {part.slice(1, -1)}
            </em>
          );
        }

        return <Fragment key={idx}>{part}</Fragment>;
      })}
    </>
  );
}
