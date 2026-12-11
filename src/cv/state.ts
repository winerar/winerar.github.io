import { experience, projects, skills } from "../constants"

export const SECTIONS = [
	"summary",
	"experience",
	"projects",
	"skills",
	"education",
	"languages",
] as const
export type SectionId = (typeof SECTIONS)[number]

/** One entry (a job or a project) and which of its highlights are printed. */
export interface Pick {
	on: boolean
	hl: Array<boolean>
}

export interface CvState {
	font: number // pt
	sections: Record<SectionId, boolean>
	exp: Array<Pick>
	proj: Array<Pick>
	skills: Array<boolean>
}

const pick = (n: number, on: boolean, chosen: Array<number>): Pick => ({
	on,
	hl: Array.from({ length: n }, (_, i) => chosen.includes(i)),
})

/** The selection that `npm run cv` prints. Tuned to fill exactly one a4 page. */
export const defaults = (): CvState => ({
	font: 8.25,
	sections: {
		summary: true,
		experience: true,
		projects: true,
		skills: true,
		education: true,
		languages: true,
	},
	exp: experience.map((e, i) =>
		pick(e.highlights?.length ?? 0, true, i === 0 ? [0, 1, 2, 3, 4] : []),
	),
	proj: projects.map((p, i) =>
		pick(
			p.highlights.length,
			i === 0 || i === 2,
			i === 0 ? [0, 1] : i === 2 ? [0] : [],
		),
	),
	skills: skills.map((g) => g.name !== "Process"),
})

const KEY = "cv-builder"

/** Accepts a saved state only if it still matches the shape of the data. */
const valid = (s: CvState, d: CvState) =>
	typeof s.font === "number" &&
	SECTIONS.every((k) => typeof s.sections?.[k] === "boolean") &&
	s.exp?.length === d.exp.length &&
	s.exp.every((e, i) => e.hl?.length === d.exp[i].hl.length) &&
	s.proj?.length === d.proj.length &&
	s.proj.every((p, i) => p.hl?.length === d.proj[i].hl.length) &&
	s.skills?.length === d.skills.length

export function load(): CvState {
	const d = defaults()
	if (new URLSearchParams(location.search).has("print")) return d
	try {
		const raw = localStorage.getItem(KEY)
		const s = raw ? (JSON.parse(raw) as CvState) : null
		return s && valid(s, d) ? s : d
	} catch {
		return d
	}
}

export function save(s: CvState) {
	try {
		localStorage.setItem(KEY, JSON.stringify(s))
	} catch {
		/* private mode: the builder still works, it just forgets */
	}
}
