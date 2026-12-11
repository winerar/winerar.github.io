import { posts, reviews } from "../../constants"

const Notes: React.FC = () => (
	<div className="page">
		<h2 className="title">notes</h2>
		<h3 className="sub">writing</h3>
		<ul className="rows">
			{posts.map((p) => (
				<li key={p.title}>
					<span className="when">{p.date}</span>
					<a href={p.link} target="_blank" rel="noreferrer">
						{p.title} ↗
					</a>
				</li>
			))}
		</ul>
		<h3 className="sub">reviews</h3>
		<div className="grid">
			{reviews.map((r) => (
				<figure key={r.author + r.authorInfo} className="frame">
					<blockquote>{r.text}</blockquote>
					<figcaption>
						— {r.author}, {r.authorInfo}{" "}
						<span className="muted">[{r.rating}/5]</span>
					</figcaption>
				</figure>
			))}
		</div>
	</div>
)

export default Notes
