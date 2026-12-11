import { useCallback, useEffect, useRef, useState } from "react"
import {
	Box,
	Direction,
	FACE_IDS,
	FaceId,
	Mat3,
	cubeTransform,
	faceSize,
	faceTransform,
	matFromQuat,
	neighbour,
	quatFromMat,
	rotationFor,
	slerp,
	turnBy,
} from "./geometry"
import { FACES } from "./faces"
import "./cube.css"

const DURATION = 1100

const ease = (t: number) =>
	t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2
const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v))

const isFace = (s: string): s is FaceId => FACE_IDS.includes(s as FaceId)
const faceFromHash = (): FaceId => {
	const h = window.location.hash.replace(/^#\/?/, "")
	return isFace(h) ? h : "home"
}

interface Swipe {
	x0: number
	y0: number
	t0: number
	mode: null | "turn" | "scroll"
	axis: "x" | "y"
	body: HTMLElement | null
	rot: Mat3
	z: number
	p: number
	target: FaceId
}

const ARROWS: Record<Direction, string> = {
	up: "↑",
	down: "↓",
	left: "←",
	right: "→",
}

const Cube: React.FC = () => {
	const [box, setBox] = useState<Box | null>(null)
	const [face, setFace] = useState<FaceId>("home")
	const [spinning, setSpinning] = useState(false)
	const [inverted, setInverted] = useState(false)

	const cubeRef = useRef<HTMLDivElement>(null)
	const state = useRef({
		face: "home" as FaceId,
		rot: rotationFor("home"),
		busy: false,
		queued: null as FaceId | null,
	})
	const boxRef = useRef<Box | null>(null)
	const swipe = useRef<Swipe | null>(null)

	const paint = useCallback((rot: Mat3, z: number) => {
		if (cubeRef.current) cubeRef.current.style.transform = cubeTransform(rot, z)
	}, [])

	const pullOf = (b: Box) => Math.max(b.w, b.h) * 1.15

	/** Animate from a given pose (default: resting on the current face) to `target`. */
	const animate = useCallback(
		(target: FaceId, from?: { rot: Mat3; z: number; p: number }) => {
			const s = state.current
			const b = boxRef.current
			if (!b) return
			if (s.busy) {
				s.queued = target
				return
			}
			if (target === s.face && !from) return
			const rot0 = from?.rot ?? s.rot
			const z0 = from?.z ?? faceSize(s.face, b).depth
			const p0 = from?.p ?? 0
			const q0 = quatFromMat(rot0)
			const q1 = quatFromMat(rotationFor(target))
			const d1 = faceSize(target, b).depth
			const pull = pullOf(b) * (1 - p0)
			const reduce = window.matchMedia(
				"(prefers-reduced-motion: reduce)",
			).matches
			const duration = reduce ? 1 : DURATION * (from ? 0.7 : 1)
			s.busy = true
			setSpinning(true)
			setFace(target)
			if (window.location.hash !== `#${target}`)
				window.history.pushState(null, "", `#${target}`)
			const start = performance.now()
			const frame = (now: number) => {
				const t = Math.min(1, (now - start) / duration)
				const k = ease(t)
				if (t < 1) {
					// the cube backs away mid-turn so it is seen whole, then returns flush
					paint(
						matFromQuat(slerp(q0, q1, k)),
						z0 + (d1 - z0) * k + pull * Math.sin(Math.PI * k),
					)
					requestAnimationFrame(frame)
					return
				}
				s.rot = rotationFor(target)
				s.face = target
				paint(s.rot, d1)
				s.busy = false
				setSpinning(false)
				if (s.queued) {
					const next = s.queued
					s.queued = null
					animate(next)
				}
			}
			requestAnimationFrame(frame)
		},
		[paint],
	)

	const go = useCallback(
		(dir: Direction) =>
			animate(neighbour(state.current.queued ?? state.current.face, dir)),
		[animate],
	)

	// viewport size, initial face from the hash
	useEffect(() => {
		const measure = () => {
			const b = { w: window.innerWidth, h: window.innerHeight }
			boxRef.current = b
			setBox(b)
			paint(state.current.rot, faceSize(state.current.face, b).depth)
		}
		const initial = faceFromHash()
		state.current.face = initial
		state.current.rot = rotationFor(initial)
		setFace(initial)
		measure()
		window.addEventListener("resize", measure)
		const onHash = () => animate(faceFromHash())
		window.addEventListener("hashchange", onHash)
		window.addEventListener("popstate", onHash)
		return () => {
			window.removeEventListener("resize", measure)
			window.removeEventListener("hashchange", onHash)
			window.removeEventListener("popstate", onHash)
		}
	}, [paint, animate])

	// arrow keys rotate the cube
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
			go(dir)
		}
		window.addEventListener("keydown", onKey)
		return () => window.removeEventListener("keydown", onKey)
	}, [go])

	// swipes: the cube follows the finger, then finishes the turn or springs back
	useEffect(() => {
		const onStart = (e: TouchEvent) => {
			const s = state.current
			if (s.busy || e.touches.length !== 1 || !boxRef.current) {
				swipe.current = null
				return
			}
			const t = e.touches[0]
			swipe.current = {
				x0: t.clientX,
				y0: t.clientY,
				t0: performance.now(),
				mode: null,
				axis: "y",
				body: (e.target as HTMLElement).closest(".face-body"),
				rot: s.rot,
				z: faceSize(s.face, boxRef.current).depth,
				p: 0,
				target: s.face,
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
					sw.mode = "turn"
					sw.axis = "y"
				} else {
					// vertical swipes turn the cube only once the page is scrolled to its end
					const body = sw.body
					const atTop = !body || body.scrollTop <= 0
					const atBottom =
						!body || body.scrollTop + body.clientHeight >= body.scrollHeight - 1
					if ((dy > 0 && atTop) || (dy < 0 && atBottom)) {
						sw.mode = "turn"
						sw.axis = "x"
					} else {
						sw.mode = "scroll"
						return
					}
				}
				setSpinning(true)
			}
			if (e.cancelable) e.preventDefault()
			const s = state.current
			const span = sw.axis === "y" ? b.w : b.h
			const d = sw.axis === "y" ? dx : dy
			const dir: Direction =
				sw.axis === "y" ? (dx < 0 ? "right" : "left") : dy < 0 ? "down" : "up"
			sw.target = neighbour(s.face, dir)
			sw.p = clamp(Math.abs(d) / span, 0, 0.98)
			const deg = Math.sign(d) * sw.p * 90 * (sw.axis === "y" ? 1 : -1)
			sw.rot = turnBy(s.rot, sw.axis, deg)
			const d0 = faceSize(s.face, b).depth
			const d1 = faceSize(sw.target, b).depth
			sw.z = d0 + (d1 - d0) * sw.p + pullOf(b) * 0.6 * Math.sin(Math.PI * sw.p)
			paint(sw.rot, sw.z)
		}
		const onEnd = () => {
			const sw = swipe.current
			swipe.current = null
			if (!sw || sw.mode !== "turn") return
			const s = state.current
			const speed = sw.p / Math.max(1, performance.now() - sw.t0) // share of a turn per ms
			const finish = sw.p > 0.25 || (sw.p > 0.05 && speed > 0.0015)
			if (finish) animate(sw.target, { rot: sw.rot, z: sw.z, p: sw.p })
			else animate(s.face, { rot: sw.rot, z: sw.z, p: 1 - sw.p })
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
	}, [animate, paint])

	useEffect(() => {
		document.documentElement.classList.toggle("inverted", inverted)
	}, [inverted])

	useEffect(() => {
		if (box) paint(state.current.rot, faceSize(state.current.face, box).depth)
	}, [box, paint])

	return (
		<div
			className={`stage${spinning ? " is-spinning" : ""}${box ? " is-ready" : ""}`}
			style={
				box ? { perspective: `${Math.max(box.w, box.h) * 2}px` } : undefined
			}
		>
			<div className="cube" ref={cubeRef}>
				{box &&
					FACE_IDS.map((id, i) => {
						const size = faceSize(id, box)
						const visible = Math.min(size.height, box.h)
						const Content = FACES[id].Component
						const active = id === face
						const edge = (dir: Direction) => {
							const title = FACES[neighbour(id, dir)].title
							return (
								<button
									type="button"
									className={`edge edge-${dir}`}
									onClick={() => go(dir)}
									aria-label={`Turn to ${title}`}
								>
									<span className="edge-label">
										{dir === "right"
											? `${title} ${ARROWS[dir]}`
											: `${ARROWS[dir]} ${title}`}
									</span>
								</button>
							)
						}
						return (
							<section
								key={id}
								id={id}
								className={`face${active ? " is-active" : ""}`}
								aria-hidden={!active}
								inert={!active || spinning ? true : undefined}
								style={{
									width: size.width,
									height: size.height,
									marginLeft: -size.width / 2,
									marginTop: -size.height / 2,
									transform: faceTransform(id, box),
								}}
							>
								<div
									className="face-view"
									style={{ height: visible, top: (size.height - visible) / 2 }}
								>
									<div className="face-body">
										<Content go={animate} />
									</div>
									{edge("up")}
									{edge("left")}
									{edge("right")}
									{edge("down")}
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
								</div>
							</section>
						)
					})}
			</div>
		</div>
	)
}

export default Cube
