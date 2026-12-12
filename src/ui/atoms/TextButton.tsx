import "./TextButton.css"

interface Props {
	id?: string
	className?: string
	onClick: () => void
	children: string
}

/** A button styled as an underlined word (styles/underline.css). */
const TextButton = ({ id, className, onClick, children }: Props) => (
	<button
		id={id}
		type="button"
		className={className ? `text-btn ${className}` : "text-btn"}
		onClick={onClick}
	>
		<span className="underline">{children}</span>
	</button>
)

export default TextButton
