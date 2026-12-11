// Navigation on the cube. Each turn is a 90° screen-space rotation of a box
// sized to the viewport, so every face always fills the whole screen and
// every face turns in all four directions. Faces are always drawn upright.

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

/** Edge order on a face: tab goes up, left, right, down. */
export const DIRECTIONS: ReadonlyArray<Direction> = [
	"up",
	"left",
	"right",
	"down",
]

/** The four pages around the cube; notes sits on top, contact underneath. */
export const RING: FaceId[] = ["home", "about", "experience", "projects"]

// A real cube: every face has a fixed place in space, and a position is the
// face in front of you plus the face currently on top of the screen. Turning
// rolls the whole cube, so any turn followed by the opposite one always brings
// you back to the same page, and going one way four times is a full circle.
type Vec = readonly [number, number, number]
const PLACE: Record<FaceId, Vec> = {
	home: [0, 0, 1],
	experience: [0, 0, -1],
	about: [1, 0, 0],
	projects: [-1, 0, 0],
	notes: [0, 1, 0],
	contact: [0, -1, 0],
}
const neg = (v: Vec): Vec => [-v[0], -v[1], -v[2]]
const cross = (a: Vec, b: Vec): Vec => [
	a[1] * b[2] - a[2] * b[1],
	a[2] * b[0] - a[0] * b[2],
	a[0] * b[1] - a[1] * b[0],
]
const faceAt = (v: Vec): FaceId =>
	FACE_IDS.find((f) => PLACE[f].every((c, i) => c === v[i]))!

/** Where you are: the face in front, and the face above it on screen. */
export interface Position {
	face: FaceId
	top: FaceId
}

/** The face that sits beyond the given edge of the screen. */
export function neighbour(p: Position, dir: Direction): FaceId {
	const f = PLACE[p.face]
	const u = PLACE[p.top]
	const r = cross(u, f)
	if (dir === "up") return p.top
	if (dir === "down") return faceAt(neg(u))
	return faceAt(dir === "right" ? r : neg(r))
}

/** Rolls the cube so the face beyond `dir` comes to the front. */
export function step(p: Position, dir: Direction): Position {
	const next = neighbour(p, dir)
	if (dir === "up") return { face: next, top: faceAt(neg(PLACE[p.face])) }
	if (dir === "down") return { face: next, top: p.face }
	return { face: next, top: p.top }
}

/** How a face is held when you land on it from a link: upright, as seen from home. */
export const at = (face: FaceId): Position => ({
	face,
	top: face === "notes" ? "experience" : face === "contact" ? "home" : "notes",
})

/** Shortest sequence of turns from `from` to the face `to`. */
export function route(from: Position, to: FaceId): Direction[] {
	const key = (p: Position) => `${p.face}/${p.top}`
	const queue: Array<[Position, Direction[]]> = [[from, []]]
	const seen = new Set([key(from)])
	while (queue.length) {
		const [p, path] = queue.shift()!
		if (p.face === to) return path
		for (const d of ["right", "left", "up", "down"] as Direction[]) {
			const n = step(p, d)
			if (!seen.has(key(n))) {
				seen.add(key(n))
				queue.push([n, [...path, d]])
			}
		}
	}
	return []
}

export const isFace = (s: string): s is FaceId => FACE_IDS.includes(s as FaceId)
