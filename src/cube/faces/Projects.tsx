import { projects } from "../../constants"

const Projects = () => (
	<div className="page">
		<h2 className="title">projects</h2>
		{projects.map((p) => (
			<article key={p.name} className="frame">
				<p className="when">
					{p.kind} · {p.years}
				</p>
				<h3>{p.name}</h3>
				<p>{p.description}</p>
				{p.highlights.length > 0 && (
					<ul className="dash">
						{p.highlights.map((h) => (
							<li key={h}>{h}</li>
						))}
					</ul>
				)}
				<ul className="tags">
					{p.stack.map((s) => (
						<li key={s}>{s}</li>
					))}
				</ul>
				<p className="links">
					{p.links.map((l) => (
						<a key={l.href} href={l.href} target="_blank" rel="noreferrer">
							{l.label} ↗
						</a>
					))}
				</p>
			</article>
		))}
	</div>
)

export default Projects
