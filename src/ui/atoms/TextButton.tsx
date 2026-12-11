import "./TextButton.css"

interface Props {
	className?: string
	onClick: () => void
	children: string
}

/** A button styled as an underlined word (styles/underline.css). */
const TextButton = ({ className, onClick, children }: Props) => (
	<button
		type="button"
		className={className ? `text-btn ${className}` : "text-btn"}
		onClick={onClick}
	>
		<span className="underline">{children}</span>
	</button>
)

export default TextButton
