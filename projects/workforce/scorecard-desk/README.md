# Friday scorecard desks (one page per recruiter)

> **13 Nov 2026, late: the scorecard now lives inside the Round Table** (https://claude.ai/artifact/DTXbu7B6F3B2s8NEnmYdCE). Kev shares the Round Table with each recruiter as Contributor; they see only their scorecard, and "Finish the week" lands on Kev's Round Table live (order + card fill), no copy step. Paths there: `scmeta/week`, `scpre/{slug}`, `sc/{uid}`, `cd/{uid}`; layout and rules in `projects/workforce/round-table.md`. The per-person desks below and Dean's pull/queue tasks are superseded; Dean's Friday prefill must write `scpre/{slug}` (and `scmeta/week`) on the Round Table. `compile.py` stays the reference for the merge rules the Round Table runs in JS.

Built 12-13 Nov 2026 for Kev's Friday Power Hour. Each recruiter has their own private Claude page; it replaces the shared scorecard page (`projects/workforce/scorecard-forms/scorecard-page.html`, never used live) and feeds the Round Table (https://claude.ai/artifact/DTXbu7B6F3B2s8NEnmYdCE).

| Recruiter | Page |
|---|---|
| ~~Max~~ (off the team, 20 Nov 2026: retired, not updated) | https://claude.ai/artifact/MvpqWmBvj7wks23DHGTRTg |
| Evan | https://claude.ai/artifact/51f2KEWNnjdfx1aatb7aMp |
| Noah | https://claude.ai/artifact/XasPUYY2HLNvtrxUKEEwq7 |
| Andrew | https://claude.ai/artifact/KxYG5DKTi7A3jZogUhTmxy |
| Bridger | https://claude.ai/artifact/NSGBg83ckHnDyreWuu72xx |
| Nick | https://claude.ai/artifact/HCRrLRwCbvqA43YAQQPzJi |
| Evan M | https://claude.ai/artifact/SJT2qqTEq5n644tk3DpUmL |
| Kev | https://claude.ai/artifact/XNqDbHUQ2DErWeRKVTUVuT |
| Henry (BD Associate, starts Mon 4 Jan 2027; built 1 Jan, not shared yet) | https://claude.ai/artifact/Wu9SCHkWbTonNk1gcKDH1C |
| Harrison (Recruiting Intern under Bridger; built 1 Jan, not shared yet) | https://claude.ai/artifact/KnBWVQCzRxbCk4SU1xXbCR |

Sharing (Kev, Share menu): each page with its one person as **Contributor** (Nick's with Nick; Kev owns his). Nobody else. The whole company fills these in at the Friday Scorecard Power Hour, 10:00 PT / 11:00 MT.

## The flow (Kev, 12 Nov)
10:00 PT / 11:00 MT, about 15 minutes: Wins → Candor (Kev, 11 Dec: right behind Wins "so that we can jump right into the tough convos") → the seven core values in sequence → Must Dos (Poor to Excellent) → daily boxes → numbers (prefilled) → Score & finish (self score, 10-5-3-1, autopsy, next week I will, WIP and JOs, then initials + "Finish the week"). Open Thursday 5:00 PM PT through Sunday 5:00 PM PT (Kev, 13 Nov); after that the page shows "Scorecards have closed for the week. See leadership for help."

## Data (per page)
- `meta/week`: weekOf (the Monday, same key as the Round Table card), weekLabel, window, lockAt. Dean writes.
- `prefill/<weekOf>`: dials, rps, days_at_15, resumes, ptcs, ftis, mps, window. Dean writes from `scorecard-prefill.ts` + CloudTalk outbound.
- `weeks/<weekOf>`: the recruiter's answers. Fields: wins, grew, prospect, cv[21] (one Next week only), lived_out, nominee, wr[8] (Must Dos: 0 Poor, 1 Fine, 2 Good, 3 Excellent), w[8] (true when Good or Excellent), d[35] (card order; Showed up sharp is shown first), numbers_note, self_score, align, autopsy, next_week, wip, jos.
- `candor/<their user id>`: {<weekOf>: {burnout, need, resolve}}. Rules: only the owner (Kev) and the writer read it. Dean copies only burnout to the card.
- Kev's view (20 Nov): Kev opening a recruiter's desk sees that recruiter's candor and can type in it; it saves to the recruiter's record (`by: 'kev'` on that week). The page lists candor/, which only the owner can, and uses the newest record that is not Kev's. A recruiter with no record yet falls back to Kev's own record. Before this fix Kev's typing went to `candor/<Kev's id>` on each desk; the compile must use the recruiter's record, never Kev's.
- Rules: root read interact / write admin; weeks read+write interact; candor read+write owner, candor/{self} read+write interact. Checked 13 Nov with as_level probes.

## Compile (Friday after the survey)
`python3 -I compile.py <weeks.json> <candor.json> <card.json> <out.json>` builds the update; write it with ArtifactData pinned to the card's version. Into Round Table `people/<slug>/cards/<weekOf>` (read, pin if_version): wins, lived_out, autopsy, next_week, burnout, survey_note; d/w/cv only where the card is still empty. Never Kev's coach fields.

## New hire
Add the name to `build.py`, run `python3 build.py template.html out`, publish `out/<slug>.html` with the same capabilities, seed `meta/week`, Kev shares it on their start date.

## Design and behaviour
- Design pass by Marlowe, 13 Nov (Montserrat, black/cream editorial, Must Dos stacked on phones).
- The open tab is remembered per person and week (browser storage), so a reload or a republish lands them back where they were. Answers are saved to the store as they type. Don't republish between Thursday 5:00 PM and Sunday 5:00 PM PT.
- Week stamp (Kev's idea, Marlowe's build, 13 Nov): "Sign off the week" unlocks when the required tabs are done and saves `stamp {init, at, edited}` in weeks/<weekOf>. The pull runs Fridays 10:20, 11:20 and 12:20 PT (scheduled task "Friday scorecards to Round Table (stamped)"): newly stamped pages first, everyone at 12:20. The card's wins field shows the stamp or "Not stamped".

## Friday cadence (Kev, 13 Nov, late)
- Superseded 13 Nov (Kev): open Thursday 5:00 PM PT to Sunday 5:00 PM PT. Thursday 17:00 PT seed task ("Scorecard week opens Thursday 5pm PT") writes meta/week and scmeta/week with lockAt = the coming Sunday 17:00 PT, plus prefill/scpre. Friday 7:50 PT refreshes numbers only (no lockAt). Final everyone-pull to the Round Table Sunday 17:05 PT. No republishing Thursday 5:00 PM to Sunday 5:00 PM PT.
- Sharing must be **Contributor**, not Viewer: a viewer can't read meta/week, so the page says "This week's scorecard isn't open yet" (Andrew, 13 Nov).
- Checks (pull newly finished scorecards into the Round Table and rewrite `queue/<weekOf>` = leadership order by stamp time): 8:01, 9:01, 10:01 PT (weekly), 10:15, 10:25, 10:35, 10:50 (one-shots; cron can't run under an hour apart, so the 10:01 run re-arms them each week), 12:05 final (everyone, stamped or not).
- On demand: the Round Table's "Refresh scorecards" button fires the scheduled task "Refresh scorecards (Round Table button)" through Kev's Claude Code Remote connector.

## Past weeks (20 Nov 2026)
Each desk has a "Past weeks" picker (weeks/* older than meta/week, newest first). A past week opens read-only with its prefill numbers; "Back to this week" returns to the live card. Candor shows in the past view on Kev's page only. Saves always target the live week (the flush reads the live objects, so a pending save cannot land on a past week). Rebuild with `python3 build.py template.html out`.

## Desk hub (Kev, 17 Dec 2026): test before rollout
Kev: "When they go to their individual artifacts, it should be a hub that has multiple folders we're tracking long-term." Built as `hub-template.html` (the scorecard code unchanged, plus a folder layer). The live desks stay on `template.html` until Kev says the test works.
- Test page (Kev's own): https://claude.ai/artifact/SGdEQNYn2WqziqLDfSHtA3. meta/week seeded for the week of 14 Dec.
- Folders: Home (tiles), Scorecard (the Friday flow), Goals & Plans (the 2027 10-5-3-1 workbook, parts 1 to 6 plus a one-page view), Continued Education (90-day, 101, 201, 301 from the arc's chapter codes; 401 is a placeholder. Kev, 17 Dec: 301 and 401 hidden from the team until fully baked; Kev and Nick (on his own desk) see them; a finished track puts a badge on the name, dashed until leadership signs off), Revenue & commission, PTO (6-week grid, requests, Kev approves).
- Score & finish now asks two required questions: the 6-week PTO look-ahead (with "Add a PTO request" inline) and "Any new revenue to report?" (with "Report a closed deal" inline). Stored as `pto_check` and `rev_check` (none or added) in weeks/<weekOf>.
- Data: goals/<year>; data/users/<uid>/g<year> (the "say no" answer: private even from Kev); edu/progress {items}; rev/<id> {kind closed|pipe, candidate, client, role, date, fee, share, comm, status, note}; pto/<id> {start, end, kind, note}; lead/edu, lead/rev, lead/pto (owner writes: sign-offs, confirmations, approvals).
- Rules: as the desks, plus goals, edu, rev and pto read and write interact; lead read interact, write owner. Checked 17 Dec with as_level probes.
- Dean never reads or reports rev, goals income answers or anything under data/users. Revenue and commission stay between the recruiter and Kev.
- **Live 17 Dec 2026 ~8:40 AM PT (Kev: "lets take these live for all of the guys").** All six desks republished from hub-template.html with the new rules and runtime contract 0.2.110 (the version the test ran on). Rebuild: `python3 build.py hub-template.html hubout`. `template.html` is now the old scorecard-only page, kept for reference.
- Evan M (evanm) has a new desk: https://claude.ai/artifact/SJT2qqTEq5n644tk3DpUmL. Kev shares it with him as Contributor. His scorecard is still on the Round Table this week (no meta/week seeded here), so his Scorecard folder reads "not open yet" until Kev moves him to the desk flow; the Thursday seed and Friday pull tasks don't include him yet.

## Leader view: Nick and Kev (Kev's comments on Nick's desk, 17 Dec 2026)
- `CRO` flag = slug nick or kev. Adds a **Command center** folder: offices this week (co/offices), revenue by office, team ramps and levels (team/levels: level 90-day to 401, office), curriculum modules (cur/modules), suggest an edit (sug/<id>). Adds a **Leadership review** folder: suggestions with Accepted, Parked or Declined.
- Revenue folder becomes **Company revenue** (co/summary: every desk's deals, fees and shares only, never commission) with their own deals below. PTO folder opens on **Team time off** (co/pto).
- The scorecard Numbers tab opens on the office view for leaders.
- Extra rules on Nick's and Kev's desks only: team, sug, cur read and write interact.
- Recruiter desks read cur/modules (merged into tracks, "Added by leadership") and lead/level (Level chip under the name).
- Dean's sync (manual until Kev picks a schedule): every desk's rev → co/summary (strip comm), pto + lead/pto → co/pto, edu/progress → co/edu (with slug), Round Table scpre + stamps → co/offices, on both leader desks; Nick's cur/modules → every desk's cur/modules; team/levels → each desk's lead/level. Office default: Vancouver = evan, noah, andrew, bridger; Boise = kev, nick, evanm.

## Numbers: 4-week trend (18 Dec 2026)

Kev, on Juice's desk: "this should be 4 week trends instead of weekly". The Numbers tab reads `prefill/<weekOf>` for the viewed week and the three before it. It shows 4-week totals with the weekly average and this week against the prior three (±10% is steady), the 4-week ratios, and a week-by-week table with a 4-week average. Applied to `hub-template.html` and patched onto every live desk.

Caution: the Bridger, Nick, Kev and Evan M live desks carry another session's edits (pipeline close %, clickable PTO calendar) that are not in `hub-template.html`. Patch the live HTML rather than republishing a template build, until the template catches up.


## Evan M on his desk (18 Dec 2026)

Kev: Evan M's scorecard opens Thursday evening through Sunday like the others. From 18 Dec his weekly scorecard runs on his desk, not the Round Table: every Thursday open writes `meta/week` and `prefill/<weekOf>` to all seven desks, Evan M's included, and his card compiles from his desk like the rest.

## Leader scorecard (Kev and Nick, 29 Dec 2026)

Page: https://claude.ai/artifact/SJgbbZvue8Ly3f7aJLXZ38 (source `projects/workforce/leader-scorecard/`). Leadership only: every db path is admin read and write, so a recruiter shared in by mistake still reads nothing. Share it only with leaders (Nick, Evan for Vancouver) as Editors. Never share it with a recruiter.

- `lead/<weekOf>__<leaderUid>__<slug>`: one leader's grid for one person (wr[8] Poor to Excellent, cvr[7] core values, score 0 to 100, private note, share flag). Blank means "didn't see enough"; it does not count.
- `self/<weekOf>`: {slug: self_score}. **Dean writes it at the Sunday close** from each desk's `weeks/<weekOf>.self_score`.
- `release/<weekOf>__<slug>`: written only when a leader confirms the release dialog: avg, self, gap, form (`short` or `full`), deep (bool), and only the notes the writer marked OK to share.
- Defaults: gap over 15 = deep dive; gap within 10 with both at 80 or more = short form next week (radical candor plus the commission and revenue report); otherwise the full scorecard.

**Safeguards for the Sunday close (Dean):** copy to the Round Table card and the recruiter's desk only from `release/` docs with `released: true`: the averaged score, next week's form and the shared notes. Never copy `lead/` grids, unshared notes or anything for a person with no release. A `released: false` doc means a leader held it back after releasing; remove what was copied. Next week's short form goes onto the desk only after Kev approves the desk short-form mode (not built yet).

## Handbook folder (Kev, 1 Jan 2027)
Every desk has a **Handbook** folder and a "Required: sign the company handbook" banner on Home until signed. Kev: "All team members must sign by 2nd scorecard of their employment."
- `lead/handbook` {open, url, version, due} (leadership writes): absent or open:false shows "being finalised"; open:true shows the acknowledgement (checkbox + typed full name + Sign).
- `edu/handbook` {name, version, url, at, uid}: the signature, written by the desk's person (Kev can sign only on his own desk; on others' desks the owner sees "Not signed yet").
- Default link: the Drive draft "19 · Eden Team Handbook 2027 (draft)". Don't open signing until the handbook is final and Docket has cleared the acknowledgement wording.
- Due: the Friday of the person's 2nd scorecard week (Henry: Fri 15 Jan 2027 if he starts 4 Jan).
