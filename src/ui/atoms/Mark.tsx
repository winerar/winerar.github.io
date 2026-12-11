import { useId } from "preact/hooks"

/** The site mark (same geometry as public/favicon.svg). Its stroke uses the
 * page ink: plain foreground, or the prism gradient once the cv is downloaded. */
const Mark = ({ className }: { className?: string }) => {
	// every mark on the page needs its own gradient id
	const ink = `mark-ink-${useId()}`
	return (
		<svg
			className={className}
			viewBox="6 1 20.5 30"
			aria-hidden="true"
			focusable="false"
		>
			<defs>
				<linearGradient id={ink} x1="0" y1="0" x2="1" y2="1">
					<stop offset="0" style={{ stopColor: "var(--s1)" }} />
					<stop offset="0.5" style={{ stopColor: "var(--s2)" }} />
					<stop offset="1" style={{ stopColor: "var(--s3)" }} />
				</linearGradient>
			</defs>
			<path
				fill="none"
				stroke={`url(#${ink})`}
				style={{ strokeWidth: "var(--mark-stroke, 2)" }}
				stroke-linejoin="bevel"
				d="M18 2L7.5 12.5L18 23M11 9V19.5M14.5 9L25 19.5L14.5 30M25 12.5V23"
			/>
		</svg>
	)
}

export default Mark
