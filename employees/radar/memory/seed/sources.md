# Sources Radar reads and writes (verified 4 October 2026)

| System | What | Identifier |
|---|---|---|
| Notion ledger | Daily Catch-Up Items database (the ledger) | data source `collection://be709daf-ca63-4687-9295-e329e54f87bf`; database https://app.notion.com/p/d18ce0753b65404a86e4992be19124df; parent page "Daily Catch-Up Log" https://app.notion.com/p/3ce25d7d12f48110b9f2d1dcda440b90 |
| Notion journal | Eden Journal database: one row per note Kev wrote, tagged by client, search, people, topic, type; seeded with the week of Sep 28 (issue 1) | data source `collection://61f6bc1d-5d84-43c3-b946-5bf602a35897`; database https://app.notion.com/p/77f7147290074855b76e2e5b1a8e4e22 |
| Notion hub | Eden Life Master Plan (Hub): cross-project source of truth, synced nightly by the Eden 2.0 and Workshop chat projects | https://app.notion.com/p/3ea25d7d12f4817682defd39712b3674 |
| Drive | "The Eden Daily" folder: delivered Docs, lead sheets, PDFs | folder id `1DvqQIdEi0gt9AEImtR20_T3HdQAa8AaN` |
| Drive | "Eden Daily Archive": Kev's marked-up papers, saved nightly | folder id `19EYZokFjw0KgT-_ollIgYRP11UnTBavN` |
| Google Calendar | Kev - Eden (primary, work; Radar may write holds here) | `kev@edenexec.com`, America/Los_Angeles |
| Google Calendar | Kevin Williams (personal Gmail; read) | `kdt.williams@gmail.com` |
| Google Calendar | Family (Apple calendar subscription; read-only; refresh lag up to a day) | `0nae4cnun4tvm43clph902slbt2tphvl@import.calendar.google.com` |
| Google Calendar | Team calendars (read only when a team event matters): admin@, kunji@, noah@, evan@, bridger@, max@, andrew@, nick@ at edenexec.com | |
| Superhuman | One account | `kev@edenexec.com` |
| Superhuman splits | Important, Team, Finance (Tana at Freeman Solutions, Chris at BSA-CPA, Taxes and Bills label), Coaching Briefs (Cody Ballah daily and weekly briefs), Project List and Resumes, Calendar, Travel, TRU, Cubs & Outdoors, BPO Notes (bpowizard.com), Other | `list_splits` |
| Routines (Claude Code) | 5:30 brief, Sunday to Friday | `trig_01CWiJZcDZS9xJGZrxo5sjVh` |
| Routines | Hourly inbox sweep, weekdays 7am to 6pm (took over the retired Calendar Auto-Fill trigger) | `trig_012VfA1Y4EBzyFoixKVGmNug` |
| Routines | EOD check-out, weekdays (Friday walks the week-review taps) | `trig_01W4kTyfCd7VhMkvt5LDRZ9s` |
| Routines | EOW agent reports, Friday 1:50pm | `trig_019qLwVnxBotcrE3J9gZh4YE` |
| Routines | Friday week review, 3:50pm | `trig_01C69u4TUwZweJPjPjwoz9Yr` |
| Routines | Stand Up Tomorrow, Sunday to Thursday (calendar holds, leads, plain-text Doc for the brief; the paper PDF and its artifact were retired 9 Dec 2026); Saturday builds the Sunday Edition | `trig_016GSTsKArqZBPRZc2ZzFaTj` |
| Routines | Office ticket runner, hourly at :43 from 6am to 10pm Pacific, Sunday to Friday (overnight and Saturday runs cut 9 Dec 2026 by Q's usage audit; Kev created it 22 Oct with the repo and every connector; playbook `ticket-runner.md`). Radar's earlier copy `trig_011ZgL3VQ6xsdJiLeSCoaA1H` is disabled: it had no repo or connectors | `trig_01ErM2iYRtdYp2ZqvRcF8EVh` |
| Routines left alone | Eden Life Hub sync + backup (2am), Hub sync Workshop (2:15am), Daily candidate submission log, Revenue dashboard refresh | owned by the chat projects |
| Repo | Radar's own files | github.com/EdenExec/Agent-Builder, `employees/radar/` |
- **Eden-Core-Values** (Google Doc `1b17pmgnzvhiBO4TkmH_JJNSp407bgrVjfMHbKSBdFmg`): the Seven Pillars with tenets and verses, Mission and Vision (blank), 1/3/5-year traction, the Mission Made Simple worksheet, the six Recruiter Must-Dos, "At Eden we", and "Leaders are Readers. Learners are Earners." Kev, 6 October 2026: "whenever we talk core values, this is what I'm referencing now." Read it before any core values work.
