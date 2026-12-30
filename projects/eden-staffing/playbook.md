---
title: Eden Staffing · operator's playbook
subtitle: How to actually run this business, for whoever sends the contracts · 29 December 2026
author: Pam
date: 2026-12-29
toc: false
cover: false
---

**This is the field guide, not the contracts.** Docket's drafts in `legal/` are for an attorney to mark up. This doc is for the person doing BD — Nick today, maybe a hire later — who needs to know what to sell, what to sign, and in what order. Living doc: update it as decisions land.

## What we actually sell

Three ways a client can work with us (full language: `legal/03-partnership-options.md`):

| Option | What it is | They pay | They hire the worker |
|---|---|---|---|
| **Straight temp** | They order trades and dates, we fill them | Hourly bill rate, hours worked | Conversion fee if they hire |
| **Temp-to-hire** | Same as above, with a planned path to their payroll | Same hourly rate | Free after an agreed hours threshold |
| **Project crew** | We staff an agreed headcount/schedule for a defined phase | Hourly rate, set for the phase | Conversion fee if they hire early |

Under all three: we recruit and screen, our EOR (employer-of-record) partner employs and insures the workers (W-2, payroll, taxes, workers' comp), and we send one weekly invoice. The client always directs the work on site — that split is what keeps our liability narrow.

## The workflow, end to end

| Step | What happens | Governing document |
|---|---|---|
| 1. Lead | Client calls with trades, headcount, site, start date | — |
| 2. Quote | We price the job against the rate card (not yet built — see below) | `legal/01-staffing-services-agreement.md` Exhibit A (rate schedule) |
| 3. Master agreement | Client signs the Staffing Services Agreement **once** — this never changes per job | `legal/01-staffing-services-agreement.md` |
| 4. Site paper | One Statement of Work (SOW) per site, every time — site, trades, PPE, supervisor, schedule | `legal/02-sow-template.md` (Exhibit B to the Agreement) |
| 5. Source and screen | Recruit against the SOW's required skills/certs; background/drug screens only as the SOW lists | Agreement Section 7 |
| 6. Placed | Site walk happens before day one; client orientation covers day one | SOW Section 4 |
| 7. Weekly cycle | Timesheet to approver → approve or dispute within set window → deemed-approved if silent → invoice weekly | Agreement Sections 4–5 |
| 8. Conversion | Client hires a worker → conversion fee owed per Exhibit A, unless hours-worked threshold already passed | Agreement Section 8 |

**The rule that matters for BD:** nothing below the SOW line can be changed by a verbal promise, an email, or the client's own purchase-order form — only a signed change order. If a GC hands over their own subcontract form, we don't sign it (Agreement Section 2, drafting note).

## What's still missing before this runs for real

Pulled straight from the schedule (`schedule.md`) — as of 28 Dec, **4 of 28 milestones done, 23 slipped**, almost nothing here is a work problem, it's an unanswered-decision problem:

| Gap | Status | Blocks |
|---|---|---|
| EOR and BaaS partner pick (M2) | No quotes requested yet; trades list (ES-03) not sent to Nick | Can't price anything, can't quote a client |
| Broker and employment attorney engaged (M3) | Not started | Can't finalize contract brackets, can't bind insurance |
| Eden Staffing LLC formed (BL-04) | Not started | No entity to sign the Agreement — Docket's draft is explicit: not usable until this exists |
| Plan confirmed: owners, dates, 3 open questions answered (M1) | Slipped since Oct | Everything downstream waits on Kev |
| Name and mark chosen (M7) | Slipped | No branded overview/contact sheet to hand a client |
| EOR signed, insurance bound (BL-08) | Proposed recovery now Fri 12 Feb 2027 | This is the actual "can we sign a client" gate |

**Bottom line for whoever is selling this:** there is nothing to sign with a client yet. The Agreement and SOW are drafted but legally unusable (no entity, no attorney/broker sign-off, no EOR). Anyone in BD right now should be doing relationship-building and pipeline, not quoting rates or promising start dates.

## Data readiness — what could feed an AI agent today

**Usable now:**
- EOR vetting checklist (`legal/04-eor-vetting-checklist.md`) — a structured, scored rubric (MUST/SHOULD/NICE) an agent could run against provider responses once quotes come in.
- Agreement and SOW templates — structured enough that an agent could pre-fill non-bracketed fields and flag open brackets per deal.
- Safety/compliance checklist items (OSHA, state registrations) are already itemized by state (FL/ID/OR) and could seed a compliance-tracking agent.

**Genuinely missing — nothing to feed an agent on this yet:**
- **No trades/class-code list** (ES-03 unconfirmed) — can't build a recruiting or screening agent without knowing what trades we staff.
- **No live client list** — zero quotes out, so no CRM data, no pipeline to triage.
- **No rate card** (Exhibit A brackets all empty) — can't automate quoting.
- **No signed EOR/BaaS partner** — no data feed, no API, no claims history to track.
- **No call-recording/CloudTalk setup for this line** — nothing to transcribe or mine yet.

**Honest read:** there's a good skeleton (contracts, checklist, SOW structure) but no live business data. An agent can be built to run the EOR vetting score sheet and to manage the contract-paperwork pipeline once a trades list and a signed entity exist. Before that, there's nothing operational to automate — the blocker is Kev's decisions, not missing tooling.
