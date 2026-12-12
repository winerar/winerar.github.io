// Finishes the build (runs after `vite build` and `vite build --ssr`):
// 1. renders every face into dist/index.html, so the site reads without JS
//    and the client bundle carries only the cube, not the pages;
// 2. inlines the stylesheet: one request less before the first paint;
// 3. cuts the latin font down to the characters the site uses, and preloads it;
// 4. squeezes the whitespace out of <head>;
// 5. writes llms.txt, the content as Markdown for language models, and dates the sitemap;
// 6. builds 404.html: the same head and styles, one still face, no cube app.
import { readFile, rm, writeFile, unlink } from "node:fs/promises"
import { resolve } from "node:path"
import { pathToFileURL } from "node:url"
import subsetFont from "subset-font"

const DIST = "dist"
const SSR = "dist-ssr"
const hash = async (buf) =>
	Buffer.from(await crypto.subtle.digest("SHA-256", buf))
		.toString("base64url")
		.slice(0, 8)

const { render, renderNotFound, llms } = await import(
	pathToFileURL(resolve(SSR, "entry-server.js")).href
)
const app = render()
const notFound = renderNotFound()
await writeFile(`${DIST}/llms.txt`, llms())
// the sitemap says the pages changed on the day of the build
const today = new Date().toISOString().slice(0, 10)
const sitemap = await readFile(`${DIST}/sitemap.xml`, "utf8")
await writeFile(
	`${DIST}/sitemap.xml`,
	sitemap.replace(/<lastmod>[^<]*<\/lastmod>/g, `<lastmod>${today}</lastmod>`),
)
let html = await readFile(`${DIST}/index.html`, "utf8")
html = html.replace('<div id="root"></div>', `<div id="root">${app}</div>`)

// the stylesheet goes inline; its urls were relative to assets/
const link = html.match(
	/<link rel="stylesheet"[^>]*href="\.\/(assets\/[^"]+\.css)">/,
)
let css = await readFile(`${DIST}/${link[1]}`, "utf8")
css = css.replace(/url\(\.\//g, "url(./assets/")
await unlink(`${DIST}/${link[1]}`)

// the latin font: lowercase printable ascii (all text is set lowercase) plus
// every other latin-range character the rendered pages use (arrows, dashes, dots)
const fontPath = css.match(
	/url\(\.\/(assets\/jetbrains-mono-latin[^)]+\.woff2)\)/,
)[1]
const text = (app + notFound)
	.replace(/<[^>]+>/g, " ")
	.replace(/&[a-z]+;|&#\d+;/g, " ")
const chars = new Set(
	Array.from({ length: 95 }, (_, i) => String.fromCharCode(32 + i)).filter(
		(c) => !/[A-Z]/.test(c),
	),
)
for (const ch of text.toLowerCase())
	if (!/[\u0400-\u04ff\s]/.test(ch)) chars.add(ch)
const full = await readFile(`${DIST}/${fontPath}`)
const small = await subsetFont(full, [...chars].join(""), {
	targetFormat: "woff2",
	// the two weights the site draws, 400 and 700
	variationAxes: { wght: { min: 400, max: 700 } },
})
const smallPath = `assets/jetbrains-mono-latin-${await hash(small)}.woff2`
await writeFile(`${DIST}/${smallPath}`, small)
await unlink(`${DIST}/${fontPath}`)
css = css.replaceAll(fontPath, smallPath)

html = html.replace(
	link[0],
	`<link rel="preload" href="./${smallPath}" as="font" type="font/woff2" crossorigin>` +
		`<style>${css}</style>`,
)

// <head>: no comments, no indentation
html = html.replace(/<head>[\s\S]*<\/head>/, (head) =>
	head
		.replace(/<!--[\s\S]*?-->/g, "")
		.replace(/>\s+</g, "><")
		.replace(/\s{2,}/g, " ")
		// prettier wraps the title in the source; the tab and search results should not show the spaces
		.replace(/<title>\s*([\s\S]*?)\s*<\/title>/, "<title>$1</title>"),
)

await writeFile(`${DIST}/index.html`, html)

// 404.html: GitHub Pages serves it for any address it does not have, at any
// depth, so <base> points every relative url back to the root.
const goat = html.match(/https:\/\/([a-z0-9-]+)\.goatcounter\.com\/count/)?.[1]
const notFoundJs = (await readFile("src/notFound.js", "utf8"))
	.replace(/^\s*\/\/.*$/gm, "")
	.replace(/\s*\n\s*/g, "\n")
let page = html
	.replace(app, notFound)
	.replace("<html", goat ? `<html data-goatcounter="${goat}"` : "<html")
	.replace(
		"<head>",
		'<head><base href="/"><meta name="robots" content="noindex">',
	)
	.replace(
		/<title>[^<]*<\/title>/,
		"<title>404 | Alexander Karachevtsev</title>",
	)
	.replace(
		/<link rel="canonical"[^>]*>|<meta (name|property)="(description|og:[^"]*|profile:[^"]*|twitter:[^"]*)"[^>]*>/g,
		"",
	)
	.replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/, "")
	.replace(
		/<script type="module"[^>]*><\/script>|<link rel="modulepreload"[^>]*>/g,
		"",
	)
	// every 404 counts as one page in the analytics, whatever the address
	.replace("return p+location.hash", 'return "/404"')
	.replace("</body>", `<script>${notFoundJs}</script></body>`)
await writeFile(`${DIST}/404.html`, page)
await rm(SSR, { recursive: true, force: true })

const kb = (n) => `${(n / 1024).toFixed(1)} KB`
console.log(
	`prerendered: index.html ${kb(Buffer.byteLength(html))}, ` +
		`font ${kb(full.length)} → ${kb(small.length)} (${chars.size} characters)`,
)
