import {
	education,
	experience,
	languages,
	profile,
	projects,
	skills,
} from "../constants"
import { contactLinks } from "../lib/contacts"
import { bareUrl, dotted, period, years } from "../lib/format"
import type { CvState } from "./state"
import Section from "./components/Section"
import DashList from "./components/DashList"
import InlineList from "../ui/molecules/InlineList"

/** The cv prints full addresses: it is read on paper too. */
const CONTACTS = ["email", "site", "github", "telegram", "linkedin"].map(
	(kind) => {
		const c = contactLinks.find((l) => l.kind === kind)!
		return [kind === "email" ? c.label : bareUrl(c.href), c.href] as const
	},
)

const Sheet = ({ s }: { s: CvState }) => {
	const on = s.sections
	return (
		<article className="sheet-inner">
			<header className="cv-head">
				<div>
					<h1>{profile.fullName}</h1>
					<p className="cv-role">
						{profile.grade} {profile.specialization} · React / TypeScript
					</p>
					<p className="cv-muted">
						{profile.location}, {profile.country} · Remote, UTC−3
					</p>
					{on.languages && (
						<p className="cv-muted">
							{dotted(languages.map(([l, lvl]) => `${l} — ${lvl}`))}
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
									<dd>
										<InlineList items={g.items} />
									</dd>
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
										{e.employment && (
											<span className="cv-muted"> · {e.employment}</span>
										)}
									</h3>
									<span className="cv-muted">
										{e.city} · {period(e)}
									</span>
								</div>
								<p>{e.description}</p>
								<DashList items={hl} />
								{hl.length > 0 && e.stack && (
									<p className="cv-stack">
										<InlineList items={e.stack} />
									</p>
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
											.map((l) => bareUrl(l.href))
											.find((u) => !u.startsWith("github.com")) ??
											bareUrl(p.links[0].href)}
									</span>
								</div>
								<p>{p.description}</p>
								<DashList items={hl} />
								<p className="cv-stack">
									<InlineList items={p.stack} />
								</p>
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
								{e.city} · {years(e)}
							</span>
						</div>
					))}
				</Section>
			)}
		</article>
	)
}

export default Sheet
