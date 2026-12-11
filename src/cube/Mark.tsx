/** The site mark (same geometry as public/favicon.svg), drawn in the current text colour. */
const Mark = ({ className }: { className?: string }) => (
	<svg
		className={className}
		viewBox="6 1 20.5 30"
		aria-hidden="true"
		focusable="false"
	>
		<path
			fill="none"
			stroke="currentColor"
			stroke-width="2"
			stroke-linejoin="bevel"
			d="M18 2L7.5 12.5L18 23M11 9V19.5M14.5 9L25 19.5L14.5 30M25 12.5V23"
		/>
	</svg>
)

export default Mark
