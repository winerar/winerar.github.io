import { SWIPE } from "../motion"
import type { RefObject } from "preact"
import { useEffect } from "preact/hooks"
import type { Direction } from "../nav"
import type { Box } from "../pose"
import type { Drag, Turn } from "./useTurns"

interface Gesture {
	x0: number
	y0: number
	t0: number
	mode: null | "turn" | "scroll"
	/** Axis the cube turns around: y for side swipes, x for vertical ones. */
	axis: "x" | "y"
	/** The scrolling page under the finger. */
	body: HTMLElement | null
	dir: Direction | null
	p: number
}

const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v))

/** Swipes: the cube follows the finger, then finishes the turn or springs back.
 * Vertical swipes turn the cube only once the page is scrolled to its end. */
export function useSwipe(
	boxRef: RefObject<Box | null>,
	{ busy, begin, paint, play }: Drag,
) {
	useEffect(() => {
		let g: Gesture | null = null
		let current: Turn | null = null

		const onStart = (e: TouchEvent) => {
			g = null
			if (busy.current || e.touches.length !== 1) return
			const t = e.touches[0]
			g = {
				x0: t.clientX,
				y0: t.clientY,
				t0: performance.now(),
				mode: null,
				axis: "y",
				body: (e.target as HTMLElement).closest(".face-body"),
				dir: null,
				p: 0,
			}
		}

		const onMove = (e: TouchEvent) => {
			const b = boxRef.current
			if (!g || !b || g.mode === "scroll") return
			const t = e.touches[0]
			const dx = t.clientX - g.x0
			const dy = t.clientY - g.y0
			if (!g.mode) {
				if (Math.hypot(dx, dy) < SWIPE.slop) return
				if (Math.abs(dx) > Math.abs(dy) * SWIPE.sideways) {
					g.axis = "y"
				} else {
					const body = g.body
					const atTop = !body || body.scrollTop <= 0
					const atBottom =
						!body || body.scrollTop + body.clientHeight >= body.scrollHeight - 1
					if (!((dy > 0 && atTop) || (dy < 0 && atBottom))) {
						g.mode = "scroll"
						return
					}
					g.axis = "x"
				}
				g.mode = "turn"
				busy.current = true
			}
			if (e.cancelable) e.preventDefault()
			const d = g.axis === "y" ? dx : dy
			const dir: Direction =
				g.axis === "y" ? (dx < 0 ? "right" : "left") : dy < 0 ? "down" : "up"
			if (dir !== g.dir) {
				g.dir = dir
				current = begin(dir)
			}
			g.p = current
				? clamp(Math.abs(d) / (g.axis === "y" ? b.w : b.h), 0, SWIPE.maxShare)
				: 0
			paint(current ? dir : null, g.p)
		}

		const onEnd = () => {
			const done = g
			g = null
			if (!done || done.mode !== "turn") return
			if (!current) {
				busy.current = false
				return
			}
			const speed = done.p / Math.max(1, performance.now() - done.t0) // share of a turn per ms
			const arrive =
				done.p > SWIPE.arriveAt ||
				(done.p > SWIPE.flickAt && speed > SWIPE.flickSpeed)
			play(current, done.p, arrive ? 1 : 0, SWIPE.release)
			current = null
		}

		window.addEventListener("touchstart", onStart, { passive: true })
		window.addEventListener("touchmove", onMove, { passive: false })
		window.addEventListener("touchend", onEnd)
		window.addEventListener("touchcancel", onEnd)
		return () => {
			window.removeEventListener("touchstart", onStart)
			window.removeEventListener("touchmove", onMove)
			window.removeEventListener("touchend", onEnd)
			window.removeEventListener("touchcancel", onEnd)
		}
	}, [boxRef, busy, begin, paint, play])
}
