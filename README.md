# winerar.github.io

Portfolio of Alexander Karachevtsev, frontend developer: <https://winerar.github.io>.

The site is a cube. Every page is a full-screen face, and the whole screen turns to the next
one: by clicking an edge of the screen, with the arrow keys, or by swiping on a phone.
Links between pages turn the cube by the shortest way.

This README is the map. The details are in `docs/`:

| file                                                 | what is in it                                                                                        |
| ---------------------------------------------------- | ---------------------------------------------------------------------------------------------------- |
| [docs/architecture.md](docs/architecture.md)         | how a page gets from data to the screen; the cube model, turns, swipes, routing, accessibility       |
| [docs/design.md](docs/design.md)                     | the visual rules, design tokens (CSS and JS), the component layers, line effects, rendering pitfalls |
| [docs/content.md](docs/content.md)                   | where the texts live, the data types, how to add a job or a project, llms.txt, the CV                |
| [docs/build-and-deploy.md](docs/build-and-deploy.md) | the build pipeline, prerender, font subsetting, SEO, the 404 page, analytics, deploy                 |
| [docs/checks.md](docs/checks.md)                     | how a change is verified before it ships: types, lint, pixel comparison, phones, motion              |
| [docs/as-a-template.md](docs/as-a-template.md)       | using this repo as a model for another site: what carries over and what to replace                   |

## Principles

- **Two colours, 1px lines.** Black and white (one click inverts them), no fills, no shadows,
  square corners. Every line has the same thickness.
- **One font**: JetBrains Mono, two weights. All site text is lowercase; the CV uses normal case.
- **Every value is a token.** Sizes, spacing, type, timing and motion numbers come from
  `src/styles/tokens.css` and `src/cube/motion.ts`. Components don't invent numbers.
- **Content is data.** Texts live in typed constants (`src/constants`). The pages, the CV,
  `llms.txt` and the JSON-LD are all built from the same data.
- **Static first.** Every page is prerendered to HTML. The client JS only runs the cube;
  page components never ship to the browser.
- **Small.** About 40 KB on first load (HTML with inlined CSS, JS and the font, gzipped),
  9 KB of it JS.
- **Accessible.** Keyboard, screen readers and `prefers-reduced-motion` are supported.

## Stack

- **Vite 6 + TypeScript 5**, components in JSX on **Preact 10** (about 4 KB runtime).
- **SSR prerender**: a separate `vite build --ssr`, then `scripts/prerender.mjs` writes the
  HTML. See [build-and-deploy](docs/build-and-deploy.md).
- **Plain CSS**, one file per component, minified with Lightning CSS and inlined into the page.
  Uses `@property` for animated custom properties.
- **No animation library**: the cube turns with `requestAnimationFrame` and CSS 3D transforms.
- **Font**: variable JetBrains Mono woff2, cut at build time with `subset-font`.
- **Analytics**: GoatCounter (cookie-free), switched on by `VITE_GOATCOUNTER_CODE` in `.env`.
- **Hosting**: GitHub Pages, published with `gh-pages` to the `gh-pages` branch.
- **Tooling**: ESLint (typescript + react-hooks), Prettier (tabs, no semicolons).
  Playwright (installed separately) is used for the CV PDF, raster icons and checks.

## Scripts

```sh
npm install
npm run dev      # dev server (renders the pages live, no prerender)
npm run build    # tsc, client build, ssr build, prerender → dist/
npm run preview  # serve dist/ as built
npm run lint     # eslint, zero warnings allowed
npm run deploy   # build and publish dist/ to the gh-pages branch
npm run cv       # print the CV to public/…-CV.pdf; fails if it does not fit one A4 page
npm run assets   # render favicon.ico, apple-touch-icon.png and og.png from favicon.svg
```

`cv` and `assets` need Playwright with Chromium:
`npm i -D playwright && npx playwright install chromium`.

## Repository map

```
index.html              head: meta, og, theme script (applies the saved theme before first paint)
cv.html                 the CV builder (dev server only)
vite.config.ts          plugins: GoatCounter script, JSON-LD built from the data
scripts/
  prerender.mjs         renders the faces into index.html, inlines CSS, subsets the font,
                        writes llms.txt, dates the sitemap, builds 404.html
  cv.mjs                prints the CV to PDF and sets its metadata
  assets.mjs            raster icons and the link preview image
public/                 copied as is: robots.txt, sitemap.xml, icons, og.png, the CV pdf
src/
  main.tsx              client entry: hydrates the prerendered faces
  entry-server.tsx      build entry: render(), renderNotFound(), llms()
  App.tsx               root; imports the global styles
  constants/            the content, one file per job and per project   → docs/content.md
  types/                interfaces for the content (IExperience, IProject, ICard …)
  pages/                the six faces + NotFound, composed from ui/ only
  ui/                   atoms → molecules → organisms → templates, css next to each
  cube/                 nav model, turn geometry, motion tokens, hooks  → docs/architecture.md
  styles/               tokens.css and the global layer (base, underline, frames, prism, theme)
  lib/                  small pure helpers shared by the site and the CV
  cv/                   the CV builder and sheet
  llms.ts               llms.txt from the data
  notFound.js           the 404 page's only script (inlined into 404.html)
```

## License

The code is under the [MIT license](LICENSE).

Not covered by it:

- the content: the texts and data about me in `src/constants`, the CV
  (`public/*.pdf`), the link preview `og.png` and the site mark (`favicon.svg` and the
  icons made from it). Please don't reuse them as your own;
- JetBrains Mono in `src/assets/fonts`: © JetBrains, under the
  [SIL Open Font License 1.1](https://github.com/JetBrains/JetBrainsMono/blob/master/OFL.txt).
