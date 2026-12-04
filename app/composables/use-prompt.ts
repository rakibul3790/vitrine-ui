import type { CatalogItem } from './use-catalog';

// One self-contained prompt that works in any AI chat (ChatGPT, Claude,
// Gemini, Copilot, …). It names each component by its number and carries
// everything an assistant needs to add it: links to the source in the public
// repository, packages, shared folders and a usage example. Nothing depends
// on the assistant knowing Vitrine beforehand.

export interface PromptExtras {
  /** Usage snippets keyed by component id, e.g. code that reflects tuned settings. */
  usage?: Record<number, string>;
}

function repoUrls() {
  const github = (useAppConfig().vitrine.github || 'https://github.com/rakibul3790/vitrine-ui').replace(/\/$/, '');
  const branch = 'main';
  const raw = github.replace('https://github.com/', 'https://raw.githubusercontent.com/') + `/${branch}/`;
  return { github, tree: `${github}/tree/${branch}/`, blob: `${github}/blob/${branch}/`, raw };
}

const pascal = (slug: string) =>
  slug.split('-').map((s) => s.charAt(0).toUpperCase() + s.slice(1)).join('');

function targetPath(file: string) {
  return file.replace(/^registry\/new-york\//, 'components/ui/');
}

export async function buildPrompt(items: CatalogItem[], extras: PromptExtras = {}): Promise<string> {
  if (!items.length) return '';
  const { github, tree, blob, raw } = repoUrls();
  const many = items.length > 1;

  const npm = new Set<string>();
  const shared = new Set<string>();
  let needsUtils = false;
  let needsColorMode = false;

  const sections = await Promise.all(
    items.map(async (c) => {
      c.dependencies.forEach((d) => npm.add(d));
      c.registryDependencies.forEach((d) => shared.add(d));
      if (c.localDependencies.some((l) => l.endsWith('lib/utils.ts'))) needsUtils = true;
      if (c.localDependencies.some((l) => l.includes('color-mode'))) needsColorMode = true;

      let example = extras.usage?.[c.id];
      let tuned = Boolean(example);
      if (!example) {
        const md = await loadDocs(c.docs);
        example = docsSection(md, 'Usage')?.code;
        tuned = false;
      }

      const lines = [
        `### ${c.code} ${c.name} (\`${c.slug}\`)`,
        c.description,
        '',
        `- Source folder: ${tree}registry/new-york/${c.slug}`,
        '- Files to copy (raw links, keep the file names):',
        ...c.files.map((f) => `  - ${raw}${f} → \`${targetPath(f)}\``),
      ];
      if (c.registryDependencies.length) {
        lines.push(
          `- Also needs these shared folders, copied next to it as \`components/ui/<name>/\`: ${c.registryDependencies
            .map((d) => `[${d}](${tree}registry/new-york/${d})`)
            .join(', ')}`,
        );
      }
      if (c.dependencies.length) lines.push(`- npm packages: ${c.dependencies.map((d) => `\`${d}\``).join(', ')}`);
      lines.push(`- Full docs (props, events, notes): ${blob}${c.docs}`);
      if (example) {
        lines.push(
          '',
          tuned ? 'Example with the exact settings I chose:' : 'Usage example:',
          '```vue',
          example,
          '```',
        );
      }
      return lines.join('\n');
    }),
  );

  const steps = [
    `1. Download every file listed above from the raw links and place it at the path shown (for Nuxt 4 put \`components/ui/\` under \`app/\`). Keep each component in its own folder, named after it.`,
  ];
  if (shared.size) {
    steps.push(
      `${steps.length + 1}. Copy the shared folders (${[...shared].map((d) => `\`${d}\``).join(', ')}) from ${tree}registry/new-york/ as sibling folders, because the components import them with \`../<name>/…\`.`,
    );
  }
  if (needsUtils) {
    steps.push(
      `${steps.length + 1}. The components import \`cn\` from \`~/lib/utils\`. Add that helper from ${raw}app/lib/utils.ts (it needs \`clsx\` and \`tailwind-merge\`), or fix the import path to where my project keeps it.`,
    );
  }
  if (npm.size) steps.push(`${steps.length + 1}. Install the packages: \`npm install ${[...npm].sort().join(' ')}\``);
  steps.push(
    `${steps.length + 1}. They need Vue 3.5+ and Tailwind CSS 4 with shadcn-style theme tokens (\`bg-background\`, \`text-foreground\`, \`border-border\`, \`text-muted-foreground\`, …). If my project has none, copy the \`:root\` / \`.dark\` variables and the \`@theme inline\` block from ${blob}app/assets/css/main.css.`,
  );
  if (needsColorMode) {
    steps.push(
      `${steps.length + 1}. Some files call \`useColorMode()\` from \`#imports\` (Nuxt). Outside Nuxt, replace it with a small composable that reports light or dark.`,
    );
  }
  if (items.some((c) => c.tags.includes('webgl'))) {
    steps.push(`${steps.length + 1}. WebGL components fill their parent, so give the parent a real height.`);
  }
  steps.push(
    `${steps.length + 1}. If my project is not Vue (for example React or Svelte), port the ${many ? 'components' : 'component'} faithfully to my framework instead, keeping the behaviour and props.`,
    `${steps.length + 2}. Then show me where you placed the files and how to use ${many ? 'each component' : 'the component'} on a page.`,
  );

  return [
    `Please add ${many ? `these ${items.length} UI components` : 'this UI component'} to my project. ${many ? 'They come' : 'It comes'} from Vitrine, an open-source library of animated Vue 3 + Tailwind CSS 4 components where every component has a permanent number: ${github}`,
    `(The full index of numbers is ${raw}catalog.json.)`,
    '',
    `## ${many ? 'Components' : 'Component'}`,
    '',
    sections.join('\n\n'),
    '',
    `## How to add ${many ? 'them' : 'it'}`,
    '',
    ...steps,
  ].join('\n');
}

/** A short one-line summary of what a prompt is for, used in the UI. */
export function promptLabel(items: Pick<CatalogItem, 'code'>[]): string {
  return items.map((c) => c.code).join(', ');
}

export { pascal as componentName };
