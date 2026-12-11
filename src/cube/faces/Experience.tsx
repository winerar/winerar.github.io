import { experience } from "../../constants"

const Experience = () => (
	<div className="page">
		<h2 className="title">experience</h2>
		<ol className="timeline">
			{experience.map((e) => (
				<li key={e.organization + e.yearFrom}>
					<p className="when">
						{e.monthFrom} {e.yearFrom} —{" "}
						{e.yearTo ? `${e.monthTo} ${e.yearTo}` : "now"}
					</p>
					<h3>
						{e.position} @{" "}
						{e.website ? (
							<a href={e.website} target="_blank" rel="noreferrer">
								{e.organization}
							</a>
						) : (
							e.organization
						)}
					</h3>
					<p className="muted">
						{e.city}, {e.country}
					</p>
					<p>{e.description}</p>
					{e.highlights && (
						<ul className="dash">
							{e.highlights.map((h) => (
								<li key={h}>{h}</li>
							))}
						</ul>
					)}
					<ul className="tags">
						{e.stack?.map((s) => (
							<li key={s}>{s}</li>
						))}
					</ul>
				</li>
			))}
		</ol>
	</div>
)

export default Experience
