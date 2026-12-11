import type { ComponentChildren } from "preact"

/** A checkbox with its label. */
const Check = ({
	checked,
	onChange,
	children,
}: {
	checked: boolean
	onChange: (v: boolean) => void
	children: ComponentChildren
}) => (
	<label className="check">
		<input
			type="checkbox"
			checked={checked}
			onChange={(e) => onChange(e.currentTarget.checked)}
		/>
		<span>{children}</span>
	</label>
)

export default Check
