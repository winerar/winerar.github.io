import { render } from "preact"
import Builder from "./Builder"
import "../fonts.css"
import "@fontsource-variable/inter"
import "./cv.css"

render(<Builder />, document.getElementById("cv")!)
