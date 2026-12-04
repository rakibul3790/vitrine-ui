# Switching on the remaining live previews

> **For the owner:** paste this whole file (or just say "follow
> `ENABLE-PREVIEWS.md` in the repo") to any AI that has access to the GitHub
> repo `rakibul3790/vitrine-ui`. It explains everything the AI needs.

---

## Instructions for the AI

You are helping the owner of **Vitrine**, a personal component library
website. Read `CLAUDE.md` in the repo root as well; its rules still apply.

- Repo: `https://github.com/rakibul3790/vitrine-ui`, branch `main`
- Live site: `https://vitrine-ui.vercel.app`
- Stack: Nuxt 4 (static, `ssr: false`), Vue 3.5, Tailwind CSS 4
- **Vercel deploys automatically on every push to `main`** (about 2 minutes).
  You do not need Vercel access. A push to any other branch makes a
  *preview* deployment instead; it does not touch the live site.

### What the task is

The site has **388 components**. Each has a live demo, but only **17** are
switched on. The other **371** show "Preview soon". Your job is to switch
them on, check that they work, and leave off any that are broken.

### How previews are switched on (the only file you need to change)

`scripts/ready.json` is a JSON array of component slugs. A slug in that list
is shown live on the site; every other component shows "Preview soon".

```json
["blur-text", "shiny-text", "decrypted-text"]
```

The string `"all"` (instead of an array) switches every component on.

`catalog.json` is generated from `ready.json` by `npm run catalog`
(`scripts/build-catalog.mjs`). **The build runs it automatically**
(`npm run build` = `node scripts/build-catalog.mjs && nuxt generate`), so
Vercel regenerates `catalog.json` on every deploy. If you can run commands,
run `npm run catalog` yourself too and commit the updated `catalog.json`. If
you can only edit files on GitHub, edit `ready.json` alone; that is enough.

### Rules

1. Change only `scripts/ready.json` (and the regenerated `catalog.json`),
   unless a demo is broken and you are fixing it (see "Fixing a broken demo").
2. **Never edit `catalog.json` by hand, never renumber anything.** Numbers
   (`#001` to `#388`) are permanent.
3. Do not change the site design (header, hero, colours, layout) unless the
   owner asks for it.
4. Keep the existing 17 slugs in the list. Add new slugs; do not remove old
   ones.
5. Work in the batches below, one batch per commit, so a problem is easy to
   find and undo.
6. Keep `ready.json` valid JSON: double quotes, commas between items, no
   trailing comma.

### Step by step, for each batch

1. Open `scripts/ready.json`.
2. Append every slug of the batch to the array (the lists below are
   copy-ready).
3. Commit with a message like
   `Previews: switch on batch 3 (buttons, 8 previews)`.
4. Push to `main`, or open a pull request (safer: Vercel adds a preview link
   to the pull request, the owner checks it, then merges).
5. After the deploy, open the room on the site (sidebar → that category) and
   a few component pages (`/c/<number>`, for example `/c/236`). Every card
   should show a moving demo instead of "Preview soon", and the page should
   not go blank.
6. If a component is broken (blank card, error, page freezes), remove only
   that slug from `ready.json` in the next commit and note its number for
   the owner. Then continue with the next batch.

If you can run the project locally, test before pushing:

```bash
npm install
npm run catalog      # updates catalog.json from ready.json
npm run dev          # http://localhost:3000
npm run build        # must finish without errors before you push
```

Open the browser console while testing; a demo that throws errors there
should stay off (or be fixed).

### When every batch works

Replace the whole array with the single string `"all"`:

```json
"all"
```

Run `npm run catalog` if you can, commit
(`Previews: every component is live`), push. The header should then show
**388** live previews.

### Fixing a broken demo (only if you can run the project)

- Demos live in `app/components/content/Demo<PascalName>.vue`; the
  component itself is in `registry/new-york/<slug>/`.
- WebGL demos (most backgrounds, hero backgrounds, paper shaders) fill their
  parent; a blank demo often means its wrapper has no height.
- Import VueUse functions from `'@vueuse/core'`, not `'#imports'` (a name
  clash with motion-v breaks `useScroll`).
- Browsers allow only about 16 WebGL canvases at once. The site already
  limits how many cards run live (`app/composables/use-live-tile.ts`); do not
  remove that limit.
- If a fix is not simple, leave that slug off and tell the owner.

### Things not to worry about

- `/_nuxt/<folder>/` changes on every build on purpose (it stops browsers
  from mixing old cached files with a new deploy).
- The site always opens in dark mode on purpose.

---

## The batches (371 slugs)

Each list holds only components that are still off. Add them to
`scripts/ready.json` in this order. Paper shaders and backgrounds are the
heaviest (all WebGL), so they come last.

### Batch 1 · text-animations · 44 previews · #001 to #047

```json
["ascii-effect","ascii-text","circular-text","count-up","cursor-driven-particle-typography","curved-loop","depth-dive","depth-text","echo-text","editorial-orbs","falling-text","flipping-word-swap","fold-text","fuzzy-text","glitch-text","gradient-text","hyper-text","kinetic-text-reveal","letter-cascade","logo-loop","masked-heading","particle-text","rotating-text","scrambled-text","scroll-based-velocity","scroll-float","scroll-reveal","shuffle","split-flap-text","split-text","stroke-text","tech-text","text-animate","text-cursor","text-loop","text-morph","text-pressure","text-repel","text-string","text-type","true-focus","typer-text","variable-proximity","warp-text"]
```

### Batch 2 · animations · 33 previews · #048 to #082

```json
["animated-content","blob-cursor","crosshair","crystalized-ball","cubes","cursor-grid","dither-veil","elastic-mesh","electric-logo","fade-content","ghost-cursor","glare-hover","glow-cursor","gradual-blur","halftone-reveal","image-trail","magic-rings","magnet","meta-balls","noise","pixel-swap","pixel-trail","pixel-transition","ribbons","ripple-distortion","scroll-expand","shape-blur","splash-cursor","star-border","sticker-peel","strands","swarm-cursor","target-cursor"]
```

### Batch 3 · buttons · 8 previews · #236 to #244

```json
["chaos-button","fizzy-button","flying-button","fuse-button","hold-button","interactive-hover-button","pulsating-button","sling-button"]
```

### Batch 4 · charts · 7 previews · #364 to #370

```json
["beeswarm-chart","donut-chart","iso-stacked-bars","pattern-donut","progress-ring","radial-gauge","sparkline"]
```

### Batch 5 · dashboard · 17 previews · #371 to #388

```json
["aura-speed-test","aura-stability","backup-reserve","clean-table","control-card","data-table","device-pairing","downtime-log","equipment-panel","kpi-carousel","operating-mode-dial","power-monitor","productivity-dashboard","range-calendar","self-powered-gauge","status-panel","usage-meter"]
```

### Batch 6 · visual-effects · 13 previews · #350 to #362

```json
["closing-plasma","dither-gradient","fisheye-infinite-grid","image-ripple-effect","infinite-image-field","liquid-blob","magnet-lines","matrix-rain","noise-texture","particle-galaxy","pixel-canvas","pixel-image-trail","pixel-wave"]
```

### Batch 7 · components (part 1 of 4) · 38 previews · #083 to #120

```json
["accordion-gallery","animated-list","animated-toc","annotated-text","art-gallery","aurora-accordion","auth-modal","banknote-bento","bell-toggle","block-palette","border-glow","bounce-cards","bouncy-accordion","branched-menu","bubble-menu","call-chip","canvas-toolbar","card-nav","card-swap","carousel","case-study-flip-stack","chroma-grid","circle-input","circular-carousel","circular-gallery","code-slots","collection-surfer","color-picker","comet-dial","command-menu","counter","curved-drawer","curved-input","decay-card","depth-carousel","desk-computer","distortion-wave","dithered-logo"]
```

### Batch 8 · components (part 2 of 4) · 38 previews · #122 to #159

```json
["dodge-field","dome-gallery","drag-reorder-list","drift-wall","dynamic-island-header","elastic-slider","eye-tracking","file-box","flex-carousel","flight-status-card","flip-card","flowing-menu","fluid-glass","flying-posters","folder","folder-float","frosted-navigation","github-calendar","glass-icons","glass-surface","glide-select","gooey-dropdown","gooey-nav","holo-card","holo-cloth","holo-sticker","hover-transition","infinite-menu","infinite-spiral","jelly-radio","joystick","lamp-switch","lanyard","lattice-loader","layered-stack","lens-clock","line-sidebar","liquid-glass-carousel"]
```

### Batch 9 · components (part 3 of 4) · 38 previews · #160 to #198

```json
["liquid-tabs","mac-keyboard","magnetic-dock","magnify","masonry","model-picker","model-viewer","morph-slider","motion-bento","music-player","newsletter-bookshelf","node-canvas","node-diagram","nostalgia","notification-center","option-wheel","orbit-card-stack","orbit-images","paper-crumple","peek-rating","pill-nav","pixel-card","playstation-navbar","podcast-player","profile-card","progress-stepper","prompt-bar","pulse-heart","receipt-printer","recorder","refine-frame","reflective-card","ripple-transition","rubber-segment","scroll-choreography","scroll-split-card","scroll-stack","scroll-tilted-grid"]
```

### Batch 10 · components (part 4 of 4) · 36 previews · #199 to #235

```json
["scrub-field","scrub-input","segment-display","showcase-card","shredder","signature","signature-eraser","slide-commit","slosh-gauge","specular-button","spiral-3d-slider","split-flap-display","spotlight-card","spring-check","squish-switch","stack","stacked-list","staggered-menu","status-mark","stepper","sticky-scroll-cards","swipe-row","swipe-toast","taxi","tear-ticket","testimonial-marquee","thermal-dial","thought-line","timezone-companion","user-dropdown","visual-stepper","voice-pill","wake-slider","warm-tooltip","weather-forecast","wheel-carousel"]
```

### Batch 11 · hero-backgrounds · 8 previews · #310 to #318

```json
["animated-gradient","aurora-flow","dither-prism-hero","hero-geometric","prism-gradient","silk-aurora","spectral-ribbon","webgl-liquid"]
```

### Batch 12 · backgrounds (part 1 of 2) · 31 previews · #245 to #278

```json
["acid-squares","aero-shards","antigravity","balatro","ballpit","color-bends","crt-warp","dark-veil","dither","dot-field","dot-grid","evil-eye","faulty-terminal","ferrofluid","floating-lines","flux-lines","ghost-fibers","gradient-ascii","gradient-blinds","gradient-waves","grainient","grid-distortion","grid-motion","grid-scan","hyperspeed","iridescence","laser-flow","letter-glitch","light-pillar","light-rays","light-tunnel"]
```

### Batch 13 · backgrounds (part 2 of 2) · 31 previews · #279 to #309

```json
["lightfall","lightning","line-waves","liquid-chrome","liquid-ether","metallic-paint","micro-slats","molten-metal","orb","particles","pattern-waves","pixel-blast","pixel-snow","plasma","plasma-wave","prism","prismatic-burst","radar","ripple-grid","scanner","shape-grid","shape-waves","side-rays","silk","sliced-waves","soft-aurora","squares","threads","topography","waves","web-threads"]
```

### Batch 14 · paper-shaders · 29 previews · #319 to #348

```json
["paper-color-panels","paper-dithering","paper-dot-grid","paper-dot-orbit","paper-fluted-glass","paper-gem-smoke","paper-god-rays","paper-grain-gradient","paper-halftone-cmyk","paper-halftone-dots","paper-heatmap","paper-image-dithering","paper-lens-distortion","paper-liquid-metal","paper-metaballs","paper-neuro-noise","paper-perlin-noise","paper-pulsing-border","paper-simplex-noise","paper-smoke-ring","paper-spiral","paper-static-mesh-gradient","paper-static-radial-gradient","paper-swirl","paper-texture","paper-voronoi","paper-warp","paper-water","paper-waves"]
```

---

## Checklist for the owner

- [ ] Batch 1 · text animations
- [ ] Batch 2 · animations
- [ ] Batch 3 · buttons
- [ ] Batch 4 · charts
- [ ] Batch 5 · dashboard
- [ ] Batch 6 · visual effects
- [ ] Batches 7 to 10 · components
- [ ] Batch 11 · hero backgrounds
- [ ] Batches 12 and 13 · backgrounds
- [ ] Batch 14 · paper shaders
- [ ] Finally: `ready.json` set to `"all"`
