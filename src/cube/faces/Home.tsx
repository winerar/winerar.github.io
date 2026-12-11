import { experience, profile } from "../../constants"
import { FACE_IDS } from "../geometry"
import type { FaceProps } from "."

const Home: React.FC<FaceProps> = ({ go }) => {
	const now = experience[0]
	return (
		<div className="home">
			<p className="eyebrow">{profile.specialization}</p>
			<h1 className="display">
				{profile.firstName}
				<br />
				{profile.lastName}
			</h1>
			<dl className="spec">
				<dt>now</dt>
				<dd>
					{now.position} @{" "}
					<a href={now.website} target="_blank" rel="noreferrer">
						{now.organization}
					</a>
				</dd>
				<dt>based</dt>
				<dd>{profile.location}</dd>
				<dt>stack</dt>
				<dd>{now.stack?.slice(0, 4).join(" / ")}</dd>
			</dl>
			<nav className="index" aria-label="Pages">
				{FACE_IDS.filter((f) => f !== "home").map((f, i) => (
					<a
						key={f}
						href={`#${f}`}
						onClick={(e) => {
							e.preventDefault()
							go(f)
						}}
					>
						<span className="index-n">0{i + 2}</span>
						<span>{f}</span>
					</a>
				))}
			</nav>
		</div>
	)
}

export default Home
