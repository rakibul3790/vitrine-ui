# Vitrine — instructions for Claude

This repo is the owner's personal component library: 388 animated Vue 3 +
Tailwind CSS 4 components, each with a **permanent number** (`#001`–`#388`),
plus a showroom website to browse them.

The owner will usually connect this repo while working on *another* project
and say something like:

> Use component #248 (aurora) from my Vitrine library.
> Use components #003 (blur-text), #162 (magic-bento) from my Vitrine library.

## How to use a component by number

1. Open `catalog.json` and find the entry whose `id` (e.g. `248`) or `code`
   (e.g. `"#248"`) matches. The slug in brackets is a cross-check; if the
   number and the slug disagree, ask the owner which one they meant.
2. Copy **every path in `files`** into the target project, keeping the folder
   name: `registry/new-york/<slug>/…` → `components/ui/<slug>/…` (Nuxt:
   `app/components/ui/<slug>/…`). Adjust to the target project's layout.
3. For each name in `registryDependencies` (e.g. `chart`,
   `paper-shader-mount`), also copy the whole folder
   `registry/new-york/<name>/` next to it. Those folders are shared internals;
   imports like `'../chart/…'` expect them as siblings.
4. For each path in `localDependencies`, copy that file too. Almost every
   component imports `cn` from `~/lib/utils` (`app/lib/utils.ts`); fix the
   import path if the target project keeps it elsewhere.
   `nuxt:@nuxtjs/color-mode (useColorMode)` means the component calls
   `useColorMode()` from `#imports`; in a non-Nuxt project replace it with a
   small composable that reports light or dark.
5. Install the npm packages in `dependencies` (exact versions are in this
   repo's `package.json`).
6. Check `props` for the API and the `docs` file (`docs/components/<category>/<slug>.md`)
   for usage notes, events and accessibility details. The docs' **Usage**
   section has a ready snippet; its import path `~/components/ui/<slug>/…`
   matches step 2.
7. The live demo in `app/components/content/Demo<Pascal>.vue` shows a
   complete, working setup (sizes, wrappers, props) when the docs are not
   enough.

Requirements in the target project: Vue 3.5+, Tailwind CSS 4, and the theme
tokens the components use (`bg-background`, `text-foreground`, `border-border`,
`text-muted-foreground`, …). If the project has no shadcn-style tokens, copy
the `:root` / `.dark` variables and the `@theme inline` block from
`app/assets/css/main.css`.

Many components are WebGL (`tags` contains `webgl`): they fill their parent,
so give the parent a real height, and keep in mind browsers allow only about
16 live WebGL canvases per page.

## Repo layout

| Path | What it is |
| --- | --- |
| `catalog.json` | Generated. The number → component index. Never edit by hand. |
| `registry/new-york/<slug>/` | Component source. This is what gets copied into projects. |
| `docs/components/<category>/<slug>.md` | Docs per component: description, usage, props table, notes. |
| `app/components/content/Demo*.vue` | Live demos the showroom renders, with Tweakpane controls. |
| `app/components/site/`, `app/pages/` | The showroom website itself. |
| `scripts/build-catalog.mjs` | Builds `catalog.json` from docs + registry. |
| `scripts/ready.json` | Slugs whose live preview is switched on (`"all"` = every one). See `ENABLE-PREVIEWS.md` to switch the rest on. |

## Numbers are permanent

`npm run catalog` keeps every existing number and gives new components the
next free number (`nextId`). A removed component's number is retired, never
reused. Do not renumber, and do not hand-edit `catalog.json`.

To add a new component to the library:

1. Put its source in `registry/new-york/<slug>/`.
2. Add `docs/components/<category>/<slug>.md` with `title` and `description`
   frontmatter, a `## Usage` code block and a `## Props` table (copy an
   existing page's format).
3. Add `app/components/content/Demo<Pascal>.vue` (copy a similar demo).
4. Add the slug to `scripts/ready.json`, run `npm run catalog`, and tell the
   owner the new number.

## Running the showroom

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # static site in .output/public
```

## Credits

Components come from [nxui](https://github.com/vinayakkulkarni/nxui) by Vinayak
Kulkarni (MIT, see `LICENSE-nxui`). Paper Shaders ports are Apache-2.0. Keep
`LICENSE-nxui` when copying the library around.
