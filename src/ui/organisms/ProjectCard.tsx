import type { IProject } from "../../types"
import Label from "../atoms/Label"
import DashList from "../molecules/DashList"
import Frame from "../molecules/Frame"
import LinkRow from "../molecules/LinkRow"
import TagList from "../molecules/TagList"

/** A project: kind and years, name, what it is, highlights, stack, links. */
const ProjectCard = ({ project: p }: { project: IProject }) => (
	<Frame>
		<Label>
			{p.kind} · {p.years}
		</Label>
		<h3>{p.name}</h3>
		<p>{p.description}</p>
		<DashList items={p.highlights} />
		<TagList items={p.stack} />
		<LinkRow links={p.links} />
	</Frame>
)

export default ProjectCard
