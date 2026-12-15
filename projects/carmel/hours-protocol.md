# Carmel hours: one ledger, two loggers

Kev, 15 Dec 2026: "Make sure you and Tally are coordinating not to double up hours and check back and forth to ensure all is being logged accordingly."

Carmel's Partner and Tally both write to the Carmel Tracker `hours` collection. Both follow this protocol every time.

## Sources of hours

1. **The Stream Deck timer file**: `carmel-hours.csv` in Kev's Carmel Sandbox folder (columns `date,start,end,hours,rate,amount`). One row per timed block.
2. **Kev's own words**: he gives a number in chat ("2.08 hours"). That number is often the timer total read off the Stream Deck, so it can be the same time as a timer row.
3. **Michael's time log**: Michael's lines are always `person: "michael"`, kept separate from Kev's.

## Before writing any line

1. Query `hours` for that `date` and `person`.
2. Read the timer file rows for that date (on Kev's Mac, when attached).
3. Match the new hours against both:
   - An existing line already covers it: do not add. Update that line if the note needs more detail.
   - A timer row matches the number Kev gave, within 0.02 h: it is the same time. Log one line and name the timer row in `source`.
   - Kev replaces a timer row (he forgot to start or stop it): log his number and say in `source` which timer row it replaces, so nobody adds the row later.
   - No match: log it, and say in `source` that there was no timer row when checked.
4. Hours are exact, never rounded (Kev, 14 Dec 2026).

## Every line carries

- `created_by`: `carmel-partner` or `tally`.
- `source`: who said it, when, and the timer row it matches or replaces (date and start to end), or "no timer row when checked".
- One `date`, one `person`, and the `week` (Sunday start).

## The cross-check (Tally, each Monday, before the invoice week closes)

For each day in the week, set the included hours next to the timer rows:

- A timer row with no line: missing. Ask Kev what the work was, then log it.
- A line with no timer row and no "not timed" note: confirm with Kev.
- Two lines for the same time: mark the later one `excluded` with "Duplicate of <id>" in the note. Never delete it.
- Report the result to Kev and to Carmel's Partner in one short note: days checked, lines added, lines excluded, open questions.

Carmel's Partner runs the same check for any day it logs, before writing.
