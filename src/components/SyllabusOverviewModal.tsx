import { useState } from 'react';
import { COURSE_PARTS, SUBJECTS } from '../data/syllabusIndex';
import { CoursePartId, SubjectId } from '../types/syllabus';
import { Modal } from './Modal';
import { RichText } from './RichText';

interface SyllabusOverviewModalProps {
  open: boolean;
  activeSubjectId: SubjectId | null;
  activePartId: CoursePartId | null;
  activeGroup: string | null;
  activeDotPointId: string | null;
  onClose: () => void;
  onSelectLocation: (
    subjectId: SubjectId,
    partId: CoursePartId,
    groupId: string,
    dotPointId?: string
  ) => void;
}

export function SyllabusOverviewModal({
  open,
  activePartId,
  activeGroup,
  activeDotPointId,
  onClose,
  onSelectLocation,
}: SyllabusOverviewModalProps) {
  const [filterSubject, setFilterSubject] = useState<'all' | SubjectId>('all');

  const allParts = Object.values(COURSE_PARTS);
  const visibleSubjects =
    filterSubject === 'all'
      ? SUBJECTS
      : SUBJECTS.filter((s) => s.id === filterSubject);

  return (
    <Modal
      open={open}
      onClose={onClose}
      subtitle="Curriculum Directory"
      title="Syllabus Overview"
      maxWidthClass="max-w-xl h-[90vh]"
    >
      <div className="space-y-6">
        <div className="border-b border-line pb-4">
          <div className="flex flex-wrap items-center gap-1 rounded-lg bg-subtle p-1">
            <button
              type="button"
              onClick={() => setFilterSubject('all')}
              className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                filterSubject === 'all'
                  ? 'bg-surface text-ink-strong shadow-sm'
                  : 'text-ink-muted hover:text-ink-primary'
              }`}
            >
              All
            </button>
            {SUBJECTS.map((subj) => (
              <button
                key={subj.id}
                type="button"
                onClick={() => setFilterSubject(subj.id)}
                className={`rounded-md px-3 py-1.5 font-mono text-xs font-medium uppercase transition-colors whitespace-nowrap shrink-0 ${
                  filterSubject === subj.id
                    ? 'bg-surface text-ink-strong shadow-sm'
                    : 'text-ink-muted hover:text-ink-primary'
                }`}
              >
                {subj.code}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-8">
          {visibleSubjects.map((subj) => {
            const subjectParts = allParts.filter((p) => p.subjectId === subj.id);

            return (
              <section key={subj.id} className="space-y-5">
                <div className="flex items-baseline gap-2.5 border-b border-line-subtle pb-2">
                  <span className="font-mono text-xs font-semibold uppercase tracking-wider text-accent">
                    {subj.code}
                  </span>
                  <h3 className="font-display text-base font-semibold text-ink-strong">
                    {subj.label}
                  </h3>
                </div>

                <div className="space-y-6">
                  {subjectParts.map((part) => {
                    const isActivePart = part.id === activePartId;

                    return (
                      <div
                        key={part.id}
                        className="border-b border-line-subtle pb-6 last:border-b-0 last:pb-0"
                      >
                        <button
                          type="button"
                          onClick={() =>
                            onSelectLocation(
                              subj.id,
                              part.id,
                              part.groups[0].id
                            )
                          }
                          className={`text-left font-display text-sm font-semibold transition-colors hover:text-accent ${
                            isActivePart ? 'text-ink-strong' : 'text-ink-primary'
                          }`}
                        >
                          {part.shortLabel}
                        </button>

                        <p className="mt-1 max-w-[65ch] text-xs leading-relaxed text-ink-muted">
                          {part.overview.principalFocus}
                        </p>

                        <div className="mt-3.5 space-y-4">
                          {part.groups.map((grp) => {
                            const groupPoints = part.dotPoints.filter(
                              (dp) => dp.groupId === grp.id
                            );
                            const isCurrentGroup =
                              isActivePart && activeGroup === grp.id;

                            return (
                              <div key={grp.id} className="space-y-1.5">
                                <button
                                  type="button"
                                  onClick={() =>
                                    onSelectLocation(subj.id, part.id, grp.id)
                                  }
                                  className={`flex w-full items-baseline gap-2 text-left text-xs font-semibold transition-colors hover:text-accent ${
                                    isCurrentGroup
                                      ? 'text-ink-strong'
                                      : 'text-ink-secondary'
                                  }`}
                                >
                                  <span className="shrink-0 font-mono tabular-nums text-ink-faint">
                                    {grp.index}.
                                  </span>
                                  <span>{grp.title}</span>
                                </button>

                                <ul className="space-y-0.5 pl-4">
                                  {groupPoints.map((dp) => {
                                    const isCurrentDp =
                                      isCurrentGroup &&
                                      activeDotPointId === dp.id;

                                    return (
                                      <li key={dp.id}>
                                        <button
                                          type="button"
                                          onClick={() =>
                                            onSelectLocation(
                                              subj.id,
                                              part.id,
                                              grp.id,
                                              dp.id
                                            )
                                          }
                                          className={`flex w-full items-baseline gap-2 rounded px-1.5 py-1 text-left text-xs leading-snug transition-colors ${
                                            isCurrentDp
                                              ? 'bg-hover-strong font-medium text-ink-strong'
                                              : 'text-ink-muted hover:bg-hover hover:text-ink-primary'
                                          }`}
                                        >
                                          <span className="shrink-0 font-mono text-[11px] tabular-nums text-ink-subtle">
                                            {dp.code}
                                          </span>
                                          <span className="truncate">
                                            <RichText text={dp.syllabusTitle} />
                                          </span>
                                        </button>
                                      </li>
                                    );
                                  })}
                                </ul>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </section>
            );
          })}
        </div>
      </div>
    </Modal>
  );
}
