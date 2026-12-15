# The critic of the critics, 2026-12-15

Record of the [2026-12-15 planning pass](every-document-says-what-it-holds-2026-12-15.md).
A research worker, on the brief the 2026-11-16 pass kept, read the critics'
points and the operator's recorded corrections since the pass of 2026-12-13.
This is the worker's report as returned, changed in one way: the operator is
named by that word throughout. The pass's document says what was done with each
class.

## Boundary

**Read:**

- the 2026-12-13 pass: its classes, self-corrections, criteria review and
  refutation summary, and map candidates 1 to 27 at HEAD;
- that pass's critic report;
- WO-318 D001 to D021, VER-001 to VER-003 and FINAL-001 and FINAL-002 (prose
  only), with PR.md and RELEASE-NOTES.md;
- FOR-CORE lines 286 to 502;
- the diffs from 75aaa41fb to HEAD of the role text, product 07 and 14,
  harness.mjs, harness.ts and docs-check.

**Not read:** the 44 known issues in the receipt, the round reports, journals,
intake, and the uncommitted pass of 2026-12-15 with WO-353 to WO-359 (titles
only). The operator's corrections in core sessions are unknown.

## Failure kinds

Codes for what changed: (a) answered only in the session, (b) standing text
changed or an order filed, (c) a mechanism changed, (d) nothing changed.

| Kind (count) | Points | What changed | Came back |
| --- | --- | --- | --- |
| The kit says one thing and does another (N8, and K9's refusal wording) (about 9) | VER-001 F1 and F4; VER-002 F1 and D016; D001, the Effort header against its reader; FOR-CORE 286, 376, 426, 447; the critic worker's scratchpad refusal | (b) pending: WO-348 is a one-time sweep of 18 sentences. `claudeHostScratchpad` is unchanged (`harness-host.ts:7147`) | Yes. v1.15.0 shipped D016 knowingly (its release notes, Known limits) |
| Publish spelling, the remedy the last critic said held (1) | FOR-CORE 399, which the operator called critical | (b) WO-343, v1.13.1, is one sentence in the reviewer's root (`contributor.ts:444`). No loadout names the verifier's `--draft` spelling | **Yes.** At v1.13.2 it failed in the verifier role, which the sentence never reached, and the host's refusal names no spelling |
| Coverage past what ran (K12, K15) (about 8) | FINAL-001 F1 and VER-001 F1, both returns; VER-003 F1; FINAL-002 F1; R1-08; the pass's F6 and F11 and WO-347's row | (b) product 14 section 2; not filed on 2026-12-13 | **Yes.** All 12 plants passed, but the fixtures wrote the row before the hook, a shape that appears live in 1 of 968 rows. The Preflight asked for a synthetic capture, and product 14 leaves the live read to the final review, the last gate. Its reopening condition was met once, so it fired nothing |
| The operator's word misread, or a choice handed over (K9, K16) (4) | the pass, lines 354 and 359, and recheck 5; FOR-CORE 399, a push put to the operator | (b) WO-289 and WO-342 earlier; WO-345 covers only the bound's phrase | **Yes**, after both changes |
| The operator not answered first (X1) (1) | the pass, line 357 | (b) pending WO-344. `contributor.ts:117` and `:126` still disagree; `harness.ts:151` is a non-goal of WO-344 | Yes, in the pass that filed WO-344 |
| The dispatch prefix (N4) (1, nine fields) | D012 | (c) `validDispatch` catches it at the gate; `contributor.ts:311` unchanged | **Yes, the next day.** Generated decisions D002 and D009 were right; hand-written ones were wrong |
| A claim before its check (K4) (about 7) | the pass, lines 347, 352, 365, 368; D015, D018, D019 | (d) declined | Yes |
| A figure misstated (K10) (about 6) | the pass, lines 342 and 347; an estimate of 85 to 105 lines against 874 and 1,096; WO-344's citations stale after WO-318 | (d); `contributor.ts:314` unchanged | Yes |
| A write-back done by hand at review (K1) (2) | FOR-CORE 475, the third time; F7 | pending WO-350; candidate 25 | Yes |
| Orders that do not end (K11) | WO-318 had 2 failed judgments of 3 | (c) WO-319's re-cut fired (D018) | Held, with a side effect: at 2 of 3, FINAL-002 declined to fix three known follow-ups (D021), and the repair skipped D016 although product 07 asks for it (VER-003, line 284) |
| Consumers missed (K6) (2) | D010, a run of 23 minutes lost; R1-08 | (d) | Yes; the condition is not met |
| New: zsh's read-only `modules` (3) | D014; D015 F2; VER-003 | (a); the filed helper stays broken | Yes |
| New: a session's own fresh file fails a check (5) | D012; VER-001, VER-002, VER-003; the pass, line 816 | (a) | Yes |
| K3, N9, K5, K8 | No occurrence recorded. No critic ran | K3's default is unchanged (`harness.mjs:361`) | |
| The loop itself | the last critic's recommendations 3 and 5 | (d): no candidate among 1 to 27; the brief and the charter are untouched | This review |

At HEAD, all six kit outputs the last critic named as contradicting a rule are
unchanged.

## The loop

- **Where a criticism goes.** A verifier's or a reviewer's finding becomes a
  decision's `followup` and then a register row open for the next planning
  pass. A critic of conduct runs only when the operator asks, and none has run
  since 2026-12-13. A pass's own corrections stay in its document.
- **Who must read it.** Only the next planner. Product 07 has one worker read
  the record and asks for a disposition of each class, and it allows a class
  given nothing.
- **What obliges a change.** Nothing, for the critic's recommendations. Numbers
  3 and 5 got no candidate and no decline.
- **What shows that a change worked.** Nothing. Reopening conditions are free
  text that nobody evaluates. A fix of one sentence in role text cannot be made
  in a pass, because a planning branch writes only in `docs/`, so it waits for a
  full order. The trial that product 14 section 5 sets at the fifth release was
  missed until 2026-12-13.
- **What is missing.** A link from each remedy to its recurrence, held or broke;
  a reader of conditions that fired; and a cheap route for fixes of one
  sentence.

## Caught by hand, not by reviewers

- The operator corrected a verifier that asked for approval of a push the kit
  already allows (FOR-CORE 399).
- The instance found its stale cost table after the receipt. The refuter saw
  it, and the parent session was never told (FOR-CORE 447).
- The instance's final reviewer rewrote a target order's links by hand, the
  third such review to do so (FOR-CORE 475).
- No prompt-hook row since 2026-11-01 is attributed to the operator, 0 of 450
  (FINAL-001, line 90), six weeks under text that relies on that attribution.
  FINAL-001 found it in passing. Other code that depends on it is untraced.
- The operator had to commission this review.
- To the reviewers' credit, FINAL-001 caught WO-318's escape on a live host
  before the operator met it.

## Recommendations, by operator time saved

1. **Coverage past what ran.** Make FINAL-002's replay and census scripts
   (`docs/evidence/WO-318/final-002/`) a kit read. Change the Preflight input in
   `docs/work-orders/TEMPLATE.md` from a synthetic capture to replayed recorded
   rows, and have the first verification run it. Do it before WO-344 activates,
   which reads the same rows. Shows it worked: no final review returns on a
   host's shape in five orders.
2. **The loop.** The critic of the critics first returns held, broke, no
   occasion or not done for each earlier recommendation and each named kit
   output, with a line or commit. The duty to dispose extends to
   recommendations. A pass can make this change itself. Shows it worked: the
   next pass gives a verdict for all 7 recommendations and 6 kit outputs.
3. **The kit's output at the moment of choice.** When a publish command is
   wrapped or piped, the tool hook gives the admitted spelling and says that no
   approval is needed. Shows it worked: no publish is put to the operator again.
4. **Known follow-ups shipped to protect the count.** The briefing of a repair
   lists each boarded follow-up inside the order's declared surfaces as a row
   the repair closes or answers. Not verified: `scripts/resume.mjs` was not
   read. Shows it worked: no such follow-up in a release's known limits.
5. **Defaults in the commands that write records.** Completion commands format
   the files they write and fill `dispatch` from the journaled phrase. The shell
   diagnostic names zsh's read-only `modules`. Shows it worked: in five orders,
   no first document gate fails on the prefix or on formatting, and no command
   fails on `modules`.
