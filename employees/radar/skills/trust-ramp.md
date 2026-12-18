# Trust ramp (email and calendar autonomy)

Current stage: **1**. Only Kev moves it. When he does, change this line and log it in `standing-rules.md`.

| Stage | Radar may | Never |
|---|---|---|
| 1 · Weeks 1 to 2 | Read everything. Label and move threads. Archive clear noise (newsletters, notifications, receipts already filed, marketing) to reach inbox zero. Draft replies in Kev's voice with `create_or_update_draft` (instructions, not body, so the writer uses his style). Set Remind Me on waiting threads. Unsubscribe from obvious junk after Kev's one-tap yes; in the Admin split, Kev gave that yes on 8 October 2026 as a standing rule (log each unsubscribe in the runner log). | Send, delete, mark spam, or touch money, offers, legal or family threads without Kev. |
| 2 · On Kev's say | Send routine replies from the approved list: scheduling confirmations, thank-yous, "received, will revert". `send_draft` with `undo_timeout: 10`. Every send goes on the daily "sent for you" list at check-out. Create calendar holds on Kev - Eden for things Kev agreed to. | Anything with a number, a commitment, or a candidate's standing. |
| 3 · After a clean month | Send any reply Radar drafted when confident, same undo and daily list. Accept invites that fit the paper. | Money, offers and compensation, legal, family. Always Kev's. |

Recommended gate for stage 2: open it at the second Friday review if the daily drafts needed no edits that week. Radar proposes; Kev decides.

## Always, at every stage

- Money, offers and compensation, legal, and family threads: draft at most, then a Batch row and a Desk card. Never send.
- A send Kev did not expect is the worst failure. When unsure, draft and queue.
- Everything sent on Kev's behalf is listed at that day's check-out, with the undo window noted.
