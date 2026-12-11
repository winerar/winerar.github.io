// Motion tokens: every number the cube's turns and swipes use. Sizes, colours
// and CSS transitions live in styles/tokens.css; these drive the JavaScript
// animation, which CSS variables cannot reach. Angles (90°) and halves of the
// box are geometry of a cube, not choices, so they stay in pose.ts.

export const TURN = {
	/** One 90° turn, in ms. */
	duration: 1100,
	/** A short leg (a swipe springing back) still takes this share of a turn. */
	minShare: 0.35,
	/** Each turn of a two-turn move takes this share of a single turn. */
	legShare: 0.6,
	/** How far the cube backs away mid-turn, in screen sizes. Little: the
	 * further it goes, the smaller the face, and the more thin lines break up. */
	pull: 0.35,
	/** Camera distance, in screen sizes. */
	perspective: 2,
}

export const SWIPE = {
	/** A touch must travel this far, in px, before it counts. */
	slop: 10,
	/** Sideways wins over up-and-down when it is this many times longer. */
	sideways: 1.2,
	/** A finger can drag a turn at most this far; the rest is the release. */
	maxShare: 0.98,
	/** A turn let go past this share arrives... */
	arriveAt: 0.25,
	/** ...or past this share, if flicked faster than flickSpeed (share per ms). */
	flickAt: 0.05,
	flickSpeed: 0.0015,
	/** The released rest of a turn plays at this share of the normal duration. */
	release: 0.8,
}
