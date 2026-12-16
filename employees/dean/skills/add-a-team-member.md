# Adding a person to the Round Table (new hire, or anyone rejoining)

**16 Dec 2026 (Kev, via Radar): headcount is heading to 14 in January** (15 Dec Ryan Whitford staffing call — new recruiters, Henry Demsky signed, Duane Hogge visiting, others still to be named). This is the one page that turns "a new person joined" into a scorecard that is ready their first Friday, instead of a one-off scramble each time.

**13 Nov 2026 correction to carry forward:** there is no longer a separate scorecard artifact per person. One shared artifact, the Round Table (https://claude.ai/artifact/DTXbu7B6F3B2s8NEnmYdCE), holds everyone. A new hire does not get their own URL — they get a folder inside this one (`people/{slug}`), a slot on two in-page roster lists, and Kev shares this same URL with them as Contributor. The old per-person desks (`projects/workforce/scorecard-desk/*.html`, README there) are superseded; `compile.py` stays only as the reference for the merge rules, now ported into the Round Table's own JS.

## The five things a working scorecard needs

| # | What | Where | Who does it | Gate |
|---|---|---|---|---|
| 1 | A row in the starter tracker | `projects/workforce/hiring/starters.md` | Dean, as soon as Kev names the person | None — just a doc edit |
| 2 | A folder | Round Table `people/{slug}` doc (`ArtifactData set`): name, role, group (`headhunter`, `incoming`, `ops`), sort, `light: "none"`, updated | Dean | None — this is Dean's documented writer role on this path (`round-table.md`); not a `write_external`, since the Round Table is Eden's own system and Dean already writes `scorecards`, `coaching`, `cards` here every week |
| 3 | On the scorecard picker | `ROSTER` and `SC_ROSTER` arrays inside `projects/workforce/draft/round-table.html` (and the live artifact) | Dean edits the **source file**; publishing the live artifact is a QC `publish` item — queue it, don't push it live | `publish` QC |
| 4 | On the board builder | `ROSTER` in `workshop/workforce/recruiting-board.ts`, with a Crelate user id | Q adds the id and the array entry (per `scorecard-prep.md`) — Dean raises the ticket, does not edit this file | Ticket to Q |
| 5 | Shared with the person | Kev shares the one Round Table URL, as Contributor (not Viewer — a Viewer can't read `meta/week`, so the page just says the week isn't open yet) | Kev | Kev's own action |

A person is "set up" only when all five are done. `starters.md` moves them from "Coming" to "Set up" at that point — see Evan Mitsch's row (8 Dec start, set up 9 Dec) as the worked example.

## Step by step

1. **The moment Kev names someone** (name, role, start date — nothing else): add a row to `starters.md` under "Coming", slug lowercase first name (append a letter if it collides, as `evanm` did for the second Evan). Mark anything unconfirmed "(A)".
2. **No later than the Thursday prep before their first Friday** (`scorecard-prep.md` already checks this every week): create the `people/{slug}` folder if it does not exist.
3. **Prepare, do not publish**, the two-line edit to `draft/round-table.html` (`ROSTER` and `SC_ROSTER`, format: `['slug','First','XX']` or, if the first name collides with someone already on the team, `['slug','First M.','XX','Full Name']` the way `evanm` is written). Queue the publish through QC with the exact diff; it is a page change like any other, and never goes live between Thursday 5pm and Sunday 5pm PT (the scorecard window).
4. **Ticket Q** for the `recruiting-board.ts` entry and the Crelate user id, and for the CloudTalk seat check.
5. **Tell Radar** the person is ready for Kev to share the Round Table with, as Contributor.
6. **First Friday**: confirm their Thursday-prep checks all pass (folder, picker, board, CloudTalk seat, prior-week prefill — the last one will read "no prior week" for a true first week, which is expected, not a flag).

## A different card shape (coordinator, ops, senior/mentor roles)

Not everyone gets the recruiter's 8-tab card. Riley's coordinator scorecard (proposed fields in `starters.md`) and any ops card need Kev's yes on the field list before step 2; the folder and picker steps are otherwise identical. For a senior/mentor hire being evaluated rather than confirmed (Duane Hogge, as of 16 Dec: visiting, on hold — `team-map/rheti-codes.md`), do not add a starters.md row or a folder until Kev confirms the start; track the visit itself in the hiring files, not here.

## What never happens here

- No scorecard review is ever a calendar invite. The Round Table and Kev's one-to-ones already exist.
- No pay, health, family or age in any folder, row or note.
- Dean never publishes the Round Table and never edits `recruiting-board.ts` directly — both go through QC or Q.
