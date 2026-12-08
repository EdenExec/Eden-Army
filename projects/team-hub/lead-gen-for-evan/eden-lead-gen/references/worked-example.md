# Worked example: Evan's BD Bucket - Florida (8 Dec 2026)

The first list taken end to end through this process. Counts only.

| Step | What happened | Result |
|---|---|---|
| Brief | Florida GC operations leaders for business development. Evan tags them himself in Crelate | Bucket name "Evan's BD Bucket - Florida" |
| Count | Free ZoomInfo search with has-mobile | 314 people |
| Export | Sales export, bulk credits | 314 rows, 163 with a ZoomInfo DNC flag on the mobile |
| Sheet | Built in the sheet format, refs BD-FL-001 to BD-FL-314 | 314 rows, client staff removed |
| Crelate check | Q matched every row, read-only | 81 already in Crelate, 29 name-only, 204 new |
| Approval | Kev, two taps in the Command Center | Same day |
| Load | Q's loader | Job #8924, Leads / Buckets, owner Evan |

## The load result

| Count | Number |
|---|---|
| On the bucket at Dawg Pound | 314 |
| New contacts created, each with a note | 212 |
| Already in Crelate (81 from the check, 21 caught by Crelate's own duplicate check) | 102 |
| Already in Crelate with a mobile | 95 |
| Mobiles filled where Crelate had none | 5 |
| Errors | 0 |

## What we learned

1. **About 30% of the export bought numbers Eden already had.** 95 people were in Crelate with a mobile. A Crelate check before export (free) would have saved those credits. It is now step 4 of every run over 50 rows.
2. **A name-only match is usually the same person who changed jobs.** 29 rows shared a name with a Crelate contact at another company. Crelate's own duplicate check (email and phone) proved 21 of them were the same person, so they were linked, not duplicated. Only 8 were new people.
3. **The loader trusts Crelate's duplicate check.** When Crelate refuses a create as a duplicate, the loader links the existing record and treats the person as already in Crelate. Nothing is created twice.
4. **Only 42 companies were already in Crelate.** For the rest, the company name rides on the contact's position and in the note. Ask Kev if a bucket's target companies should be created in Crelate first.
