import type { RefObject } from "preact"
import { useCallback, useEffect, useRef, useState } from "preact/hooks"
import { countView } from "../../lib/analytics"
import { prefersReducedMotion } from "../../lib/motion"
import { Direction, FaceId, Position, at, isFace, route, step } from "../nav"
import { TURN } from "../motion"
import { Box, ease, poseAt } from "../pose"

export interface Turn {
	from: Position
	to: Position
	dir: Direction
}

const positionFromHash = (): Position => {
	const h = window.location.hash.replace(/^#\/?/, "")
	return at(isFace(h) ? h : "home")
}

/**
 * The cube's state machine: where it is, the turn in progress, and the ways to
 * turn it (animated, step by step to a face, or driven frame by frame by a finger).
 * The address follows the face; back and forward turn the cube.
 */
export function useTurns(boxRef: RefObject<Box | null>) {
	const [pos, setPos] = useState<Position>(at("home"))
	const [turn, setTurn] = useState<Turn | null>(null)
	const cubeRef = useRef<HTMLDivElement>(null)
	const posRef = useRef<Position>(at("home"))
	/** True while a turn plays or a finger holds the cube. */
	const busy = useRef(false)

	/** Poses the cube at progress p of a turn; null puts it back at rest. */
	const paint = useCallback(
		(d: Direction | null, p: number, away = p) => {
			const el = cubeRef.current
			const b = boxRef.current
			if (!el || !b) return
			el.style.transform = d ? poseAt(d, b, p, away) : ""
		},
		[boxRef],
	)

	/** Lays out the next face beside the current one. */
	const begin = useCallback((dir: Direction): Turn => {
		const t = { from: posRef.current, to: step(posRef.current, dir), dir }
		setTurn(t)
		return t
	}, [])

	/** Ends a turn. `passing` is a face on the way to another: no address or view for it. */
	const finish = useCallback(
		(t: Turn, arrived: boolean, passing = false) => {
			paint(null, 0)
			setTurn(null)
			busy.current = false
			if (!arrived) return
			posRef.current = t.to
			setPos(t.to)
			if (passing) return
			if (window.location.hash !== `#${t.to.face}`)
				window.history.pushState(null, "", `#${t.to.face}`)
			countView(t.to.face)
		},
		[paint],
	)

	/** Plays a turn from progress p0 to p1 (1 = arrive, 0 = spring back). */
	const play = useCallback(
		(t: Turn, p0: number, p1: number, speed = 1) =>
			new Promise<void>((resolve) => {
				const duration = prefersReducedMotion()
					? 1
					: TURN.duration * speed * Math.max(TURN.minShare, Math.abs(p1 - p0))
				const start = performance.now()
				busy.current = true
				const frame = (now: number) => {
					const k = ease(Math.min(1, (now - start) / duration))
					paint(t.dir, p0 + (p1 - p0) * k)
					if (k < 1) return void requestAnimationFrame(frame)
					finish(t, p1 === 1)
					resolve()
				}
				requestAnimationFrame(frame)
			}),
		[paint, finish],
	)

	const turnTo = useCallback(
		async (dir: Direction, speed = 1) => {
			if (busy.current) return
			busy.current = true
			await play(begin(dir), 0, 1, speed)
		},
		[begin, play],
	)

	/** Turns to a face by the shortest way. Two turns play as one move: it
	 * speeds up through the face in between and only slows down on arrival. */
	const goTo = useCallback(
		(face: FaceId) =>
			new Promise<void>((resolve) => {
				if (busy.current) return resolve()
				const path = route(posRef.current, face)
				if (!path.length) return resolve()
				const n = path.length
				const duration = prefersReducedMotion()
					? 1
					: TURN.duration * (n > 1 ? TURN.legShare * n : 1)
				const start = performance.now()
				busy.current = true
				let i = 0
				let t = begin(path[0])
				const frame = (now: number) => {
					const k = ease(Math.min(1, (now - start) / duration))
					// which turn of the move this frame falls in, and how far into it
					const at = Math.min(Math.floor(k * n), n - 1)
					if (at > i) {
						finish(t, true, true)
						busy.current = true
						i = at
						t = begin(path[i])
					}
					paint(t.dir, k * n - i, k)
					if (k < 1) return void requestAnimationFrame(frame)
					finish(t, true)
					resolve()
				}
				requestAnimationFrame(frame)
			}),
		[begin, paint, finish],
	)

	// start on the face in the address; back and forward turn to theirs
	useEffect(() => {
		const initial = positionFromHash()
		posRef.current = initial
		setPos(initial)
		const onNav = () => goTo(positionFromHash().face)
		window.addEventListener("popstate", onNav)
		return () => window.removeEventListener("popstate", onNav)
	}, [goTo])

	return {
		pos,
		turn,
		cubeRef,
		turnTo,
		goTo,
		drag: { busy, begin, paint, play },
	}
}

export type Drag = ReturnType<typeof useTurns>["drag"]
