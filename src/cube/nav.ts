// Navigation on the cube. Each turn is a 90° screen-space rotation of a box
// sized to the viewport, so every face always fills the whole screen and
// every face turns in all four directions.

export const FACE_IDS = [
	"home",
	"about",
	"experience",
	"projects",
	"notes",
	"contact",
] as const
export type FaceId = (typeof FACE_IDS)[number]
export type Direction = "left" | "right" | "up" | "down"

/** The four pages around the cube; notes sits on top, contact underneath. */
export const RING: FaceId[] = ["home", "about", "experience", "projects"]

/** Where you are: the face, and the ring face you reached the top or bottom from. */
export interface Position {
	face: FaceId
	base: FaceId
}

const ringAt = (f: FaceId, shift: number) =>
	RING[(RING.indexOf(f) + shift + 4) % 4]

export function step(p: Position, dir: Direction): Position {
	if (RING.includes(p.face)) {
		if (dir === "right") return at(ringAt(p.face, 1))
		if (dir === "left") return at(ringAt(p.face, -1))
		return { face: dir === "up" ? "notes" : "contact", base: p.face }
	}
	// top and bottom: the edges border the ring faces around the one you came from
	if (dir === "right") return at(ringAt(p.base, 1))
	if (dir === "left") return at(ringAt(p.base, -1))
	const back =
		(p.face === "notes" && dir === "down") ||
		(p.face === "contact" && dir === "up")
	return at(back ? p.base : ringAt(p.base, 2))
}

export const at = (face: FaceId): Position => ({
	face,
	base: RING.includes(face) ? face : "home",
})

/** Shortest sequence of turns from `from` to the face `to`. */
export function route(from: Position, to: FaceId): Direction[] {
	const key = (p: Position) => `${p.face}/${p.base}`
	const queue: Array<[Position, Direction[]]> = [[from, []]]
	const seen = new Set([key(from)])
	while (queue.length) {
		const [p, path] = queue.shift()!
		if (p.face === to) return path
		for (const d of ["right", "left", "up", "down"] as Direction[]) {
			const n = step(p, d)
			if (n && !seen.has(key(n))) {
				seen.add(key(n))
				queue.push([n, [...path, d]])
			}
		}
	}
	return []
}

export const isFace = (s: string): s is FaceId => FACE_IDS.includes(s as FaceId)
