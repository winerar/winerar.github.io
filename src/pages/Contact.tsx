import { site } from "../constants"
import { contactLinks } from "../lib/contacts"
import Arrow from "../ui/atoms/Arrow"
import Button from "../ui/atoms/Button"
import Link from "../ui/atoms/Link"
import Spec from "../ui/molecules/Spec"
import Page from "../ui/templates/Page"

/** The site itself is not listed here: you are on it. */
const rows = contactLinks
	.filter((c) => c.kind !== "site")
	.map(
		(c) =>
			[
				c.kind,
				<Link href={c.href} me={c.profile}>
					{c.label}
				</Link>,
			] as const,
	)

const Contact = () => (
	<Page title="contact">
		<Spec wide rows={rows} />
		<Button href={`./${site.cv}`} download>
			download cv <Arrow dir="down" />
		</Button>
	</Page>
)

export default Contact
