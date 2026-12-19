# Eden training library

> Built on Next Level Exchange training by Greg Doersching, adapted for Eden Partner Group: Eden's language, examples and standards; his frameworks.

Kev uploaded our NLE learning library to Drive on 18 Dec 2026 and asked that the material be:
- credited to Greg
- rewritten in Eden's vision, language and plans
- turned into something the team can train on together

This folder is that rewrite. The **Eden Training Academy** page (`../academy/`) is how the team uses it.

## What's here

| Track | Lessons | Level | Folder |
|---|---|---|---|
| Foundation | 20 modules: market, planning, marketing calls, objections, search assignments, fees, contracts, recruiting calls, data sheets, matching, interviews, debriefs, pre-closing, references, offer to day 90, tips, the law | 2 to 4 | `foundation/` (plus `00-program-overview.md` and `workbook.md`) |
| Enhanced recruiter | 9: perfect recruiting calls, attracting candidates, time management, the complete profile, first and final interviews, the Big 3, sourcing, the psychology of closing | 2 to 3 | `enhanced/` |
| Marketing and BD | 7: MPC marketing, farming Crelate, discovery, search logic and fees, sequences, the Talent Vault, database revitalisation (plus `tools.md`) | 4 to 5 | `bd/` |
| Leadership: building your empire | 6: the pieces of a desk, hiring, research, cornerstone clients and lead gen, a productive team, keeping the team | 4 to 5 | `leadership/` |

**Each lesson has:**
- the teaching
- Greg's frameworks, named as his
- scripts in Eden's voice
- "the Eden take"
- pitfalls
- a desk drill
- 7 or 8 quiz questions
- 10 to 14 flashcards
- a role-play (Claude plays the client, candidate or pod member)
- trainer notes and flags

**The workbook** has 132 practice exercises across Foundation modules 1 to 19, each with a model answer and a rubric.

## How it was made

1. Every NLE facilitator guide, participant guide, handout and the workbook was read in full.
2. Each lesson was rewritten against `EDEN-STYLE.md`: Eden's words, the Seven Pillars, the six Must-Dos, the levels and our ethics lines.
3. Each lesson is stored two ways:
   - Markdown in the track folder, to read and print
   - JSON in `data/`, the shape in `SCHEMA.md`, which the Academy page reads
4. `../academy/build.py` rebuilds the page's data from `data/`.

## Before it's taught as Eden standard

`DECISIONS.md` lists what Docket, counsel, Kev and Nick need to confirm. The main items:
- the law module
- salary history
- fees and the guarantee
- references
- call recording
- the six new arc chapters

Until then, the lessons teach the safe version and say so in a "Trainer check" box.

## Earlier work this replaces

`../tru-library/` was written from Bridger's notes on 18 Dec, before the NLE files were uploaded. It stays as a record. Where they differ, this library wins.
