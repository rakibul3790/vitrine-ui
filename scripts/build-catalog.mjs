// Builds catalog.json: one entry per component, each with a permanent number.
//
//   npm run catalog
//
// Numbers never change once given. On every run the script reads the
// existing catalog.json, keeps each component's number, and gives any new
// component the next free number. Removing a component retires its number;
// it is never reused.
//
// Sources:
//   docs/components/<category>/<slug>.md   title, description, props (frontmatter + body)
//   registry/new-york/<slug>/              the component's source files
//   app/components/content/Demo<Pascal>.vue  the live demo shown on the site
//   scripts/ready.json                     slugs whose demo is switched on in the showroom
//                                          ("all" switches every demo on)

import { readFileSync, writeFileSync, readdirSync, existsSync, statSync } from 'node:fs';
import { join, relative, basename } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const rel = (p) => relative(root, p).split('\\').join('/');

// Display order of categories; numbering follows this order on the first run.
export const CATEGORIES = [
  { slug: 'text-animations', name: 'Text animations', icon: 'lucide:type', size: 'md' },
  { slug: 'animations', name: 'Animations', icon: 'lucide:sparkles', size: 'md' },
  { slug: 'components', name: 'Components', icon: 'lucide:component', size: 'md' },
  { slug: 'buttons', name: 'Buttons', icon: 'lucide:mouse-pointer-click', size: 'sm' },
  { slug: 'backgrounds', name: 'Backgrounds', icon: 'lucide:image', size: 'lg' },
  { slug: 'hero-backgrounds', name: 'Hero backgrounds', icon: 'lucide:layout-template', size: 'lg' },
  { slug: 'paper-shaders', name: 'Paper shaders', icon: 'lucide:blend', size: 'lg' },
  { slug: 'visual-effects', name: 'Visual effects', icon: 'lucide:wand-sparkles', size: 'lg' },
  { slug: 'charts', name: 'Charts', icon: 'lucide:chart-area', size: 'wide' },
  { slug: 'dashboard', name: 'Dashboard', icon: 'lucide:gauge', size: 'wide' },
];

const pascal = (slug) =>
  slug.split('-').map((s) => s.charAt(0).toUpperCase() + s.slice(1)).join('');

function frontmatter(md) {
  const m = md.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  const out = {};
  if (!m) return out;
  for (const line of m[1].split(/\r?\n/)) {
    const kv = line.match(/^(\w+):\s*(.*)$/);
    if (kv) out[kv[1]] = kv[2].replace(/^['"]|['"]$/g, '').trim();
  }
  return out;
}

// Prop names from the "## Props" table of a docs page.
function propsFromDocs(md) {
  const section = md.split(/^## Props\s*$/m)[1];
  if (!section) return [];
  const table = section.split(/^## /m)[0];
  const props = [];
  for (const line of table.split(/\r?\n/)) {
    const cell = line.match(/^\|\s*`([^`]+)`\s*\|\s*`?([^|]*?)`?\s*\|\s*`?([^|]*?)`?\s*\|\s*(.*?)\s*\|?\s*$/);
    if (cell) {
      props.push({
        name: cell[1],
        type: cell[2].replace(/\\\|/g, '|').trim(),
        default: cell[3].trim(),
        description: cell[4].replace(/\|$/, '').trim(),
      });
    }
  }
  return props;
}

function walk(dir) {
  return readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });
}

const BUILTIN = new Set(['vue']);

function analyse(slug) {
  const dir = join(root, 'registry', 'new-york', slug);
  if (!existsSync(dir)) return null;
  const files = walk(dir);
  const npm = new Set();
  const internal = new Set();
  const local = new Set();
  let code = '';
  for (const f of files) {
    if (!/\.(vue|ts|js|glsl|frag|vert)$/.test(f)) continue;
    const src = readFileSync(f, 'utf8');
    code += src;
    const specs = [
      ...src.matchAll(/^\s*(?:import|export)\s[^;]*?\sfrom\s*['"]([^'"]+)['"]/gm),
      ...src.matchAll(/^\s*import\s*['"]([^'"]+)['"]/gm),
      ...src.matchAll(/\bimport\(\s*['"]([^'"]+)['"]\s*\)/g),
    ].map((m) => m[1]);
    for (const spec of specs) {
      if (spec.startsWith('~/')) {
        // App-level helpers the component expects next to it.
        const file = { '~/lib/utils': 'app/lib/utils.ts', '~/composables/use-auth-modal': 'app/composables/use-auth-modal.ts' }[spec];
        if (file) local.add(file);
        if (spec === '~/lib/utils') { npm.add('clsx'); npm.add('tailwind-merge'); }
        continue;
      }
      if (spec === '#imports') { local.add('nuxt:@nuxtjs/color-mode (useColorMode)'); continue; }
      if (spec.startsWith('../')) {
        const other = spec.slice(3).split('/')[0];
        if (other && other !== slug) internal.add(other);
      } else if (!spec.startsWith('.') && !spec.startsWith('~') && !spec.startsWith('#') && !spec.startsWith('@registry')) {
        const pkg = spec.startsWith('@') ? spec.split('/').slice(0, 2).join('/') : spec.split('/')[0];
        if (!BUILTIN.has(pkg)) npm.add(pkg);
      }
    }
  }
  const vue = files.filter((f) => f.endsWith('.vue'));
  const entry = vue.find((f) => basename(f) === `${pascal(slug)}.vue`) ?? vue[0];

  const tags = new Set();
  if (npm.has('three')) tags.add('3d');
  if (npm.has('three') || npm.has('ogl') || npm.has('@paper-design/shaders') || /getContext\(\s*['"]webgl/.test(code) || internal.has('paper-shader-mount')) tags.add('webgl');
  else if (/getContext\(\s*['"]2d/.test(code)) tags.add('canvas');
  if (npm.has('motion-v')) tags.add('motion');
  if (npm.has('matter-js')) tags.add('physics');
  if (/pointermove|mousemove|usePointer|useMouse/i.test(code)) tags.add('interactive');
  if (/useScroll|scrollY|addEventListener\(\s*['"]scroll/.test(code)) tags.add('scroll');
  if (/<svg/i.test(code)) tags.add('svg');

  return {
    dir: rel(dir),
    entry: entry ? rel(entry) : null,
    files: files.map(rel),
    npm: [...npm].sort(),
    internal: [...internal].sort(),
    local: [...local].sort(),
    tags: [...tags].sort(),
  };
}

// Shared folders (registryDependencies) bring their own packages, helpers and
// further shared folders; fold them in so one entry lists everything needed.
function withSharedDeps(source) {
  if (!source) return source;
  const seen = new Set(source.internal);
  const queue = [...source.internal];
  const npm = new Set(source.npm);
  const local = new Set(source.local);
  while (queue.length) {
    const name = queue.shift();
    const dep = analyse(name);
    if (!dep) continue;
    dep.npm.forEach((p) => npm.add(p));
    dep.local.forEach((l) => local.add(l));
    for (const next of dep.internal) {
      if (!seen.has(next)) { seen.add(next); queue.push(next); }
    }
  }
  return { ...source, npm: [...npm].sort(), local: [...local].sort(), internal: [...seen].sort() };
}

// ---------------------------------------------------------------------------

const catalogPath = join(root, 'catalog.json');
const previous = existsSync(catalogPath) ? JSON.parse(readFileSync(catalogPath, 'utf8')) : null;
const known = new Map((previous?.components ?? []).map((c) => [c.slug, c.id]));
let nextId = Math.max(0, previous?.nextId ? previous.nextId - 1 : 0, ...known.values()) + 1;

const readyRaw = JSON.parse(readFileSync(join(root, 'scripts', 'ready.json'), 'utf8'));
const allReady = readyRaw === 'all';
const ready = new Set(allReady ? [] : readyRaw);

const demoDir = join(root, 'app', 'components', 'content');
const components = [];
const problems = [];

for (const cat of CATEGORIES) {
  const docsDir = join(root, 'docs', 'components', cat.slug);
  const slugs = readdirSync(docsDir).filter((f) => f.endsWith('.md')).map((f) => f.slice(0, -3)).sort();
  for (const slug of slugs) {
    const docPath = join(docsDir, `${slug}.md`);
    const md = readFileSync(docPath, 'utf8');
    const fm = frontmatter(md);
    const source = withSharedDeps(analyse(slug));
    if (!source) problems.push(`${slug}: no registry/new-york/${slug} folder`);
    const demoFile = join(demoDir, `Demo${pascal(slug)}.vue`);
    const hasDemo = existsSync(demoFile);
    if (!hasDemo) problems.push(`${slug}: no Demo${pascal(slug)}.vue`);

    let id = known.get(slug);
    if (id === undefined) id = nextId++;

    components.push({
      id,
      code: `#${String(id).padStart(3, '0')}`,
      slug,
      name: fm.title ?? slug,
      description: fm.description ?? '',
      category: cat.slug,
      size: cat.size,
      status: hasDemo && (allReady || ready.has(slug)) ? 'ready' : 'soon',
      tags: source?.tags ?? [],
      docs: rel(docPath),
      demo: hasDemo ? rel(demoFile) : null,
      entry: source?.entry ?? null,
      files: source?.files ?? [],
      dependencies: source?.npm ?? [],
      registryDependencies: source?.internal ?? [],
      localDependencies: source?.local ?? [],
      props: propsFromDocs(md),
    });
  }
}

components.sort((a, b) => a.id - b.id);

const ids = components.map((c) => c.id);
if (new Set(ids).size !== ids.length) throw new Error('Duplicate component numbers in catalog');

const catalog = {
  name: 'Vitrine',
  about:
    'Permanent numbers for every component in this library. Look a component up by "id" (e.g. 142) or "code" (e.g. "#142"), then copy every path in "files" plus the folders named in "registryDependencies" (registry/new-york/<name>/), and install "dependencies" with npm. Props are in "props"; full usage is in the "docs" file.',
  nextId,
  total: components.length,
  ready: components.filter((c) => c.status === 'ready').length,
  categories: CATEGORIES.map((c) => ({ ...c, count: components.filter((x) => x.category === c.slug).length })),
  components,
};

writeFileSync(catalogPath, JSON.stringify(catalog, null, 2) + '\n');
console.log(`catalog.json: ${catalog.total} components, ${catalog.ready} ready, next number #${String(nextId).padStart(3, '0')}`);
if (problems.length) console.log('Problems:\n  ' + problems.join('\n  '));
