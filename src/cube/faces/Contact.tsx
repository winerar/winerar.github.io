import { contact } from "../../constants"
import cv from "../../assets/cv/Alexander-Karachevtsev-Frontend-Developer-CV.pdf"

const Contact = () => {
	const rows: Array<[string, string, string]> = [
		["email", contact.email, `mailto:${contact.email}`],
		["telegram", "@" + contact.telegram.split("/").pop(), contact.telegram],
		["linkedin", "alexander-karachevtsev", contact.linkedIn],
		["github", "winerar", contact.github],
	]
	return (
		<div className="page">
			<h2 className="title">contact</h2>
			<dl className="spec spec-wide">
				{rows.map(([k, v, href]) => (
					<div key={k} className="spec-row">
						<dt>{k}</dt>
						<dd>
							<a
								href={href}
								target={href.startsWith("http") ? "_blank" : undefined}
								rel="noreferrer"
							>
								{v}
							</a>
						</dd>
					</div>
				))}
			</dl>
			<a
				className="button"
				href={cv}
				download="Alexander Karachevtsev — Frontend Developer CV.pdf"
			>
				download cv ↓
			</a>
		</div>
	)
}

export default Contact
