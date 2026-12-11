# winerar.github.io

Portfolio of Alexander Karachevtsev, built as a cube: every page is a face, and the
whole screen turns to the next one.

- Turn with the arrow keys, by clicking an edge of the screen, or by swiping on a phone.
- Two colours, 1px lines, no fills, square corners, JetBrains Mono, all lowercase.

## Stack

- Vite + TypeScript, components in React-style JSX running on **Preact** (~4 KB runtime).
- Every face is prerendered to static HTML at build time from a separate SSR build
  (`scripts/prerender.mjs`). The client bundle carries only the cube and reuses the
  prerendered markup, so the pages' data and components never ship as JS.
- Plain CSS, minified with Lightning CSS and inlined into the page. One variable
  JetBrains Mono font, cut at build time to the characters and weights the site uses.
- About 40 KB on first load, gzipped: HTML with CSS, JS and the font.
- No animation library: the cube turns with `requestAnimationFrame` and CSS 3D transforms.
- Analytics: GoatCounter, only when `VITE_GOATCOUNTER_CODE` is set in `.env`.

## Scripts

```sh
npm install
npm run dev      # dev server
npm run build    # type-check, build and prerender to dist/
npm run deploy   # build and publish dist/ to GitHub Pages
npm run cv       # print the cv to public/Alexander-Karachevtsev-Frontend-Developer-CV.pdf (needs playwright)
```

## Structure

- `src/llms.ts`: builds `llms.txt` (the content as Markdown for language models) from the same data at build time.
- `src/constants`: the content. Each job and each project has its own file in `experience/` and `projects/`, and their `index.ts` sets the order. Numbers quoted in several texts are in `site.ts`. `src/lib`: pure helpers shared by the site and the cv.
- `src/styles`: design tokens (every size comes from `tokens.css`) and the global line effects.
- `src/ui`: atoms, molecules, organisms and templates, each with its css next to it.
- `src/pages`: the six faces, composed from `ui` only.
- `src/cube`: the cube: faces, edges, turn geometry and hooks for turns, keys and swipes.

## CV

The CV is built from the same data as the site (`src/constants`).
Run `npm run dev` and open `/cv.html`: it is a builder for choosing sections, highlights and skill groups and for setting the font size. It shows whether the sheet fits one A4 page, and "save pdf" prints it.
`npm run cv` prints the default selection from `src/cv/state.ts` and fails if it does not fit on one page.
The builder only runs on the dev server and is not part of the deployed site.
