# Brief: trainer notes for Eden University slide decks

Kev Williams (Eden Partner Group, an executive search firm) teaches from these decks at Wednesday Headhunter Training and with each new hiring class. Each lesson's slide deck has a "Trainer notes" panel, and most slides have no notes yet. Your job: write the missing trainer notes for the lessons you've been given.

## Files (all under /tmp/claude-0/s/426303157449/scratchpad/notes/)
- `in/<id>.json`: the full lesson (summary, sections, frameworks, scripts, eden_take, pitfalls, quiz, drill, roleplay, and `slides`). Read only.
- `in/f01.json` and `in/f10.json`: fully noted decks. **They set the bar for depth, tone and format. Read both before you write.**
- Long-form source for depth: `/home/user/Agent-Builder/projects/eden-university/curriculum/` (`foundation/`, `enhanced/`, `bd/`, `leadership/` Markdown lessons, and `data/<id>.json`).
- House rules: `/home/user/Agent-Builder/projects/eden-university/curriculum/EDEN-STYLE.md`. Read it.

## What to write
For every slide in your lessons whose `notes` is missing or empty, write notes for the person teaching it. Leave slides that already have notes alone.

Good notes tell the trainer:
- what to say or ask the room first, before revealing the slide's point
- how long to spend, and how to run any drill or pair exercise
- what a good answer sounds like, and the common miss
- on `check` slides: ask each question cold, take two answers, then reveal
- on the `cover` slide: facilitator, room, time split, what to have open before you start
- on script slides: who plays which part, and the one line to tighten

Aim for 40 to 140 words a slide. Plain, direct sentences. Write for the trainer, not the slide.

## Format (the page renders only this)
- Plain lines, separated by `\n`.
- A line starting `- ` is a bullet.
- `**bold**` and `*italic*` are allowed. Nothing else: no headings, links, tables or HTML.

## Eden standards (from EDEN-STYLE.md, must hold)
- The core lessons work for **any industry**. A construction example must be labelled as a sector example. Never make construction the default.
- The daily standard is **20 RPs a day** (100 a week, on track by noon). Greg's 14 to 15 is "NLE's benchmark" only, never Eden's number.
- Gatekeepers: encourage creativity. Three hard lines: never impersonate a specific real person, a client or a government agency; no ruse to get personal or protected data; never mislead a candidate or client about the job, the client or a placement.
- Never invent an Eden story, a placement, a client or a candidate. To use a story, tell the trainer to bring one of their own ("open with one real Eden story of…, first names only").
- Never mention pay, health, family or age of anyone; no real candidate or client names.
- The frameworks are Greg Doersching's (Next Level Exchange). Credit him where natural ("Greg's rule…").
- Eden words: RP (recruiting presentation), MP (marketing presentation), MPC, JO, PTC, FTI, the Friday scorecard, the Seven Pillars, Crelate.

## Output
For each lesson, write `out/<id>.json`:
```
{"id": "e07", "notes": {"3": "notes text…", "5": "…"}}
```
Keys are the 0-based slide index (as a string) of every slide that had no notes. Include every such slide. Then check it: run `python3 -I -c "import json,sys; d=json.load(open(sys.argv[1])); print(len(d['notes']))" out/<id>.json` and confirm the count matches the number of un-noted slides in `in/<id>.json`.

Don't edit anything else: no other files, no git, no publishing, no artifact or database calls. When done, report one line per lesson: id, slides noted, anything you were unsure about.

## Also: the play sheet (Kev: "a playbook binder, think football program, so Nick and other trainers can use it")
Every lesson also gets one **play sheet**: the page a trainer who has never taught this lesson grabs from the binder and runs from. Add it to the same output file under `"play"`, for **every** lesson you're given (including any whose slides already have notes):
```
"play": {
  "name": "The L.A.C.E.S. Gauntlet",            // a short, memorable play name
  "objective": "One sentence: what the room can do when the session ends.",
  "personnel": "Who runs it (Kev, Nick or any certified trainer) and who's in the room.",
  "minutes": 45,                                  // the lesson's minutes
  "setup": ["What to have open or printed before the start", "..."],   // 2 to 5 items
  "series": [{"min": 10, "block": "The model", "what": "one line"}, ...], // 3 to 6 blocks; mins add up to minutes
  "keys": ["Coaching point", "..."],             // 3 to 5: what the trainer must land
  "drill": {"name": "...", "how": "How to run it, 1-3 sentences", "good": "What good sounds like"},
  "audibles": [{"if": "Short on time", "then": "..."}, {"if": "The room has seen it", "then": "..."}, {"if": "Brand-new hire class", "then": "..."}],
  "film": "What to review afterwards (a Crelate check, the drill log, the Friday scorecard).",
  "scoreboard": "How you'll know next week that it worked: one measurable sign."
}
```
Same text rules as the notes: plain sentences, `**bold**` allowed, no other markup. Keep each string under about 45 words. Use the slides' notes (existing and yours) so the series matches the deck.

Output file for each lesson is therefore: `{"id": "...", "notes": {...}, "play": {...}}`. A lesson with no un-noted slides has `"notes": {}`.
