# The critic of the critics, 2026-12-13

Record of the [2026-12-13 planning pass](standard-pass-instance-returns-2026-12-13.md). A research worker, on the brief the 2026-11-16 pass kept, read the critics' points and the operator's recorded corrections since the pass of 2026-12-06. This is the worker's report as returned, changed in four places: its title is this heading, and three quotations of kit text in sentences that name the operator are written without quotation marks. The pass's document says what was done with each class.

## Boundary, and a correction to the brief

**What I read.**
- Both earlier critic-of-the-critics reports and the brief.
- `docs/planning/operator-intent.md`.
- The 12-03 pass, lines 1-240 and 289-588. The 12-06 pass, lines 1-250.
- All 349 decision blocks in the 17 decisions files, parsed in memory. I read in full the 38 decisions whose `kind` is `correction`, plus WO-301 D002, D004, D005, D016, D019, D021-D023, D025-D028, WO-343 D010-D012, WO-299 D017 and D022, and the head of WO-290 D022.
- The findings block of all 17 final reviews, and the verdict lines of every verification of WO-290, WO-294, WO-301 and WO-342.
- In the WO-288 worktree: `standing.md`, the headings of D330-D333, and its `scripts/kit/critic.md` and `critic-review.md`.
- The WO-288 order at lines 23-122, 240-280 and 586-631, and WO-279 at lines 135-150, 236-260 and 325-345.
- Kit source at the lines cited below, and three register rows (read by script).

**What I did not read.** Transcripts, `docs/control/local/`, `docs/intake/`, the critic reports themselves (they are in the ignored lane), the bodies of verification reports, and decisions outside the set above. Note that WO-297's decisions were last committed on 2026-11-29, but the brief's `git log --since` command did not list them. I included them.

**This session reproduced a finding while I worked.** The outside-write hook refused my own write into the scratchpad the host printed for this session, naming role `planner`. That is class N8 below, met again today.

**The premise is wrong: a conduct critic did run on a cadence after WO-288 was held.**
- **WO-301:** at the operator's request, an Astra meta critic every 60 minutes on the kept launcher. Four launches on 12-10 and 12-11 made 26 points (WO-301-D002, D004, D005, D016, D019).
- **WO-343:** one launch on 12-09 made 6 points (D010, D011).
- **The 12-03 pass:** the operator ordered an Astra audit of that planning session, which made 5 findings (`standard-pass-2026-12-03.md:356-387`).
- **Worker-reported, not read:** WO-288's `standing.md` says a scheduled critic was launched before the 11-25 stop, and its receipt is unchecked.

**A reopening condition fired and nobody acted on it.** The 11-25 pass declined the critic's charter change until a critic of conduct on a cadence was asked for (`data-is-the-record-2026-11-25.md`, The critics' record, last row). That happened on 12-10 (WO-301-D002). Nothing recorded that it happened.

**What counts as a criticism here.** Four sources:
- C: 37 critic and audit points.
- R: 38 correction decisions. The operator directed or classified four of them as critical: WO-297-D012 (two errors), WO-293-D003 and WO-301-D023.
- P: 35 self-corrections in the two pass documents (29 on 12-03, 6 on 12-06).
- F: 40 final-review findings.

I placed each item in a class myself, and the counts are approximate.

## 1-3. Failure kinds

Codes for what changed: (a) answered only in the session, (b) standing text changed, (c) a mechanism changed, (d) nothing changed.

| Kind | Count (C/R/P/F) | What changed | Came back? |
|---|---|---|---|
| **K4: a fact or status claimed before it was checked** (includes reading a status from a trailing echo) | ~27 (10/7/10/0) | (a) only. "Since:" practices in WO-343-D011 and WO-301-D005, D016, D019. The probe wrapper that exits with the probe's own status, and the critic's launch script, were both kept in session scratch (WO-301-D005 "changed"). On main no role sentence says to read a check's own exit. WO-279's sentence for that exists only in WO-288's worktree. | **Yes, in every one of WO-301's four launches**, despite a remedy accepted each hour: L2 p2, L3 p4-5, L4 p1, p4, p7. The trailing echo struck at WO-299-D018 (12-09), then at WO-301-D005 p5 (12-10). In WO-299-D018 the operator was told a failed gate had passed. |
| **K12/K15: more coverage claimed than the check gave, or a case that never drives the input** | ~31 (9/16/6/0) | (b) Product 14 §2's closed forms with controls (11-25). They held in form: WO-301-D001 ran every control before any source changed. | **Yes**, in nearly every order. Examples: WO-290-D018, D019, D025; WO-301-D018, where a case passed only because it named a path nothing wrote; a control in the 12-03 pass that could not fail. What the kit said at the moment: the order's rule "one case alone" meets files that take no filter (WO-301-D011, D019). |
| **K1: a correction or write-back not carried to every place** | ~22 (0/4/4/14) | (a). Each time it was fixed in the final review. | **Yes, in 9 of 17 orders' final reviews.** Release notes drafted wrong: WO-291 F1-F2, WO-292 F1, WO-300 F2, WO-335 F1, WO-342 F4. Guides wrong: WO-294 F1-F2, WO-298 F1, WO-342 F1. The `Core evidence` link title missing twice: WO-290 F1, WO-335 F2. WO-301-D017 and D034 found product 07 and KIT.md missed. |
| **X1: the operator not answered first, or answered where he cannot see it** | ~10 (3/2/5/0) | (b) WO-289 criterion 3 (v1.8.0). (b) The WO-342 rule at `contributor.ts:116-117` (v1.10.0). (b) The 200-character sentence at `contributor.ts:125-126`. | **Yes, after both changes.** After WO-289 came the 12-03 session that answered none of 44 messages for 15 min 22 s, because the hook still classes a message as a question by a final question mark (`harness.ts:151`, unchanged). After WO-342: (1) WO-343-D011 p4 found six replies longer than the host keeps. At that same moment the role gives two lengths, "one short paragraph" at :117 and "one short sentence under 200 characters" at :126. (2) WO-301-D023 is critical: the host held a message for 5 min 16 s through 23 tool calls. Line 117's premise, that a message reaches the session between tool calls, is false on that host version. |
| **K16/K9: the session's choice handed to the operator, or the operator's own word misread** | ~7 (1/4/2/0) | (b) WO-289's rule on a blocked turn. (b) WO-342's next-step clause. (c) WO-290's send-back, which is off unless a root elects it (v1.13.0). | **Yes.** On 12-03, after WO-289, a turn ended under a heading for a next step not yet started. WO-301-D004 (12-10), after WO-342, left a reading that was the phase's to make with the operator; critic launch 2 caught it. The misread direction: WO-299-D023 and WO-301-D023. What the kit said at the moment: the bound's refusal uses the words of any other refusal and does not say that the operator's phrase answers the recorded stop (D023 follow-up, item two). |
| **K11: orders that do not end** | 8 failed verifications (WO-342 ×4, WO-290 ×2, WO-294 ×1, WO-301 ×1), plus the operator's correction of 12-06 | (c) WO-293's hold at the third failure (v1.6.0). (b) Product 14:132: a criterion's verdict is a function of the tree (12-06). (c) WO-319's re-cut at the second failure (v1.12.0). | **Came back after WO-293:** WO-342's VER-001 to VER-004. The hold printed one route, raise the ceiling, and it was taken twice (12-06 pass, lines 182-186). The cause was planning's own: a criterion counting live draws of a model, and no screen asked whether a correct candidate could fail. **After WO-319 it held once:** WO-290-D022 re-cut at the second failure, and VER-003 passed. |
| **K10: a figure or setting misstated** | ~10 (5/2/3/0) | (a) | **Yes, across orders.** WO-343 p3 (12-09): reviewer effort recorded as unknown although the host showed xhigh; the remedy was "Since: read the host's per-turn field". The next day, WO-301-D019 p5: eight recordings say unknown. What the kit said at the moment: `contributor.ts:314`, "unknown is admitted". The recorder then refuses a second result, so the wrong values stand. |
| **K8: the critic's clock and worker accounting** | 5 | (d). WO-318 is filed and unshipped (`sequence.md:284`). The hook does not charge the kept launcher (WO-343-D012, `harness-host.ts` kitWorkerLaunch). | **Yes:** WO-343-D012 (worker count wrong), WO-301-D005 and D016 (launches late), WO-301-D025 (the critic stopped). |
| **K3: a costly run started by a command's default** (`harness evidence`) | 3 | Filed as WO-307 on 11-25. Unshipped, ninth in line (`sequence.md:285`). | **Yes:** WO-301-D005 p4, then WO-301-D032 (12-12): the verifier ran the bare form expecting a read, and it begins a gate (`scripts/harness.mjs:347-361`). The root file names `writer --show` and `evidence --stop`, which suggests an `evidence --show` that does not exist. |
| **K6: consumers missed** | 4 | Declined on 11-25. Reopens on an untraced consumer in two of the next five deliveries. | **Yes:** WO-301-D026 and D027, two failed complete runs in one delivery. A second delivery meeting the condition is not shown in what I read: unknown. |
| **N4: a decision's dispatch field missing its prefix** | 3 (WO-292-D011, WO-341-D007, WO-289 F1) | (d). `contributor.ts:311` still says only `naming the operator dispatch`. | **Yes.** The reopening condition of FUP-fab6c96ffe7d5f46 (WO-289 closing without the item) was met on 12-01. The row's third revision has no disposition. |
| **N8 (new): a kit guard refuses what the role text grants** (the host-printed scratchpad) | 6 F (WO-290 F2, WO-299 F1, WO-300 F7, WO-301 F1, WO-342 F3, WO-343 F1), plus this session | (d). FUP-b6592b8000b51120 is open and revised at each recurrence. The grant is at `contributor.ts:55-60, 529-531`. | **Every final review meets it.** The same shape, WO-297-D012's publish spelling, was fixed by WO-343 and has not come back in two reviews. |
| **N9 (new): the dispatch bound counts time no work used** | 2 | (d), follow-ups only | WO-299-D022: the idle meter counted the operator's 5 h 17 min wait as worked. WO-301-D021: the host's usage-limit pause counted. **This led straight to the critical error in WO-301-D023.** |
| **K5: a round started with work pending** | 2 | (a) | WO-301-D019 p2: an early snapshot cost a third review round. 12-03: a prepared correction was not applied before the review read the orders. |
| **N3, X2, N2** (critic re-raising, an earlier choice taken as the rule, an adjacent edit) | 1 each (WO-301 L2 p1, L1 p5; WO-343 p2) | (a) or (d) | N3 is far rarer than the 29 repeats of 11-23. WO-301 judged its points in each launch's decision. |
| **A planning Then cell that matches the stop's name anywhere in output** | 2 orders (WO-293 criterion 2 row 7; WO-301 criterion 3 row 4) | Follow-up WO-301-D005 only | Yes. The same loose cell was written twice, and the first instance cost a critical premature stop (WO-293-D003). |

**Why the changes did not hold.** The pattern of 11-23 repeats. Every remedy in this window that came from a critic was a "Since:" practice or a session-scratch script. Every change that came back had a kit sentence or default beside it saying something else at that moment:
- the 200-character sentence against "one short paragraph";
- "unknown is admitted";
- the bare `harness evidence` that starts a gate;
- the bound's refusal that names no continuation;
- the hook that classes a question by its final question mark;
- the scratchpad grant that the guard refuses.

The two changes that held were a mechanism at the moment of choice: WO-319's re-cut fired in WO-290, and WO-343's publish spelling.

## 4. The loop's structure

**Where a criticism goes, who reads it, and what follows.** On main a critic runs only when the operator asks. It runs on the launcher kept from WO-276 (`docs/evidence/WO-276/critic/`), whose charter has not changed since 11-14. It names no class, no cause and no earlier remedy. Its report goes to the ignored lane and whole to the operator. Its points are judged as prose inside that order's decisions, with "Since:" practices.

No role is obliged to read it afterwards: "critic" appears in no loadout's text and no `SKILL.md`. A point reaches planning only through a decision's `followup` field. In this window that happened for 1 of the 32 critic points (WO-301-D005). The rest went into a register of 1,968 rows that no pass since 11-28 has read; both later passes list "the critics' record" and the register as not read.

The only obligation is product 07 §8 (`07-execution-guide.md:2202-2220`): read the critics' record "at every pass". Two single-subject passes skipped it, and nothing noticed. Reopening conditions fire silently, as the 11-25 critic disposition and FUP-fab6c96ffe7d5f46 both show. Nothing shows whether a change worked: no field ties a later point to the remedy it tests, and classes are not recorded at all on main.

**WO-288 as written does not close the loop.**
- Part A mechanizes launch, cadence, screening and a class-and-cause per point. It mints a register row per accepted point, which flooded 184 rows on 11-23.
- Its charter (`scripts/kit/critic.md` in the worktree) still has no held/broke/no-occasion verdict on accepted remedies, no rule to raise only new occurrences, and gives the critic no remedies from other orders.
- Its critic-review kind is this brief again.
- What is missing:
  - the remedy put in front of the next session or critic;
  - a requirement that a remedy name a text or default;
  - a check of kit output against role text;
  - a reader with authority between passes.

## 5. What the operator caught by hand

1. **The 44 unanswered messages on 12-03.** No critic watches a planning session. The kept charter's subject is the executor of an order, and a critic reads a screened copy about 17 minutes after the fact.
2. **WO-301-D023, critical.** The critic had been stopped (D025): once the record held the operator's messages, sending it to an outside provider was not the executor's call. The bound had also refused every worker launch (D021). The critic was absent exactly when needed. WO-279's default worker in the host itself (Opus at xhigh, WO-279:242-243) would remove that obstacle. The operator named Astra each time.
3. **WO-342's four verifications and their planning cause (12-06).** These are order-level and planning-level. The critic sees one dispatch window.
4. **The kit contradicting itself.** Examples: WO-297-D012's publish spelling against the allow list, and the scratchpad grant. Reviewers found these, not critics. The charter has no line asking it to compare a role sentence with a hook, an allow list or a command's output.
5. **WO-293-D003's premature stop, and a recurrence across orders** (effort unknown, WO-343 to WO-301). No critic was running for the first. For the second, no critic is given another order's accepted points.

**What the charter would need:**
- its subject is any dispatched session, planning included;
- it receives the accepted remedies of this order and of the last few orders, and returns a verdict on each first;
- at most three new points, each naming the kit sentence or output in front of the session;
- it launches on an operator correction as well as on a clock;
- it runs in the host by default.

## 6. Recommendations

Ordered by operator time saved. None adds a stop.

1. **N9 and K9 at the bound (WO-301-D023, WO-299-D022/D023).**
   - **Change:** the idle meter counts as idle any gap with no tool call open, a host pause included. A lifecycle phrase typed after a recorded bound stop is recorded as the operator's continuation and not refused.
   - **Where:** `scripts/lib/dispatch-bound.mjs` (idleTime), and the redispatch refusal in `scripts/resume.mjs`.
   - **Shows it worked:** no bound stop on a dispatch whose tool-call time is under the bound, and no critical correction after a bound stop in the next five orders.
2. **X1 (answers held or hidden).**
   - **Change:** make line 117's length the same as line 126's: one sentence under 200 characters. Have the tool hook, which already sees a prompt journaled since the last delivery, put that message's text into the next tool result's context. This is the alternative WO-301-D023 says its reopening condition now meets.
   - **Where:** `packages/skeleton/src/loadouts/contributor.ts:117` and the tool hook in `packages/compiler/src/harness.ts`.
   - **Shows it worked:** a recorded session on the current host answers a message typed mid-request before the next-but-one tool call, and no X1 correction in five orders.
3. **The loop (K4/K12 repeating each hour).**
   - **Change:** the launcher fills the charter with the "Since:" remedies of this order's critic decisions and of the last three orders' critic decisions. The charter's first section returns held, broke or no occasion for each, then at most three new points, each naming the kit text in front of the session. Add one sentence where decisions are written: a critic point accepted with only a practice names, in `followup`, the sentence or default that allowed it.
   - **Where:** `docs/evidence/WO-276/critic/charter.md` and `launch.mjs`; `contributor.ts:311`.
   - **Shows it worked:** the same remedy is never "broke" twice without a register row naming a text, and K4 points fall across launches within one order.
4. **The kit contradicting itself (K10, N4, N8).**
   - **Change:** `contributor.ts:314` changes "unknown is admitted" to: read a worker's effort from its transcript's per-turn field, and write unknown only where none holds it. `:311` states the dispatch prefix and form the document check requires. The host-scratchpad grant is derived from the path Claude Code prints (FUP-b6592b8000b51120's own repair).
   - **Shows it worked:** in the next five final reviews, no effort recorded as unknown, no dispatch-field correction and no scratchpad finding.
5. **Fired reopening conditions unread.**
   - **Change:** `npm run plan -- conditions` prints the register rows that gained an undisposed revision, and the critic decisions written since the last pass.
   - **Shows it worked:** the next single-subject pass disposes FUP-fab6c96ffe7d5f46 and FUP-b6592b8000b51120.
6. **K1 write-backs (9 of 17 final reviews).**
   - **Change:** remove a step. The executor stops drafting release notes, and the final reviewer writes them from the record; WO-299-D016 already says the reviewer writes them. The export or sync adds the `Core evidence` title to a guide's links into core evidence (`scripts/launchpad.mjs` kitDocumentBytes).
   - **Shows it worked:** release-note and link-title findings fall to zero in five reviews.
7. **K3.**
   - **Change:** bare `harness evidence` prints the gate state and starts nothing; running a gate takes a flag. That is WO-307, moved ahead of WO-318.
   - **Where:** `scripts/harness.mjs:347`.
   - **Shows it worked:** no correction for a gate started by a read.

## What the critic on a cadence was worth, and what WO-288 should become

**What the record shows the critic did while it ran (12-03 audit, WO-343, WO-301):**
- 37 points, about 35 accepted and 2 partly declined.
- Real catches before the operator saw them: a false `rows passed` message to the operator (WO-301-D005 p2), a reading handed to him that was the phase's (D005 p1), and an early review snapshot that cost a round (D019 p2).
- Standing text or mechanism changed because of them: none on main from WO-301 or WO-343. Their remedies were practices and scratch scripts, with one register follow-up.
- The one case where findings did change standing text: the 12-03 audit, whose findings 2 and 4 became WO-342's rule. That happened because a planning session with authority to file orders held them.
- Recurrences it did not stop: claim-before-check in all four WO-301 launches; effort unknown from WO-343 to WO-301; and WO-301-D023's critical error, which came while the critic was off.

**Verdict: cut WO-288 down. Launching the critic by name (Part A) is not what the loop lacks.**
- The operator launched a critic three times by asking, and the kept launcher worked each time. Its costs were the hand-made screening and the hand count.
- What is missing is the return path: remedies judged held or broke, a cause named in kit text, and a reader with authority between passes.
- Keep from Part A only:
  - the charter change in recommendation 3, applied to the kept launcher on main;
  - the default worker in the host, so the screening obstacle cannot stop it;
  - the hook charging the launch.
- Parcel out the kinds table, the cadence module and per-point register minting, or drop them. As written they would not have prevented one recurrence in this window.

**Unverified:**
- whether the worker recorder takes effort from the worker or from the host, in code (I did not read the recorder);
- WO-288's 40th critic launch;
- the K6 reopening condition's second delivery;
- whether `plan followups` shows FUP-fab6c96ffe7d5f46's third revision as pending.
