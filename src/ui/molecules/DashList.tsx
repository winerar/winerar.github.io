import "./DashList.css"

/** Bullet points with dashes. Renders nothing for an empty list. */
const DashList = ({ items }: { items?: ReadonlyArray<string> }) =>
	items?.length ? (
		<ul className="dash">
			{items.map((t) => (
				<li key={t}>{t}</li>
			))}
		</ul>
	) : null

export default DashList
