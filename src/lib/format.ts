/** Text helpers shared by the site and the cv. */

interface Span {
	monthFrom?: string
	yearFrom: number
	monthTo?: string
	yearTo?: number
}

/** "Aug 2024 — present", "Mar 2024 — Aug 2024". */
export const period = (s: Span) =>
	`${s.monthFrom ?? ""} ${s.yearFrom} — ${s.yearTo ? `${s.monthTo ?? ""} ${s.yearTo}` : "present"}`.trim()

/** "2010–2016". */
export const years = (s: { yearFrom: number; yearTo?: number }) =>
	`${s.yearFrom}–${s.yearTo ?? "present"}`

/** A url as people read it: no scheme, no www, no trailing slash. */
export const bareUrl = (url: string) =>
	url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/en\/$|\/$/, "")

/** Joins a list the way the site does: "a · b · c". */
export const dotted = (items: ReadonlyArray<string>) => items.join(" · ")

export const isExternal = (href: string) => /^https?:/.test(href)
