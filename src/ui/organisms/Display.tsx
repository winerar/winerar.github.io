import Mark from "../atoms/Mark"
import "./Display.css"

interface Props {
	lines: readonly [string, string]
}

/** The big two-line name with the mark before it. */
const Display = ({ lines: [first, second] }: Props) => (
	<h1 className="display">
		<Mark className="display-mark" />
		<span>
			{first}
			<br />
			{second}
		</span>
	</h1>
)

export default Display
