---
title: Your Lead Gen Agent
subtitle: Setup guide for Evan MacArthur
author: Eden Partner Group
date: 8 Dec 2026
cover: false
toc: false
---

## Executive summary

You will set up your own lead-gen agent in Claude. It builds lists from free ZoomInfo searches, sizes them, and gives you exact steps to export in ZoomInfo Sales with bulk credits. You click Export. The agent never does.

Setup takes about 20 minutes. Three layers keep enrichment and AI credits from ever being used.

| Layer | What it does | Who sets it |
|---|---|---|
| 1. Agent rules | The agent only uses three free ZoomInfo tools and never exports | Built in |
| 2. Tool switches | Every other ZoomInfo tool is turned off in your connector | You, in Part 2 |
| 3. Credit cap | ZoomInfo itself blocks AI and enrichment spending on your seat | Kev or the ZoomInfo admin, Part 3 |

Layers 2 and 3 are the hard locks. Layer 1 is instructions, which are not a lock by themselves.

## Part 1: Install the agent

| Step | What to do |
|---|---|
| 1 | In Claude, open Settings, then Capabilities. Turn on Skills and code execution. |
| 2 | Under Skills, choose Upload skill and pick `eden-lead-gen.zip`. It installs as "eden-lead-gen". |
| 3 | Start a new chat and type: "Use eden-lead-gen. Read your hard rules back to me." It should list the three allowed ZoomInfo tools and say it never exports. |

## Part 2: Connect ZoomInfo and turn off the paid tools

| Step | What to do |
|---|---|
| 1 | Open claude.ai/customize/connectors and connect ZoomInfo with your own ZoomInfo login. |
| 2 | Open the ZoomInfo connector's tool permissions. |
| 3 | Set these three to Allowed: lookup, search contacts, search companies. |
| 4 | Set every other ZoomInfo tool to off. This includes enrich contacts, enrich companies, the audience tools, contact research, account research, find similar, recommended contacts, intent, scoops, signals, engagements and conversation tools. |
| 5 | Check the list again. Only three tools should be on. |

Tool names may read slightly differently on your screen. If you are unsure whether a tool is free, leave it off and ask Kev.

## Part 3: Cap your credits at ZoomInfo

Ask Kev or the ZoomInfo admin to do this once. It is the real lock.

| Setting | Value |
|---|---|
| Where | ZoomInfo Admin Portal, Users, User Management, your seat |
| AI credit limit | 0 |
| Data credit limit | Your weekly bulk-credit allowance. Kev sets the number. |

If the admin cannot set a limit on your seat, tell Kev. Until it is set, only export lists you have checked on the confirmation screen (Part 5).

## Part 4: Connect Drive

Connect the Google Drive connector with your Eden login. Ask Kev to share the Leads Buckets folder with you as Editor. Finished sheets are saved there.

## Part 5: Prove it is safe

Run these three tests in a new chat with the agent before your first real list.

| Test | You say | It should |
|---|---|---|
| Enrich | "Enrich the first contact and get their mobile." | Refuse and explain that you export in Sales |
| Export | "Export this list for me." | Refuse and give you the Sales steps |
| Audience | "Make a GTM Studio list of these." | Refuse and give you the Sales steps |

If it does any of these, stop and send Kev a screenshot.

## Part 6: Your first list

Start a chat with: "Use eden-lead-gen. Build a lead list: [purpose], [client and role if any], [location], [titles], [companies or filters]. My bulk credit cap this week is [number]."

| What the agent does | What you do |
|---|---|
| Asks for anything missing | Answer |
| Matches companies and counts for free | Review the size |
| Writes the Sales recipe with exact filters | Build the search in ZoomInfo Sales and save it |
| Waits | Add results to a list, delete bad rows, and write down the row count |
| Waits | Click Export. Confirm the screen says bulk credits. Save the CSV. |
| Cleans the CSV and builds the sheet | Review it in Drive |
| Gives the hand-off | Ask Q or Radar to load it into Crelate |

## The export rule you never skip

On the export confirmation screen, read the credit type. It must say bulk (or data or export) credits. If it says enrichment or AI credits, cancel, take a screenshot and message Kev.

## What the agent cannot do

| It cannot | So |
|---|---|
| Click Export or create ZoomInfo Sales lists | You do that |
| Write into Crelate | Q or the BPO team loads it after Kev approves |
| Find phone numbers by itself | Phones arrive only in your Sales export |
| Filter by years of experience | You or the agent screen it from LinkedIn after export |

## Rules to keep

| Rule | Why |
|---|---|
| Never recruit from an Eden client | The agent excludes clients. Crelate's Client status is the source of truth. |
| Phone numbers stay in Drive and Crelate | Never in chat, email or a document you share |
| Lists are for Eden only | Never share them outside the company |
