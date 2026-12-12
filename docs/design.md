# Design system

← [README](../README.md)

## Visual rules

- **Two inks**: `--fg` and `--bg`, white on black. `.inverted` on `<html>` swaps them.
  There are no other colours. The one exception is the prism gradient after the CV download.
- **One line**: `--lw: 1px`, `--line: var(--lw) solid var(--fg)`. Every border, rule,
  underline and frame uses it. No line is ever thicker, not even for emphasis or during
  a turn (thicker lines shift the layout and make icons heavier).
- **No fills, no shadows, no radius.** A pressed state is a hatched line
  (`--dash`, `--dash-gap`), not a filled box.
- **One font, two weights**: JetBrains Mono 400 and 700.
- **Lowercase**: `text-transform: lowercase` on the root. Data is written in normal case
  (the CV and the page `<title>` need it); CSS lowers it on the site.
- **Icons are text-sized**: arrows and the mark are all `--icon` (18px) tall.
- **One breakpoint**: 640px. CSS variables cannot be used in media queries, so it is
  written as a literal in each file. Below it the edge strips get narrower
  (`--edge: --s-6`), the right-hand corners hide, and the page padding shrinks.

## Tokens

### CSS tokens: `src/styles/tokens.css`

Every size on the site comes from this file. Components choose from these sets and never
invent numbers. When a new value is really needed, it is added here with a comment that
says what it is for.

| group            | tokens                                                                                                          |
| ---------------- | --------------------------------------------------------------------------------------------------------------- |
| colour and line  | `--fg`, `--bg`, `--lw`, `--line`                                                                                |
| space (4px grid) | `--s-1` 4 · `--s-2` 8 · `--s-3` 12 · `--s-4` 16 · `--s-5` 24 · `--s-6` 32 · `--s-7` 48                          |
| type sizes       | `--step--1` 12 · `--step-0` 14 · `--step-1` 18 · `--step-2` 24 · `--step-3` 32 · `--step-4` 56 · `--step-5` 112 |
| fluid sizes      | `--size-lead`, `--size-title`, `--size-display` (`clamp` between two steps)                                     |
| type             | `--font`, `--lh`, `--lh-heading`, `--lh-display`, `--track`, `--track-tight`, `--weight`, `--weight-bold`       |
| glyphs           | `--icon`, `--glyph-gap`, `--mark-ratio`                                                                         |
| layout           | `--measure`, `--label-col`, `--w-content`, `--w-page`, `--cell-min`, `--card-min`, `--edge`                     |
| patterns         | `--dash`, `--dash-gap`                                                                                          |
| motion           | `--ease` (one curve), `--t-fast` 140 · `--t` 240 · `--t-slow` 480 ms                                            |

### Motion tokens

The JS animation cannot read CSS variables, so its numbers live in one TS file,
`src/cube/motion.ts`:

- `TURN`: `duration` 1100 ms, `minShare`, `legShare` (each leg of a two-turn move),
  `pull` 0.35 (how far the cube backs away; more makes the face smaller and thin lines
  break up), `perspective` 2 (camera distance in screen sizes).
- `SWIPE`: `slop` 10 px, `sideways` 1.2, `maxShare`, `arriveAt` 0.25, `flickAt`,
  `flickSpeed`, `release`.

Geometry (90°, half the box) is not a token. It stays in `pose.ts`.

## Component layers: `src/ui`

Atomic design. Each component has its CSS file next to it and imports it.

| layer     | what                        | examples                                                                                                                   |
| --------- | --------------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| atoms     | one element, no layout      | `Title`, `Subtitle`, `Lead`, `Label`, `Link`, `Button`, `TextButton`, `Arrow`, `Mark`                                      |
| molecules | a small group with a layout | `TagList`, `InlineList`, `DashList`, `Timeline`, `Spec`, `Rows`, `CardGrid`, `LinkRow`, `ButtonRow`, `Frame`, `EmptyState` |
| organisms | a block made from data      | `Card`, `Job`, `ProjectCard`, `ReviewCard`, `IndexNav`, `Display`, `LostCounter`                                           |
| templates | the page layout             | `Page` (`/title` + an evenly spaced column)                                                                                |

Pages (`src/pages`) only compose from `ui`. They have no CSS of their own and no state.
The cube (`src/cube`) is separate from `ui` and has its own styles.

## Line effects

Global, in `src/styles`, imported in cascade order by `styles/index.css`:

- `underline.css`: a link's underline runs 1ch past both ends of the word, like a ruler.
  On hover or focus it grows (`--u` 0 → 1). Nothing else moves.
- `framed.css`: `.framed` controls draw four corner strokes that grow until they close
  (`--a`, then `--b`). It works by masking `var(--ink)` down to eight strips. Pressed,
  it becomes a hatched line. `--ins` moves the frame in or out of the box.
- `prism.css`: `--ink` is the paint every line uses. Normally it is plain `--fg`. After the
  CV download it becomes an oklch gradient, and `border-image` makes every border use it.
- `theme-switch.css`: the new theme wipes down over the old one (View Transitions).
- `reduced-motion.css`: transitions switch off. Every state still changes.

Animated custom properties are registered with `@property` (number syntax) so they can
transition. Hover and focus-visible always give the same state.

## Rendering pitfalls (learned the hard way)

1px lines on a moving 3D box are fragile. Each of these was a real bug:

1. **Jagged lines while turning.** Each face being turned gets its own GPU layer
   (`will-change: transform`) plus a transparent 1px outline, so the GPU filters the edges
   (Firefox antialiases by the outline). A small `pull` helps too: the smaller the face
   gets, the more lines break up. Making lines thicker during a turn was tried and
   rejected (it shifts layout and icons).
2. **Hairlines from zero-sized masks.** A mask layer cut down to 0×0 can still paint a 1px
   line on some phones. A frame at rest is `visibility: hidden`, and it only hides after its
   shrink transition has finished.
3. **Sticky hover on touch screens.** After a tap, `:hover` stays on the element. Inside
   `@media (hover: none)`, the frames ignore hover, while `:focus-visible` still
   draws them.
4. **Half + half ≠ whole.** Two strokes of `50%` each on a box with a fractional width can
   round apart and leave a 1px gap on dense screens. When a frame is closed, each half
   runs `--lw` past the middle so they overlap.
5. **Clipping at the scroll edge.** `.face-body` has `overflow: hidden auto`, so a link
   underline running past the text cannot cause sideways scrolling on a phone. Anything
   that sticks out of the text box (timeline squares, a button frame with a negative
   `--ins`) must fit inside the body's padding. On phones that padding is `--s-2` for
   this reason.
6. **Centring on a 1px line.** A square sitting on a rule has an odd size
   (`--s-3 − --lw`), so it centres on the line exactly.
7. **Dots at the start of a line.** In `InlineList` each `·` belongs to the item before it
   and items are `inline-block`, so a line never starts with a dot and an item never breaks.
8. **Duplicate SVG ids.** `Mark` appears on several faces at once. Its gradient id comes
   from `useId()`.
