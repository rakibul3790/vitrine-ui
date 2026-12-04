# Vitrine

My personal library of **388 animated Vue components**, each with a permanent
number, and a showroom website to browse, preview and pick them.

- **Showroom:** a grid of every component, grouped into ten rooms, with an
  Index side menu (`Ctrl B`), search by number or name (`Ctrl K`), and live
  previews.
- **Theater:** click a card for a full-size live preview with controls, props,
  usage and the full source code.
- **Picks:** press **Keep** on any card. Picks gather in the dock at the bottom;
  **Copy for Claude** copies a line like
  `Use components #003 (blur-text), #248 (aurora) from my Vitrine library.`

Paste that line into a Claude chat that has this repo connected, and Claude
finds the components in `catalog.json` and adds them to your project
(see `CLAUDE.md`).

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # static site in .output/public, ready for any static host
```

## Live previews

Live previews are switched on in batches through `scripts/ready.json`. After
editing it, run `npm run catalog`. Components without a live preview still
show their props, usage and source code, and still work with Claude.

## Credits

Components from [nxui](https://github.com/vinayakkulkarni/nxui) by Vinayak
Kulkarni, MIT licensed (`LICENSE-nxui`). Paper Shaders ports are Apache-2.0.
