// Geometry of a turn. The box is the size of the screen; a turn rotates it 90°
// around its centre while pulling it back a little, so the edge never hits the glass.
import { TURN } from "./motion"
import type { Direction } from "./nav"

export interface Box {
	w: number
	h: number
}

export const isHorizontal = (d: Direction) => d === "left" || d === "right"

/** Depth of the box for this turn: as wide as the screen for side turns, as tall for vertical ones. */
export const depthOf = (d: Direction, b: Box) => (isHorizontal(d) ? b.w : b.h)

/** Where the incoming face sits on the box before the turn. */
export function sideTransform(d: Direction, b: Box) {
	switch (d) {
		case "right":
			return `rotateY(90deg) translateZ(${b.w / 2}px)`
		case "left":
			return `rotateY(-90deg) translateZ(${b.w / 2}px)`
		case "up":
			return `rotateX(90deg) translateZ(${b.h / 2}px)`
		case "down":
			return `rotateX(-90deg) translateZ(${b.h / 2}px)`
	}
}

/** Where the outgoing face sits: the front of the box. */
export const frontTransform = (d: Direction, b: Box) =>
	`translateZ(${depthOf(d, b) / 2}px)`

/** Cube pose at progress p (0 → 1) of a turn. `away` is how far along the
 * whole move the cube is, for the pull-back: in a two-turn move the cube backs
 * away once over both turns instead of bobbing at the face in between. */
export function poseAt(d: Direction, b: Box, p: number, away = p) {
	const depth = depthOf(d, b)
	const pull = Math.max(b.w, b.h) * TURN.pull * Math.sin(Math.PI * away)
	const angle = 90 * p * (d === "right" || d === "up" ? -1 : 1)
	const axis = isHorizontal(d) ? "Y" : "X"
	return `translateZ(${-depth / 2 - pull}px) rotate${axis}(${angle}deg)`
}

/** Ease in-out cubic: slow off the mark, slow into place. */
export const ease = (t: number) =>
	t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2
