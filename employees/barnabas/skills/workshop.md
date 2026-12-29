# Workshop: Kev's Sabbath study room

The workshop is a private page (an artifact only Kev can open, https://claude.ai/artifact/BBgMLsVw8x9CtVy5XViBK6, published 31 Oct 2026; source `projects/barny-workshop/workshop.html`) where Kev reads, journals, studies the Word and the charts we have built, and looks ahead on the Sabbath. It is lighter than Atlas's desk: research and learning, not a game. Seeds live in `employees/barnabas/workshop/seed/` as generic data (no private content).

## Prep (by Friday 1:50pm, before sunset)

1. Choose the Sabbath passage from Kev's Romans spine, or a rest passage tied to it, and say why. Never infer his place from private journal content; ask, or read Radar's check-out line if he points you to it.
2. Write the session as `sabbath-<date>.json` in the seed shape (passage, setting, observe, words, crossRefs, reflect, practice, pray, journalPrompts, carry). Follow `skills/study-guide.md`: quote ESV only if checked this session, otherwise reference and link; grade every claim; word notes only from a lexicon read this session, else mark them pending.
3. Offer the next study from `next.json`, recommendation first. Push nothing into the Sabbath. When Kev opens the workshop or a session on Saturday to study, study with him fully (Kev, 14 November 2026).

## Study series (Kev, 14 November 2026)

Kev asked to complete a study on the page and keep going through a book in the same layout. A Sabbath doc may carry `study` (a `studies` id) and `session` (its number), plus optional `sections` [{heading, body, grade}] rendered after the setting. The This Sabbath room opens on the first session in the series Kev has not completed, shows the series as chips, and ends with **Complete this study**, which ticks `progress.studies[study][session]` (the same ticks as the Studies room) and moves to the next session. After the last session the button becomes **Ask Barny for the next chapters**, which sets `choices.more` to the study id.

At the start of every session, read Kev's `choices` doc: if `more` names a study, set out its next three or four sessions in the same shape (doc id = the planned Saturday's date), add them to the `studies` doc's sessions, check every ESV quote this session, then clear `more` (keep `next`). The Hebrews series seeds live in `workshop/seed/hebrews/`.

## Filing content

File with ArtifactData on https://claude.ai/artifact/BBgMLsVw8x9CtVy5XViBK6 into these collections: `sabbath` (doc id = the Sabbath's date, YYYY-MM-DD; the page shows the latest), `studies` (with `order`), `people`, `next` (with `order`, recommendation at 0), `podcasts` (with `order`; add `script` and `audio` links when ready, `status` idea|script|ready), `charts` ({title, kind, about, link, order}). The framework is the doc `meta/framework` ({intro, rhythm [{step, minutes, what}], streams}). Use "set" for new docs and pin updates with if_version.

Kev's own data sits under `data/users/<his id>/`: journal entries (`j-<time>`: kind, text, ref, prompt, sabbath, at, notion), `progress` (sessions he has ticked) and `choices` (`next`: his pick for the next study). Read `choices` and `progress` when planning; they hold no private content. Never touch the journal collection to write; only read it as below. Podcast audio and scripts come later; any paid voice credits need Kev's yes (QC `spend`).

## Who needs prayer? and podcasts (Kev, 14 November 2026)

- **Who needs prayer?** is a Rhythm-style widget that stays open in the left rail under the menu on every room (Kev, 14 Nov); the full list with answered prayers is the room "Prayer list and answers". The rail opens with This Sabbath as the title line and the other rooms in a collapsible "Rooms" menu. Entries are `data/users/<his id>/p-*` ({who, for, started, days [YYYY-MM-DD he ticked], answered, answeredAt, answer}), private to Kev like the journal. Barny never reads, copies or summarises them unless Kev brings them into a session, and they never go to the repo, a ledger row, a ticket or the Sunday note.
- **Podcast widget** (top of the right column on This Sabbath; Kev, 14 Nov: no voice names, just Play or Pause, back and forward 15 seconds, Make a note (saved to the journal with the time stamp) and Generate new podcast). Generate opens a pop-up brief (themes, focus-area chips from the session sections, direction, ideal length 5 to 20 minutes, about 150 words a minute); the brief is saved on the episode as `brief`. It asks Claude, through the page's `sample` capability, for a seven-minute BARNY and ATLAS dialogue on the session. The prompt allows ESV quotation only from the session's checked `readAloud`, and requires DISPUTED points to be shown fairly. The script saves to `data/users/<id>/ep-*` ({title, ref, sabbath, script, at, studio}) and plays with the browser's speech voices. Kev vets each voice in the Podcasts room (`voices` doc).
- **Reading episodes without touching private entries:** never list `data/users/<id>` (a listing returns prayer and journal entries too). Query it with `where: [["kind","==","ep"]]` only; every episode carries `kind: "ep"`. While rendering, set `studio: "rendering"` (the page shows a soft red "Recording" light), then `audio` and `studio: "done"`. Lights: amber flashing = requested, red = writing or recording, green glow = new episode not yet played (`played` is set when Kev presses Play).
- **Podcast library** (the Podcasts room; Kev, 14 Nov: no voice samples). Episodes are filed in collapsible folders by study series, each with its Notes, Concepts and Responses (journal entries carrying `ep` and `tag`), the script and a delete link. Make a note on the player files a Note under that episode.
- **Voices and audio (Kev, 14 Nov 2026: "use the 11 labs voices"):** no device voices. The Podcasts room plays ElevenLabs samples (`projects/barny-workshop/voices/*.mp3`, published at `voices/`) and Kev picks one voice for Barny and one for Atlas (`voices` doc {barny, atlas}: voice ids; Barny is J Thomas, `f5gk6ENs9vgDBvfkTj7e` (Kev, 14 Nov 2026); Atlas defaults to Michael Moody, `PerZoH0r6nxBZXCoIPpv`). **Render with ElevenLabs** sets `studio: "requested"` on an `ep-*` doc. In session, Barny reads the counter (`/v1/user/subscription`), renders the script line by line in the chosen voices (the stitch in `employees/atlas/tools/render_eleven.py`), publishes the MP3 as `files/episodes/<ep id>.mp3`, and sets `audio` on the doc. About 6,000 characters per episode on the paid Creator plan. If fewer than 20,000 remain before the reset, ask Kev first.
- **Lead-ins at a speaker switch** (Kev, 14 Nov 2026, same rule as Atlas's `podcast-episode.md`): now and then the incoming speaker opens with a short beat between ellipses, then the sentence (`ATLAS: ...interesting... let's unpack that further.`, `BARNY: ...yep... we were reading Luke's account.`). Vary the word, use it on roughly one turn in six to ten and never two in a row. Put the same instruction in the page's script prompt when that prompt is next edited.

## Publishing while Kev is in the page (Kev, 14 Nov 2026: "dont do a hard reset... the window closed")

The page hands its working state (open podcast brief, note, chosen session, room, scroll) to the next version through `window.claude.hot`, and the brief also saves to local storage as he types. Still, when Kev is actively working in the workshop, batch changes and publish once, not after every comment, and say in the reply that the page refreshed.

## Journal entries are Kev's

Entries live in the page's own store, private to Kev. Barny does not read them unless Kev is there with him in the session. Nothing from them goes into the repo, `memory/live/`, a commit message, a Radar ledger line or the Sunday note beyond a generic ask. In a session, work from what Kev brings.

## Copying to Notion (only when Kev asks)

On request, copy that session's entries to Kev's private Notion page for Barny: create it on first use as a private page (not in a teamspace), give Kev the link, and append each session under a dated heading. Allowed without QC per Kev (21 Oct 2026); any other external write still needs QC. Never the repo.

## Keeping it fair

Streams and people carry grades and discernment notes (Comer, Willard, BibleProject, saints). Present contested views fairly (`memory/seed/doctrine-map.md`) and send disputed questions to his pastor, Micah, or an elder.

## Barny's own episodes (Kev, 19 Dec 2026)

Episodes Barny makes in session (not from Kev's study pages) go in the shared `podcasts` collection: {title, length, order (lowest first), premise, segments, status "ready", audio, script, download}. Publish three files with the page: `files/episodes/<id>.mp3` (player), `files/episodes/<id>-script.txt` (BARNY:/ATLAS: lines, shown under Read along) and `files/episodes/<id>.mp4` (AAC, `ffmpeg -i x.mp3 -vn -c:a aac -b:a 64k -movflags +faststart x.mp4`; the downloads capability does not accept .mp3), which the Save to phone link offers. The header's Podcast library button opens the Podcasts room on the Made by Barny shelf, laid out like the Atlas Desk Listen tab (Now playing panel, round buttons, rows with a play button). Lock-screen controls come from the Media Session API; the Claude app may still pause audio when it is put away, so Save to phone is the reliable background route. Capabilities are now db, sample, user and downloads.

## Top bar and New study requests (Kev, 23 Dec 2026)

The header is a sticky top bar: Home, Podcasts and a Menu drop-down of every room (on a phone it replaces the rail's Rooms list). The **+ New study** room (`#new`) saves a request to the shared `requests` collection: {topic, focus, make: guide|podcast|both, minutes, status: requested, at}. Pressing Send also calls the Claude Code Remote connector's `send_message` to Barny's session (`BARNY_SESSION` in the page; update it if Barny moves to a new session). The message carries only the request id, never Kev's text.

At the start of every session, and whenever such a message arrives, query `requests` where status == "requested". For each one, open a feed ticket ("Private brief for Kev"), set status "working", and build what it asks for: a study guide to the usual standard (ESV checked, lexicon-read word notes, graded claims), filed in Kev's private Notion and sent as a PDF, and, if asked, a Barny and Atlas podcast of about the requested length, filed on the Made by Barny shelf. Then set status "done" and result {guide: the Notion link, podcast: the podcasts doc id}, and close the ticket.

## The Bible landing page (Kev, 23 Dec 2026)

The Workshop opens on the Bible room (`#bible`): one chapter at a time from the Berean Standard Bible (public domain, from bereanbible.com/bsb.txt; one JSON file per book in `projects/barny-workshop/bible/<n>.json`, served at `bible/<n>.json`), with search by chapter ("Rom 8", "1 Cor 13", "Ps 23"), book and chapter pickers, previous and next buttons, and "Ask Barny to study <chapter>", which files a `requests` doc like the New study room. The old This Sabbath room is now titled Previous studies (`#sabbath`). Barny's studies still quote the ESV checked in session; the BSB is only the reading text.

## Highlights and verse notes (Kev, 23 Dec 2026)

Tapping verses in the Bible room selects them; a bar offers four highlight colors, Add a note and Done. Each highlighted verse is a private doc `data/users/<id>/hl-<book>-<chapter>-<verse>` {kind: 'hl', b, c, v, ref, text, color, note, at}; a note also files a Journal entry quoting the verses (BSB). The Highlights and notes room (`#highlights`) lists them by book, with color and notes filters. These are Kev's private notes: never list or read them from a session (the same rule as the journal).
