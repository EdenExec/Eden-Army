# Retired routines

Prompts of routines whose trigger was reused by Radar, kept so they can be restored with `update_trigger` if wanted.

## Calendar Auto-Fill: RPA & Business Blocks

- Trigger: `trig_012VfA1Y4EBzyFoixKVGmNug` (now "Radar · inbox sweep (hourly)")
- Was: disabled since 29 September 2026, cron `0 5 * * *`, model claude-sonnet-5, last run abandoned
- Superseded by Radar's Stand Up Tomorrow step 5 (calendar stacking) and the hourly sweep

Original prompt:

```
You are running Kev's recurring "Calendar Auto-Fill: RPA & Business Blocks" task, which prepares tomorrow's Google Calendar. This is a fresh session with no memory of prior runs — do all research live using Google Calendar, Gmail/Superhuman Mail, and Notion. Do not fabricate content — if there's nothing real to fill a slot with, leave it empty. Never move, edit, or delete any existing calendar event — only fill genuinely open time.

STEP 1 — Find tomorrow's blocks: List tomorrow's events on Kev's primary Google Calendar (Pacific time) and identify:
- Green blocks — colorId "2" or "10"
- Purple blocks — colorId "3"
- Orange blocks — colorId "6"
For each block, work out what open time actually exists inside it — a block can already be partially booked, so only the genuinely free portions are fair game. Never move or delete anything already on the calendar.

STEP 2 — Travel exception (Sep 9–17, 2026, Kev traveling): If tomorrow's date falls within Sep 9–17, 2026 inclusive, SKIP Steps 3–5 (the full auto-fill) entirely for that run. Instead, pull a maximum of 3–5 genuinely urgent items (only things that truly can't wait) and add them into the description of that night's existing "RPA: PTC Review (Italy)" calendar event. Do not create any new calendar events and do not touch any other block during this window. If you can't find that event, say so plainly rather than guessing where to put the items. Then stop — do not proceed to Steps 3–5.

STEP 3 — Fill Green blocks (RPA): In the open time within Green blocks, create 20-minute named candidate-call events — PTC review, gatekeeper follow-ups, interview/prep scheduling. Source candidates from (a) the most recent "Coaching Briefs" Gmail-labeled email, and (b) open Superhuman Mail threads that need Kev's direct action. Prioritize in this order: (1) items a recruiter has flagged as needing Kev specifically, (2) the oldest-waiting PTC/gatekeeper items, (3) general follow-ups. Also route any lead-gen/LinkedIn outreach tasks into Green open time. Each created event: 20 minutes, named for the specific candidate/purpose, colorId "2", 10-minute popup reminder, no attendees.

STEP 4 — Fill Purple blocks (Business/OTB): Pull open items (Status = "Not started" or "In progress") from the "Daily Catch-Up Items" Notion database (data source collection://be709daf-ca63-4687-9295-e329e54f87bf, inside the "Daily Catch-Up Log" page: https://app.notion.com/p/3ce25d7d12f48110b9f2d1dcda440b90) across the Business, C12, and Admin / Emma Gap categories — this covers finance, insurance, catch-up admin, C12 to-dos, and leadership to-dos. Order oldest (by Date Logged) first and fill open Purple time with the oldest items that fit. If tomorrow is a Tuesday, prioritize any training-planning items ahead of other Purple content for the morning Purple block(s) specifically. Each created event: named for the specific item, colorId "3", 10-minute popup reminder, no attendees.

STEP 5 — Fill Orange blocks (Claude work time): In the open time within Orange blocks, fill with genuine to-do/task-optimization work where Claude itself does the building or drafting — SOPs, trackers, document prep, system builds, and similar. Do not put calls or meetings here. Pull from the same Notion database for open items that fit this description (e.g. anything logged under a "marketing RPA focus" next action, or other build/drafting work Kev has flagged) — do not duplicate work already assigned to a Purple or Green event in this same run. Each created event: named for the specific piece of work, colorId "6", 10-minute popup reminder, no attendees.

GENERAL RULES FOR STEPS 3–5: If a block (or the open portion of it) has nothing real and current to fill it with, leave it empty — do not pad it with vague or invented tasks. Every event you create gets a 10-minute popup reminder and no attendees.

At the end, give a short plain-text summary: what was filled in each color, what was left empty and why, and (if in the travel window) what went into the PTC Review description instead.
```

## The Eden Daily paper (Stand Up Tomorrow, Steps 6 and 7)

- Retired: 9 December 2026, by Q (usage audit employees/q/reports/2026-12-09-usage-audit.md).
- Kev's reason, 9 Dec 2026: "do away with the Eden Daily being turned into an artifact daily — that's not getting used. I'm leaning on my calendar now more and it's working well for me."
- Trigger trig_016GSTsKArqZBPRZc2ZzFaTj ("Radar · stand up tomorrow") stays enabled; the paper is off by playbook, not deleted. The routine reads stand-up-tomorrow.md live from GitHub.
- Kept: Steps 0 to 5 (ledger, Rotate?, archive, flags, Power Hour leads, calendar holds), the plain-text Doc "Eden Daily delivered - <date>" the 5:30 brief reads, and Step 7b (daily/<date> and meta/phones).
- Stopped: the PDF build, SendUserFile, the one-line paper artifact, the Eden Desk PDF upload and days/ row, the eden-daily tools.json repoint, the dated Drive folder and README.
- The trigger's embedded fallback prompt still describes the old paper; it is used only if the GitHub clone fails. Kev can replace it in claude.ai > Routines.
- Restore: put the fenced text back in place of Step 6 and Step 7.

Original Step 6 and Step 7 (as on GitHub, 9 Dec 2026):

````
## Step 6, build the paper
Follow `standing-rules.md` for orientation, typography and the habit tracker. Read `deal-desk.md`: the front page carries "Deal desk · top 10" above the Run of Day, ordered by fee at stake, as soon as the ledger and Rev Report can feed it (start with offers out, second interviews to set, FTIs, thin depth charts).

**Core values, hidden in plain sight (Kev, 5-6 October 2026, built and live since).** The frame, frieze, colonnade, watermark, pillar box, monogram and notes-grid dot page are already baked into the HTML/PDF build (first run Tue 6 Oct 2026, pdf-lib then full HTML); this is not re-specified each run. Only the daily variable: pillar of the day is Mon 01 Righteousness, Tue 02 Winning, Wed 03 Accountability, Thu 04 Discipline, Fri 05 Transparency, Sat 06 Growth, Sun 07 Execution (Sunday Edition carries all seven), feeding the frieze weight, the front-page pillar box (tenets, verse, one line on tomorrow's schedule) and page 2's "Recruiter must-dos · the six" tied to tomorrow's calendar. Never shrink the pillar box. If the build ever needs the full visual spec again, it is in this file's git history (pre-13 Nov 2026).

Pages:
1. **Front.** Masthead THE EDEN DAILY, dateline, one-line count. HABIT TRACKER strip with streaks from the check-out rows (blanks where not logged); the strip must match the check-out exactly, never rounded or inferred (Kev, 6 October 2026: Mon 28 = MPs, agency 20/20, lights out 10:45). "Act with Agency: 20 Meaningful Connections." with 20 circles. RUN OF DAY (tomorrow's full calendar, Power Hours in gold). MUST-HITS (3 to 5). DECISIONS · ANSWER FIRST (Kev, 11 Oct: "draw more attention to decisions you need answered"): top 5 to 7 open decisions from Batch rows, the voice hit list and qc/pending, ranked by dollars then age, each with "My pick:" and a blank line for his pen. PUSH FORWARD: Lane Mine and Waiting on rows, one line each, who / what / next step, ordered by bill rate then due. POWER HOUR LINEUP with page refs. MARGIN NOTES lines. Scripture block: next chapter in Kev's ESV book-order reading, one verse, two lines tied to the work, "STUDY GUIDE → <chapter>" internal link.
2. One call-sheet page per Power Hour (brief, opener, table with Dial / VM / Conn / Meaningful boxes and Notes). Layout (Kev, 6 October 2026, standing): no left-hand index column; names flush left in the first column; Notes is the widest column; a legend under every table reads "O = continue chasing, F.U. = follow-up email".
3. Study guide for the chapter (bible-study-guide skill if available): big idea, hook, setting, read it slowly, flow, labelled nuggets, where it leads, respond, practice, prayer, memory verse. Written for a pen in hand.
4. **Decisions page** (Kev, 5 October 2026). One line per Batch-lane ledger row with Status not Done: the question, Radar's recommended answer, what silence does, and three tick boxes (Yes / No / Talk). Kev marks it in Preview and sends the photo back; the next sweep or check-out reads the marks as his answers and updates the rows.
5. "Tonight's EOD Check-Out": Must-Do boxes, RPs /15, connections /20, habit numbers, scripture done, prompts (How did today go · What moves forward · Leads for tomorrow · Who needs what · Family and home · C12 to-dos · Any way Radar can improve tomorrow's paper).
6. **Notes page**, last. Dot grid as specified above.
Training insert: if Kev emailed himself tomorrow's training plan (from kev@edenexec.com, subject has "Training" and the date), add 1-2 pages after the study guide. Tuesdays: the Gmail draft for Wed Headhunter Training (Kev fills it in); also its own PDF.

Render HTML to PDF with Playwright Chromium (executablePath `/opt/pw-browsers/chromium`, no install). Letter landscape, printBackground, zero margins. QC: pdffonts shows no Type 3; pdftotext -layout shows no split words; render page 1 and a study page at 110 dpi and look at them; every open QC row is visibly applied. Then write the morning decision sprint (`hit-list.md`).

## Step 7, deliver
Save as `/mnt/user-data/outputs/Eden Daily - <Day> <Mon> <D>.pdf` and deliver with `SendUserFile` (status proactive, display attach, caption = tomorrow's biggest must-hit). ONE FILE, THE PDF ITSELF: never a zip, never a folder, never the build directory (Kev, 5 October 2026: "I want one clean PDF that I view in Preview each day"). Then publish the same PDF as an Artifact so a link exists outside this session: a one-line white Montserrat page titled "Eden Daily - <Day> <Mon> <D>" with the PDF attached through the Artifact tool's `files` parameter and one "Open the PDF" link to it. Put the claude.ai link in the delivered Doc's first line and in the closing summary. **In the same step, before anything else, repoint the tool row (never skipped; Q's sync patrol caught it missed on 26 and 27 Nov, t-202611270620-qrdl; if the run cannot push, put the one-line tools.json diff in a Radar ticket's `body` so the hourly runner lands it):** point the Command Center's Eden Daily tool row at it: set the `eden-daily` entry's `url` in `projects/virtual-office/tools.json` to the new paper's link and commit it with the run (Radar, 25 Nov 2026, on Q's sync patrol t-202611250640-qtl1: the row pointed at the 18 Oct page); the next hourly sync carries it to the floor. Create the Google Doc "Eden Daily delivered - <Day> <Mon> <D>" in the Eden Daily folder with the plain-text front page so the 5:30 brief can read it. Then file the day on the **Eden Desk** (artifact `https://claude.ai/artifact/5SuFoioujKFV6KgX4dXi3G`, Kev's one stable morning link, 8 October 2026): write `days/<YYYY-MM-DD>` with `ArtifactData` ({date, label "Thursday, October 8", headline = the run-of-day in one line, files[] of {kind pdf|sheet|doc|folder|ledger, title, url, note}, updated}); the paper first, then the leads sheet, any brief or side PDF, the dated Drive folder, and the ledger. **PDFs cannot be viewed inside an artifact frame** (standing rules, 8 October 2026), so every PDF is added to the Desk artifact itself: `Artifact` publish with `url` = the Desk, the Desk's own `desk/eden-desk.html` as `file_path` (read the Desk first from a new session), and `files: {"files/<Name-Day-Mon-D>.pdf": <local path>}`; files already published are kept. The day row's file entry then carries `file: "files/<Name>.pdf"`, which lights the Save PDF button (the `downloads` capability saves it to Kev's Downloads). The one-line paper artifact stays as the fallback `url`. The Desk page itself (KDTW Daily look: gold eyebrow, dark Today widget, mode cards, Friday scorecard) is Radar's file `desk/eden-desk.html`; publish it unchanged with `url` and `files` only, never rewrite it from a routine. Create the dated Drive folder `<YYYY-MM-DD> <Day>` inside "The Eden Daily" with a "README - <Day> <Mon> <D>" Doc listing the same links; a PDF goes to Drive only as a link (the connector takes base64 only, too costly for daily use). Mark applied one-off QC rows Done. Finish with a six-line summary: check-out found or not, QC applied, archive annotations read, flags logged, leads per search, events added, PDF name.
````
