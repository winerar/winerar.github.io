// Prints the CV builder's default selection to a one-page A4 PDF.
// Usage: npm run cv  (needs Playwright with Chromium: npm i -D playwright && npx playwright install chromium)
import { createRequire } from "node:module"
import { writeFileSync } from "node:fs"
import { PDFDocument } from "pdf-lib"
import { createServer } from "vite"

const OUT = "public/Alexander-Karachevtsev-Frontend-Developer-CV.pdf"

const require = createRequire(import.meta.url)
let chromium
try {
	;({ chromium } = require("playwright"))
} catch {
	console.error(
		"playwright is not installed: npm i -D playwright && npx playwright install chromium",
	)
	process.exit(1)
}

const server = await createServer({ server: { port: 0 }, logLevel: "error" })
await server.listen()
const { port } = server.httpServer.address()
const browser = await chromium.launch()
try {
	const page = await browser.newPage()
	await page.goto(`http://localhost:${port}/cv.html?print`)
	await page.waitForFunction(() => window.__cvReady === true)
	const overflowMm = await page.evaluate(() => window.__cvOverflow)
	if (overflowMm > 0.5) {
		throw new Error(
			`the cv overflows one page by ${overflowMm.toFixed(1)}mm: trim the defaults in src/cv/state.ts`,
		)
	}
	const pdf = await page.pdf({ preferCSSPageSize: true, printBackground: true })
	const pages = (pdf.toString("latin1").match(/\/Type\s*\/Page(?!s)/g) ?? [])
		.length
	if (pages !== 1) throw new Error(`expected 1 page, got ${pages}`)
	// Chromium sets only the title; the rest of the metadata is for search and file managers
	const doc = await PDFDocument.load(pdf)
	doc.setAuthor("Alexander Karachevtsev")
	doc.setSubject("Frontend Developer CV: React, TypeScript")
	doc.setKeywords(["frontend", "React", "TypeScript", "CV"])
	doc.setCreator("winerar.github.io")
	writeFileSync(OUT, await doc.save())
	console.log(
		`${OUT}: 1 page, ${(pdf.length / 1024).toFixed(0)} KB, ${(-overflowMm).toFixed(0)}mm free`,
	)
} finally {
	await browser.close()
	await server.close()
}
