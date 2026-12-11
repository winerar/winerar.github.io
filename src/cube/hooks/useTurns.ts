import type { RefObject } from "preact"
import { useCallback, useEffect, useRef, useState } from "preact/hooks"
import { countView } from "../../lib/analytics"
import { prefersReducedMotion } from "../../lib/motion"
import { Direction, FaceId, Position, at, isFace, route, step } from "../nav"
import { Box, ease, poseAt, softenAt } from "../pose"

/** One full turn, in ms. */
const DURATION = 1100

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
		(d: Direction | null, p: number) => {
			const el = cubeRef.current
			const b = boxRef.current
			if (!el || !b) return
			el.style.transform = d ? poseAt(d, b, p) : ""
			// lines soften towards the middle of a turn, where they shimmer most, and are sharp again on arrival
			el.style.setProperty("--soften", d ? `${softenAt(p)}px` : "0px")
		},
		[boxRef],
	)

	/** Lays out the next face beside the current one. */
	const begin = useCallback((dir: Direction): Turn => {
		const t = { from: posRef.current, to: step(posRef.current, dir), dir }
		setTurn(t)
		return t
	}, [])

	const finish = useCallback(
		(t: Turn, arrived: boolean) => {
			paint(null, 0)
			setTurn(null)
			busy.current = false
			if (!arrived) return
			posRef.current = t.to
			setPos(t.to)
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
					: DURATION * speed * Math.max(0.35, Math.abs(p1 - p0))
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

	/** Turns to a face by the shortest way, quicker when it takes two turns. */
	const goTo = useCallback(
		async (face: FaceId) => {
			if (busy.current) return
			const path = route(posRef.current, face)
			for (const d of path) await turnTo(d, path.length > 1 ? 0.6 : 1)
		},
		[turnTo],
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
