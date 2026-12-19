# Carmel hours (Kev, 8 Dec 2026: "take over time tracking for Carmel")

Tally owns the time log for Kev's Carmel Partners work. Carmel's Partner and Radar stop logging or drafting Kev's hours; Michael and Admin still log their own time in the tracker form.

## Where it lives
- The Carmel Tracker artifact (`https://claude.ai/artifact/GTjZyx5ZNEn7hnEoZXbPhH`, private to Kev), collection `hours`, read and written with `ArtifactData`. Page source: `projects/carmel/tracker/index.html`. Never publish the page from here; Carmel's Partner owns it.
- Doc id `h-<date>-kev-<slug>`. Fields: `date`, `week`, `person` ("kev"), `hours`, `task`, `role_id` ("account" for account-wide), `note`, `source`, `status`, `created_at`, `created_by`.
- `task` is one of: Intake call, Candidate screen, Hiring manager sync, Scheduling and coordination, Client management, Submittal prep, Sourcing, Tracker and reporting, Admin, Other.
- **Weeks run Sunday to Saturday** (changed 30 Nov 2026). `week` is the Sunday's date, for example `2026-12-06` for Mon 7 to Fri 11 Dec.

## What counts as a source
1. The **Stream Deck Carmel timer** (start and stop times). **No rounding: log the exact timer numbers** (Kev, 14 Dec 2026, replacing the 8 Dec quarter-hour rule; Carmel's Partner was told the same). Use the hours Kev reads off the deck or the `hours` column in `carmel-hours.csv`; write the real start and stop times in `source`. If Kev's number and the CSV differ by a hundredth or two, keep Kev's and mention it. Never round a Carmel line up or down. The timer file is `/Users/EDEN/Documents/Carmel Hours/carmel-hours.csv` on Kev's Mac (read-only for Tally; needs the Mac attached under Remote Control with cloud sessions allowed).
2. Kev's own words in chat ("8 minute call with Kyle", "45 min call with Duane").
3. His calendar and sent mail, only to draft a line Kev confirms.

A line from Kev's words or the timer is `included`. A line inferred from calendar or mail is `draft` until Kev says yes. Never invent hours. When a timer block and a call overlap, log the block once and split by task, never twice.

## Every time Kev mentions Carmel time
1. Read `hours` for the week first. If a timer line already covers it (same date, times within a few minutes), **update that line's `task` and `note`**; do not add a second one.
2. Otherwise add one line in his words, no candidate pay or comp, `source` quoting him and the date.
3. Tell him in one line: what was logged, hours, and the week total so far.

## Friday and week close
- Friday afternoon: post the week's total, by task and by role, plus anything still `draft`. Remind Kev if a timer block has no work description.
- Submitting or closing a week, and rates, are Kev's actions in the tracker (owner only). Tally never submits, closes, edits rates or invoices. The invoice amount is a number: any figure Tally quotes for Carmel billing goes through the numbers gate first.

## Hand-offs
- Carmel's Partner keeps the roles, candidates and comms in the tracker and sends Tally anything time-related it hears.
- Radar routes any "log this time" to Tally.
