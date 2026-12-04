// Docs pages (docs/components/<category>/<slug>.md), loaded on demand.
const globbed = import.meta.glob<string>('~~/docs/components/**/*.md', {
  query: '?raw',
  import: 'default',
});

// Indexed by repo-relative path ("docs/components/...") as catalog.json stores it.
const docs = new Map(
  Object.entries(globbed).map(([key, load]) => [key.slice(key.indexOf('docs/components/')), load]),
);

export async function loadDocs(path: string): Promise<string> {
  const loader = docs.get(path);
  return loader ? await loader() : '';
}

/** First fenced code block of a "## <heading>" section. */
export function docsSection(md: string, heading: string): { lang: string; code: string } | null {
  const parts = md.split(new RegExp(`^## ${heading}\\s*$`, 'm'));
  const section = parts[1]?.split(/^## /m)[0];
  if (!section) return null;
  const m = section.match(/```(\w*)\r?\n([\s\S]*?)```/);
  return m ? { lang: m[1] || 'vue', code: m[2].trimEnd() } : null;
}

/** Prose paragraphs right after the frontmatter, before the demo marker. */
export function docsIntro(md: string): string {
  const body = md.replace(/^---[\s\S]*?---\s*/, '');
  const intro = body.split(/^::|^## /m)[0] ?? '';
  return intro
    .split(/\r?\n/)
    .filter((line) => !line.startsWith('#'))
    .join(' ')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/[`*_]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}
