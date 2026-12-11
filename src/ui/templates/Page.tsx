import type { ComponentChildren } from "preact"
import Title from "../atoms/Title"
import "./Page.css"

interface Props {
	/** Shown as "/title" at the top; home has none. */
	title?: string
	centred?: boolean
	children: ComponentChildren
}

/** The layout every face uses: a titled column of blocks with even gaps. */
const Page = ({ title, centred, children }: Props) => (
	<div className={centred ? "page page-centred" : "page"}>
		{title && <Title>{title}</Title>}
		{children}
	</div>
)

export default Page
