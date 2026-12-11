import type { FunctionComponent } from "preact"
import { FaceId } from "../nav"
import Home from "./Home"
import About from "./About"
import Experience from "./Experience"
import Projects from "./Projects"
import Notes from "./Notes"
import Contact from "./Contact"

export interface FaceProps {
	go: (face: FaceId) => void
}

export const FACES: Record<
	FaceId,
	{ title: string; Component: FunctionComponent<FaceProps> }
> = {
	home: { title: "home", Component: Home },
	about: { title: "about", Component: About },
	experience: { title: "experience", Component: Experience },
	projects: { title: "projects", Component: Projects },
	notes: { title: "notes", Component: Notes },
	contact: { title: "contact", Component: Contact },
}
