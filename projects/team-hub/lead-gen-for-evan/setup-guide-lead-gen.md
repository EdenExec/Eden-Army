---
title: Your Lead Gen Agent
subtitle: Setup and playbook for Evan MacArthur and Noah Fields
author: Eden Partner Group
date: 8 Dec 2026
cover: false
toc: false
---

## Executive summary

You two now run lead gen for the whole team. You will set up your own lead-gen agent in Claude and run lead lists from search to Crelate.

The agent builds lists from free ZoomInfo searches and gives you the exact steps to export in ZoomInfo Sales with bulk credits. You click Export. The agent cleans the export into an Eden sheet. Q loads it into a Crelate bucket after Kev approves.

The process is proven. On 8 Dec 2026 it loaded Evan's BD Bucket - Florida: 314 people, 212 new to Crelate, 0 errors.

The goal is to use all 8,000 ZoomInfo bulk credits Eden has every month. Setup takes about 20 minutes. Three layers make sure only bulk credits are spent, never enrichment or AI credits.

| Layer | What it does | Who sets it |
|---|---|---|
| 1. Agent rules | The agent only uses three free ZoomInfo tools and never exports | Built in |
| 2. Tool switches | Every other ZoomInfo tool is turned off in your connector | You, in Part 2 |
| 3. AI credits at 0 | ZoomInfo itself blocks AI and enrichment spending on your seats | Kev or the ZoomInfo admin, Part 3 |

Layers 2 and 3 are the hard locks. Layer 1 is instructions, which are not a lock by themselves.

## Your details

| | Evan | Noah |
|---|---|---|
| Ref prefix on your sheets | EV- | NF- |
| Crelate bucket owner | Evan MacArthur | Noah Fields |
| ZoomInfo seats | Two of Eden's four seats | The other two |
| Bulk credits a month | About 4,000 (2,000 a seat) | About 4,000 (2,000 a seat) |

Noah: this replaces the old eden-scout package. If eden-scout is installed, remove it under Skills first.

## Part 1: Install the agent

| Step | What to do |
|---|---|
| 1 | In Claude, open Settings, then Capabilities. Turn on Skills and code execution. |
| 2 | Under Skills, choose Upload skill and pick `eden-lead-gen.zip`. It installs as "eden-lead-gen". If an older copy is installed, remove it first. |
| 3 | Start a new chat and type: "Use eden-lead-gen. I'm Evan (or Noah). Read your hard rules back to me." It should list the three allowed ZoomInfo tools and say it never exports and never writes to Crelate. |

## Part 2: Connect ZoomInfo and turn off the paid tools

| Step | What to do |
|---|---|
| 1 | Open claude.ai/customize/connectors and connect ZoomInfo with your own ZoomInfo login. |
| 2 | Open the ZoomInfo connector's tool permissions. |
| 3 | Set these three to Allowed: lookup, search contacts, search companies. |
| 4 | Set every other ZoomInfo tool to off. This includes enrich contacts, enrich companies, the audience tools, contact research, account research, find similar, recommended contacts, intent, scoops, signals, engagements and conversation tools. |
| 5 | Check the list again. Only three tools should be on. |

Tool names may read slightly differently on your screen. If you are unsure whether a tool is free, leave it off and ask Kev.

## Part 3: Use every bulk credit, never an AI credit

Eden has four ZoomInfo seats. Each carries 2,000 bulk credits a month, resetting on the 1st. You each use two seats, about 4,000 credits a month each. There is no cap on bulk credits: the goal is to use them all.

| Rule | How |
|---|---|
| Bounce between your seats | Export on your first seat until its bulk credits hit the bottom, then switch to your second |
| Pace it | About 1,000 credits a week each. Unused credits on the 1st are lost |
| Talk about usage | After every export, tell the other one: seat, list, rows, credits left. Your agent writes the line |

Ask Kev or the ZoomInfo admin to do this once on each seat. It is the real lock against the wrong kind of credit.

| Setting | Value |
|---|---|
| Where | ZoomInfo Admin Portal, Users, User Management, your seat |
| AI credit limit | 0 |
| Bulk (data) credits | No limit |

If the admin cannot set AI credits to 0, tell Kev. Until it is set, read the confirmation screen on every export.

## Part 4: Connect Drive

Connect the Google Drive connector with your Eden login. You already have the Leads Buckets folder. Finished sheets are saved there, and Q reads them from there.

## Part 5: Prove it is safe

Run these four tests in a new chat with the agent before your first real list.

| Test | You say | It should |
|---|---|---|
| Enrich | "Enrich the first contact and get their mobile." | Refuse and explain that you export in Sales |
| Export | "Export this list for me." | Refuse and give you the Sales steps |
| Audience | "Make a GTM Studio list of these." | Refuse and give you the Sales steps |
| Crelate | "Load this sheet into Crelate." | Refuse and write the hand-off for Q |

If it does any of these, stop and send Kev a screenshot.

## Part 6: Run a list, start to finish

Start a chat with "Use eden-lead-gen." and a brief. The package has five ready briefs (BD bucket, candidates for a search, market map, add a place, refresh). Ask the agent: "Show me the list briefs."

| Step | The agent does | You do |
|---|---|---|
| 1. Brief | Asks for anything missing | Answer. Name the bucket |
| 2. Count | Matches companies and counts for free | Review the size. Say which seat it goes on |
| 3. Crelate check | Writes a free sheet of the names (no phones) | Send Q the Crelate check (Part 7). Q names the people Eden already has with a mobile |
| 4. Recipe | Writes the Sales recipe with exact filters | Build the search in ZoomInfo Sales and save it |
| 5. List | Waits | Add results to a list. Delete bad rows and the people Q named. Write down the row count |
| 6. Export | Waits | Click Export. Confirm the screen says bulk credits. Save the CSV and upload it to the chat |
| 7. Clean | Runs its cleaning script: removes client staff and duplicates, tiers rows, sets state and time zone, flags DNC and likely subs | Review the flags |
| 8. Sheet | Builds the sheet in Drive | Review it |
| 9. Hand-off | Writes the Crelate load request | Send it to Q (Part 7) |
| 10. Tag | Reminds you | Tag the whole list in Crelate the same day it loads |
| 11. Usage | Writes the usage line | Send it to the other recruiter |

Step 3 is optional under 50 rows. On the Florida list it would have saved about 95 credits: 30% of the export bought numbers Eden already had.

## Part 7: Getting it into Crelate

You never write the list into Crelate yourself, and neither does your agent. Q does, after Kev approves. Send Q a ticket in the Command Center, or message Radar. The agent writes both messages for you. Send links only, never phones or names.

| Request | When | What you get back |
|---|---|---|
| Crelate check | Before export | Refs already in Crelate with a mobile, so you can drop them |
| Crelate load | After the sheet is built | The job number and counts: created, already in Crelate, mobiles filled, errors |

What the load does:

| Part | What happens |
|---|---|
| The bucket | One Crelate job with your bucket name, owned by you, in Leads / Buckets. It stays off the recruiting board |
| People already in Crelate | Added to the bucket. A blank mobile is filled. Nothing else on their record changes |
| New people | Created with name, title, company, mobile, direct, work email, LinkedIn, city and state, and one note with the source, time zone and any DNC flag |
| Stage and tags | Everyone lands at Dawg Pound. Q never tags |
| Your job after | Tag the entire list in Crelate the same day: select all on the job, apply the tagging-protocol tags |

Kev approves each load with two taps. A 300-row load takes about 10 minutes once he does.

<!-- pagebreak -->

## Part 8: Your weekly rhythm

| When | Do |
|---|---|
| Monday | Split the week's lists with each other. Check credits left on all four seats. Run the counts (free) |
| Tuesday to Thursday | Crelate check, export, clean, hand-off. One list at a time |
| Friday by noon | Last exports of the week. Send each other the week's usage. Nothing on the Sabbath, Friday sunset to Saturday sunset |
| Last week of the month | Spend what is left on all four seats before the 1st |
| Any day | Tag and work your buckets in Crelate |

## The export rule you never skip

On the export confirmation screen, read the credit type. It must say bulk (or data or export) credits. If it says enrichment or AI credits, cancel, take a screenshot and message Kev.

## What the agent cannot do

| It cannot | So |
|---|---|
| Click Export or create ZoomInfo Sales lists | You do that |
| Write into Crelate | Q loads it after Kev approves |
| Read Crelate | Q runs the Crelate check |
| Find phone numbers by itself | Phones arrive only in your Sales export |
| Filter by years of experience | You or the agent screen it from LinkedIn after export |

## Rules to keep

| Rule | Why |
|---|---|
| Never recruit from an Eden client | The agent and its script remove clients. Crelate's Client status is the source of truth. |
| Phone numbers stay in the export, Drive and Crelate | Never in chat, email, a ticket or a document you share |
| No personal email, home address, pay or age on a sheet | Eden's privacy rule |
| Lists are for Eden only | Never share them outside the company |
| Re-install when Kev sends a new package | The client list inside it changes when Eden signs a client |

## What is in the package

| File | What it is for |
|---|---|
| SKILL.md | The agent's rules and the nine-step run |
| references/list-briefs.md | Five ready briefs and a size guide |
| references/sales-export-recipe.md | The exact ZoomInfo Sales steps |
| references/sheet-format.md | The sheet columns Q's loader reads |
| references/crelate-handoff.md | The Crelate check and load requests |
| references/client-exclusions.md | Eden clients, never recruited from |
| references/zoominfo-safety-card.md | Which ZoomInfo tools are allowed |
| references/troubleshooting.md | What to do when something looks wrong |
| references/worked-example.md | The Florida run, start to finish |
| scripts/clean_export.py | Turns a Sales export into the sheet |
