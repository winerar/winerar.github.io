import { useEffect, useRef, useState } from "preact/hooks"
import type { Box } from "../pose"

/** The screen size, as state for rendering and as a ref for animation frames. */
export function useViewport() {
	const [box, setBox] = useState<Box | null>(null)
	const ref = useRef<Box | null>(null)
	useEffect(() => {
		const measure = () => {
			ref.current = { w: window.innerWidth, h: window.innerHeight }
			setBox(ref.current)
		}
		measure()
		window.addEventListener("resize", measure)
		return () => window.removeEventListener("resize", measure)
	}, [])
	return [box, ref] as const
}
