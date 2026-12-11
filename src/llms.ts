// llms.txt (llmstxt.org): the site's content as plain Markdown for language
// models, built from the same data as the pages and the cv. scripts/prerender.mjs
// writes it to dist/llms.txt.
import {
	contact,
	education,
	experience,
	languages,
	principles,
	profile,
	projects,
	services,
	site,
	skills,
} from "./constants"
import { contactLinks } from "./lib/contacts"
import { period, years } from "./lib/format"

const list = (items: ReadonlyArray<string>) =>
	items.map((i) => `- ${i}`).join("\n")

export const llms = () =>
	[
		`# ${profile.fullName}`,
		`> ${profile.grade} ${profile.specialization} (React, TypeScript). ${profile.location}, ${profile.country}; works remotely, UTC−3.`,
		profile.summary,
		`Languages: ${languages.map(([l, level]) => `${l} (${level})`).join(", ")}.`,

		"## Links",
		list([
			`[Site](${contact.site}/): this portfolio, a cube with one page per face`,
			`[CV](${contact.site}/${site.cv}): one-page PDF`,
			...contactLinks
				.filter((c) => c.kind !== "site")
				.map((c) => `[${c.kind}](${c.href}): ${c.label}`),
		]),

		"## What I do",
		list(services.map((s) => `**${s.name}**: ${s.description}`)),

		"## Experience",
		...experience.map((e) =>
			[
				`### ${e.position}, ${e.organization}`,
				`${period(e)}${e.employment ? `, ${e.employment}` : ""} · ${e.city}, ${e.country}`,
				e.description,
				e.highlights?.length ? list(e.highlights) : "",
				e.stack?.length ? `Stack: ${e.stack.join(", ")}.` : "",
			]
				.filter(Boolean)
				.join("\n\n"),
		),

		"## Projects",
		...projects.map((p) =>
			[
				`### ${p.name}`,
				`${p.kind} · ${p.years}`,
				p.description,
				list(p.highlights),
				`Stack: ${p.stack.join(", ")}.`,
				p.links.length
					? list(p.links.map((l) => `[${l.label}](${l.href})`))
					: "",
			]
				.filter(Boolean)
				.join("\n\n"),
		),

		"## Skills",
		list(skills.map((g) => `${g.name}: ${g.items.join(", ")}`)),

		"## How I work",
		list(principles.map((p) => `**${p.name}**: ${p.description}`)),

		"## Education",
		list(education.map((e) => `${e.position}, ${e.organization}, ${years(e)}`)),
	].join("\n\n") + "\n"
