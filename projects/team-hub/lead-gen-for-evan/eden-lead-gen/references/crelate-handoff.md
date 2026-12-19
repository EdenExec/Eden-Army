# Crelate hand-off

You never write to Crelate. Q (Eden's systems agent) loads finished sheets after Kev approves. There are two requests the recruiter can send. Write them for the recruiter to paste; they send them through Kev's Command Center (a ticket on Q's desk) or by messaging Radar.

## 1. Crelate check (before export, free)

Send this when the free list is sized and before the recruiter exports. It saves credits: on the first run, 95 of 314 people were already in Crelate with a mobile.

> **Crelate check for Q.** Sheet: `<Drive link>`. `<N>` rows, refs `<first>` to `<last>`. Please tell me which refs are already in Crelate with a mobile, so I can drop them before I export.

Q replies with counts and refs only. The recruiter deletes those people from the ZoomInfo list, then exports.

## 2. Load into Crelate (after the sheet is built)

> **Crelate load for Q.** Sheet: `<Drive link>`. Bucket name: `<bucket name>`. Owner: `<recruiter>`. `<N>` rows. Built from ZoomInfo export `<date>`. Client staff removed: yes. Tags: I'll add my own.

### What happens next

| Step | Who | Time |
|---|---|---|
| Q checks every row against Crelate and posts the counts | Q | 5 to 15 minutes |
| Kev approves the load with two taps in the Command Center | Kev | When he sees it |
| Q loads it and posts the result | Q | About 10 minutes for 300 rows |

### What the load does

- Creates one Crelate job with the bucket name, owned by the recruiter, in **Leads / Buckets**. It is not an active job order, so it stays off the recruiting board.
- Matches each row to Crelate by LinkedIn, then name plus company. Crelate's own duplicate check also catches people by email and phone.
- **Already in Crelate:** added to the bucket. If their mobile is blank, the sheet's mobile is added. Nothing else on their record changes: not the owner, status, notes or tags.
- **New:** a contact is created with name, title, company, mobile, direct, work email, LinkedIn, city and state, plus one note: "Eden lead load `<date>` (ZoomInfo)", the time zone, and "ZoomInfo DNC flag on mobile" when Phone notes says DNC.
- Everyone lands on the bucket at the first stage, **Dawg Pound**.
- No tags. The bucket owner tags the whole list in Crelate right after (below).
- Q reports counts only: created, already in Crelate, mobiles filled, errors.

### After the load: tag the whole list (required)

Kev, 10 Dec 2026: every list loaded into Crelate gets tagged, and the bucket owner does it.

1. Open the job in Crelate (Q gives the job number). Everyone is at Dawg Pound.
2. **Tag the entire list right away** in Crelate: select all on the job, then apply the tags Eden's tagging protocol calls for. Do it the same day as the load.
3. Tell Q or Radar "tagged" so the ticket can show it. Then work the list the way you work any bucket.
4. Respect the DNC note: it is a ZoomInfo flag, not a Crelate block. Kev decides the calling rule for each list.

## What makes a load go wrong

| Problem | Fix before you send |
|---|---|
| Columns renamed or reordered | Keep the exact headers in `sheet-format.md` |
| Client staff on the sheet | Re-run `clean_export.py` with the current client list |
| Two people share one ref | Refs are unique per row; never reuse one |
| Phones or names pasted into the message | Send the link only |
| List loaded but never tagged | Tag the whole list in Crelate the same day. Q's tool never tags |
