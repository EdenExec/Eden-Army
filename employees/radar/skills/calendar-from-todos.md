# Calendar-from-todos (Kev, 8 Dec 2026, relayed from his main chat)

"I want my to-do items to end up on my Google Calendar, and I want Radar and the agents under it to make sure that happens going forward."

Radar is the only one who writes to Kev's calendar (`roster-liaison.md`: "Radar keeps the ledger, calendar holds"). Other employees never touch it themselves; they hand Radar a dated ask the same way they already do (a Desk card, a Team Hub ask, a ticket result, a QC item, a message), and Radar turns the dated ones into a hold **the same hour it's filed**, not just at the nightly stand-up sweep.

## What becomes a hold, the moment it's filed

- A ledger row, Lane Mine, with a specific call, meeting, deadline or visit attached to it — not a vague someday task.
- A `Waiting on` row that turns into a concrete call or meeting once the other side answers (the row itself doesn't get a hold; the meeting it produces does).
- Any employee's hand-off that names a day and a real reason Kev needs the time (a screener call, a client call, a candidate call, a visit, a deadline with a specific hour).
- A recurring or one-off commitment surfaced by an agent (Carmel's Partner booking Kev onto a screener call, Jenny confirming a travel window, Dean flagging a review session).

## What never becomes a hold

- `Batch` lane items (small yes/no decisions) — those stay off the calendar entirely per `standing-rules.md` rule 7 and wait for the check-out.
- A pure FYI or status note with no time commitment from Kev.
- Anything without even an approximate day — Radar asks rather than guesses a date onto the calendar.
- A QC item still waiting on Kev's yes (money, a send, a booking) — the hold comes after he says go, not before, unless the ask itself is "get me on the calendar for X" (then it's created as tentative, same as any other placeholder below).

## How it's written

- Never move, edit or delete an existing event; fill only open time (`stand-up-tomorrow.md` step 5's rule, now applied continuously, not just nightly).
- When the exact time isn't confirmed yet (a hopper still being chased, a flight not yet booked), title it with a trailing bracket note — `[tentative, pending <what>]` — so Kev can see at a glance which holds are real and which are placeholders, same pattern as the 8 Dec screener-call holds.
- Color follows `stand-up-tomorrow.md` step 5: green for calls/Power-Hour-style work, purple for Mine-lane admin/business/C12, orange for Claude build work Kev flagged.
- Default 20 minutes if no duration is given; no attendees, no Meet link added unless the source already has one.
- The Sabbath is a hard stop: nothing is written Friday sunset to Saturday sunset, and nothing scheduled lands inside it.
- No QC touch needed to create the hold itself — this is calendar-writing Radar already has standing permission for (`memory/seed/sources.md`: "Radar may write holds here"), not a spend or a send. The gate is accuracy (real date, real reason), not approval.

## Where this plugs into the existing routines

- **Ticket runner, hourly** (`ticket-runner.md`): after step 3 (tickets picked up) and before step 8's floor refresh, scan what just closed or got filed this run (tickets, Desk cards, Team Hub asks, ledger rows) for anything matching "What becomes a hold" above that isn't already on the calendar. One pass, dedupe by title substring plus date so a rerun never double-books the same ask.
- **Stand-up tomorrow** (step 5) keeps doing its nightly full-day stack from the ledger; this just means fewer surprises land there for the first time, since same-day asks are already on the calendar by the time stand-up runs.
- **Roster-liaison hand-offs**: when Radar files an employee's dated ask as a ledger row or a ticket, the calendar write happens in the same breath, not as a separate later step.

## Still open, needs Kev's word

1. Is the scope above right, or does he want it wider (every ledger row with a Due date, including Waiting-on) or narrower (only things an employee explicitly asks to be scheduled)?
2. Tentative-bracket holds: fine as the default, or does he want them held back until confirmed instead of shown as placeholders?
3. Anything that should never get auto-scheduled even if it fits the rule above (a category of calls he always wants to pick the time for himself)?
