import type { FunctionComponent } from "preact"
import type { FaceId } from "../cube/nav"
import Home from "./Home"
import About from "./About"
import Experience from "./Experience"
import Projects from "./Projects"
import Notes from "./Notes"
import Contact from "./Contact"

/** The page drawn on each face of the cube. Static: links to other faces
 * are plain #hash links, which the cube turns to (cube/Face.tsx). */
export const PAGES: Record<FaceId, FunctionComponent> = {
	home: Home,
	about: About,
	experience: Experience,
	projects: Projects,
	notes: Notes,
	contact: Contact,
}
