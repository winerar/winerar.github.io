import "./EmptyState.css"

/** A hatched box with a caption: the place where content would be. */
const EmptyState = ({ children }: { children: string }) => (
	<figure className="empty-state">
		<figcaption>{children}</figcaption>
	</figure>
)

export default EmptyState
