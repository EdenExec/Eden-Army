# Carmel Hiring Hub: MVP plan

Kev, 30 Nov 2026: take the trackers and pipelines and turn Carmel's hub into its own version of Crelate. Each job pipeline works like a client portal. A candidate tile links to the resume for screen sharing, and screen notes are tagged to the candidate.

Built on the live pipeline page (https://claude.ai/artifact/HmRQ9sfw7QPyyAaJV3Z3u8). No candidate names in this file.

## What changes

| Area | Today | MVP |
|---|---|---|
| Stages | Screen, HM Zoom, Model test, In person, Finalist, Offer | Crelate-style columns: Screen, HM Zoom, Assessment, In person, References, Offer, Started (120-day guarantee), plus Decline and Previously interviewed |
| Lanes | Priority, Backup, New, Hold | Kept as tags on the tile (Priority and Backup carry the 10 to 12 cap) |
| Tile | Name, next step, who's up | Name, current title and company, location, who's up, resume and LinkedIn icons |
| Candidate card | Stage, lane, owner, next step, notes | Resume (opens for screen share), scorecard result, screen notes by date and author, HA feedback, timeline of moves |
| Notes | Typed by hand | Screen notes pulled from Wispr Flow or Plaud after each call and tagged to the candidate, with a link to the recording |
| Client portal | One page, shared whole | One link per search: the hiring authority sees only their role, can leave feedback and move tiles, never sees fee or other searches |
| Reporting | Search Pulse PDF | Same, plus the Friday all-searches recap for Brandy |

## Guardrails

- Resumes and applicant data: while Eden runs it, resume links point at Carmel's SharePoint or UKG where possible. The Eden Drive library is a stopgap; agreement 10.1 keeps Carmel applicant data in Carmel's systems. Once Carmel owns the hub, links point only at Carmel systems.
- No phones, emails, pay history or ages on any tile, card or portal. Pay expectations only, on the candidate card, Eden view only.
- A person decides every move. Scores and AI screens are calibration only.
- No other client's names or candidates ever appear in Carmel's hub.

## Build order

1. Candidate card: resume link, screen notes with date and author, HA feedback, move history.
2. Stages and tiles to the Crelate layout; Decline and Previously interviewed columns.
3. Notes from calls: after a screen, Carmel's Partner pulls the Wispr Flow or Plaud notes and tags them to the candidate with the link.
4. Per-search portal links for hiring authorities (view and feedback only on their own role).
5. Friday all-searches recap for Brandy.
