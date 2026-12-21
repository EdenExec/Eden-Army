# Load a lead sheet into a Crelate bucket (Q)

Built 8 Dec 2026 from the first live run (Evan's BD Bucket - Florida, Job #8924: 314 rows, 212 created, 102 already in Crelate, 5 mobiles filled, 0 errors). Tool: `workshop/workforce/crelate-bucket.ts`. Recruiters ask for this through the hand-off in `projects/team-hub/lead-gen-for-evan/eden-lead-gen/references/crelate-handoff.md`.

## Two services

| Service | When | Gate |
|---|---|---|
| **Pre-export check** | A recruiter has a free-search list (names, titles, companies) and has not exported yet | None. Read-only, free |
| **Bucket load** | A finished lead sheet is in Drive | QC `write_external`, Kev's two taps |

## Pre-export check

1. Read the sheet from Drive (CSV via the Drive connector) into the scratchpad. Never into the repo.
2. `node workshop/workforce/crelate-bucket.ts check <sheet.csv> --out <scratch>/check.json`
3. Write back to the recruiter, counts only: how many are already in Crelate with a mobile (strike them from the ZoomInfo list before export, they cost a credit for nothing), how many are in Crelate without one, how many are new. Give the refs of the rows to strike, never names next to numbers.

On 8 Dec, 95 of 314 already had a mobile in Crelate. That is about 30% of the export spent on numbers Eden already had.

## Bucket load

1. Ticket on the feed (ask in the recruiter's words, via Radar or Kev).
2. Pull the sheet CSV to the scratchpad. Confirm the columns in `sheet-format.md` are there; find columns by header name.
3. Run `check` (above). Post the counts on the ticket.
4. `npm run qc -- submit q write_external "<bucket name>: load <N> leads into Crelate" "<detail>"`. The detail says: the job name, owner, Leads / Buckets, dedupe rule, mobile-fill-only-if-blank for existing people, one note on new people, DNC note, no tags, counts only. Gate the ticket with `npm run qc -- exact <id>`.
5. **Never wait on a tap (Kev, 15 Dec 2026: "you should be alerted when I two tap approval. You should never wait. Once I click go, rip.")** A tap writes `actions/sync-qc-<id>` in the Command Center database, and that write does not wake this session. So right after raising a QC item, arm a check with `send_later` in 5 minutes. Re-arm it while any Q item is pending, and stop when none are. Check for the tap at the start of every turn too.
6. When Kev taps: `ArtifactData get` the `actions/sync-qc-<id>` doc with `out_dir`, then `npm run qc -- office-approve <id> --action <file>`.
7. Find the owner's Crelate user id from a job they own (`jobs?name=<their name>`, read `Owners`).
8. `node workshop/workforce/crelate-bucket.ts load <sheet.csv> --check <check.json> --qc <id> --job "<bucket name>" --owner-id <id> --state <scratch>/state.json`
9. Verify: `contacts?job_ids=<job>&total_count=true` equals the row count; the job reads Leads / Buckets.
10. Close the ticket with counts, tell the recruiter (through Radar or Scout) the job number, and every time add: "Please tag the whole list in Crelate today, per the tagging protocol." Kev, 10 Dec 2026: the bucket owner tags the whole list after the load, so the loader never tags.

## What the loader does, and the lessons in it

- Job: created once (found by name on a re-run), owner set, Recruiting workflow, moved to **Leads / Buckets** (the create lands in "Build Leads"; the stage-change endpoint only takes multipart).
- Match: LinkedIn handle first, then name plus the first 8 letters of the company. A LinkedIn search link never counts as a match.
- New person: one contact with name, title, company (linked when Crelate has the company, otherwise text on the position and in the note), mobile, direct, work email, LinkedIn, city and state. One note: `Eden lead load <date> (ZoomInfo).` plus time zone, company if unlinked, and `ZoomInfo DNC flag on mobile.` when Phone notes says DNC.
- **Crelate's own duplicate check is stricter than ours** (it matches on email and phone too). A 409 names the existing record; the loader links it and treats the person as existing. 21 rows were caught this way on 8 Dec, all from the 29 name-only matches: a name-only match is usually the same person after a job change.
- Existing person: re-read the record, fill the mobile **only if blank** (`PhoneNumbers_Mobile`, not `PhoneNumbers`, holds it), change nothing else, no note.
- Everyone goes on the bucket at **Dawg Pound** (first stage).
- Checkpointed state file: a re-run skips everything done. Errors print status and endpoint only.
- The name filter on `jobs?name=` returns 500 on an apostrophe; the loader searches on plain words and compares names exactly.

## Never

- Never load without the approved QC item. Never load a sheet with client staff on it (check `client-exclusions.md`; Crelate Client status wins).
- Never change owner, status, notes or other fields on an existing person. Never add tags (the recruiter tags).
- Never put a sheet, a state file or a phone number in the repo, a ticket, chat or a log.
