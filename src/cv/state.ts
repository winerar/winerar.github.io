import { experience, projects, skills } from "../constants"
import graebert from "../constants/experience/graebert"
import ekaterinazhuk from "../constants/projects/ekaterinazhuk"
import monisto from "../constants/projects/monisto"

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

interface Entry {
	highlights?: ReadonlyArray<string>
}

/** The highlights `npm run cv` prints, by entry. Every job is printed; a
 * project only if it is listed here. Tied to the entries and their texts, not
 * to their places in the lists, so reordering or adding one changes nothing. */
const PRINTED = new Map<Entry, ReadonlyArray<string>>([
	[graebert, graebert.highlights ?? []],
	[monisto, monisto.highlights.slice(0, 2)],
	[ekaterinazhuk, ekaterinazhuk.highlights.slice(0, 1)],
])

const pick = (e: Entry, on: boolean): Pick => {
	const chosen = PRINTED.get(e) ?? []
	return { on, hl: (e.highlights ?? []).map((h) => chosen.includes(h)) }
}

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
	exp: experience.map((e) => pick(e, true)),
	proj: projects.map((p) => pick(p, PRINTED.has(p))),
	skills: skills.map((g) => g.name !== "Process"),
})

const KEY = "cv-builder"

/** The data a saved choice was made for. The choice is stored by position, so
 * after any entry, highlight or skill group is added, moved or reworded it no
 * longer fits, and the builder starts again from the defaults. */
const DATA = JSON.stringify([
	experience.map((e) => [e.organization, e.position, e.highlights ?? []]),
	projects.map((p) => [p.name, p.highlights]),
	skills.map((g) => g.name),
])

/** Accepts a saved state only if it still has the shape of the defaults. */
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
		const saved = raw
			? (JSON.parse(raw) as { data?: string; state?: CvState })
			: null
		const s = saved?.data === DATA ? saved.state : null
		return s && valid(s, d) ? s : d
	} catch {
		return d
	}
}

export function save(s: CvState) {
	try {
		localStorage.setItem(KEY, JSON.stringify({ data: DATA, state: s }))
	} catch {
		/* private mode: the builder still works, it just forgets */
	}
}
