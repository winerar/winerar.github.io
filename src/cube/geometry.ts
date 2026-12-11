// Cube geometry in CSS space: x → right, y → down, z → toward the viewer.
// The box is a cuboid W × H × W, so every side face matches the viewport.

export type Vec3 = [number, number, number]
export type Mat3 = number[] // row-major 3×3
export type Quat = [number, number, number, number] // x, y, z, w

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

interface FaceBasis {
	normal: Vec3
	up: Vec3
}

// Where each page sits on the cube, and which way is "up" on it.
export const FACE_BASIS: Record<FaceId, FaceBasis> = {
	home: { normal: [0, 0, 1], up: [0, -1, 0] },
	about: { normal: [1, 0, 0], up: [0, -1, 0] },
	experience: { normal: [0, 0, -1], up: [0, -1, 0] },
	projects: { normal: [-1, 0, 0], up: [0, -1, 0] },
	notes: { normal: [0, -1, 0], up: [0, 0, -1] },
	contact: { normal: [0, 1, 0], up: [0, 0, 1] },
}

const SCREEN_DIR: Record<Direction, Vec3> = {
	right: [1, 0, 0],
	left: [-1, 0, 0],
	up: [0, -1, 0],
	down: [0, 1, 0],
}

const cross = (a: Vec3, b: Vec3): Vec3 => [
	a[1] * b[2] - a[2] * b[1],
	a[2] * b[0] - a[0] * b[2],
	a[0] * b[1] - a[1] * b[0],
]
const dot = (a: Vec3, b: Vec3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]
const abs3 = (v: Vec3): Vec3 => [Math.abs(v[0]), Math.abs(v[1]), Math.abs(v[2])]
const apply = (m: Mat3, v: Vec3): Vec3 => [
	m[0] * v[0] + m[1] * v[1] + m[2] * v[2],
	m[3] * v[0] + m[4] * v[1] + m[5] * v[2],
	m[6] * v[0] + m[7] * v[1] + m[8] * v[2],
]

const rightOf = (f: FaceId) => cross(FACE_BASIS[f].normal, FACE_BASIS[f].up)

/** Rotation that brings face `f` to the front, upright. */
export function rotationFor(f: FaceId): Mat3 {
	const { normal: n, up: u } = FACE_BASIS[f]
	const r = rightOf(f)
	return [r[0], r[1], r[2], -u[0], -u[1], -u[2], n[0], n[1], n[2]]
}

/** The face that sits beyond the given screen edge when `current` faces the viewer. */
export function neighbour(current: FaceId, dir: Direction): FaceId {
	const rot = rotationFor(current)
	const target = SCREEN_DIR[dir]
	return FACE_IDS.reduce((best, f) =>
		dot(apply(rot, FACE_BASIS[f].normal), target) >
		dot(apply(rot, FACE_BASIS[best].normal), target)
			? f
			: best,
	)
}

export interface Box {
	w: number
	h: number
}
const dims = (b: Box): Vec3 => [b.w, b.h, b.w]

export function faceSize(f: FaceId, box: Box) {
	const d = dims(box)
	return {
		width: dot(abs3(rightOf(f)), d),
		height: dot(abs3(FACE_BASIS[f].up), d),
		depth: dot(abs3(FACE_BASIS[f].normal), d) / 2,
	}
}

/** CSS transform that places a face on the cube. */
export function faceTransform(f: FaceId, box: Box) {
	const { normal: n, up: u } = FACE_BASIS[f]
	const r = rightOf(f)
	const d = faceSize(f, box).depth
	return `matrix3d(${[
		r[0],
		r[1],
		r[2],
		0,
		-u[0],
		-u[1],
		-u[2],
		0,
		n[0],
		n[1],
		n[2],
		0,
		n[0] * d,
		n[1] * d,
		n[2] * d,
		1,
	].join(",")})`
}

// ---- quaternions, for a smooth shortest-path turn between two faces ----
export function quatFromMat(m: Mat3): Quat {
	const [m00, m01, m02, m10, m11, m12, m20, m21, m22] = m
	const tr = m00 + m11 + m22
	if (tr > 0) {
		const s = Math.sqrt(tr + 1) * 2
		return [(m21 - m12) / s, (m02 - m20) / s, (m10 - m01) / s, s / 4]
	}
	if (m00 > m11 && m00 > m22) {
		const s = Math.sqrt(1 + m00 - m11 - m22) * 2
		return [s / 4, (m01 + m10) / s, (m02 + m20) / s, (m21 - m12) / s]
	}
	if (m11 > m22) {
		const s = Math.sqrt(1 + m11 - m00 - m22) * 2
		return [(m01 + m10) / s, s / 4, (m12 + m21) / s, (m02 - m20) / s]
	}
	const s = Math.sqrt(1 + m22 - m00 - m11) * 2
	return [(m02 + m20) / s, (m12 + m21) / s, s / 4, (m10 - m01) / s]
}

export function matFromQuat([x, y, z, w]: Quat): Mat3 {
	return [
		1 - 2 * (y * y + z * z),
		2 * (x * y - z * w),
		2 * (x * z + y * w),
		2 * (x * y + z * w),
		1 - 2 * (x * x + z * z),
		2 * (y * z - x * w),
		2 * (x * z - y * w),
		2 * (y * z + x * w),
		1 - 2 * (x * x + y * y),
	]
}

export function slerp(a: Quat, b: Quat, t: number): Quat {
	let d = a[0] * b[0] + a[1] * b[1] + a[2] * b[2] + a[3] * b[3]
	let bb = b
	if (d < 0) {
		d = -d
		bb = [-b[0], -b[1], -b[2], -b[3]]
	}
	if (d > 0.9995) {
		const q = a.map((v, i) => v + (bb[i] - v) * t) as Quat
		const l = Math.hypot(...q)
		return q.map((v) => v / l) as Quat
	}
	const th = Math.acos(d)
	const s = Math.sin(th)
	const wa = Math.sin((1 - t) * th) / s
	const wb = Math.sin(t * th) / s
	return a.map((v, i) => v * wa + bb[i] * wb) as Quat
}

/** Cube transform: rotation, then pushed back by `z`. */
export function cubeTransform(m: Mat3, z: number) {
	const c = (v: number) => (Math.abs(v) < 1e-6 ? 0 : +v.toFixed(6))
	return `translateZ(${c(-z)}px) matrix3d(${[
		m[0],
		m[3],
		m[6],
		0,
		m[1],
		m[4],
		m[7],
		0,
		m[2],
		m[5],
		m[8],
		0,
		0,
		0,
		0,
		1,
	]
		.map(c)
		.join(",")})`
}

/** Screen-space turn applied on top of `m`: around the vertical axis for left/right, horizontal for up/down. */
export function turnBy(m: Mat3, axis: "x" | "y", deg: number): Mat3 {
	const a = (deg * Math.PI) / 180
	const c = Math.cos(a)
	const s = Math.sin(a)
	const r: Mat3 =
		axis === "y" ? [c, 0, s, 0, 1, 0, -s, 0, c] : [1, 0, 0, 0, c, -s, 0, s, c]
	const out: Mat3 = []
	for (let i = 0; i < 3; i++)
		for (let j = 0; j < 3; j++)
			out[i * 3 + j] =
				r[i * 3] * m[j] + r[i * 3 + 1] * m[3 + j] + r[i * 3 + 2] * m[6 + j]
	return out
}
