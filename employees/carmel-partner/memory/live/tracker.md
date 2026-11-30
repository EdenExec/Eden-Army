# The Carmel Tracker

- URL: https://claude.ai/artifact/GTjZyx5ZNEn7hnEoZXbPhH (private to Kev; published 19 Nov 2026; sharing unchanged)
- Source: `projects/carmel/tracker/index.html` (no data in the page; every row is in the database)
- Capabilities: `db` with one rule (root read and write at `interact`, so a view-only share sees nothing) and `user`
- Collections: `roles`, `candidates`, `people`, `comms`, `steps`, `eod`, `log`, `hours`, `rates`, `weeks`, `scorecards`, `reviews` (fields in `skills/tracker-keeping.md`)
- Seeded 19 Nov 2026: 10 roles, 24 next steps, 22 people rows, 9 comms rows, 11 EOD lines. `candidates` left empty: Kev or the agent adds them with the page's form or `ArtifactData`.
- Sharing with Michael or Noah: Kev's call, from the page's Share menu, at Contributor (they can then write). The Client view toggle hides fee basis and internal notes; never shared with a hiring manager without Kev's yes.
- 30 Nov 2026: the page source in the repo was rebased on the live version (it had moved ahead: Pipeline, Process, Scorecards, HA review tabs) and a Call log tab added (collection `log`, internal only). Always read the live page before republishing.
