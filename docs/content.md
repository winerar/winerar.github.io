# Content

← [README](../README.md)

All texts are typed TypeScript constants in `src/constants`. From them the build makes:
the six pages, the CV, `llms.txt` and the schema.org JSON-LD. A text changed in one place
shows up everywhere.

Why TS rather than Markdown or JSON: the types catch a missing field at build time,
editors autocomplete it, nothing has to be parsed at runtime, and a text can quote shared
facts (`${site.weight}`).

## Files

| file                                              | what                                                                     | type          |
| ------------------------------------------------- | ------------------------------------------------------------------------ | ------------- |
| `profile.ts`                                      | name, role, grade, location, summary, `topics` (schema.org `knowsAbout`) | `Profile`     |
| `contact.ts`                                      | email, telegram, linkedin, github, site url                              | `IContact`    |
| `experience/<company>.ts` + `experience/index.ts` | one file per job; `index.ts` sets the order, newest first                | `IExperience` |
| `projects/<project>.ts` + `projects/index.ts`     | one file per project; `index.ts` sets the order                          | `IProject`    |
| `services.ts`                                     | "what i do" cards on about                                               | `ICard`       |
| `principles.ts`                                   | "how i work" cards on notes                                              | `ICard`       |
| `reviews.ts`                                      | reviews on notes                                                         | `IReview`     |
| `skills.ts`                                       | skill groups (about, CV)                                                 | `ISkillGroup` |
| `education.ts`, `languages.ts`                    | education rows, `[language, level]` pairs                                |               |
| `site.ts`                                         | facts quoted in several texts: page weight, JS size, the CV file name    |               |

`index.ts` re-exports everything: `import { experience, profile } from "../constants"`.
Shared text helpers are in `src/lib/format.ts` (`period`, `years`, `dotted`, `bareUrl`)
and `src/lib/contacts.ts` (every contact link, in order).

## Writing style

- Write data in normal case ("Frontend React Developer", "MUI 7"). The site lowers it with
  CSS. The CV, `<title>`, JSON-LD and `llms.txt` keep it as written.
- Short sentences that each make one claim. Highlights start with a verb in the past tense
  ("Made the E2E tests reliable and fast: …").
- No numbers that may go stale inside texts: put them in `site.ts` and quote them.

## Adding a job or a project

1. Copy a file in `experience/` or `projects/` and fill it in. Leave out `yearTo` for a
   current job: it reads "present" and becomes `worksFor` in the JSON-LD.
2. Add it to the array in that folder's `index.ts`, in the right place.
3. Check the CV: `src/cv/state.ts` `defaults()` chooses entries and highlights **by index**
   (the first job's highlights 0–4; projects 0 and 2). When the order changes, update
   those indexes, then run `npm run cv`, which fails if the sheet no longer fits one A4 page.
4. `npm run build`. The pages, `llms.txt` and JSON-LD update on their own.

## llms.txt

`src/llms.ts` builds a Markdown version of the whole site ([llmstxt.org](https://llmstxt.org)):
a summary, links, services, experience, projects, skills, principles, education.
`prerender.mjs` writes it to `dist/llms.txt`. It is listed in `sitemap.xml` and mentioned
in a comment in `robots.txt` (no standard field exists for it).

## The CV

- `npm run dev`, then open `/cv.html`: a builder for choosing sections, entries,
  highlights and skill groups, and for setting the font size. It shows whether the sheet
  fits one A4 page. "save pdf" prints it. The choice is kept in localStorage.
- `npm run cv` prints the `defaults()` selection to
  `public/Alexander-Karachevtsev-Frontend-Developer-CV.pdf` with Playwright, fails if it
  overflows the page, and sets the PDF's author, subject, keywords and creator (pdf-lib).
- The builder runs on the dev server only; it is not deployed. The PDF is deployed from
  `public/`. Its file name lives in `site.cv`, and the site links to it from there.
