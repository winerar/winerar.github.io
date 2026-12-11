# winerar.github.io

Portfolio of Alexander Karachevtsev, built as a cube: every page is a face, and the
whole screen turns to the next one.

- Turn with the arrow keys, by clicking an edge of the screen, or by swiping on a phone.
- Two colours, 1px lines, no fills, square corners, JetBrains Mono, all lowercase.

## Stack

- Vite + TypeScript, components in React-style JSX running on **Preact** (~4 KB runtime).
- Prerendered to static HTML at build time (`@preact/preset-vite`), so the first face
  shows before any JS runs.
- Plain CSS, minified with Lightning CSS. One variable JetBrains Mono font, latin and
  cyrillic subsets only.
- No animation library: the cube turns with `requestAnimationFrame` and CSS 3D transforms.
- Analytics: GoatCounter, only when `VITE_GOATCOUNTER_CODE` is set in `.env`.

## Scripts

```sh
npm install
npm run dev      # dev server
npm run build    # type-check, build and prerender to dist/
npm run deploy   # build and publish dist/ to GitHub Pages
npm run cv       # print the cv to src/assets/cv/Alexander-Karachevtsev-Frontend-Developer-CV.pdf (needs playwright)
```

Content lives in `src/constants`; the cube is in `src/cube`.

## CV

The CV is built from the same data as the site (`src/constants`).
Run `npm run dev` and open `/cv.html`: it is a builder for choosing sections, highlights and skill groups and for setting the font size. It shows whether the sheet fits one A4 page, and "save pdf" prints it.
`npm run cv` prints the default selection from `src/cv/state.ts` and fails if it does not fit on one page.
The builder only runs on the dev server and is not part of the deployed site.
