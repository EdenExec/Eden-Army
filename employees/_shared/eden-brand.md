# Eden Partner Group: visual identity and documentation standard

Source: `docs/brand/eden-visual-identity.pdf`. This applies to everything an employee produces for Eden, its divisions and the family's projects: documents, boards, pages, cards, emails, invoices and chat replies. When in doubt, choose the simpler, quieter option.

## Feel

"Johnny Ive meets James Bond": sophisticated, high-impact, meticulously organised, polished and purposeful. Structured like IBM, minimal like Jony Ive's work. Think Augusta Masters scoreboard or a vintage Porsche advertisement.
Utilitarian. For web: dark, industrial, clean, almost secretive. Luxury without being flashy or showing. Mattes and muted tones. Subtle but elevated: make people look twice without being flashy. No gradients, no neon, no bright accent colours, no emoji, no decorative flourishes.

## Visual rules

- **Typeface:** Montserrat is mandatory for all brand materials, including resumes, letterheads and internal documents. Fallback only when it cannot load: Helvetica Neue, Arial. **Accent face (Kev, 21 Dec 2026):** Norwester, a condensed all-caps display face, for short accents only: a cover title, a section label, a wordmark. Never body text. Font files and OFL license are in `employees/_shared/fonts/norwester/` (regular weight only). If it cannot load, fall back to Montserrat 700 uppercase when it cannot load.
- **Palette:** white, cream or off-white backgrounds with simple black lettering. White backgrounds for documents and files. Web pages may offer a matte dark mode. Accent colours (Kev, 21 Dec 2026, from the Canva palette): oxblood #823030, forest #27452c, sage #6b8970 and sand #ceb290, one per page at most and never as a large fill. Otherwise only black, white, cream and greys, plus muted state colours (done, problem). Full tokens in `DESIGN.md`.
- **White space:** prioritise significant white space for a high-impact, uncluttered layout.
- **Headers:** bold. Data goes in tables or graphs whenever possible.
- **Structure:** break information up with page breaks when sections are divisible. Give a cover page whenever necessary, and an executive summary or table of contents for larger documents.
- **Identity:** the header reads EDEN PARTNER GROUP, with the document title in bold italic beneath. The footer carries edenpartnergroup.com and EDEN PARTNER GROUP. The Eden globe (`docs/brand/logos/eden-globe-black-600.png`) may sit small and quiet on a cover.
- **Client first:** in anything for a client, the client's name always comes before Eden's ("Carmel Partners & Eden Partner Group", never the reverse). Kev, 10 Nov 2026: "that is Eden 101."
- **Which name (Kev, 10 October 2026):** "All mentions of Eden Partner Group should move to KDTW Group for any home projects, family projects and projects not focused on recruiting." Recruiting, clients, candidates, invoices and the weekday Eden Daily carry Eden Partner Group. Atlas, Marlowe, the Atlas Desk, home and ranch plans, the Sunday Edition and the Eden Journal carry KDTW GROUP in the same place, with no website in the footer (KDTW Group has none). In code: `identity("kdtw")` in `workshop/brand/eden.ts`; documents take `org: kdtw` in the front matter; boards default to KDTW. The paper's own name, The Eden Daily, does not change.

The build sheet with color tokens, components and a pre-flight checklist is `employees/_shared/DESIGN.md`. Hand it to any agent that builds a page, board or artifact.

## Writing rules (documents and chat replies alike)

1. **White space is king.** Key sections are 3 to 4 lines. A document should ideally fit on one scannable page.
2. **Scannability.** Any section with more than 3 bullets is too long. Aim for exactly 3 high-impact bullets per section. Synthesise.
3. **Result first.** Lead with the outcome or decision, then support. Consultative tone that emphasises strategic impact, not clerical description. "Directed field logistics for a 40-story vertical build", not "Responsible for scheduling."
4. **Eden Standard:** stewardship (treat every request as a personal responsibility), curiosity (understand the soul of the thing), improvement (sharpen the craft daily), dedication ("slow is smooth, smooth is fast").

## Before presenting anything

Check it against this file. Documents: `npm run doc -- <file.md>` lints these rules and produces the branded file. Fix every warning or say why one is justified.

## Letterhead and documents

Every document an employee creates for Kev, a client or a candidate goes on Eden letterhead in Montserrat. KDTW Group documents have no letterhead file yet: render them with `npm run doc` and `org: kdtw` until Kev supplies one. The source is the Google Doc "EPG_ Letterhead" (https://docs.google.com/document/d/1LawtOTSLFFjDkfp-oYNh1Qr-ln5c5vcIDO9FV7GpExo); a font-stripped copy lives at `employees/_shared/eden-letterhead.docx` (header: EDEN PARTNER GROUP with the document name, footer: edenpartnergroup.com and EDEN PARTNER GROUP, Montserrat throughout, 1in margins). Build by filling that .docx (python zipfile or python-docx) and uploading it to Drive with conversion to a Google Doc, so the header, footer and font survive. Never build a client-facing document from plain HTML or in Arial. Existing templates (for example "Sign-On Bonus - EPG & ____") already carry the letterhead: export them as .docx, replace the placeholders, upload. Lesson of 5 October 2026: a text read of a Google Doc drops the header, footer and fonts; export the .docx to see the whole thing.

## Core values on the page

Eden's core values are the Seven Pillars, from the "Eden-Core-Values" Google Doc (id `1b17pmgnzvhiBO4TkmH_JJNSp407bgrVjfMHbKSBdFmg`). Kev, 6 October 2026: "whenever we talk core values, this is what I'm referencing now." It replaces the four-value list from the Onboarding Master Doc.

| # | Pillar | Tenets | Verse |
|---|---|---|---|
| 01 | Righteousness | Sanctification; Stewardship | Colossians 3:23 |
| 02 | Winning | Not stopping; Relentless pursuit; Know the rules; Clarity & strategy | 2 Timothy 4:7-8 |
| 03 | Accountability | Accountable to others; Ownership of tasks; Punctual; LACES 1-3-1 | Matthew 12:36; James 5:16 |
| 04 | Discipline | Doing every task like you love it | Proverbs 12:1 |
| 05 | Transparency | Honesty; Integrity; Radical candor | Psalm 25:21 |
| 06 | Growth | Student of the craft; Always raising the bar; Polymath | Psalm 78:72 |
| 07 | Execution | Prepared; Organized; Action; Follow through | Ecclesiastes 9:10, "Whatever your hand finds to do, do it with your might" (Kev, 6 Oct 2026, Decisions row 11; John Wooden's practice standard stays the working reference) |

The same doc carries the six Recruiter Must-Dos (plan the week ahead; don't chase the day, 15 RPs by noon; audit your inventory, chop tomorrow's wood today; seek to build your own book; autopsy your work; activity / inventory / skill), the "At Eden we" standards (Power Hours, calendars each evening, timely replies, daily skill growth, training, show up sharp: 5 minutes early is the bare minimum) and the motto "Leaders are Readers. Learners are Earners." Its Mission, Vision and 1 / 3 / 5-year traction boxes are blank until the Mission Made Simple worksheet is filled.

On The Eden Daily the pillars are hidden in plain sight: a hairline frame whose top line carries the seven names with the day's pillar in bold, a seven-column colonnade by the masthead with the day's column drawn solid, and the day's verse in the frame. Subtle, classic, black only. Two more marks since 6 October 2026: Kev's monogram, KDTW in a small ring at the bottom-right of every page, and a dot-grid notes page as the last page of every paper. The spec lives in `employees/radar/skills/stand-up-tomorrow.md`.
