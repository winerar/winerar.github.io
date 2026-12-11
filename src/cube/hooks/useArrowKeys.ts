import { useEffect } from "preact/hooks"
import type { Direction } from "../nav"

const KEYS: Record<string, Direction> = {
	ArrowLeft: "left",
	ArrowRight: "right",
	ArrowUp: "up",
	ArrowDown: "down",
}

/** Arrow keys turn the cube, except while typing or with a modifier held. */
export function useArrowKeys(turn: (dir: Direction) => void) {
	useEffect(() => {
		const onKey = (e: KeyboardEvent) => {
			const dir = KEYS[e.key]
			if (!dir || e.altKey || e.ctrlKey || e.metaKey) return
			const target = e.target as HTMLElement
			if (target.closest("input, textarea, select, [contenteditable]")) return
			e.preventDefault()
			turn(dir)
		}
		window.addEventListener("keydown", onKey)
		return () => window.removeEventListener("keydown", onKey)
	}, [turn])
}
