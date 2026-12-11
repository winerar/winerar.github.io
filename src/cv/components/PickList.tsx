import type { Pick } from "../state"
import Check from "./Check"

const short = (text: string) =>
	text.length > 70 ? text.slice(0, 68).trimEnd() + "…" : text

/** Items with their highlights, each switchable on and off. */
const PickList = ({
	title,
	items,
	picks,
	set,
}: {
	title: string
	items: Array<{ name: string; highlights: Array<string> }>
	picks: Array<Pick>
	set: (i: number, p: Pick) => void
}) => (
	<fieldset>
		<legend>{title}</legend>
		{items.map((it, i) => (
			<div key={it.name} className="pick">
				<Check
					checked={picks[i].on}
					onChange={(on) => set(i, { ...picks[i], on })}
				>
					<b>{it.name}</b>
				</Check>
				{picks[i].on &&
					it.highlights.map((h, j) => (
						<div key={h} className="pick-hl">
							<Check
								checked={picks[i].hl[j]}
								onChange={(v) =>
									set(i, {
										...picks[i],
										hl: picks[i].hl.map((x, k) => (k === j ? v : x)),
									})
								}
							>
								{short(h)}
							</Check>
						</div>
					))}
			</div>
		))}
	</fieldset>
)

export default PickList
