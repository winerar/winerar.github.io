import { education, profile, services } from "../../constants"

const About: React.FC = () => (
	<div className="page">
		<h2 className="title">about</h2>
		<p className="lead">
			{profile.fullName}, {profile.specialization} in {profile.location}. I
			build interfaces with React and TypeScript, and I care about how they
			move.
		</p>
		<h3 className="sub">what i do</h3>
		<div className="grid">
			{services.map((s) => (
				<article key={s.name} className="frame">
					<h4>{s.name.replace("Frontend development using ", "")}</h4>
					<p>{s.description}</p>
				</article>
			))}
		</div>
		<h3 className="sub">education</h3>
		<ul className="rows">
			{education.map((e) => (
				<li key={e.degree}>
					<span className="when">
						{e.yearFrom}–{e.yearTo}
					</span>
					<span>
						{e.position}
						<br />
						<small>
							{e.organization}, {e.city}
						</small>
					</span>
				</li>
			))}
		</ul>
	</div>
)

export default About
