import Arrow from "../atoms/Arrow"
import Link from "../atoms/Link"
import "./LinkRow.css"

interface Props {
	links: ReadonlyArray<{ label: string; href: string }>
}

/** A wrapping row of outbound links, each marked with an outward arrow. */
const LinkRow = ({ links }: Props) => (
	<p className="links">
		{links.map((l) => (
			<Link key={l.href} href={l.href}>
				{l.label} <Arrow dir="out" />
			</Link>
		))}
	</p>
)

export default LinkRow
