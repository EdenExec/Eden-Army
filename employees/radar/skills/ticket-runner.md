# Ticket runner (every 2 hours at :43, 6am to 10pm Pacific, Sunday to Friday)
Cut from hourly on 9 Dec 2026 (Kev, usage audit employees/q/reports/2026-12-09-usage-audit.md: 82% of hourly runs closed nothing).

Kev, 22 October 2026: "I want those agents running autonomously. They need to be working tickets as they are coming in. It should be a fail if tickets sit open. You and I solely focus on moving things forward. We can't let projects stall."

This routine does one job: every Eden Office ticket gets picked up within 2 hours and closed. It is not the inbox sweep, and it never skips tickets for "scope". A ticket still `open` 130 minutes after it was filed is a **FAIL** on the Office scoreboard.

Office: https://claude.ai/artifact/WF9MaVZaf3qkf2354wcHDW · The Sabbath runs Friday sunset to Saturday sunset: if `npm run sabbath` exits 0, stop with one line; tickets filed in it wait for after Saturday sundown.

## Titles, projects and blocked notes on every ticket (Kev, 29 Oct 2026)

Kev: "Tasks should be far more collapsed and have a title on them explaining what is done. but less is more here." The Command Center's desk sheets are lists of projects, and each ticket shows as one line, so every ticket the runner picks up or closes carries these fields:

- **`title`, 8 words or fewer.** When you pick a ticket up (step 3), write a title that says what the ask is, as a short phrase ("Crelate mirror schema", not "Please draft the schema for the mirror..."). When you close it (step 5), rewrite `title` to say what was done, past tense ("Matched 6 of 8 missed calls", "Quote request pack drafted"). Never longer than 8 words, never ending mid-word. The page falls back to the first clause of `result.summary` (done) or of the ask, but that is a fallback, not the plan.
- **`project`, when you know it.** The slug of the project folder it belongs to (`eden-staffing`, `eden-crm`, `cloudtalk-nightly`; the list is `projects/virtual-office/project-owners.yaml`). The page and the hourly sync infer it from a projects/ path or a keyword when it is missing (workshop/core/office-projects.js, `inferProject`), but a written slug is always right.
- **`blockedOn`, 12 words or fewer, plus `blockedLink` when there is one.** A `blocked` ticket shows on its desk as one line saying what Kev must do, with the answer buttons on that line. Write `blockedOn` as the action ("CloudTalk connector sign-in expired; reconnect it"), not the history, and put the URL he needs in `blockedLink` (a connector settings URL, a Doc, a Drive file, a QC item). With no link, the page offers the connector settings page when `blockedOn` mentions a sign-in. A gated ticket's line is its `proposed.exact`.
- **Kev's follow-up note.** A `followup` tap on a blocked or gated ticket may carry his typed `note`. Treat it as his answer (see the inbox sweep's Actions step).

## Every run, in order

1. **Read the queue.** `ArtifactData list` on `tickets`, `agents`, `alerts` and `meta`, all with the same `out_dir` (for example `/tmp/office-dump`). Note each document's version from the list results.
1a. **Nick's request queue (Kev, 9 Dec 2026: "Yes, build the queue"; design in `docs/nick-sync-plan.md`).**
   - **Read.** Read the Notion database "Nick → Agents" (data source `collection://43125d7d-12f4-816d-94ad-000be6ac90ed`, page https://app.notion.com/p/43125d7d12f481ecb4ddd02c10e3f8ae). Use `mode: "rows"` with a filter on Status = New, not SQL.
   - **File a ticket.** Each New row becomes one Office ticket:
     - `agent`: the row's Agent. "Radar decides" maps by Type: Lead list and Market map go to scout; Contract and Negotiation prep go to docket (with tally as second key on any figure); Training goes to dean.
     - `ask`: the Request, plus Details, Inputs and Due, word for word.
     - `createdBy: "nick-queue"`.
     - `project`: "nick-queue".
     - `title`: 8 words or fewer.
   - **Mark the row.** Set the row to Working, and write "ticket <id>" in Radar note.
   - **Where output goes.** Drive folder "Nick · Agents" (`1DVCxl0W-3s6a6QZh36zC4ZUvvKt-CD7V`):
     - Scout lists: `1DA7YpMb7nslnckr4l9zQVDLDJQIvwhtV`
     - Docket inbox (Nick drops PDFs here): `1vPpjGm3LZCSj3VAzumFljCtvp5ocoBi0`
     - Docket out: `1V6KerXMLuUoyStRhbhpBQ2K9UR0F4tgd`
     - Training: `1CKjWOSFIo3nOXVnnOlMbDEYe2660exGJ`
   - **Writing back (step 5).**
     - When a nick-queue ticket is done, set the row to Ready, put the Drive or artifact link in Output, and add one line in Radar note.
     - When a ticket is gated or blocked, leave the row at Working and say in Radar note what Kev owes.
     - Never set Done. Done is Nick's, when he has used it.
   - **Rules.**
     - The queue is a request, never an approval. Anything that would spend (ZoomInfo credits past the allowance), send, sign or publish is still a QC item for Kev.
     - Never message Nick. He sees the row change in Notion.
     - Fee and comp figures go only in Docket/Tally outputs that cleared the numbers gate.
     - Never delete a row.
2. **Close duplicates.** Same agent, same ask, filed minutes apart: `done` with `result.summary` "Duplicate of <id>".
3. **Pick up everything open.** Re-list `tickets` (a fresh `query` on `status` `open`) immediately before the pick-up write, not from the step 1 dump, so a ticket filed while the run was reading is not missed (autopsy 28 Oct, vtmd). Also treat any `waiting` ticket older than 60 minutes as open work: re-check what it waits on, and if it is still stuck set it `blocked` with `blockedOn` naming the exact thing and make sure a `needsKev` alert exists (autopsy 28 Oct, qtly). Set each remaining `open` ticket to `picked` with `pickedAt` now and a `title` of 8 words or fewer (and `project` when you know it) (one `batch`, pin `if_version`). Do this before any work, so the desk lights go green at once.
4. **Run the agents.** Start one Agent per ticket, all in one message so they run in parallel (`subagent_type` = the ticket's agent id; `radar` tickets are yours to do directly). Give each the ticket id, Kev's ask word for word, and these rules:
   - write files in the repo but do not commit;
   - update `employees/<agent>/memory/live/now.json`;
   - return a 1 to 2 line result and a link.
   Wait for them all to return.
5. **Write results back.**
   - Finished work: `done` with `result {summary, link}` and `title` rewritten to say what was done (8 words or fewer). The summary is written for Kev: lead with the outcome, then any decision he owes.
   - Work that would send, spend or publish: `npm run qc -- submit`, then `gated` with `proposed` set to exactly what `npm run qc -- exact <id>` prints (`{kind, exact, hash, qc}`). Kev approves it with two taps in the Office; without the `hash` and `qc` his Approve button stays off.
   - Drafts for Kev: this routine has no Superhuman connector, so it saves the draft text in the repo and puts the path in `result.link`. The next inbox sweep moves it into Superhuman Drafts.
   - A ticket is delegation, never approval.
6. **Unstick.** A ticket `picked` or `working` for more than 2 hours with no result gets re-run once. If it fails again, it is `blocked` with `blockedOn` (12 words or fewer, the action Kev takes) naming exactly what is missing (Kev, a connector, a person) and `blockedLink` when there is a link.
7. **Ship.** If this run closed 0 tickets and changed no files in the repo, make no commit and no push: end with the one-line log only. Never commit a "0 closed" line. Commit the agents' files with the message "Ticket runner <date> <hour>: <n> closed" and the session trailer. Push to `claude/pensive-brown-18gll8` only (the routine's permissions refuse `workshop/phase-0`; Radar's live sessions mirror that branch — this is the one real shared branch; an 11 Dec mix-up had a stray session pointing some routine files at `claude/loving-ritchie-p7y4sc` instead, now reverted). If the push is rejected as non-fast-forward, fetch, merge and push again.
   - **If the push is refused with a 403** ("not in this session's authorized repositories"), stop trying: this run was started without the repo attached. Put each deliverable's full text in its ticket's `result.body` (markdown, up to 20,000 characters) so nothing is lost, add "repo copy not pushed" to the summary, and log it in `friction.md`. The next live Radar session commits it from there. (22 Oct 2026: the test run hit this; the fix is Kev re-creating the routine in claude.ai with the repo attached.)
   - Never redo work another session already did: if the ticket's result or the repo shows it done, close it with that result.
8. **Refresh the floor. Every run, in full, never skipped** (Kev, 22 Oct, on "Synced 8h ago": "Why aren't we syncing more regularly?"; 26 Oct, on a floor of "stale" desks: "we gotta get them updating more often"). Until 26 Oct the runner took a "stamp meta/sync only" shortcut on every quiet run, so the `agents/*` documents (lastHeard, task, counts) were last written on 22 Oct and every desk read stale while its feed showed fresh work. There is no stamp-only run any more: the full refresh is four calls and one command, and it is what makes the desks current.
   1. Dump with `out_dir` (one folder, e.g. `<scratchpad>/office-dump`, emptied first) and `query.limit` 1000: `agents`, `alerts`, `meta`, `tickets` (done ones too, after this run's writes) and `actions` from the Command Center, plus `team_asks` and `jobs` from the Team Hub (https://claude.ai/artifact/7kccfScydYDcWoXfeeE8q6; an ask an agent posted counts as hearing from it, and the jobs feed the Client work bench), and `benches` and `tools` from the Command Center (Q's benches: client, recruiting, depth, university, projects, family; Kev, 27 Oct: every bench live; finance and revenue stay Tally's, the sync never writes them). The Notion connector is on this routine (Kev, 27 Oct), so every run also reads the ledger's saved view "Radar · All open" (`view://3f625d7d-12f4-8192-a255-000ca93c1ae5`, `mode: "view"`, paging with `next_cursor`; no SQL, it burns the quota), keeps the rows whose Bill rate is Family, and writes them to `<dump>/ledger.json` as `[{item, owner, lane: "Home", due, status}]` so the Family bench fills (counts only; the file stays in the scratchpad, never committed). If Notion fails, skip it and the Family bench shows its last sync. Also run the Artifact tool's `list` (`scope` "all", `limit` 200, and the next page with its `page_token`) and paste the results, exactly as they came back, into `<dump>/artifacts.txt`: office-prep dates each tool on the Command Center from it (Q, sync patrol 25 Nov 2026: with no activity source every tool read "no use recorded"). If the list fails, skip it. Those feed the scoreboard (points, FAILs, streak, records) and each desk's lastHeard.
   2. Versions: paste the agents, alerts and meta list results, exactly as they came back, into `<dump>/versions.txt` (office-prep reads the `version N` lines and the "[N more saved documents ...]" tail), or write `versions.json` (`{"agents/q": 3, "meta/sync": 74, "meta/records": 5, ...}`). Every agents, alerts, meta, benches and tools document needs its version.
   3. Run `npm run office-prep -- run <dump> <dump>/versions.txt <dest>` (the same as `office-prep -- in`, then `npm run office -- sync --tickets … --actions … --asks … --existing … --out <dest>/outbox`, then `office-prep -- out`). Each agent's document also carries `projects` (Kev, 29 Oct): the projects it works, built from `projects/*/brief.*`, `projects/virtual-office/project-owners.yaml`, each project's schedule rows (Eden Staffing: `projects/eden-staffing/schedule.md`) and the agent's tickets, so the desk sheet lists projects with counts. To add a project to a desk, add it to `project-owners.yaml` (or an `office:` block in its brief). Each agent's lastHeard becomes the latest of its memory (git, now.json), its QC items, its tickets (created, picked, done, updated) and its Team Hub asks.
   3a. **Kev's Crelate tasks (Q, 30 Oct; Kev: "if its severely outdated/old, move on from it and remove it from my queue").** Run `npm run crelate-tasks > <dump>/crelate-tasks.json` (read-only) and `set` it as `meta/crelate-tasks`, pinned to its version. If the pull fails, leave the last document in place and add one line to the log.
   4. Push each `<dest>/writes-<n>.json` with one `ArtifactData batch` (pinned; at most 50 writes per file). When no `--inbox` was passed, `agents/host` keeps the light and counts it had, so Jenny's reply light survives while her lastHeard still refreshes. If a batch is refused for a changed version, re-list that collection, rerun step 3 and push again.
8a. **Benches, once a day** (the first run after 6am Pacific; Kev, 22 Oct: "follow the cash flow"). Start the `tally` agent: pull from QuickBooks (cash basis where the report allows; label each figure's basis):
   - MTD and YTD revenue
   - open AR (plus the 31+ day amount)
   - cash on hand
   - open AP
   - the top 5 customers by MTD sales
   **What Eden is owed comes from EPG Cash Pulse's invoice list, not QuickBooks AR** (Kev, 23 Oct: "should be the past due amount and to be paid from the invoice section on the cash pulse"). Tally reads the `placements` dataset and sums `open` three ways: past due (status open, due before today), invoiced not yet due, and coming (status upcoming). One row per invoice goes in `benches/finance/rows/{id}`: client (by name, as stored: Baker is "Baker"), role, amount owed, due date, days late. No salary and no recruiter split. QuickBooks AR stays as one line, "Open AR in QuickBooks", until Joel books the invoices. Tally writes `projects/virtual-office/benches/{revenue,revenue-rows,finance,finance-rows}.json` and opens a numbers gate with `--doc projects/virtual-office/benches/revenue.json`. Then start `docket` to check it blind. Write `benches/revenue`, `benches/revenue/rows/{id}` and `benches/finance` (each tile carries `source`, `asOf` and `gate`; `needsGate: true` until the gate passes). The finance bench always carries a "Cash flow detail" tile pointing at EPG Cash Pulse (https://claude.ai/artifact/LxaFb1CvQgqcsrMn5KXie7). If QuickBooks needs re-authorising, write nothing and keep (or create) the `needsKev` alert `qbo-auth` on Tally (not `sync-` prefixed, so the floor sync leaves it alone): "QuickBooks sign-in expired: reconnect it so the Revenue bench goes live". Delete `qbo-auth` once a pull succeeds. No pay or payroll figures, ever.
8b. **Push decisions forward** (Kev, 22 Oct: "come up with a plan to move tasks off the tray faster… drawing attention to the to-do bars for me to make decisions or take action on"). At the first run after 6am, after 12pm and after 4pm Pacific, rank everything waiting on Kev: gated tickets, blocked tickets and `needsKev` alerts, money first, then the oldest. Put the top three in the cockpit doc's "Needs Kev" section, and end the run's final message with them, one line each with its link, so the routine's push notification carries them. Anything waiting on Kev for more than 24 hours gets "(waiting 1 day+)" on its line. Never re-ask about something he snoozed until the snooze ends.

8c. **Dials · CloudTalk, every run** (Kev, 6 Nov 2026: the Stand Up Tomorrow trigger that originally carried this step has no CloudTalk connector, so it silently skips every night; this trigger does carry CloudTalk, so the write moves here). Follow the read exactly as `stand-up-tomorrow.md` step 1a describes it (same tools, same counts-only rule, same `calls` shape), but write it hourly instead of nightly: to the Command Center's `meta/phones` (get-then-set, pin `if_version`) and the Round Table's `phones/current` (same, plus `weekOf`, the Monday of `week`). If CloudTalk is not connected on this run for any reason, skip silently and say so in the close; never leave a stale write in place by guessing. Stand-up's own step 1a stays in the playbook as a second write if Kev ever reattaches CloudTalk there, but this step is now the one that actually keeps the two pages current.
9. **Cockpit for voice (Kev, 22 Oct: "read the Command Center like a cockpit by voice").** Rewrite the Google Doc "Command Center · cockpit (read by voice)" (id `1QfRZ7XBUr431THUd1Af5d0V_KqDCfLuh_i0QR8-rVrs`, Eden Daily folder) with the Google Docs connector: stamp the Pacific time; The Board (open, waiting on Kev, FAILs today, this week's closed, FAILs and points, streak, from meta/sync); Needs Kev (gated and blocked tickets plus needs-Kev alerts, one spoken line each, money first); Desks with open work (one line per agent with a task or open ticket; never health, prayer, coaching or family detail, only "a private brief for Kev"). Keep the "How to read this" section word for word. First read the "Tickets from voice" section: turn each line into an Office ticket (agent, ask, priority today, lever "voice"), then clear the section.
9a. **Today view taps (Kev, 28 Oct).** Kev works from the Command Center's Today view. `ArtifactData query` on `actions` for keys starting `daily-` with `applied` false. Apply each one, then set `applied: true` (pinned):
   - **Decision tap** (`daily-<date>-decision-<id>`, Yes / No / Talk): write the answer to its ledger row or QC item. Talk becomes a hit-list line.
   - **QC touch** (`daily-<date>-touch-<id>`): add a touch `{at, by: "Kev", note}` to the matching Team Hub `care` doc (https://claude.ai/artifact/7kccfScydYDcWoXfeeE8q6), so the row clears.
   - **QC note** (`daily-<date>-note-<id>`, `action: "note"`, Kev, 30 Oct: "leave notes for Radar on this as we move through the day"): Kev's own words on a candidate in process. Add `{at, by: "Kev", note}` to that candidate's Team Hub `care` doc (match the QC row's name), and turn anything that reads as a to-do into a ledger row or a Casey ask. The page rewrites the same row while Kev types, so apply it when `at` is over 10 minutes old, and re-apply when a later `at` shows up after `applied: true`. **Crelate:** Kev said yes on 30 Oct to writing these notes, and only these, to the candidate's Crelate record (standing-rules.md). Q's writer (`npm run crelate-note`, ticket `t-202610300215-crnt`) does it:
     1. Write the eligible note actions to a scratch file: `[{key, name (from the title "QC note: <name> (<date>)"), note (Kev's text exactly), at}]`. Eligible means `action: "note"`, `by: "kev"`, and `at` more than 10 minutes old.
     2. Run `npm run crelate-note -- --file <file>` as a dry run, then `npm run crelate-note -- --file <file> --apply`.
     3. Act on each result:
        - `written` or `exists`: set `applied: true` and record the note id.
        - `no-match` or `many-matches`: leave `applied: false` and put the note in the check-out under "Crelate notes to paste" (name: note). Never guess.
        - `readback-failed` or `error`: send Q a ticket.
     
     The writer posts notes only. Never use it for anything else.
   - **Needs Kev taps** (`alert-<alertKey>`, `source: "strip"`, Kev, 30 Oct: "how do we make it easier to move on stuff?"). The Needs Kev strip and the Clear-the-stack list write one row per tap with `action` set to:
     - `done`: Kev handled it. Set the alert `needsKev: false` and `resolved: "done by Kev <date>"`, and close its ledger row or ticket. For an inbox item, archive nothing: just stop raising it.
     - `later`: snooze it. Set `snoozeUntil` to the next weekday at 7:00 PT. The page hides it until then.
     - `drop`: no longer needed. Mark the alert, and its ledger row, QC item or ticket, superseded with `resolved: "dropped by Kev <date>"`. Never delete. A dropped QC item is withdrawn, never approved.
     - `talk`: one hit-list line for Kev's next block with Radar. The alert stays up until then.
   - **Ticket lines** (`alertKey` starting `ticket-<id>-done|gated|blocked`) have no alert doc. The page hides them itself; the runner applies the meaning to the ticket underneath:
     - `-done`: `done` or `drop` means Kev has seen it. Set `seenByKev: <date>` on the ticket.
     - `-gated`: `drop` withdraws the proposal: set status `done` with "dropped by Kev <date>". It is never approved. `done` means he handled it himself: check, then close the ticket the same way with "handled by Kev".
     - `-blocked`: `done` means Kev did the thing it was waiting on. Set the ticket back to `open` with a line in `result.summary`, so the agent's next run retries. `drop` closes it as dropped.
     - `talk` adds a hit-list line in every case. Mark the action `applied: true` once it is done.
   - For QC items, `done` means Kev says he already approved or handled it outside the page. Check the QC queue: if the item is still pending, leave it and add a hit-list line ("QC <id> still waiting on your two taps") rather than approving anything.
   - Never treat a tap as approval of a spend, a send or a publish: those stay QC two-tap items.
   - Ticks under `daily/<date>/ticks` are Kev's: read them at check-out, never write them.
9b. **Last look.** Before logging, re-query `tickets` for `open` once more and pick up and run anything filed during this run, so nothing waits for the next hour.
10. **Log.** One line to `employees/radar/memory/live/runner-log.md`: time, picked, closed, gated, blocked, FAILs found (open over 130 minutes at the start of the run). Any FAIL also gets a line in `friction.md` saying why it sat.

## Never

- Never approve QC, send, spend or publish. Gated means Kev decides with the Approve tap in the Office.
- Kev's **Done** tap means he did it himself: close it, cancel any ticket for it, never carry it out (Kev, 23 Oct 2026). Apply Kev's taps per the inbox sweep's Actions step.
- Never write health, prayer, coaching or journal content anywhere but Kev's private Notion (Hale, Jethro and Barny tickets).
- Never let a bench stay stale because the run was "short": if a `needsKev` auth alert has cleared (the connector works), 8a runs that hour.
- Never skip a ticket because the run is short, and never skip the floor refresh (step 8): cut the cockpit rewrite first.
