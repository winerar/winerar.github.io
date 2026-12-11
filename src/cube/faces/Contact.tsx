import { contact } from "../../constants"
import cv from "../../assets/cv/Alexander Karachevtsev CV 2024.pdf"

const Contact: React.FC = () => {
	const rows: Array<[string, string, string]> = [
		["email", contact.email, `mailto:${contact.email}`],
		["phone", contact.phone, `tel:${contact.phone}`],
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
			<a className="button" href={cv} download>
				download cv ↓
			</a>
		</div>
	)
}

export default Contact
