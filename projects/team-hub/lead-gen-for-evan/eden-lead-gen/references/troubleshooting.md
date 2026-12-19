# Troubleshooting

| Problem | What to do |
|---|---|
| The export screen says enrichment or AI credits | Cancel. Screenshot it. Send it to Kev. Never confirm |
| A ZoomInfo tool other than the three is available to the agent | Turn it off in the connector's tool permissions. Tell Kev if it will not turn off |
| A tool call mentions credits or a charge | Stop the chat. Screenshot it. Send it to Kev |
| ZoomInfo returns a rate-limit error | Wait a minute. Run no more than 6 searches at once |
| The count is far too big | Add a minimum employee count, narrow the titles, split by metro, or export Tier 1 only |
| The count is far too small | Widen titles (Director as well as VP), add nearby metros, drop the has-mobile filter for a count, then put it back before export |
| A company match looks wrong | Check the returned city and employee count. Match one name per call with the state set |
| `clean_export.py` stops on missing columns | It prints the headers it saw. Map them by hand or ask Q to add the new header names to the script |
| Many rows flagged "sub or homebuilder" | Read the company names. Delete the ones that are subs or homebuilders; keep GCs whose name only sounds like one |
| A person works at an Eden client | Delete the row. If a client is missing from `client-exclusions.md`, tell Kev |
| The sheet has a phone pasted into a note or chat | Delete it there. Phones live only in the Mobile and Direct columns |
| You exported the same list twice | Tell Kev. Never export a list a second time |
| Q's load reports errors | Q lists refs only. Fix those rows on the sheet and ask Q to re-run; the loader skips everything already done |
| Your client list is out of date | Ask Kev or Radar for the latest package and re-install it |
