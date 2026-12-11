import { useCallback, useEffect, useRef, useState } from "react"
import {
	Direction,
	FACE_IDS,
	FaceId,
	Position,
	at,
	isFace,
	route,
	step,
} from "./nav"
import { FACES } from "./faces"
import "./cube.css"

const DURATION = 1100

const ease = (t: number) =>
	t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2
const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v))
const ARROWS: Record<Direction, string> = {
	up: "↑",
	down: "↓",
	left: "←",
	right: "→",
}
const DIRS: Direction[] = ["up", "left", "right", "down"]

interface Box {
	w: number
	h: number
}
interface Turn {
	from: Position
	to: Position
	dir: Direction
}

const horizontal = (d: Direction) => d === "left" || d === "right"
/** Depth of the box for this turn: as wide as the screen for side turns, as tall for vertical ones. */
const depthOf = (d: Direction, b: Box) => (horizontal(d) ? b.w : b.h)

/** Where the incoming face sits on the box before the turn. */
function sideTransform(d: Direction, b: Box) {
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

/** Cube pose at progress p (0 → 1) of a turn. */
function poseAt(d: Direction, b: Box, p: number) {
	const depth = depthOf(d, b)
	const pull = Math.max(b.w, b.h) * 1.1 * Math.sin(Math.PI * p)
	const angle = 90 * p * (d === "right" || d === "up" ? -1 : 1)
	const axis = horizontal(d) ? "Y" : "X"
	return `translateZ(${-depth / 2 - pull}px) rotate${axis}(${angle}deg)`
}

/** Outline of the whole box, drawn while it turns. */
function shellFaces(d: Direction, b: Box) {
	const D = depthOf(d, b)
	return [
		{ w: b.w, h: b.h, t: `translateZ(${D / 2}px)` },
		{ w: b.w, h: b.h, t: `rotateY(180deg) translateZ(${D / 2}px)` },
		{ w: D, h: b.h, t: `rotateY(90deg) translateZ(${b.w / 2}px)` },
		{ w: D, h: b.h, t: `rotateY(-90deg) translateZ(${b.w / 2}px)` },
		{ w: b.w, h: D, t: `rotateX(90deg) translateZ(${b.h / 2}px)` },
		{ w: b.w, h: D, t: `rotateX(-90deg) translateZ(${b.h / 2}px)` },
	]
}

const positionFromHash = (): Position => {
	const h = window.location.hash.replace(/^#\/?/, "")
	return at(isFace(h) ? h : "home")
}

interface Swipe {
	x0: number
	y0: number
	t0: number
	mode: null | "turn" | "scroll"
	axis: "x" | "y"
	body: HTMLElement | null
	dir: Direction | null
	p: number
}

const Cube: React.FC = () => {
	const [box, setBox] = useState<Box | null>(null)
	const [pos, setPos] = useState<Position>(at("home"))
	const [turn, setTurn] = useState<Turn | null>(null)
	const [inverted, setInverted] = useState(false)

	const cubeRef = useRef<HTMLDivElement>(null)
	const posRef = useRef<Position>(at("home"))
	const boxRef = useRef<Box | null>(null)
	const busy = useRef(false)
	const swipe = useRef<Swipe | null>(null)

	const paint = useCallback((d: Direction | null, p: number) => {
		const el = cubeRef.current
		const b = boxRef.current
		if (!el || !b) return
		el.style.transform = d ? poseAt(d, b, p) : ""
	}, [])

	const begin = useCallback((dir: Direction): Turn | null => {
		const to = step(posRef.current, dir)
		if (!to) return null
		const t = { from: posRef.current, to, dir }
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
		},
		[paint],
	)

	/** Play a turn from progress p0 to p1 (1 = arrive, 0 = spring back). */
	const play = useCallback(
		(t: Turn, p0: number, p1: number, speed = 1) =>
			new Promise<void>((resolve) => {
				const reduce = window.matchMedia(
					"(prefers-reduced-motion: reduce)",
				).matches
				const duration = reduce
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
			const t = begin(dir)
			if (!t) return
			busy.current = true
			await play(t, 0, 1, speed)
		},
		[begin, play],
	)

	const goTo = useCallback(
		async (face: FaceId) => {
			if (busy.current) return
			const path = route(posRef.current, face)
			for (const d of path) await turnTo(d, path.length > 1 ? 0.6 : 1)
		},
		[turnTo],
	)

	// viewport size, starting face from the address
	useEffect(() => {
		const measure = () => {
			const b = { w: window.innerWidth, h: window.innerHeight }
			boxRef.current = b
			setBox(b)
		}
		const initial = positionFromHash()
		posRef.current = initial
		setPos(initial)
		measure()
		window.addEventListener("resize", measure)
		const onNav = () => goTo(positionFromHash().face)
		window.addEventListener("popstate", onNav)
		return () => {
			window.removeEventListener("resize", measure)
			window.removeEventListener("popstate", onNav)
		}
	}, [goTo])

	// arrow keys
	useEffect(() => {
		const keys: Record<string, Direction> = {
			ArrowLeft: "left",
			ArrowRight: "right",
			ArrowUp: "up",
			ArrowDown: "down",
		}
		const onKey = (e: KeyboardEvent) => {
			const dir = keys[e.key]
			if (!dir || e.altKey || e.ctrlKey || e.metaKey) return
			if (
				(e.target as HTMLElement).closest(
					"input, textarea, select, [contenteditable]",
				)
			)
				return
			e.preventDefault()
			turnTo(dir)
		}
		window.addEventListener("keydown", onKey)
		return () => window.removeEventListener("keydown", onKey)
	}, [turnTo])

	// swipes: the cube follows the finger, then finishes the turn or springs back
	useEffect(() => {
		let current: Turn | null = null
		const onStart = (e: TouchEvent) => {
			swipe.current = null
			if (busy.current || e.touches.length !== 1) return
			const t = e.touches[0]
			swipe.current = {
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
			const sw = swipe.current
			const b = boxRef.current
			if (!sw || !b || sw.mode === "scroll") return
			const t = e.touches[0]
			const dx = t.clientX - sw.x0
			const dy = t.clientY - sw.y0
			if (!sw.mode) {
				if (Math.hypot(dx, dy) < 10) return
				if (Math.abs(dx) > Math.abs(dy) * 1.2) {
					sw.axis = "y"
				} else {
					// vertical swipes turn the cube only once the page is scrolled to its end
					const body = sw.body
					const atTop = !body || body.scrollTop <= 0
					const atBottom =
						!body || body.scrollTop + body.clientHeight >= body.scrollHeight - 1
					if (!((dy > 0 && atTop) || (dy < 0 && atBottom))) {
						sw.mode = "scroll"
						return
					}
					sw.axis = "x"
				}
				sw.mode = "turn"
				busy.current = true
			}
			if (e.cancelable) e.preventDefault()
			const d = sw.axis === "y" ? dx : dy
			const dir: Direction =
				sw.axis === "y" ? (dx < 0 ? "right" : "left") : dy < 0 ? "down" : "up"
			if (dir !== sw.dir) {
				sw.dir = dir
				current = step(posRef.current, dir) ? begin(dir) : null
				if (!current) setTurn(null)
			}
			sw.p = current
				? clamp(Math.abs(d) / (sw.axis === "y" ? b.w : b.h), 0, 0.98)
				: 0
			paint(current ? dir : null, sw.p)
		}
		const onEnd = () => {
			const sw = swipe.current
			swipe.current = null
			if (!sw || sw.mode !== "turn") return
			if (!current) {
				busy.current = false
				return
			}
			const speed = sw.p / Math.max(1, performance.now() - sw.t0) // share of a turn per ms
			const arrive = sw.p > 0.25 || (sw.p > 0.05 && speed > 0.0015)
			play(current, sw.p, arrive ? 1 : 0, 0.8)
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
	}, [begin, paint, play])

	useEffect(() => {
		document.documentElement.classList.toggle("inverted", inverted)
	}, [inverted])

	const roleOf = (id: FaceId): "front" | "side" | null => {
		if (turn)
			return id === turn.from.face
				? "front"
				: id === turn.to.face
					? "side"
					: null
		return id === pos.face ? "front" : null
	}

	return (
		<div
			className={`stage${turn ? " is-turning" : ""}${box ? " is-ready" : ""}`}
			style={
				box ? { perspective: `${Math.max(box.w, box.h) * 2}px` } : undefined
			}
		>
			<div className="cube" ref={cubeRef}>
				{box && turn && (
					<div className="shell" aria-hidden="true">
						{shellFaces(turn.dir, box).map((s, i) => (
							<span
								key={i}
								className="shell-face"
								style={{
									width: s.w,
									height: s.h,
									marginLeft: -s.w / 2,
									marginTop: -s.h / 2,
									transform: s.t,
								}}
							/>
						))}
					</div>
				)}
				{box &&
					FACE_IDS.map((id, i) => {
						const role = roleOf(id)
						const here: Position =
							turn && role === "side"
								? turn.to
								: role
									? turn
										? turn.from
										: pos
									: at(id)
						const Content = FACES[id].Component
						const transform = !role
							? undefined
							: role === "side" && turn
								? sideTransform(turn.dir, box)
								: turn
									? `translateZ(${depthOf(turn.dir, box) / 2}px)`
									: "none"
						return (
							<section
								key={id}
								id={id}
								className={`face${role ? " is-shown" : ""}`}
								aria-hidden={role !== "front" || !!turn}
								inert={role !== "front" || turn ? true : undefined}
								style={{
									width: box.w,
									height: box.h,
									marginLeft: -box.w / 2,
									marginTop: -box.h / 2,
									transform,
								}}
							>
								<div className="face-body">
									<Content go={goTo} />
								</div>
								{DIRS.map((dir) => {
									const next = step(here, dir)
									if (!next) return null
									const title = FACES[next.face].title
									return (
										<button
											key={dir}
											type="button"
											className={`edge edge-${dir}`}
											onClick={() => turnTo(dir)}
											aria-label={`turn to ${title}`}
										>
											<span className="edge-label">
												{dir === "right"
													? `${title} ${ARROWS[dir]}`
													: `${ARROWS[dir]} ${title}`}
											</span>
										</button>
									)
								})}
								<span className="corner corner-tl">a.karachevtsev</span>
								<span className="corner corner-tr">
									[{i + 1}/6] {FACES[id].title}
								</span>
								<button
									type="button"
									className="corner corner-bl text-btn"
									onClick={() => setInverted((v) => !v)}
								>
									invert
								</button>
								<span className="corner corner-br hint" aria-hidden="true">
									← ↑ → ↓
								</span>
							</section>
						)
					})}
			</div>
		</div>
	)
}

export default Cube
