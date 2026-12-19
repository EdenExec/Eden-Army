# Scorecard numbers audit · week of 14 Dec (Fri 11 Dec to Thu 17 Dec)

Kev, 18 Dec 2026 (comment on Bridger's desk, Numbers tab): "these are not accurate for everyone's scorecard we need to audit this."

Method: `node workshop/workforce/scorecard-audit.ts --week-ending 2026-12-17` (read-only). It pulls every Crelate activity in the window (11,217 rows), credits each roster person by owner (the scorecard rule) and by creator, and lists the activity types the scorecard does not count. CloudTalk outbound calls give dials. Counts only; no names.

## What the scorecard counts matches Crelate

For the eight activity types it counts (RP, MP, Resume, PTC, Submittal, FTI, Industry Info, Flip Marketing), the desk numbers equal a raw recount, owner-credited:

| Person | RPs | Resumes | PTCs | FTIs | MPs | Subs |
|---|---|---|---|---|---|---|
| Evan | 99 | 4 | 4 | 1 | 7 | 1 |
| Noah | 71 | 4 | 3 | 1 | 5 | 2 |
| Juice | 64 | 3 | 1 | 2 | 4 | 1 |
| Bridger | 85 | 1 | 3 | 1 | 1 | 1 |
| Evan M | 144 | 8 (7 unique) | 1 | 0 | 0 | 1 |
| Nick | 57 | 6 | 3 | 3 | 16 | 1 |

## Where the numbers go wrong

1. **Activity the card never shows.** The Numbers tab shows dials, RPs, days at 15, resumes, PTCs and FTIs only. It leaves out, this week:
   - LVMs: Evan M 340, Juice 60, Noah 58.
   - Referrals: Bridger 22, Evan 7, Evan M 10, Noah 7, Juice 6, Nick 5.
   - Screens: Evan 8, Bridger 6, Juice 2, Noah 1.
   - Interviews/meetings: Bridger 4.
   - MPs and submittals are pulled but not displayed.
   These are all on Kev's scorecard list (screens, referrals, LVMs), so a desk can look thin when the week was full.
2. **Credit by owner, not by who logged it.** Activities where the recruiter is owner but someone else logged them count for the recruiter:
   - Evan has 2 PTCs and 1 FTI logged by someone else.
   - Juice has 1 PTC and 2 FTIs logged by someone else.
   - Noah has 1 MP logged by someone else.
   - Six to eight activities a week are shared between two owners and count for both.
3. **Dials for Nick and Kev.** CloudTalk shows no outbound calls for either this week (Nick has 57 RPs logged), so their dials read 0. They dial from another line.
4. **Unique contacts, not activities.** Resumes, PTCs, FTIs, MPs and submittals count each contact once a week (Evan M: 8 resume activities, 7 people). Someone counting their own activities will get a higher number.

## Fixes proposed (none made; counting rules are Q's)

- Q: add LVMs, Referrals, Screens and Interviews to the prefill and the board; show MPs and submittals on the Numbers tab. Ticketed.
- Kev to decide: credit by owner (now) or by who logged it.
- Kev to decide: show both the activity count and the unique-people count for resumes and PTCs.
- Nick and Kev: dials from their actual line, or mark dials "not tracked" on their cards.
- The page change lands outside the Thursday 5pm to Sunday 5pm freeze, so Monday 21 Dec.
