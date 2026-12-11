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
} from "./geometry"
import { FACES } from "./faces"
import "./cube.css"

const DURATION = 1100

const ease = (t: number) =>
	t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2

const isFace = (s: string): s is FaceId => FACE_IDS.includes(s as FaceId)
const faceFromHash = (): FaceId => {
	const h = window.location.hash.replace(/^#\/?/, "")
	return isFace(h) ? h : "home"
}

const Cube: React.FC = () => {
	const [box, setBox] = useState<Box | null>(null)
	const [face, setFace] = useState<FaceId>("home")
	const [spinning, setSpinning] = useState(false)
	const [inverted, setInverted] = useState(false)

	const cubeRef = useRef<HTMLDivElement>(null)
	const miniRef = useRef<HTMLDivElement>(null)
	const state = useRef({
		face: "home" as FaceId,
		rot: rotationFor("home"),
		busy: false,
		queued: null as FaceId | null,
	})
	const boxRef = useRef<Box | null>(null)

	const paint = useCallback((rot: Mat3, z: number) => {
		if (cubeRef.current) cubeRef.current.style.transform = cubeTransform(rot, z)
		if (miniRef.current) miniRef.current.style.transform = cubeTransform(rot, 0)
	}, [])

	const turnTo = useCallback(
		(target: FaceId) => {
			const s = state.current
			const b = boxRef.current
			if (!b) return
			if (s.busy) {
				s.queued = target
				return
			}
			if (target === s.face) return
			const from = s.face
			const q0 = quatFromMat(s.rot)
			const q1 = quatFromMat(rotationFor(target))
			const d0 = faceSize(from, b).depth
			const d1 = faceSize(target, b).depth
			const pull = Math.max(b.w, b.h) * 1.15
			const reduce = window.matchMedia(
				"(prefers-reduced-motion: reduce)",
			).matches
			const duration = reduce ? 1 : DURATION
			s.busy = true
			setSpinning(true)
			setFace(target)
			if (window.location.hash !== `#${target}`) {
				window.history.pushState(null, "", `#${target}`)
			}
			const start = performance.now()
			const frame = (now: number) => {
				const t = Math.min(1, (now - start) / duration)
				const k = ease(t)
				const rot = t < 1 ? matFromQuat(slerp(q0, q1, k)) : rotationFor(target)
				// the cube backs away mid-turn so it is seen whole, then returns flush
				const z = d0 + (d1 - d0) * k + pull * Math.sin(Math.PI * ease(t))
				paint(rot, t < 1 ? z : d1)
				if (t < 1) return requestAnimationFrame(frame)
				s.rot = rotationFor(target)
				s.face = target
				s.busy = false
				setSpinning(false)
				if (s.queued) {
					const next = s.queued
					s.queued = null
					turnTo(next)
				}
			}
			requestAnimationFrame(frame)
		},
		[paint],
	)

	const go = useCallback(
		(dir: Direction) =>
			turnTo(neighbour(state.current.queued ?? state.current.face, dir)),
		[turnTo],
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
		const onHash = () => turnTo(faceFromHash())
		window.addEventListener("hashchange", onHash)
		window.addEventListener("popstate", onHash)
		return () => {
			window.removeEventListener("resize", measure)
			window.removeEventListener("hashchange", onHash)
			window.removeEventListener("popstate", onHash)
		}
	}, [paint, turnTo])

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
			const el = e.target as HTMLElement
			if (el.closest("input, textarea, select, [contenteditable]")) return
			e.preventDefault()
			go(dir)
		}
		window.addEventListener("keydown", onKey)
		return () => window.removeEventListener("keydown", onKey)
	}, [go])

	useEffect(() => {
		document.documentElement.classList.toggle("inverted", inverted)
	}, [inverted])

	// once the layout is known, re-apply the resting transform
	useEffect(() => {
		if (box) paint(state.current.rot, faceSize(state.current.face, box).depth)
	}, [box, paint])

	const index = FACE_IDS.indexOf(face) + 1
	const label = (dir: Direction) => FACES[neighbour(face, dir)].title

	return (
		<div
			className={`stage${spinning ? " is-spinning" : ""}${box ? " is-ready" : ""}`}
			style={
				box ? { perspective: `${Math.max(box.w, box.h) * 2}px` } : undefined
			}
		>
			<div className="cube" ref={cubeRef}>
				{box &&
					FACE_IDS.map((id) => {
						const size = faceSize(id, box)
						const visible = Math.min(size.height, box.h)
						const Content = FACES[id].Component
						const active = id === face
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
										<Content go={turnTo} />
									</div>
								</div>
							</section>
						)
					})}
			</div>

			<header className="edge edge-top">
				<div className="corner corner-tl">
					<div className="mini" aria-hidden="true">
						<div className="mini-cube" ref={miniRef}>
							{FACE_IDS.map((id) => (
								<span
									key={id}
									className="mini-face"
									style={{ transform: faceTransform(id, { w: 22, h: 22 }) }}
								>
									{FACES[id].title[0]}
								</span>
							))}
						</div>
					</div>
					<span className="brand">a.karachevtsev</span>
				</div>
				<button type="button" className="edge-btn" onClick={() => go("up")}>
					<span aria-hidden="true">↑</span>
					{"\u00a0"}
					{label("up")}
				</button>
				<div className="corner corner-tr">
					<span className="counter">
						[{index}/6] {FACES[face].title}
					</span>
				</div>
			</header>

			<button
				type="button"
				className="edge edge-left edge-btn"
				onClick={() => go("left")}
			>
				<span aria-hidden="true">←</span>
				{"\u00a0"}
				{label("left")}
			</button>
			<button
				type="button"
				className="edge edge-right edge-btn"
				onClick={() => go("right")}
			>
				{label("right")}
				{"\u00a0"}
				<span aria-hidden="true">→</span>
			</button>

			<footer className="edge edge-bottom">
				<div className="corner corner-bl">
					<button
						type="button"
						className="text-btn"
						onClick={() => setInverted((v) => !v)}
					>
						invert
					</button>
				</div>
				<button type="button" className="edge-btn" onClick={() => go("down")}>
					<span aria-hidden="true">↓</span>
					{"\u00a0"}
					{label("down")}
				</button>
				<div className="corner corner-br">
					<span className="keys" aria-hidden="true">
						← ↑ → ↓
					</span>
				</div>
			</footer>
		</div>
	)
}

export default Cube
