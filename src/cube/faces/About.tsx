import {
	education,
	languages,
	profile,
	services,
	skills,
} from "../../constants"

const About = () => (
	<div className="page">
		<h2 className="title">about</h2>
		<p className="lead">{profile.summary}</p>
		<p className="muted">
			based in {profile.location}, {profile.country} · remote, utc−3
			<br />
			{languages.map(([l, lvl]) => `${l} ${lvl}`).join(" · ")}
		</p>
		<h3 className="sub">what i do</h3>
		<div className="grid">
			{services.map((s) => (
				<article key={s.name} className="frame">
					<h4>{s.name}</h4>
					<p>{s.description}</p>
				</article>
			))}
		</div>
		<h3 className="sub">stack</h3>
		<dl className="spec spec-wide">
			{skills.map((g) => (
				<div key={g.name} className="spec-row">
					<dt>{g.name}</dt>
					<dd>{g.items.join(" · ")}</dd>
				</div>
			))}
		</dl>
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
