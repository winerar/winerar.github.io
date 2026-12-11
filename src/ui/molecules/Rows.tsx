import type { ComponentChildren } from "preact"
import Label from "../atoms/Label"
import "./Rows.css"

export interface Row {
	key: string
	/** The small text on the left, usually a date. */
	aside: string
	content: ComponentChildren
}

/** A ruled list: a date or label on the left, the entry on the right. */
const Rows = ({ items }: { items: ReadonlyArray<Row> }) => (
	<ul className="rows">
		{items.map((r) => (
			<li key={r.key}>
				<Label as="span">{r.aside}</Label>
				<span>{r.content}</span>
			</li>
		))}
	</ul>
)

export default Rows
