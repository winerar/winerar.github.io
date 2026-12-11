import "./TagList.css"

/** A row of boxed tags, e.g. a tech stack. */
const TagList = ({ items }: { items: ReadonlyArray<string> }) => (
	<ul className="tags">
		{items.map((t) => (
			<li key={t}>{t}</li>
		))}
	</ul>
)

export default TagList
