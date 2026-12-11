import { useEffect, useLayoutEffect, useRef, useState } from "preact/hooks"
import { experience, projects, skills } from "../constants"
import Sheet from "./Sheet"
import { CvState, Pick, SECTIONS, defaults, load, save } from "./state"

const PX_PER_MM = 96 / 25.4
const PAGE_MM = 297
const FONT_MIN = 6.5
const FONT_MAX = 10

const Check = ({
	checked,
	onChange,
	children,
}: {
	checked: boolean
	onChange: (v: boolean) => void
	children: preact.ComponentChildren
}) => (
	<label className="check">
		<input
			type="checkbox"
			checked={checked}
			onChange={(e) => onChange(e.currentTarget.checked)}
		/>
		<span>{children}</span>
	</label>
)

const short = (text: string) =>
	text.length > 70 ? text.slice(0, 68).trimEnd() + "…" : text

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

const Builder = () => {
	const [s, setS] = useState<CvState>(load)
	const [overflow, setOverflow] = useState(0) // mm, negative = free space
	const sheet = useRef<HTMLDivElement>(null)
	const printOnly = new URLSearchParams(location.search).has("print")

	const measure = () => {
		const el = sheet.current
		const inner = el?.firstElementChild
		if (!el || !inner) return 0
		const pad = parseFloat(getComputedStyle(el).paddingTop) * 2
		const mm =
			(inner.getBoundingClientRect().height + pad) / PX_PER_MM - PAGE_MM
		;(window as unknown as { __cvOverflow: number }).__cvOverflow = mm
		return mm
	}

	useLayoutEffect(() => {
		setOverflow(measure())
		save(s)
	}, [s])

	useEffect(() => {
		// becomes the pdf title and the default file name in the print dialog
		document.title = "Alexander Karachevtsev — Frontend Developer CV"
		document.fonts.ready.then(() => {
			setOverflow(measure())
			;(window as unknown as { __cvReady: boolean }).__cvReady = true
		})
	}, [])

	/** Largest font size (in 0.25pt steps) at which everything fits on one page. */
	const autofit = () => {
		const el = sheet.current
		if (!el) return
		let best = FONT_MIN
		for (let f = FONT_MAX; f >= FONT_MIN; f -= 0.25) {
			el.style.setProperty("--cv-font", `${f}pt`)
			if (measure() <= 0) {
				best = f
				break
			}
		}
		el.style.removeProperty("--cv-font")
		setS({ ...s, font: best })
	}

	const fits = overflow <= 0.5
	const setExp = (i: number, p: Pick) =>
		setS({ ...s, exp: s.exp.map((x, k) => (k === i ? p : x)) })
	const setProj = (i: number, p: Pick) =>
		setS({ ...s, proj: s.proj.map((x, k) => (k === i ? p : x)) })

	return (
		<div className={printOnly ? "builder print-only" : "builder"}>
			<aside className="panel">
				<header>
					<h1>/cv builder</h1>
					<p>
						pick what goes on the page. the sheet must stay inside one a4 page.
					</p>
				</header>

				<p className={fits ? "meter" : "meter meter-bad"} role="status">
					{fits
						? `fits one page · ${Math.max(0, -overflow).toFixed(0)}mm free`
						: `overflows by ${overflow.toFixed(0)}mm`}
				</p>

				<fieldset>
					<legend>type</legend>
					<label className="range">
						<span>font {s.font.toFixed(2)}pt</span>
						<input
							type="range"
							min={FONT_MIN}
							max={FONT_MAX}
							step={0.25}
							value={s.font}
							onInput={(e) =>
								setS({ ...s, font: Number(e.currentTarget.value) })
							}
						/>
					</label>
					<button type="button" onClick={autofit}>
						fit to page
					</button>
				</fieldset>

				<fieldset>
					<legend>sections</legend>
					{SECTIONS.map((k) => (
						<Check
							key={k}
							checked={s.sections[k]}
							onChange={(v) =>
								setS({ ...s, sections: { ...s.sections, [k]: v } })
							}
						>
							{k}
						</Check>
					))}
				</fieldset>

				<PickList
					title="experience"
					items={experience.map((e) => ({
						name: e.organization,
						highlights: e.highlights ?? [],
					}))}
					picks={s.exp}
					set={setExp}
				/>
				<PickList
					title="projects"
					items={projects}
					picks={s.proj}
					set={setProj}
				/>

				<fieldset>
					<legend>skills</legend>
					{skills.map((g, i) => (
						<Check
							key={g.name}
							checked={s.skills[i]}
							onChange={(v) =>
								setS({
									...s,
									skills: s.skills.map((x, k) => (k === i ? v : x)),
								})
							}
						>
							{g.name}
						</Check>
					))}
				</fieldset>

				<div className="actions">
					<button type="button" onClick={() => window.print()}>
						save pdf ↓
					</button>
					<button type="button" onClick={() => setS(defaults())}>
						reset
					</button>
				</div>
				<p className="note">
					save pdf opens the print dialog: choose “save as pdf”, paper a4,
					margins none. <code>npm run cv</code> writes the same file from the
					default selection.
				</p>
			</aside>

			<main className="desk">
				<div
					ref={sheet}
					className="sheet"
					style={{ "--cv-font": `${s.font}pt` }}
				>
					<Sheet s={s} />
					{!printOnly && <div className="page-end" aria-hidden="true" />}
				</div>
			</main>
		</div>
	)
}

export default Builder
