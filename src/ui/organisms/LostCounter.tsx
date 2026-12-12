import Frame from "../molecules/Frame"

/** "You are visitor #N to get lost here". Hidden until the 404 script fills in
 * the number from the analytics; without it the page simply goes without. */
const LostCounter = () => (
	<div id="lost" hidden>
		<Frame>
			<h4 id="lost-n">#0000</h4>
			<p>
				you are visitor #<span id="lost-k">0</span> to get lost here. you are in
				good company.
			</p>
		</Frame>
	</div>
)

export default LostCounter
