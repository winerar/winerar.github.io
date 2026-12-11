import { Fragment } from "preact"
import "./InlineList.css"

/** A dotted run of items, "a · b · c". Lines wrap between items, so
 * "react-intl" or "MUI 7" stay whole (see InlineList.css). Each dot is part of
 * the item before it, so a line never starts with a dot. */
const InlineList = ({ items }: { items: ReadonlyArray<string> }) => (
	<span className="inline-list">
		{items.map((t, i) => (
			<Fragment key={t}>
				{i > 0 && " "}
				<span>
					{t}
					{i < items.length - 1 && " ·"}
				</span>
			</Fragment>
		))}
	</span>
)

export default InlineList
