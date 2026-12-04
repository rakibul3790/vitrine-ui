<div align="center">

# Vitrine

**A cabinet of moving interfaces.**
A personal library of 388 animated Vue components. Every component has its own permanent number.

[**Open the live site →**](https://vitrine-ui.vercel.app)

[![Live site](https://img.shields.io/badge/live-vitrine--ui.vercel.app-111?style=flat-square&logo=vercel)](https://vitrine-ui.vercel.app)
![Components](https://img.shields.io/badge/components-388-4b56ff?style=flat-square)
![Nuxt](https://img.shields.io/badge/Nuxt-4-00DC82?style=flat-square&logo=nuxt.js&logoColor=white)
![Vue](https://img.shields.io/badge/Vue-3.5-42b883?style=flat-square&logo=vue.js&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38bdf8?style=flat-square&logo=tailwindcss&logoColor=white)

<a href="https://vitrine-ui.vercel.app"><img src=".github/hero.png" alt="The Vitrine showroom: a dithered head beside the headline 'A cabinet of moving interfaces'" width="100%" /></a>

</div>

---

## What it is

Vitrine is two things in one repository:

1. **A component library.** It has 388 animated components for Vue 3 and Tailwind CSS 4: text effects, WebGL backgrounds, shaders, buttons, charts, dashboard cards and more. Each one has a permanent number from `#001` to `#388`, so you can name it in one line: *"use #248 from my Vitrine library"*.
2. **A showroom website** for browsing them, trying them live, and taking them into any project with one copied prompt.

## Using the site

| | |
| --- | --- |
| **Showroom** | Every component in a grid, sorted into ten rooms. Filter by room, or show only the components with live previews. |
| **Index** | A side menu with every room and component. Toggle it with `Ctrl` `B`. |
| **Search** | Find a component by name, tag or number with `Ctrl` `K`. Type `248` to find #248. |
| **Theater** | Click a card to see it full size, with a control panel. The **Code** tab follows the controls: change a setting and the usage code updates with it. The props and full source files are there too. |
| **Picks** | Press **Keep** on any card. Your picks gather in the dock at the bottom. **Copy prompt** gives you one prompt for ChatGPT, Claude, Gemini or any other AI. For each pick it includes the number, links to the source, the packages to install and a usage example with your settings. |
| **Light and dark** | The site opens in dark mode. The switch in the header changes to light mode, and that choice lasts while the tab is open. |

## The ten rooms

| Room | Components | Numbers |
| --- | ---: | --- |
| Text animations | 47 | `#001`–`#047` |
| Animations | 35 | `#048`–`#082` |
| Components | 153 | `#083`–`#235` |
| Buttons | 9 | `#236`–`#244` |
| Backgrounds | 65 | `#245`–`#309` |
| Hero backgrounds | 9 | `#310`–`#318` |
| Paper shaders | 30 | `#319`–`#348` |
| Visual effects | 14 | `#349`–`#362` |
| Charts | 8 | `#363`–`#370` |
| Dashboard | 18 | `#371`–`#388` |

## Taking a component into your project

**Option 1: the prompt (easiest).** Open the [live site](https://vitrine-ui.vercel.app), press **Keep** on the components you want, then **Copy prompt**. Paste it into any AI chat that can edit your project. It has everything the AI needs.

**Option 2: by number.** Connect this repository to an AI assistant and say, for example:

> Use components #003 (blur-text) and #162 (magic-bento) from my Vitrine library.

[`CLAUDE.md`](CLAUDE.md) explains how to look up a number in [`catalog.json`](catalog.json) and which files, helpers and packages to copy.

**Option 3: by hand.** Look the number up in `catalog.json`, then copy everything listed in its `files` into your project (`registry/new-york/<slug>/` → `components/ui/<slug>/`). Also copy any `registryDependencies` folders, and install the packages in `dependencies`. Every component has a docs page in `docs/components/<category>/<slug>.md`, with a usage snippet and a props table.

> **What your project needs:** Vue 3.5+, Tailwind CSS 4, and the theme tokens the components use (`bg-background`, `text-foreground`, `border-border`, …). If your project doesn't have them, copy the `:root` / `.dark` variables and the `@theme inline` block from [`app/assets/css/main.css`](app/assets/css/main.css).

## Running it locally

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # rebuilds catalog.json, then writes the static site to .output/public
```

## Repository layout

| Path | What it holds |
| --- | --- |
| `registry/new-york/<slug>/` | Component source. This is what you copy into projects. |
| `docs/components/<category>/<slug>.md` | One docs page per component: description, usage, props, notes. |
| `app/components/content/Demo*.vue` | The live demos shown in the showroom, with their controls. |
| `app/components/site/`, `app/pages/` | The showroom website itself. |
| `catalog.json` | The number → component index. Generated, never edited by hand. |
| `scripts/build-catalog.mjs` | Builds `catalog.json` from the docs and the registry. |
| `scripts/ready.json` | The components whose live preview is switched on. |

## Live previews

Every component has a demo. Live previews are switched on in batches through `scripts/ready.json`. 17 are on so far. A component without a live preview still shows its props, usage and source, and still works with the prompt.

[`ENABLE-PREVIEWS.md`](ENABLE-PREVIEWS.md) explains, step by step, how to switch on the rest. It lists all 371 components in 14 ready-to-paste batches, and any AI with access to this repository can follow it.

## Numbers are permanent

A number never changes once it is given. `npm run catalog` keeps every existing number and gives a new component the next free one (`#389` is next). If a component is removed, its number is retired and never reused. To add a component, follow the steps in [`CLAUDE.md`](CLAUDE.md#numbers-are-permanent).

## Deployment

The site is static (Nuxt with `ssr: false`) and hosted on Vercel. **Every push to `main` deploys automatically** to [vitrine-ui.vercel.app](https://vitrine-ui.vercel.app) within a couple of minutes. A push to any other branch, or a pull request, gets its own preview link and leaves the live site alone.

## Built with

[Nuxt 4](https://nuxt.com) · [Vue 3.5](https://vuejs.org) · [Tailwind CSS 4](https://tailwindcss.com) · [three.js](https://threejs.org) · [OGL](https://github.com/oframe/ogl) · [Motion for Vue](https://motion.dev) · [VueUse](https://vueuse.org) · [Paper Shaders](https://github.com/paper-design/shaders) · [Vercel](https://vercel.com)

## Credits and license

The components come from [nxui](https://github.com/vinayakkulkarni/nxui) by Vinayak Kulkarni, under the MIT license (see [`LICENSE-nxui`](LICENSE-nxui)). The Paper Shaders ports are Apache-2.0. Please keep `LICENSE-nxui` with the components if you copy the library around.

<div align="center">
<br />

[**vitrine-ui.vercel.app**](https://vitrine-ui.vercel.app)

</div>
