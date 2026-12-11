import { experience, profile, skills } from "../../constants"
import { FACE_IDS } from "../nav"
import Mark from "../Mark"
import type { FaceProps } from "."

const Home = ({ go }: FaceProps) => {
	const now = experience[0]
	return (
		<div className="home">
			<p className="eyebrow">{profile.specialization}</p>
			<h1 className="display">
				<Mark className="display-mark" />
				<span>
					{profile.firstName}
					<br />
					{profile.lastName}
				</span>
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
				<dd>
					{profile.location}, {profile.country}
				</dd>
				<dt>stack</dt>
				<dd>{skills[0].items.slice(0, 3).join(" / ")} / MUI</dd>
			</dl>
			<nav className="index" aria-label="Pages">
				{FACE_IDS.filter((f) => f !== "home").map((f, i) => (
					<a
						key={f}
						className="framed"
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
