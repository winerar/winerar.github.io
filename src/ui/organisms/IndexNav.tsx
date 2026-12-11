import Label from "../atoms/Label"
import "./IndexNav.css"

interface Props<K extends string> {
	label: string
	items: ReadonlyArray<K>
	/** Number of the first item, so the grid can continue a count. */
	start?: number
	onSelect: (key: K) => void
}

/** Numbered links in a ruled grid: "02 about", "03 experience". */
function IndexNav<K extends string>({
	label,
	items,
	start = 1,
	onSelect,
}: Props<K>) {
	return (
		<nav className="index" aria-label={label}>
			{items.map((key, i) => (
				<a
					key={key}
					className="framed"
					href={`#${key}`}
					onClick={(e) => {
						e.preventDefault()
						onSelect(key)
					}}
				>
					<Label as="span">{String(start + i).padStart(2, "0")}</Label>
					<span>{key}</span>
				</a>
			))}
		</nav>
	)
}

export default IndexNav
