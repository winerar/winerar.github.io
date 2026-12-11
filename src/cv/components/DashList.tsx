/** The cv's dash list; renders nothing when every point is switched off. */
const DashList = ({ items }: { items: ReadonlyArray<string> }) =>
	items.length ? (
		<ul className="cv-dash">
			{items.map((h) => (
				<li key={h}>{h}</li>
			))}
		</ul>
	) : null

export default DashList
