import {
  ComparisonTable,
  LegalInstrument,
  NesaDirective,
  NonLegalResponse,
  SyllabusDotPoint,
  SyllabusGroupMeta,
  SyllabusOverview,
} from '../types/syllabus';

export interface ParsedMarkdownTopic {
  overview: SyllabusOverview;
  groups: SyllabusGroupMeta[];
  dotPoints: SyllabusDotPoint[];
}

function unquoteYamlScalar(raw: string): string {
  const trimmed = raw.trim();
  if (trimmed.startsWith('"') && trimmed.endsWith('"')) {
    try {
      return JSON.parse(trimmed) as string;
    } catch {
      return trimmed.slice(1, -1);
    }
  }
  if (trimmed.startsWith("'") && trimmed.endsWith("'")) {
    return trimmed.slice(1, -1).replace(/''/g, "'");
  }
  return trimmed;
}

function parseFrontmatter(lines: string[]): {
  overview: SyllabusOverview;
  groups: SyllabusGroupMeta[];
  bodyStartIndex: number;
} {
  if (lines[0]?.trim() !== '---') {
    throw new Error('Markdown syllabus file must start with YAML frontmatter (---).');
  }

  let endIndex = -1;
  for (let i = 1; i < lines.length; i++) {
    if (lines[i].trim() === '---') {
      endIndex = i;
      break;
    }
  }
  if (endIndex === -1) {
    throw new Error('Unterminated YAML frontmatter block.');
  }

  let coursePart = '';
  let weighting = '';
  let principalFocus = '';
  const themesAndChallenges: string[] = [];
  const groups: SyllabusGroupMeta[] = [];

  let activeSection: 'none' | 'themesAndChallenges' | 'groups' = 'none';
  let currentGroup: Partial<SyllabusGroupMeta> | null = null;

  const flushGroup = () => {
    if (currentGroup && currentGroup.id && currentGroup.index !== undefined && currentGroup.title) {
      groups.push({
        id: currentGroup.id,
        index: currentGroup.index,
        title: currentGroup.title,
      });
    }
    currentGroup = null;
  };

  for (let i = 1; i < endIndex; i++) {
    const line = lines[i];
    const trimmed = line.trim();
    if (!trimmed) continue;

    if (!line.startsWith(' ') && !line.startsWith('\t')) {
      flushGroup();
      activeSection = 'none';

      const colonIdx = line.indexOf(':');
      if (colonIdx === -1) continue;
      const key = line.slice(0, colonIdx).trim();
      const val = line.slice(colonIdx + 1).trim();

      if (key === 'coursePart') coursePart = unquoteYamlScalar(val);
      else if (key === 'weighting') weighting = unquoteYamlScalar(val);
      else if (key === 'principalFocus') principalFocus = unquoteYamlScalar(val);
      else if (key === 'themesAndChallenges') activeSection = 'themesAndChallenges';
      else if (key === 'groups') activeSection = 'groups';
      continue;
    }

    if (activeSection === 'themesAndChallenges') {
      const itemMatch = trimmed.match(/^-\s+(.+)$/);
      if (itemMatch) {
        themesAndChallenges.push(unquoteYamlScalar(itemMatch[1]));
      }
    } else if (activeSection === 'groups') {
      const firstPropMatch = trimmed.match(/^-\s+([a-zA-Z0-9_]+):\s*(.*)$/);
      if (firstPropMatch) {
        flushGroup();
        currentGroup = {};
        const propKey = firstPropMatch[1] as keyof SyllabusGroupMeta;
        currentGroup[propKey] = unquoteYamlScalar(firstPropMatch[2]);
        continue;
      }
      const propMatch = trimmed.match(/^([a-zA-Z0-9_]+):\s*(.*)$/);
      if (propMatch && currentGroup) {
        const propKey = propMatch[1] as keyof SyllabusGroupMeta;
        currentGroup[propKey] = unquoteYamlScalar(propMatch[2]);
      }
    }
  }

  flushGroup();

  return {
    overview: {
      coursePart,
      weighting,
      principalFocus,
      themesAndChallenges,
    },
    groups,
    bodyStartIndex: endIndex + 1,
  };
}

function splitMarkdownTableRow(line: string): string[] {
  const trimmed = line.trim();
  const inner = trimmed.startsWith('|') ? trimmed.slice(1) : trimmed;
  const withoutTrailing = inner.endsWith('|') && !inner.endsWith('\\|')
    ? inner.slice(0, -1)
    : inner;

  const cells: string[] = [];
  let current = '';
  for (let i = 0; i < withoutTrailing.length; i++) {
    const ch = withoutTrailing[i];
    if (ch === '\\' && withoutTrailing[i + 1] === '|') {
      current += '|';
      i += 1;
    } else if (ch === '|') {
      cells.push(current.trim());
      current = '';
    } else {
      current += ch;
    }
  }
  cells.push(current.trim());
  return cells;
}

export function parseMarkdownTopic(rawMarkdown: string): ParsedMarkdownTopic {
  const lines = rawMarkdown.replace(/\r\n/g, '\n').split('\n');
  const { overview, groups, bodyStartIndex } = parseFrontmatter(lines);
  const groupMap = new Map(groups.map((g) => [g.id, g]));

  const dotPoints: SyllabusDotPoint[] = [];

  let currentGroupId = groups[0]?.id ?? '';
  let currentGroupTitle = groups[0]
    ? `${Number(groups[0].index)}. ${groups[0].title}`
    : '';

  let activeDp: {
    id: string;
    code: string;
    groupId: string;
    groupTitle: string;
    syllabusTitle: string;
    learnTo: string;
    nesaKeywords: NesaDirective[];
    summaryLines: string[];
    keyConcepts: { heading: string; points: string[] }[];
    comparisonTable?: ComparisonTable;
    tensionLines: string[];
    legislationAndInstruments: LegalInstrument[];
    cases: { citation: string; principle: string }[];
    nonLegalResponses: NonLegalResponse[];
    nesaFraming: { directive: NesaDirective; judgementLines: string[] };
  } | null = null;

  type SectionKind =
    | 'meta'
    | 'keyConcepts'
    | 'comparison'
    | 'instruments'
    | 'cases'
    | 'nonLegal'
    | 'tension'
    | 'nesaFraming';

  let section: SectionKind = 'meta';
  let activeConceptHeading: string | null = null;
  let tableRowsBuffer: string[] = [];
  let inDisplayMathBlock = false;

  const flushTable = () => {
    if (!activeDp || !activeDp.comparisonTable || tableRowsBuffer.length === 0) {
      tableRowsBuffer = [];
      return;
    }
    const nonSepRows = tableRowsBuffer.filter(
      (r) => !/^\|\s*:?-{3,}:?\s*(\|\s*:?-{3,}:?\s*)+\|?$/.test(r.trim())
    );
    if (nonSepRows.length > 0) {
      activeDp.comparisonTable.columns = splitMarkdownTableRow(nonSepRows[0]);
      activeDp.comparisonTable.rows = nonSepRows.slice(1).map(splitMarkdownTableRow);
    }
    tableRowsBuffer = [];
  };

  const flushDotPoint = () => {
    flushTable();
    inDisplayMathBlock = false;
    if (!activeDp) return;
    const tension = activeDp.tensionLines.join(' ').trim();
    const judgement = activeDp.nesaFraming.judgementLines.join(' ').trim();
    dotPoints.push({
      id: activeDp.id,
      code: activeDp.code,
      groupId: activeDp.groupId,
      groupTitle: activeDp.groupTitle,
      syllabusTitle: activeDp.syllabusTitle,
      ...(activeDp.learnTo ? { learnTo: activeDp.learnTo } : {}),
      nesaKeywords: activeDp.nesaKeywords,
      summary: activeDp.summaryLines.join(' ').trim(),
      keyConcepts: activeDp.keyConcepts,
      ...(activeDp.comparisonTable ? { comparisonTable: activeDp.comparisonTable } : {}),
      ...(tension ? { tensionAnalysis: tension } : {}),
      legislationAndInstruments: activeDp.legislationAndInstruments,
      cases: activeDp.cases,
      nonLegalResponses: activeDp.nonLegalResponses,
      ...(judgement
        ? {
            nesaFraming: {
              directive: activeDp.nesaFraming.directive,
              judgement,
            },
          }
        : {}),
    });
    activeDp = null;
    activeConceptHeading = null;
  };

  for (let i = bodyStartIndex; i < lines.length; i++) {
    const line = lines[i];
    const trimmed = line.trim();

    // Chapter heading: # 01. Title {#groupId}
    if (line.startsWith('# ')) {
      flushDotPoint();
      const chapMatch = trimmed.match(/^#\s+(?:\d+\.\s+)?(.+?)\s*\{#([a-z0-9-]+)\}\s*$/);
      if (chapMatch) {
        currentGroupId = chapMatch[2];
        const meta = groupMap.get(currentGroupId);
        currentGroupTitle = meta
          ? `${Number(meta.index)}. ${meta.title}`
          : chapMatch[1].trim();
      }
      continue;
    }

    // Optional explicit Syllabus Group title override right under # chapter heading
    if (!activeDp && trimmed.startsWith('- **Group Title:**')) {
      currentGroupTitle = trimmed.slice('- **Group Title:**'.length).trim();
      continue;
    }

    // Dot-point heading: ## 1.1 Title {#dp-id}
    if (line.startsWith('## ')) {
      flushDotPoint();
      const dpMatch = trimmed.match(/^##\s+(\S+)\s+(.+?)\s*\{#([a-z0-9-]+)\}\s*$/);
      if (!dpMatch) {
        throw new Error(`Invalid dot-point heading syntax: ${trimmed}`);
      }
      activeDp = {
        code: dpMatch[1],
        syllabusTitle: dpMatch[2].trim(),
        id: dpMatch[3],
        groupId: currentGroupId,
        groupTitle: currentGroupTitle,
        learnTo: '',
        nesaKeywords: [],
        summaryLines: [],
        keyConcepts: [],
        tensionLines: [],
        legislationAndInstruments: [],
        cases: [],
        nonLegalResponses: [],
        nesaFraming: { directive: 'Explain', judgementLines: [] },
      };
      section = 'meta';
      continue;
    }

    if (!activeDp) continue;

    // Subsections inside dot-point
    if (line.startsWith('### ')) {
      flushTable();
      inDisplayMathBlock = false;
      const heading = trimmed.slice(4).trim();
      if (heading === 'Key Concepts' || heading === 'Notes') {
        section = 'keyConcepts';
        activeConceptHeading = null;
      } else if (heading.startsWith('Comparison:')) {
        section = 'comparison';
        activeDp.comparisonTable = {
          title: heading.slice('Comparison:'.length).trim(),
          columns: [],
          rows: [],
        };
      } else if (heading === 'Key Examples, Laws & Formulas') {
        section = 'instruments';
      } else if (heading === 'Cases & Evidence') {
        section = 'cases';
      } else if (heading === 'Non-Legal & Stakeholder Context') {
        section = 'nonLegal';
      } else if (heading === 'Key Tension') {
        section = 'tension';
      } else if (heading.startsWith('NESA Framing')) {
        section = 'nesaFraming';
        const dirMatch = heading.match(/\(`([^`]+)`\)/);
        if (dirMatch) {
          activeDp.nesaFraming.directive = dirMatch[1] as NesaDirective;
        }
      }
      continue;
    }

    if (line.startsWith('#### ') && section === 'keyConcepts') {
      inDisplayMathBlock = false;
      activeConceptHeading = trimmed.slice(5).trim();
      activeDp.keyConcepts.push({ heading: activeConceptHeading, points: [] });
      continue;
    }

    if (!trimmed) continue;

    const isIndented = line.startsWith('  ') || line.startsWith('\t');

    if (section === 'meta') {
      if (trimmed.startsWith('- **Learn to:**')) {
        activeDp.learnTo = trimmed.slice('- **Learn to:**'.length).trim();
      } else if (trimmed.startsWith('- **NESA Keywords:**')) {
        const kwText = trimmed.slice('- **NESA Keywords:**'.length).trim();
        const kws = Array.from(kwText.matchAll(/`([^`]+)`/g)).map(
          (m) => m[1] as NesaDirective
        );
        activeDp.nesaKeywords = kws;
      } else {
        activeDp.summaryLines.push(trimmed);
      }
    } else if (section === 'keyConcepts') {
      if (activeDp.keyConcepts.length === 0) {
        activeDp.keyConcepts.push({ heading: 'Notes', points: [] });
      }
      const targetPoints =
        activeDp.keyConcepts[activeDp.keyConcepts.length - 1].points;

      if (inDisplayMathBlock && targetPoints.length > 0) {
        targetPoints[targetPoints.length - 1] += `\n${trimmed}`;
        if (trimmed === '$$' || (trimmed.endsWith('$$') && trimmed.length >= 2)) {
          inDisplayMathBlock = false;
        }
      } else if (trimmed.startsWith('$$')) {
        targetPoints.push(trimmed);
        if (trimmed === '$$' || !trimmed.endsWith('$$')) {
          inDisplayMathBlock = true;
        }
      } else if (trimmed.startsWith('- ')) {
        targetPoints.push(trimmed.slice(2).trim());
      } else if (/^\d+\.\s+/.test(trimmed) || trimmed.startsWith('> ')) {
        targetPoints.push(trimmed);
      } else {
        targetPoints.push(`¶ ${trimmed}`);
      }
    } else if (section === 'comparison') {
      if (trimmed.startsWith('|')) {
        tableRowsBuffer.push(trimmed);
      }
    } else if (section === 'instruments') {
      const m = !isIndented
        ? trimmed.match(/^-\s+\*\*\[([^\]]+)\]\s+(.+?):\*\*(?:\s+(.*))?$/)
        : null;
      if (m) {
        activeDp.legislationAndInstruments.push({
          jurisdiction: m[1].trim() as LegalInstrument['jurisdiction'],
          name: m[2].trim(),
          detail: (m[3] ?? '').trim(),
        });
      } else if (isIndented && activeDp.legislationAndInstruments.length > 0) {
        const last =
          activeDp.legislationAndInstruments[
            activeDp.legislationAndInstruments.length - 1
          ];
        last.detail = last.detail ? `${last.detail}\n${trimmed}` : trimmed;
      }
    } else if (section === 'cases') {
      const m = !isIndented
        ? trimmed.match(/^-\s+\*\*(.+?):\*\*(?:\s+(.*))?$/)
        : null;
      if (m) {
        activeDp.cases.push({
          citation: m[1].trim(),
          principle: (m[2] ?? '').trim(),
        });
      } else if (isIndented && activeDp.cases.length > 0) {
        const last = activeDp.cases[activeDp.cases.length - 1];
        last.principle = last.principle ? `${last.principle}\n${trimmed}` : trimmed;
      }
    } else if (section === 'nonLegal') {
      const m = !isIndented
        ? trimmed.match(/^-\s+\*\*\[([^\]]+)\]\s+(.+?):\*\*(?:\s+(.*))?$/)
        : null;
      if (m) {
        activeDp.nonLegalResponses.push({
          type: m[1].trim() as NonLegalResponse['type'],
          actor: m[2].trim(),
          impact: (m[3] ?? '').trim(),
        });
      } else if (isIndented && activeDp.nonLegalResponses.length > 0) {
        const last =
          activeDp.nonLegalResponses[activeDp.nonLegalResponses.length - 1];
        last.impact = last.impact ? `${last.impact}\n${trimmed}` : trimmed;
      }
    } else if (section === 'tension') {
      activeDp.tensionLines.push(trimmed);
    } else if (section === 'nesaFraming') {
      activeDp.nesaFraming.judgementLines.push(trimmed);
    }
  }

  flushDotPoint();

  return { overview, groups, dotPoints };
}
