# Offer letter review: Henry Demsky, BD Associate (start 4 Jan 2027)

Docket · 11 December 2026 · draft read: Google Doc 1bVdT6JG… ("Offer of Employment - Henry Demsky - DRAFT for review") · for Radar, Kev and Nick · related ticket t-202612111600-ofrl

**Verdict: FIX FIRST. Five changes, none of them about the deal. The letter can go by 18 Dec if one question is answered today: is Henry working in Boise or in Washington?** The draft is written entirely on Washington law: the location line, the Washington Minimum Wage Act, Washington sick leave (RCW 49.46.210) and governing law. Eden now operates from Boise, and the Suite 170 lease starts 1 January. If Henry sits in Boise, Idaho employment law governs his job whatever the letter says. Three of Jenny's four questions turn on that answer.

## Jenny's four questions

### 1. Overtime on commission: compliant only with one added sentence
- Non-exempt is the right classification. $5,000 a month is $60,000 a year. That is above the federal salary floor ($684 a week), but a BD role doing inside sales doesn't fit an exemption cleanly, and in Washington $60,000 is below the 2026–27 exempt salary threshold. Non-exempt is the safe call either way. (Washington threshold: LIKELY; I haven't re-read this year's figure.)
- **The gap.** Commission is nondiscretionary pay, so it must be included in the regular rate used for overtime. When it is paid later, the overtime has to be recalculated for the weeks in which the commission was earned (29 CFR 778.117–.119). The letter promises 1.5 times the "regular rate" but doesn't say commission counts, and the payroll setup has to do the true-up. Grade: SETTLED.
- **Add after the overtime sentence:** *"Commission and any non-discretionary bonus are included in your regular rate for overtime purposes; when commission is paid, the Company will pay any additional overtime due for the workweeks in which it was earned."*
- **Tell Joel:** Gusto has to be set up for the true-up.
- **Bonus line:** keep it discretionary in both whether and how much is paid. If the bonus is tied to announced targets, it becomes nondiscretionary and joins the overtime math too (29 CFR 778.211).

### 2. PTO: one sentence is undefined. Kev and Nick need to set a number or cut it
- "Excess PTO is available to any sales employee ahead of quota." Neither "excess PTO" nor "quota" is defined, and Henry would be entitled to argue for any reading of it. Either give the numbers (for example, *"an additional [X] days in a calendar year once you have reached $[Y] in collected revenue"*) or delete the sentence and handle it in the PTO policy.
- **Also say what happens to unused PTO when he leaves** (paid out or not). Both Washington and Idaho generally follow the written policy, and silence invites a claim. Grade: LIKELY.

### 3. Non-solicitation agreement: referenced, but it doesn't exist yet and isn't attached
- The letter makes the offer conditional on "execution of the Company's confidentiality and non-solicitation agreement." No such agreement exists. My 29 Oct IP memo found it still undrafted, and nothing is attached to this letter.
- **RCW 49.62:** a customer or employee non-solicit is excluded from Washington's definition of a noncompete (RCW 49.62.010(4)–(5)), so the salary threshold and disclosure rules don't apply. The 2026 Washington amendment (risk R-010, effective 30 June 2027) reaches noncompetes and forfeit-or-repay clauses; I haven't confirmed whether it touches non-solicits. UNSURE, so keep it narrow.
- **Idaho:** a reasonable client and employee non-solicit is generally enforceable. LIKELY.
- **Fix:** attach one short "Confidentiality, Non-Solicitation and IP Assignment Agreement" to the letter so Henry signs both together by 18 Dec. Signing at hire is the clean point for consideration. I can draft it today from the IP clause below plus a 12-month non-solicit of Eden clients and staff he worked with.

### 4. IP clause: not in the letter. Put it in the attached agreement, not the letter
- The letter has no IP or work-product clause. My current version is the 29 Oct clause (`projects/eden-drive-framework/docket-ip-clause.md`, section [X]). It covers playbooks, prompts and AI outputs, keeping work in Eden systems, and pre-existing materials.
- **For an employee,** keep the work-made-for-hire line ([X].3). Add the notice the state requires:
  - **Washington:** RCW 49.44.140(3); the text is Exhibit 1 in the memo.
  - **Idaho:** I found no equivalent statute (UNSURE).
  - **Either state:** the federal trade-secret whistleblower notice (18 USC 1833(b)). Without it, Eden loses exemplary damages and fees against him.
- **Status:** that memo marked the clause NEEDS COUNSEL before company-wide roll-out. Using it now for one new hire is low risk. I'd still have counsel bless the master version once.

## Other things to fix
5. **State and location** (the threshold question above):
   - **If Boise:** change the location to the Boise office, governing law to Idaho, and drop "Washington Minimum Wage Act" and the RCW 49.46.210 sick-leave line. Idaho has no state paid-sick-leave law; keep sick leave as a policy benefit if you want it. Idaho payroll and unemployment accounts need to be open in Gusto before 4 Jan (already on Joel's Idaho list).
   - **If Washington:** keep the letter as is. The Washington invention notice is then required in the IP agreement.
6. **Commission clawback:** "Fees refunded or credited … will be deducted from future commission" is a deduction from earned wages, because commission is "earned once … collected." Both states allow it with the employee's written authorization (Washington wage-deduction rules; Idaho Code 45-609). Grade: LIKELY. Add: *"By signing this letter you authorize the Company in writing to make these deductions."*
7. **Commission after he leaves:** nothing is paid on fees collected after his final pay period, even for placements he closed. It's enforceable as written, since commission isn't earned until collection (LIKELY). But it's harsh, and it's the clause most likely to start a dispute. Business call for Kev and Nick. A common middle ground: pay on fees collected within 60 days after separation for placements that started before he left.
8. **"Compensation review" paragraph:** "terms … remain in effect until a new written agreement is signed by you and the Company" means Eden can't change his commission tiers without his signature, even prospectively. If that isn't intended, use: *"The Company may change your compensation prospectively with 30 days' written notice."*
9. **Entity name:** "Eden Partner Group (the 'Company')" should be "Eden Partner Group LLC".

**Checked:** the commission example adds up: 10% of $125,000 is $12,500, plus 40% of $125,000 is $50,000, for $62,500 on $250,000. Tally hasn't re-checked it through the numbers gate. It's arithmetic on Kev's own tiers, so I'm not holding the letter for it.

**Not reviewed** (Radar says they're about to be filled): the office address and Nick's title.

## Decisions needed (Kev or Nick)
1. Where does Henry work: Boise or Washington?
2. The "excess PTO / quota" sentence: set the numbers or delete it?
3. Commission on fees collected after he leaves: keep as written, or a 60-day tail?
4. The compensation-review paragraph: lock the terms until both sign, or allow changes on 30 days' notice?
5. Go-ahead for me to draft the Confidentiality, Non-Solicitation and IP Assignment Agreement to attach (today).
