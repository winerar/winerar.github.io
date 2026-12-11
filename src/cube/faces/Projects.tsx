import { projects } from "../../constants"

const Projects: React.FC = () => (
	<div className="page">
		<h2 className="title">projects</h2>
		<div className="grid">
			{projects.map((p) => (
				<article key={p.name} className="frame">
					<h3>{p.name}</h3>
					<p>{p.description}</p>
					<ul className="tags">
						{p.stack.map((s) => (
							<li key={s}>{s}</li>
						))}
					</ul>
					<a className="more" href={p.repo} target="_blank" rel="noreferrer">
						repo ↗
					</a>
				</article>
			))}
		</div>
	</div>
)

export default Projects
