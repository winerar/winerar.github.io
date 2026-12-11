import type { ComponentChildren } from "preact"
import "./Spec.css"

export type SpecRow = readonly [label: string, value: ComponentChildren]

interface Props {
	rows: ReadonlyArray<SpecRow>
	/** Full width with a fixed label column; stacks on phones. */
	wide?: boolean
}

/** A ruled table of label → value pairs. */
const Spec = ({ rows, wide }: Props) => (
	<dl className={wide ? "spec spec-wide" : "spec"}>
		{rows.map(([label, value]) => (
			<div key={label} className="spec-row">
				<dt>{label}</dt>
				<dd>{value}</dd>
			</div>
		))}
	</dl>
)

export default Spec
