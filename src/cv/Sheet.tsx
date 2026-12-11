import {
	contact,
	education,
	experience,
	profile,
	projects,
	skills,
} from "../constants"
import type { CvState } from "./state"

const LANGUAGES: Array<[string, string]> = [
	["russian", "native"],
	["english", "professional"],
]

const strip = (url: string) =>
	url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/en\/$|\/$/, "")

const CONTACTS: Array<[string, string]> = [
	[contact.email, `mailto:${contact.email}`],
	[strip(contact.site), contact.site],
	[strip(contact.github), contact.github],
	[strip(contact.telegram), contact.telegram],
	[strip(contact.linkedIn), contact.linkedIn],
]

const period = (e: {
	monthFrom?: string
	yearFrom: number
	monthTo?: string
	yearTo?: number
}) =>
	`${e.monthFrom ?? ""} ${e.yearFrom} — ${e.yearTo ? `${e.monthTo ?? ""} ${e.yearTo}` : "now"}`.trim()

const Section = ({
	title,
	children,
}: {
	title: string
	children: preact.ComponentChildren
}) => (
	<section className="cv-section">
		<h2>/{title}</h2>
		{children}
	</section>
)

const Sheet = ({ s }: { s: CvState }) => {
	const on = s.sections
	return (
		<article className="sheet-inner">
			<header className="cv-head">
				<div>
					<h1>{profile.fullName}</h1>
					<p className="cv-role">
						{profile.specialization} · react / typescript
					</p>
					<p className="cv-muted">
						{profile.location}, {profile.country} · remote, utc−3
					</p>
					{on.languages && (
						<p className="cv-muted">
							{LANGUAGES.map(([l, lvl]) => `${l} — ${lvl}`).join(" · ")}
						</p>
					)}
				</div>
				<ul className="cv-contacts">
					{CONTACTS.map(([label, href]) => (
						<li key={href}>
							<a href={href}>{label}</a>
						</li>
					))}
				</ul>
			</header>

			{on.summary && <p className="cv-summary">{profile.summary}</p>}

			{on.skills && (
				<Section title="skills">
					<dl className="cv-skills">
						{skills.map((g, i) =>
							s.skills[i] ? (
								<div key={g.name}>
									<dt>{g.name}</dt>
									<dd>{g.items.join(" · ")}</dd>
								</div>
							) : null,
						)}
					</dl>
				</Section>
			)}

			{on.experience && (
				<Section title="experience">
					{experience.map((e, i) => {
						const p = s.exp[i]
						if (!p.on) return null
						const hl = e.highlights?.filter((_, j) => p.hl[j]) ?? []
						return (
							<div key={e.organization} className="cv-item">
								<div className="cv-item-head">
									<h3>
										{e.position} @ {e.organization}
									</h3>
									<span className="cv-muted">
										{e.city} · {period(e)}
									</span>
								</div>
								<p>{e.description}</p>
								{hl.length > 0 && (
									<ul className="cv-dash">
										{hl.map((h) => (
											<li key={h}>{h}</li>
										))}
									</ul>
								)}
							</div>
						)
					})}
				</Section>
			)}
			{on.projects && (
				<Section title="projects">
					{projects.map((p, i) => {
						const pk = s.proj[i]
						if (!pk.on) return null
						const hl = p.highlights.filter((_, j) => pk.hl[j])
						return (
							<div key={p.name} className="cv-item">
								<div className="cv-item-head">
									<h3>
										{p.name} <span className="cv-muted">· {p.kind}</span>
									</h3>
									<span className="cv-muted">
										{p.links
											.map((l) => strip(l.href))
											.find((u) => !u.startsWith("github.com")) ??
											strip(p.links[0].href)}
									</span>
								</div>
								<p>{p.description}</p>
								{hl.length > 0 && (
									<ul className="cv-dash">
										{hl.map((h) => (
											<li key={h}>{h}</li>
										))}
									</ul>
								)}
								<p className="cv-stack">{p.stack.join(" · ")}</p>
							</div>
						)
					})}
				</Section>
			)}
			{on.education && (
				<Section title="education">
					{education.map((e) => (
						<div key={e.degree} className="cv-item-head">
							<p>
								<b>
									{e.degree}, {e.faculty}
								</b>{" "}
								<span className="cv-muted">· {e.organization}</span>
							</p>
							<span className="cv-muted">
								{e.city} · {e.yearFrom}–{e.yearTo}
							</span>
						</div>
					))}
				</Section>
			)}
		</article>
	)
}

export default Sheet
