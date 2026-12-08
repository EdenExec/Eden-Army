# Sheet format

One Google Sheet per list, titled `YYYY-MM-DD · <purpose or client> · <role or place> · N leads`. Columns in this order:

Ref, #, Tier, Name, Mobile, Mobile source, Direct, Phone notes, Business email, Title, Company, Company type, Trade, City, State, Time Zone, LinkedIn, ZoomInfo profile, In Crelate, Fit note, Source, Note, Owner.

| Column | Rule |
|---|---|
| Ref | Recruiter prefix, list code and a number, for example EV-BD-FL-001. Never reuse a ref |
| Tier | 1: the target seat (VP, SVP, COO, director of construction or operations). 2: other directors, general superintendents, operations managers. 3: non-operations titles or long shots |
| Mobile, Mobile source | From the Sales export. Mobile source: "ZoomInfo export" |
| Phone notes | `DNC` when ZoomInfo flags the mobile do-not-call. Q's loader reads this and notes it in Crelate |
| Owner | The recruiter's first name. Q uses it for the bucket owner |
| City, State, Time Zone | Three separate columns. State is two letters. Time Zone is PST, MST, CST or EST. Use the person's location, otherwise the company office city with "office location" in Note |
| LinkedIn | The profile URL. If blank, use `https://www.linkedin.com/search/results/people/?keywords=First%20Last%20Company` |
| Business email | Business email only. Never a personal email |
| Never include | Home address, pay, age, personal email |
| Source | "ZoomInfo export" and the date |

`scripts/clean_export.py` builds this layout from a Sales export. Q's Crelate loader finds columns by these exact header names, so never rename them.

Check the export file before building: row count matches the list, no duplicate people, no client staff, no homebuilders or trade subs.
