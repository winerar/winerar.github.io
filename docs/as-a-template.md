# Using this repo as a model

← [README](../README.md)

This repo is meant to be a reference for building other small, fast, static sites,
by a person or an agent. Read the README and `docs/` first, then copy the parts that fit.

## What carries over to any site

- **Prerender with Preact + Vite**: `entry-server.tsx` + `vite build --ssr` +
  `scripts/prerender.mjs`. Pages are static components rendered once at build time; the
  client hydrates only what is interactive. → [architecture](architecture.md),
  [build-and-deploy](build-and-deploy.md)
- **Tokens first**: one `tokens.css` holding every size, space, type step and timing.
  For JS-driven motion, one `motion.ts`. No magic numbers in components. → [design](design.md)
- **Atomic UI** with CSS next to each component; pages only compose.
- **Content as typed constants**, one file per entry, an `index.ts` that sets the order,
  and shared facts in one place. One source feeds the pages, the PDF, `llms.txt` and the
  JSON-LD. → [content](content.md)
- **Build-time extras**: inlined CSS, a font subset to the characters actually used,
  `llms.txt`, a dated sitemap, a 404 page built from the main page's head.
- **SEO basics**: canonical, OG with image size and alt, JSON-LD from data, robots,
  sitemap, normal-case titles per view.
- **Accessibility**: `inert` + `aria-hidden` on what is not in view, visible focus that
  matches hover, reduced motion.
- **The checks** in [checks.md](checks.md), especially the pixel comparison and the phone
  widths.

## What is specific to this site

- The cube (`src/cube`), the six-face navigation and the hash routing. A normal
  multi-page site would prerender one HTML file per route instead.
- The black-and-white, 1px-line look, the lowercase text and the line effects
  (`underline`, `framed`, `prism`). Keep the approach (tokens, `@property`, one ink
  variable) and replace the look.
- The CV builder (`src/cv`, `cv.html`, `scripts/cv.mjs`): useful only for a personal site.

## Starting a new site from it

1. Copy the tooling: `package.json` (scripts, devDependencies), `vite.config.ts`,
   `tsconfig*.json`, `.eslintrc.cjs`, `.prettierrc`, `scripts/prerender.mjs`.
2. Write `tokens.css` for the new design first, before any component.
3. Put the content in `src/constants` with types in `src/types`.
4. Build `ui/` atoms → molecules → organisms → templates, then the pages.
5. Change `prerender.mjs` to the new pages: what is rendered where, the font file names,
   the 404 replacements.
6. Fill the head in `index.html`, the JSON-LD plugin, `robots.txt`, `sitemap.xml`,
   `llms.ts`.
7. Set `VITE_GOATCOUNTER_CODE` (or remove the plugin), set `homepage` in `package.json`,
   and deploy with `gh-pages` or any static host.
8. Run every check in [checks.md](checks.md) before the first deploy.

## Rules that kept this codebase clean

- A comment says _why_, not _what_. Every non-obvious number has one.
- Names say what something is in the product's terms (`face`, `edge`, `turn`), not in
  the framework's.
- One concern per file. Content, layout, styles and motion live apart.
- Refactors are checked with a pixel diff, not by eye.
- A bug reported on a real device is reproduced in emulation first (often at a higher
  `deviceScaleFactor`), fixed at the cause, and the cause goes into
  [design.md → Rendering pitfalls](design.md#rendering-pitfalls-learned-the-hard-way).
