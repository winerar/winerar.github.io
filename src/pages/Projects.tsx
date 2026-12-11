import { projects } from "../constants"
import ProjectCard from "../ui/organisms/ProjectCard"
import Page from "../ui/templates/Page"

const Projects = () => (
	<Page title="projects">
		{projects.map((p) => (
			<ProjectCard key={p.name} project={p} />
		))}
	</Page>
)

export default Projects
