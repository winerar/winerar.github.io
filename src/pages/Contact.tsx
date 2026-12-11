import { contactLinks } from "../lib/contacts"
import { lightUp } from "../lib/prism"
import Arrow from "../ui/atoms/Arrow"
import Button from "../ui/atoms/Button"
import Link from "../ui/atoms/Link"
import Spec from "../ui/molecules/Spec"
import Page from "../ui/templates/Page"

/** The site itself is not listed here: you are on it. */
const rows = contactLinks
	.filter((c) => c.kind !== "site")
	.map((c) => [c.kind, <Link href={c.href}>{c.label}</Link>] as const)

const Contact = () => (
	<Page title="contact">
		<Spec wide rows={rows} />
		<Button
			href="./Alexander-Karachevtsev-Frontend-Developer-CV.pdf"
			download="Alexander Karachevtsev — Frontend Developer CV.pdf"
			onClick={lightUp}
		>
			download cv <Arrow dir="down" />
		</Button>
	</Page>
)

export default Contact
