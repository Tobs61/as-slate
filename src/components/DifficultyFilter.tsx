import { DifficultyLevel } from '../types/syllabus';

export const DIFFICULTY_OPTIONS: {
  id: DifficultyLevel;
  label: string;
  badgeClass: string;
}[] = [
  {
    id: 'easy',
    label: 'Easy',
    badgeClass: 'border-emerald-400/30 bg-emerald-950/30 text-emerald-300',
  },
  {
    id: 'medium',
    label: 'Medium',
    badgeClass: 'border-amber-400/30 bg-amber-950/30 text-amber-300',
  },
  {
    id: 'hard',
    label: 'Hard',
    badgeClass: 'border-rose-400/30 bg-rose-950/30 text-rose-300',
  },
];

const DIFFICULTY_META_MAP: Record<
  DifficultyLevel,
  { label: string; badgeClass: string }
> = {
  easy: DIFFICULTY_OPTIONS[0],
  medium: DIFFICULTY_OPTIONS[1],
  hard: DIFFICULTY_OPTIONS[2],
};

export function DifficultyBadge({
  difficulty,
}: {
  difficulty: DifficultyLevel;
}) {
  const meta = DIFFICULTY_META_MAP[difficulty];
  return (
    <span
      className={`inline-flex items-center rounded border px-1.5 py-0.5 font-mono text-[10px] font-medium ${meta.badgeClass}`}
    >
      {meta.label}
    </span>
  );
}

interface DifficultyFilterProps {
  selected: DifficultyLevel[];
  counts?: Record<DifficultyLevel, number>;
  onChange: (next: DifficultyLevel[]) => void;
}

export function DifficultyFilter({
  selected,
  counts,
  onChange,
}: DifficultyFilterProps) {
  const isAll = selected.length === 0;

  const toggleLevel = (level: DifficultyLevel) => {
    const exists = selected.includes(level);
    const next = exists
      ? selected.filter((item) => item !== level)
      : [...selected, level];

    // Selecting all three levels is equivalent to showing all difficulties
    if (next.length === 0 || next.length === DIFFICULTY_OPTIONS.length) {
      onChange([]);
      return;
    }
    onChange(next);
  };

  return (
    <div
      role="group"
      aria-label="Filter by difficulty"
      className="inline-flex items-center rounded-md border border-line bg-surface p-0.5"
    >
      <button
        type="button"
        onClick={() => onChange([])}
        aria-pressed={isAll}
        className={`rounded px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap ${
          isAll
            ? 'bg-accent text-accent-fg'
            : 'text-ink-muted hover:text-ink-strong'
        }`}
      >
        All
      </button>

      {DIFFICULTY_OPTIONS.map((opt) => {
        const active = selected.includes(opt.id);
        const count = counts?.[opt.id];
        return (
          <button
            key={opt.id}
            type="button"
            onClick={() => toggleLevel(opt.id)}
            aria-pressed={active}
            title={
              count !== undefined
                ? `${opt.label} (${count})`
                : `Toggle ${opt.label} difficulty`
            }
            className={`inline-flex items-center gap-1 rounded px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap ${
              active
                ? 'bg-accent text-accent-fg'
                : 'text-ink-secondary hover:bg-hover hover:text-ink-strong'
            }`}
          >
            <span>{opt.label}</span>
            {count !== undefined && (
              <span
                className={`font-mono text-[10px] tabular-nums ${
                  active ? 'opacity-80' : 'text-ink-faint'
                }`}
              >
                {count}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
