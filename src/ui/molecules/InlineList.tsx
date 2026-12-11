import { Fragment } from "preact"
import "./InlineList.css"

/** A dotted run of items, "a · b · c". Items never break inside, so
 * "react-intl" or "MUI 7" stay whole; lines wrap only between them. */
const InlineList = ({ items }: { items: ReadonlyArray<string> }) => (
	<span className="inline-list">
		{items.map((t, i) => (
			<Fragment key={t}>
				{i > 0 && " · "}
				<span>{t}</span>
			</Fragment>
		))}
	</span>
)

export default InlineList
