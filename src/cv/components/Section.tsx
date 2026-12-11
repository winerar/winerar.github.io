import type { ComponentChildren } from "preact"

/** A titled block of the cv: "/skills". */
const Section = ({
	title,
	children,
}: {
	title: string
	children: ComponentChildren
}) => (
	<section className="cv-section">
		<h2>/{title}</h2>
		{children}
	</section>
)

export default Section
