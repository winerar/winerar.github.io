# Checks

← [README](../README.md)

How a change is verified before it ships. The first block is required for every change;
the rest depends on what the change touches.

## Every change

```sh
npm run build   # includes tsc; must pass
npm run lint    # zero warnings
```

Then look at the built site, not only the dev server: `npm run preview` serves `dist/`
exactly as it will be deployed (prerendered, inlined, font cut).

## Visual changes: pixel comparison

A refactor (tokens, renames, moving CSS) should not change a single pixel. To check:

1. Before the change, build and take screenshots of all six faces at 1280×800 and
   390×844 with Playwright (`deviceScaleFactor: 1`, wait about 800 ms after load).
   Open faces by hash: `/#about`, and reload so the cube starts on that face.
2. After the change, take the same screenshots and compare them byte for byte or with a
   pixel diff. Any difference is either intended (say so) or a bug.

For hover and focus states, take one screenshot at rest and one after `hover()`,
and diff the two to isolate the effect. This is how frame gaps were found.

## Phones

Check at widths 320, 360, 390, 412 and 768, and with phone emulation (iPhone SE,
iPhone 15, Pixel 7). On every face:

- no sideways scroll: `scrollWidth - clientWidth` of `.face-body` and of the document is 0;
- nothing is clipped at the scroll edge: no element (and no absolute `::before`/`::after`)
  sticks out past `.face-body`'s box;
- no line in an `InlineList` starts with `·`;
- the screenshot at 390px, `deviceScaleFactor: 2`, looks right.

Dense screens show rounding bugs that 1× does not. Rendering lines at
`deviceScaleFactor` 2, 2.625 and 3 found the frame gaps.
`@media (hover: none)` behaviour needs a real touch emulation (`hasTouch: true`,
`isMobile: true`) and taps, not `hover()`.

Some things only a real phone shows (sticky hover, hairlines from masks). After a
deploy, ask for a check on the device.

## Motion

- Turn every edge from every face; check the history grows by one per arrival.
- `goTo` across the cube (home → experience, notes → contact) plays as one move with no
  stop at the face in between, and adds exactly one history entry.
- Swipes: a long swipe arrives, a short one springs back, a flick arrives.
- No console errors. Back and forward turn the cube.
- With `prefers-reduced-motion: reduce`, every turn is instant.

## Content, CV, SEO

- `npm run cv` after any content change that reaches the CV: it fails if the sheet
  overflows one A4 page.
- `dist/llms.txt` reads well and has the new content.
- `dist/index.html` head: title, description, canonical, JSON-LD parse as valid JSON.
- `dist/404.html` on a server that returns it for unknown paths (like GitHub Pages):
  status 404 at a nested path, correct title, the home link goes to `/`, the CV downloads.
