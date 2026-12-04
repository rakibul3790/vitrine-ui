# Vitrine

My personal library of **388 animated Vue components**, each with a permanent
number, and a showroom website to browse, preview and pick them.

- **Showroom:** a grid of every component, grouped into ten rooms, with an
  Index side menu (`Ctrl B`), search by number or name (`Ctrl K`), and live
  previews.
- **Theater:** click a card for a full-size live preview with controls. The
  **Code** tab follows the control panel: change a setting and the usage code
  updates. Props and the full source files are there too.
- **Picks:** press **Keep** on any card. Picks gather in the dock at the bottom;
  **Copy prompt** copies one self-contained prompt for ChatGPT, Claude, Gemini
  or any other AI. It names each component by number, links to its source in
  this repository, lists the packages and includes a usage example (with your
  tuned settings, if you changed any).

Paste that prompt into any AI chat and it can add the components to your
project. Claude with this repo connected can also work from `catalog.json`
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
