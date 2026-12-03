import { DifficultyLevel } from '../types/syllabus';

export const DIFFICULTY_META: Record<
  DifficultyLevel,
  { label: string; dotClass: string; badgeClass: string }
> = {
  easy: {
    label: 'Easy',
    dotClass: 'bg-emerald-400',
    badgeClass: 'border-emerald-400/35 bg-emerald-950/30 text-emerald-300',
  },
  medium: {
    label: 'Medium',
    dotClass: 'bg-amber-400',
    badgeClass: 'border-amber-400/35 bg-amber-950/30 text-amber-300',
  },
  hard: {
    label: 'Hard',
    dotClass: 'bg-rose-400',
    badgeClass: 'border-rose-400/35 bg-rose-950/30 text-rose-300',
  },
};

const LEVELS: DifficultyLevel[] = ['easy', 'medium', 'hard'];

interface DifficultyFilterProps {
  selectedDifficulties: DifficultyLevel[];
  countsByDifficulty: Record<DifficultyLevel, number>;
  onChange: (next: DifficultyLevel[]) => void;
}

export function DifficultyFilter({
  selectedDifficulties,
  countsByDifficulty,
  onChange,
}: DifficultyFilterProps) {
  const isAll = selectedDifficulties.length === 0;

  const toggleLevel = (level: DifficultyLevel) => {
    if (selectedDifficulties.includes(level)) {
      const next = selectedDifficulties.filter((d) => d !== level);
      onChange(next);
    } else {
      const next = [...selectedDifficulties, level];
      if (next.length >= LEVELS.length) {
        onChange([]);
      } else {
        onChange(next);
      }
    }
  };

  return (
    <div
      role="group"
      aria-label="Filter by difficulty"
      className="inline-flex flex-wrap items-center gap-1 rounded-lg border border-line bg-subtle p-1"
    >
      <button
        type="button"
        aria-pressed={isAll}
        onClick={() => onChange([])}
        className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap ${
          isAll
            ? 'bg-elevated text-ink-strong shadow-xs'
            : 'text-ink-muted hover:text-ink-strong'
        }`}
      >
        All
      </button>

      {LEVELS.map((level) => {
        const meta = DIFFICULTY_META[level];
        const isActive = selectedDifficulties.includes(level);
        const count = countsByDifficulty[level] ?? 0;

        return (
          <button
            key={level}
            type="button"
            aria-pressed={isActive}
            onClick={() => toggleLevel(level)}
            className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap ${
              isActive
                ? 'bg-elevated text-ink-strong shadow-xs'
                : 'text-ink-muted hover:text-ink-strong'
            }`}
          >
            <span
              aria-hidden="true"
              className={`h-1.5 w-1.5 rounded-full ${meta.dotClass} ${
                isActive || isAll ? 'opacity-100' : 'opacity-45'
              }`}
            />
            <span>{meta.label}</span>
            <span className="font-mono text-[11px] tabular-nums text-ink-faint">
              {count}
            </span>
          </button>
        );
      })}
    </div>
  );
}
