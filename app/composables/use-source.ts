// Raw source of every registry file, loaded on demand for the Code tab.
const globbed = import.meta.glob<string>('@registry/new-york/**/*.{vue,ts,js}', {
  query: '?raw',
  import: 'default',
});

// Glob keys depend on how Vite resolves the alias; index them by their
// repo-relative path ("registry/new-york/...") as catalog.json stores it.
const sources = new Map(
  Object.entries(globbed).map(([key, load]) => [
    key.slice(key.indexOf('registry/new-york/')),
    load,
  ]),
);

export async function loadSource(path: string): Promise<string> {
  const loader = sources.get(path);
  return loader ? await loader() : '';
}
