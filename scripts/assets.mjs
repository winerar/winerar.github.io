// Renders the raster icons and the link preview from public/favicon.svg and the site data.
// Usage: npm run assets  (needs Playwright with Chromium, like npm run cv)
import { createRequire } from "node:module"
import { readFileSync, writeFileSync } from "node:fs"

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

const svg = readFileSync("public/favicon.svg", "utf8")
// raster icons have no colour scheme: white mark on a black tile, a little smaller than the svg
const tile = svg
	.replace(/<style>.*<\/style>/, '<path fill="#000" d="M0 0h32v32H0z"/>')
	.replace(
		'<path fill="none"',
		'<path transform="translate(3.2 3.2) scale(.8)" stroke="#fff" fill="none"',
	)
const font = readFileSync(
	"src/assets/fonts/jetbrains-mono-latin-wght-normal.woff2",
).toString("base64")

const browser = await chromium.launch()
const page = await browser.newPage()

async function png(size, html) {
	await page.setViewportSize({ width: size[0], height: size[1] })
	await page.setContent(html)
	await page.evaluate(() => document.fonts.ready)
	return page.screenshot({ type: "png" })
}
const icon = (n) =>
	png(
		[n, n],
		`<style>*{margin:0}svg{display:block;width:${n}px;height:${n}px}</style>${tile}`,
	)

// favicon.ico: 16, 32 and 48 px PNGs in one ICO container
const sizes = [16, 32, 48]
const images = await Promise.all(sizes.map(icon))
const header = Buffer.alloc(6 + 16 * sizes.length)
header.writeUInt16LE(1, 2)
header.writeUInt16LE(sizes.length, 4)
let offset = header.length
sizes.forEach((n, i) => {
	const e = 6 + 16 * i
	header.writeUInt8(n, e)
	header.writeUInt8(n, e + 1)
	header.writeUInt16LE(1, e + 4)
	header.writeUInt16LE(32, e + 6)
	header.writeUInt32LE(images[i].length, e + 8)
	header.writeUInt32LE(offset, e + 12)
	offset += images[i].length
})
writeFileSync("public/favicon.ico", Buffer.concat([header, ...images]))
writeFileSync("public/apple-touch-icon.png", await icon(180))

// og.png: the link preview, 1200×630, in the dark theme of the cube
const og = await png(
	[1200, 630],
	`<style>
@font-face{font-family:m;src:url(data:font/woff2;base64,${font}) format("woff2");font-weight:100 800}
*{margin:0;box-sizing:border-box}
body{width:1200px;height:630px;background:#000;color:#fff;font-family:m;padding:40px}
.f{height:100%;border:1px solid #fff;padding:64px 72px;display:flex;flex-direction:column;justify-content:space-between}
.e{font-size:24px;letter-spacing:.08em}
h1{font-size:104px;line-height:.95;letter-spacing:-.04em;font-weight:700}
.r{display:flex;justify-content:space-between;align-items:end;font-size:26px}
.r svg{width:72px;height:72px}
</style>
<div class="f"><p class="e">/frontend developer</p><h1>alexander<br>karachevtsev</h1>
<div class="r"><p>react · typescript · buenos aires<br>winerar.github.io</p>${tile}</div></div>`,
)
writeFileSync("public/og.png", og)
await browser.close()
console.log("public/favicon.ico, apple-touch-icon.png, og.png")
