export function stripSyllabusCodes(label: string): string {
  return label
    .replace(
      /\s*\((?:MA-[^)]+|[A-Z]\d+(?:\.\d+)?(?:\s*[–&-]\s*[A-Z]?\d+(?:\.\d+)?)*)\)/g,
      ''
    )
    .replace(/\s{2,}/g, ' ')
    .trim();
}
