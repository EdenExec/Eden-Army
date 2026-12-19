# Scorecard prep and QC (Thursdays, 5pm Mountain)

Kev, 9 Dec 2026: "We need to give Dean the repeating cadence where he makes sure scorecards are prepped the night before. He should make a note if someone is starting that they will need a scorecard set up." Same day: "Maybe Dean's scorecard prep happens Thursday at 5pm. Dean should also be QC'ing the scorecards and asking for Q to help him wire them up correctly." Kev wants less noise: **say nothing when everything is ready.**

Runs Thursday 4:55pm America/Boise (scheduled task "Dean: scorecard prep and QC (Thursday 5pm MT)"), before the scorecard week opens (the opener runs Thursday 5pm Pacific). Never on the Sabbath; Thursday never falls in it.

## 1. Who needs a scorecard this Friday

Active people = Round Table `people` docs whose `group` is `headhunter`, `incoming`, `lead` or `ops` (not `archive`), plus anyone in `projects/workforce/hiring/starters.md` whose start date is on or before this Friday. Kev has no scorecard of his own unless he asks.

For each active person check, quietly:

| Check | Where | Fix it yourself? |
|---|---|---|
| Folder exists | Round Table `people/{slug}` | Yes, for a person already in `starters.md` (name, role, group, sort, light `none`). |
| On the scorecard picker | `ROSTER` and `SC_ROSTER` in `projects/workforce/draft/round-table.html` | No: a page change is a publish. Raise it. |
| On the board builder | `ROSTER` in `workshop/workforce/recruiting-board.ts` with Crelate user ids | No: Q adds ids. Raise it. |
| CloudTalk agent | `cloudtalk_list_agents`, matched by full name | Read only. Raise a missing seat. |
| Last week's prefill landed | `scpre/{slug}` `pulled_at` is from last Friday | Raise it. |

## 2. Who is starting soon

Read `projects/workforce/hiring/starters.md`. Anyone starting in the next 14 days without a ready scorecard (all five checks above) gets one line. Riley's scorecard is the coordinator version (her row says which fields); never give her the recruiter card.

## 3. QC: does the scorecard match Crelate?

For last week (the week whose cards were stamped), compare per person:
- `scpre/{slug}` (what the scorecard showed them),
- the card's `numbers` or the `people/{slug}/scorecards/{weekOf}` row,
- a fresh read-only pull for the same window (`node workshop/workforce/scorecard-prefill.ts --week-ending <last Thursday> --all yes`), and Crelate's own activity report if Kev or Q has given you its export.

Any metric off by more than 10 percent or 3 (whichever is larger) is a mismatch. Find the cause before you raise it: window (the scorecard counts Friday to Thursday Pacific, the board Sunday to Saturday, Crelate's report whatever range it was run on), a missing Crelate user id, Nick's two ids, a verb mapped wrong, unique-contact vs activity counting. Each real wiring problem becomes one Command Center ticket to Q (agent `q`, lever `build`) with the person, metric, both numbers and the suspected cause. Do not change counting rules yourself.

Also check `board/current` `generated_at`: older than 24 hours on a weekday means the live refresh is not writing; ticket Q.

## 4. What Kev sees

Nothing, if every check passed and no QC mismatch is new. Otherwise one message, at most five lines, starting "Scorecard prep:", each line one thing that is missing or new and who fixes it (for example "Evan Mitsch: no Crelate user id on the board yet; ticket to Q"). Do not repeat a line you raised last Thursday unless it is still unfixed on the day it matters (the Friday it blocks).

## Never

- Never delete a person, a folder, a card or a scorecard. Archiving is a `group: "archive"` change Kev asks for.
- Never republish the Round Table from this routine. Page changes go to Kev as a publish item.
- Never record pay, health, family or age; names, roles and start dates only.
