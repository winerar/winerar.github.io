import type { FunctionComponent } from "preact"
import type { FaceId } from "../cube/nav"
import Home from "./Home"
import About from "./About"
import Experience from "./Experience"
import Projects from "./Projects"
import Notes from "./Notes"
import Contact from "./Contact"

export interface FaceProps {
	/** Turns the cube to another face by the shortest way. */
	go: (face: FaceId) => void
}

/** The page drawn on each face of the cube. */
export const PAGES: Record<FaceId, FunctionComponent<FaceProps>> = {
	home: Home,
	about: About,
	experience: Experience,
	projects: Projects,
	notes: Notes,
	contact: Contact,
}
