import type { ComponentChildren } from "preact"
import "./Timeline.css"

interface Props {
	items: ReadonlyArray<{ key: string; content: ComponentChildren }>
}

/** Entries on a vertical line, newest first. */
const Timeline = ({ items }: Props) => (
	<ol className="timeline">
		{items.map((it) => (
			<li key={it.key}>{it.content}</li>
		))}
	</ol>
)

export default Timeline
