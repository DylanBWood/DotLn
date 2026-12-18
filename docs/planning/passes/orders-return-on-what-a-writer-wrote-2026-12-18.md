# Orders return on what a writer wrote — 2026-12-18

## Answer

- The operator asked why planning files orders that do not end, why each
  remedy left things worse, why a session still stops to ask, and for WO-344
  to be fixed.
- WO-344 was judged 6 times and returned 5 times, and all 13 rows of the
  returned criterion passed in each of the 6 judgments.
- Each return rested on rows that its judge wrote by hand in the host's
  shapes, and each named an arrangement that no earlier return had.
- Product 14 §3 called supported input what a kit writer produces, so a judge
  could always write one more case, and no earlier pass changed that sentence.
- Supported input is now what its writer wrote: for a program what the
  program itself wrote, in the tree, a recording or a run, and for a caller
  any value its command takes.
- A case that a judge writes by hand in a program's shapes returns an order
  only where the order lists it or an earlier return kept it, and is
  otherwise a follow-up.
- No order is filed, and no command, record, stop or role is added. WO-183 and
  WO-083 change in the roadmap rung's number alone, which answers the
  refutation's one hold.
- WO-344 keeps its text. After the merge the owner types `resume: fix` in its
  worktree, and the session there records the release of the hold at a
  ceiling of 6, then repairs.
- This session ended 2 turns before it opened a pass, and the kit's send-back
  leaves a planner out and would have reached neither turn.
- The owner's acts are the merge of this pass, that phrase, `drive: WO-344`
  at the repair's handoff, the merge of WO-344's pull request, and the same
  drive phrase to close the release.

## Readings

Core is this repository at `2ae9131d6`. WO-344's control log, judgments,
decisions and reproductions are uncommitted in the order's worktree, at
checkpoint 25 (`d4605d17f`), so this document names them and links none. The
operator's messages are in ignored intake (SHA-256
`4339e48a4cbab6dea7b409ee6d0dc26c1392251b16acfd5bfacc379768f8191a`; the
dispatch alone,
`7edb62fd0ae2423bc69473d0e0f278be06368b18f169a5c3d6b954fc800b4a86`). The
prompt hook journaled the dispatch at 2026-12-18T15:37:37.979Z with the class
`direction`, in Claude Code 2.1.352 with Fable 5.2 at `max`.

### Why WO-344 did not end

| Judgment | Judge | Verdict | The 13 rows of criterion 1 | What returned the order | What the finding was shown on |
| --- | --- | --- | --- | --- | --- |
| VER-001 | `claude-opus-5-5`, `max` | Fail | Pass | F1: a call with no end row withholds the message. F2: a turn that no prompt row opened hands nothing over | Rows the judge wrote. Its replay of 33 recorded sessions handed over 7 of 7 held messages |
| VER-002 | `claude-opus-5-5`, `max` | Fail | Pass | F1: a prompt the host had delivered is handed over again | Rows the judge wrote, in a shape recorded on Claude Code 2.1.341. Its replay of 31 recorded sessions handed over 29 of 29, none twice |
| VER-003 | `gpt-6.3-astra`, `max` | Fail | Pass | F1: a repeat of the opening's words is lost after an interrupt | Rows the judge wrote. The report says that the recordings do not show how often this happens |
| VER-004 | `claude-opus-5-5`, `max` | Pass | Pass | Nothing | Nothing |
| FINAL-001 | `claude-fable-5-2`, `max` | Fail | Pass | F1: no hand-over at the end of a call whose read the hook cannot record | Payloads the judge wrote. In 41 recorded sessions, 8 of 232 waiting messages met such a call |
| VER-005 | `gpt-6.3-astra`, `max` | Fail | Pass | F1: a resume under a recovery control with the runtime absent hands over an old message | Rows the judge wrote, in a state the judge arranged. The report says that how often this happens is unknown |

| What was counted | Over what | Result | How to count it again |
| --- | --- | --- | --- |
| Failed judgments and blocking findings | WO-344's 6 judgment records | 5 failed. 6 blocking findings, each of class `escape` on criterion 1 | Read `verdict` and `findings` in each `VER-00N.json` and in `FINAL-001.json` |
| Criteria 2 to 6 | The same 6 records | Met in all 6 | Read `criteria` in each |
| Time from activation to the fifth return | The order's control log | 68 h 31 min, from 2026-12-15T04:05:55Z to 2026-12-18T00:37:20Z | Subtract the two `recordedAt` values |
| Tokens | `npm run resume -- status` in the order's worktree | 410,960,431 | Run it |
| Production lines in the hook | `git diff HEAD --numstat` in the order's worktree | 600 added and 50 removed in `packages/skeleton/src/harness-host.ts`. The order estimated 90 to 130 | Run it |
| The kept reproductions of the 5 returns | The 5 scripts under the order's evidence, each run under `node scripts/harness.mjs bounded --` on 2026-12-18 | 12 of 12, 2 of 2, 8 of 8 and 9 of 9 cases pass. 8 of 12 pass for VER-005 | Run each script |
| Re-cut pairs at the second return | Decisions WO-344-D025 to WO-344-D033 and `handoff-3.json` | 7 pairs of a planner and a refuter. No word of the order changed. The repair that ran them used 130,453,497 tokens | Read the decisions. Subtract `entry` from `handoff` |
| Blocking findings on record | The 14 structured judgment records in this checkout and the 2 order worktrees | 9, in 8 records: 8 on a criterion and 1 on a regression | Read `findings` in each `VER-*.json` and `FINAL-*.json` |
| Supported-input clauses that name a program's shapes in fixtures | The first paragraph of each criterion of the 17 queued orders | 2, both in WO-345 | Read the clause after "Supported input:" in each |

The change is a trial under product 14 §5. It removes one reading, that
supported input is whatever a writer could produce. At the fifth release
after the merge, each order's judgments, its returns and what each return was
shown on are compared with the counts above.

### How the sentence reads on each blocking finding on record

The third column says what the sentence does with a finding at the judgment
that first reports it.

| Finding | What it was shown on | Under the sentence as it now stands |
| --- | --- | --- |
| WO-344 VER-001 F1 and F2 | Rows the judge wrote | Follow-ups. No run with such a call or such a turn was tried |
| WO-344 VER-002 F1 | Rows the judge wrote, in a recorded shape | Returns only if a replay of that recording hands the prompt over again. The report's replay handed none over twice |
| WO-344 VER-003 F1 | Rows the judge wrote | Follow-up |
| WO-344 FINAL-001 F1 | Payloads the judge wrote | Returns only if a replay of 1 of the 8 recorded messages shows no hand-over |
| WO-344 VER-005 F1 | Rows the judge wrote, in a state the judge arranged | Follow-up |
| WO-301 VER-001 F1 | A record that the judge wrote and gave to the real lifecycle command, as a role does | Returns, as it did. A role's record is a caller's value |
| WO-318 VER-001 F1 | Hook payloads the judge wrote for 2 typed phrases | Returns only if a session that types the 2 phrases is refused |
| WO-318 FINAL-001 F1 | A payload and a transcript row the reviewer wrote, in an order of rows that a live session recorded | Returns only if a live session's own rows show the refusal |

Of the 9 findings, 4 become follow-ups, 4 return only if a recording or a
run shows the failure, and 1 returns as it did. WO-344 would have come back 2
times at most. The 5 reproductions that its returns kept are a different
case: each is the kept reproduction of an earlier blocking finding, so
WO-344's next judgment returns it where one of them still shows its
violation. 39 of their 43 cases pass today, and 4 of VER-005's 12 still show
it.

### What releases the hold on WO-344

| What was read | Where | Result | How to read it again |
| --- | --- | --- | --- |
| Where a release's capture must be | `requireOperatorCapture` in `scripts/lib/off-ramps.mjs` | An ignored file under the intake directory of the order's own root | Read the function |
| This session's write of that file into WO-344's worktree | The hook's answer on 2026-12-18 | Refused by the stop `outside-write`. A grant to an order's worktree is resolved from the session's own order, and a planner has none (`packages/skeleton/src/harness-host.ts:7460`) | Try the write |
| Where the release command may be run | `node scripts/drive.mjs status WO-344`, and `judgmentReleaseCommand` in `scripts/lib/drive-route.mjs` | From any checkout, as `npm --prefix` of the order's worktree with `--work-order WO-344`. The capture that it names must still be in that worktree, so what this session lacks is the capture and not the command | Run the status command |
| The router's grants | Its role text | None, and a drive stops at a held order and prints the release command | Read `.claude/skills/dotln-router/SKILL.md` |
| Who recorded the 2 earlier releases | The 2 `DispatchBoundAccepted` events in the order's control log | A session in the order's worktree each time, from the owner's `resume: fix` | Read the events |
| What the session that gets `resume: fix` at the hold does | Product 07, on an order at its failed-judgment ceiling, and the captures of the 2 earlier releases | The phrase is not legal at a hold and makes no transition. The session keeps the owner's words in ignored intake, records `accept-overrun failedJudgments` at a ceiling of 6, confirms that status reads `needs-fix`, and starts the repair | Read the passage and the 2 captures |

### Why this session stopped and asked

| What was counted | Over what | Result | How to count it again |
| --- | --- | --- | --- |
| Turns this session ended before it opened a pass | The session's journal | 2, at 15:54:07Z and 15:56:23Z. The first ended on a recommendation that needed an act of the owner's alone, and the second on a question | Read the Stop rows whose `finished` is true |
| What the hook recorded at each | The same 2 rows | `dispatchUnfinished: false` and `continuationRequested: false` | Read the rows |
| Roles whose unfinished turn the kit sends back once | `packages/skeleton/src/harness-host.ts:8516` | The executor, the verifier and the reviewer. WO-290's Design leaves the planner out because a planning session converses | Read the line and the order |
| Turns that planning sessions ended with the pass open | The journals of the 8 planning sessions on this machine since 2026-11-23 | 90: 19 with a task running, 27 with no message of the operator's in the turn, 1 after a question alone, 43 after another message of his | For each session, count the Stop rows between its dispatch and its publication by the classes of the turn's messages |
| The same, since 2026-12-03 | The 6 sessions of the last 5 passes | 10 with nothing running: 2 with no message of his in the turn, 8 after a message of his | As above |
| Which of those 10 the send-back reaches as built | WO-290's rule that a turn ends where it holds a message classed neither a question nor as changing no work | 2, and neither of this session's: each of its 2 turns held a message classed `unclassified` | Read `operatorClassInTurn` in the same file |

The planner's reading of its first turn-end is an inference: the route it
chose ran through a withdrawal of WO-344, which is the owner's alone, where
product 14 §5 has the plan carry the recommendation.

### What the operator's messages of the last month ask

| Capture | SHA-256 | What it asks |
| --- | --- | --- |
| 2026-11-23, with 18 later messages | `5d6bd373661f0b7225d59bf50243082a74c5df390ce3110c26c0f4815e63b433` | An order that loops, criteria the operator is asked to waive or adjudicate, and sessions that idle. A permanent fix and no manual one |
| 2026-11-25, with 52 later messages | `9e08448d4f460a8224804617fa9830dbf290ba0cf4c046458bc78e6f2ad1e505` | An order open for more than a week after a pasted prompt. A criterion that is settled before work starts and holds no surprise |
| 2026-12-03 | `2990c71dce54c3615dd23e07fe94cdbe2410061d36a21ef5fd01fa38441692f0` | Tests that cover scenarios nobody meets and miss how the platform behaves, while releases stop the work instance |
| 2026-12-06 | `bad9635fc6e42126a960cdebbef47e47c8715b6c3f077ea95828b05310a6c17b` | Again an order that does not end, with several worktrees open, and no pass that plans an order accurately |

### What the kit's own readings showed at the start

| Reading | Result | What this pass does with it |
| --- | --- | --- |
| `npm run plan -- failures` since 2026-12-15 | 0 items. WO-344's 5 failed judgments are in its worktree and reach this reading when the order is published | Nothing. The count in _Why WO-344 did not end_ is read from the worktree |
| `npm run plan -- conditions` | 4 hold, all on the gate's time. 7 could not be measured | Nothing. The gate's time is WO-346's subject, and WO-346 is queued |
| `npm run plan -- followups`, and its `--touching` form for WO-344 and the 10 files changed before the refutation | 406 pending at the start and 409 at the end. The search listed 10: the 5 rows this pass defers, the replay command of 2026-12-15, the rename of the roadmap rung (`FUP-f8e6fa8027f0bc3b`), and 3 that name a changed file on another subject (`FUP-04e9da194ae081ea`, `FUP-17ea51254e5a7256`, `FUP-c9f0abd84470425d`). The condition of one more, the regression loop of 2026-10-10, had occurred | The replay command, the regression loop and the rename have a new disposition, with the 9 rows this pass adds. The 3 keep theirs, and the other 400 were not read |

### What the refutation held

| What was read | Where | Result | How to read it again |
| --- | --- | --- | --- |
| The one hold | [Receipt 079](../refutations/2026-12-18-planning-1d96ac52bcacdb8d-079.md), on WO-183's criterion 5 | The criterion sends a write-back to product 06 §v1.0.0 — Teammate-ready, and the vision names that rung v2.0.0 | Read the receipt |
| Who set the number | [WO-276-D073](../../evidence/WO-276/decisions.md#wo-276-d073--this-orders-release-is-v100-and-the-roadmaps-teammate-ready-rung-is-v200-on-the-operators-word) | The operator on 2026-11-11, who left the places that kept the old number to a later planning pass. The pass of 2026-11-14 changed the standing pages and deferred the 2 orders | Read the decision and `FUP-f8e6fa8027f0bc3b` |
| The places that kept the old number | `grep -n 'v1\.0\.0'` over WO-183 and WO-083 | 10 lines in WO-183 and 1 in WO-083 before. After, 1 line in WO-183, in the observed gap dated 2026-09-30, which product 06 says how to read | Run the command |
| How the change is recorded | `docs/control/plan-refutations.jsonl` | 1 disposition bound to the repaired text of criterion 5 and to the Cost line, and 2 amendments bound to WO-183-D001 and WO-083-D001 | Read its last 3 rows |
| The 24 known issues | Receipt 079 | On 19 of the 30 orders. 23 are cases that no record shows yet, each with the observation that reopens it, and the other repeats the hold. None is repaired beyond the hold | Read the receipt |

## Earlier fixes

_Held_ means that what the fix changed still works. _Broke_ means that what
it was for came back.

| Fix | What it changed | Verdict | What shows it |
| --- | --- | --- | --- |
| WO-293 | An order is held at its ceiling of failed judgments | Held | WO-344 stopped at 3, 4 and 5. It ends no order: the owner raised the ceiling 2 times |
| WO-301 | A blocking finding names its ground and a kept reproduction | Held | All 9 on record carry both. A criterion judged unmet on rows a judge wrote is a ground it accepts |
| WO-319 | A fresh planner and refuter judge the criteria at the second return | Broke | 7 pairs each kept criterion 1 of WO-344, no word changed, and the order came back 3 more times |
| WO-290 | A turn that leaves a dispatch unfinished goes on once | Held | It leaves a planner out by design, and it would have reached neither of this session's 2 early turn-ends |
| WO-289 and WO-342 | A session takes the route it recommends in the same turn | Broke | This session ended 2 turns with its dispatch open and nothing running |
| The pass of 2026-11-25 | Product 14 §3 lists what returns an order | Broke | Its sentence on supported input let 5 judges return WO-344 on rows they wrote |
| The pass of 2026-12-06 | A criterion's verdict is a function of the tree, and WO-342 was re-cut | Held | WO-342 closed. WO-344's returns were functions of the tree |
| The pass of 2026-12-06 | The planner asks what ends an order that returns twice | Not done | The document of the pass of 2026-12-13 holds no answer for WO-344 |
| The pass of 2026-12-13 | WO-344 was filed | Broke | Criterion 1 names fixtures in the host's shapes as its supported input |
| The pass of 2026-12-15 | A criterion on a host's rows takes recorded ones | No occasion | WO-344 was filed 2 days before. Its worktree held this text from 2026-12-16, and 3 later judgments returned the order |
| The pass of 2026-12-15 | WO-353 to WO-359 were filed | Not done | Each waits behind WO-344 |

## Orders

| Order | What changes | Why it stands where it does |
| --- | --- | --- |
| WO-183 | It names the roadmap's Teammate-ready rung v2.0.0 in 9 places, as the operator renumbered it on 2026-11-11 (WO-183-D001) | Unmoved under _Not now_. The rename reopens nothing |
| WO-083 | Its non-goal on the stranger test names the same rung v2.0.0 (WO-083-D001) | Unmoved under _Not now_, on the operator's word of 2026-11-09 |

## Answers for the instances

None.

## Declined

| What | Evidence | What reopens it |
| --- | --- | --- |
| An amendment to criterion 1 of WO-344 | Product 14 §3 now reads its clause as its 13 rows. A started order keeps its text, and its worktree needs no binding | A judgment after the merge returns WO-344 on the words of that clause |
| A check that refuses a blocking finding on an input written by hand | The sentence is untried. No record holds where a finding's input came from, so a check needs a new field first | A judgment after the merge returns an order on an input that its own reproduction writes |
| A kit command that replays a recorded session through the hooks | The condition of 2026-12-15 occurred in VER-005. 2 judges of WO-344 wrote a replay and a third counted over 41 recordings | A judgment says that it could not show a failure on a recording for want of a replayer |
| The end of the 2 workers at the second return | 7 pairs changed nothing in WO-344. The stop `judgment-bound` holds them with the ceiling, and its level is the owner's | A second order runs the pairs and no word of it changes |
| A withdrawal of WO-344 | The host held a message through 23 calls (WO-301-D023), and 7 of 29 replayed messages reached the turn before the host's copy | A recorded series in which the host delivers every held message with the next call's result |
| New text for the queued orders | Product 14 §3 covers every order that has not closed. 2 clauses of WO-345 name journals in fixtures and are read as its rows | A queued order is returned on a clause of its own |
| Orders that run side by side | Two run together on the owner's word alone (product 14 §4). WO-356 to WO-358 edit `contributor.ts`, as WO-344 does | The owner names the 2 |
| An order that sends a planner's unfinished turn back | As built it reaches 2 of 10 such turn-ends since 2026-12-03. One that goes on after an unclassed message works past a stop until WO-344 delivers held messages | WO-344 is released |
| A way for a session outside an order's worktree to release its hold | WO-345 leaves the hold as it is by design, and `resume: fix` in the worktree released WO-344 2 times. The new sentence is meant to make a hold rare | An order is held after the merge |
| New wording for the review brief's blocking sentence (`contributor.ts:104`) | A review round holds a handoff and returns no order, and product 07 now says so | An executor's review round holds a handoff on an input written by hand |
| A repair for the refutation's 24 known issues | Receipt 079 names no record of any of them. 23 are cases that could occur, and the other repeats the hold on WO-183, which is answered | The observation that the receipt gives for each |

## Red tags

<!-- dotln-red-tags:start -->

```json
{
  "after": "docs/planning/passes/every-document-says-what-it-holds-2026-12-15.md",
  "tags": []
}
```

<!-- dotln-red-tags:end -->

## Rules recorded

<!-- dotln-rules-recorded:start -->

```json
[
  {
    "rule": "Supported input is what its writer wrote. For an input that a program writes, it is what the program itself wrote, named so that a reader can find it: a file at the judged tree, a session's rows in a recording, what an earlier run left outside the tree, or what the program writes in a run the judge makes from a state that documented commands left. For an input that a person or a session gives to a documented command, it is any value, and the command's contract says what becomes of it.",
    "document": "docs/product/14-how-work-runs.md",
    "section": "3. What ends an order",
    "message": {
      "sessionKey": "25e980c443b65a3c3e1854ef90dc74dc3af4f0acd046a5b983cb3c6428ec53d4",
      "recordedAt": "2026-12-18T15:37:37.979Z"
    },
    "captureDigest": "sha256:7edb62fd0ae2423bc69473d0e0f278be06368b18f169a5c3d6b954fc800b4a86"
  },
  {
    "rule": "A row, record, event, payload or state that a judge or a test writes by hand in a program's shapes is composed. One that a judge adds leaves its criterion met and is a follow-up. A composed input returns an order only as a scenario the order lists or as the kept reproduction of an earlier blocking finding. A failing required suite and a breach of the clean-room floor or of an authority or credential boundary return the order however they are shown.",
    "document": "docs/product/14-how-work-runs.md",
    "section": "3. What ends an order",
    "message": {
      "sessionKey": "25e980c443b65a3c3e1854ef90dc74dc3af4f0acd046a5b983cb3c6428ec53d4",
      "recordedAt": "2026-12-18T15:37:37.979Z"
    },
    "captureDigest": "sha256:7edb62fd0ae2423bc69473d0e0f278be06368b18f169a5c3d6b954fc800b4a86"
  },
  {
    "rule": "Where a criterion names its supported input as what a program writes in fixtures, the fixtures are the rows that criterion lists.",
    "document": "docs/product/14-how-work-runs.md",
    "section": "3. What ends an order",
    "message": {
      "sessionKey": "25e980c443b65a3c3e1854ef90dc74dc3af4f0acd046a5b983cb3c6428ec53d4",
      "recordedAt": "2026-12-18T15:37:37.979Z"
    },
    "captureDigest": "sha256:7edb62fd0ae2423bc69473d0e0f278be06368b18f169a5c3d6b954fc800b4a86"
  },
  {
    "rule": "A blocking finding's reproduction shows where each of its inputs came from: a path at the tree, the recording, what an earlier run left and which run, the command that wrote it, or the invocation that gave a caller's value to its command.",
    "document": "docs/product/14-how-work-runs.md",
    "section": "3. What ends an order",
    "message": {
      "sessionKey": "25e980c443b65a3c3e1854ef90dc74dc3af4f0acd046a5b983cb3c6428ec53d4",
      "recordedAt": "2026-12-18T15:37:37.979Z"
    },
    "captureDigest": "sha256:7edb62fd0ae2423bc69473d0e0f278be06368b18f169a5c3d6b954fc800b4a86"
  },
  {
    "rule": "A criterion never names its supported input as whatever can be written in a program's shapes, and a replacement of recorded words keeps equal messages equal and different ones different. What supported input is applies, from the merge of this pass, to every order that has not closed.",
    "document": "docs/product/14-how-work-runs.md",
    "section": "2. What a criterion is",
    "message": {
      "sessionKey": "25e980c443b65a3c3e1854ef90dc74dc3af4f0acd046a5b983cb3c6428ec53d4",
      "recordedAt": "2026-12-18T15:37:37.979Z"
    },
    "captureDigest": "sha256:7edb62fd0ae2423bc69473d0e0f278be06368b18f169a5c3d6b954fc800b4a86"
  },
  {
    "rule": "A judge reads How work runs section 3 before routing a finding, and a regression blocks where a probe on supported input shows it. A review worker's label sorts findings for the executor before a handoff and returns no order.",
    "document": "docs/product/07-execution-guide.md",
    "section": "Verification review and attack",
    "message": {
      "sessionKey": "25e980c443b65a3c3e1854ef90dc74dc3af4f0acd046a5b983cb3c6428ec53d4",
      "recordedAt": "2026-12-18T15:37:37.979Z"
    },
    "captureDigest": "sha256:7edb62fd0ae2423bc69473d0e0f278be06368b18f169a5c3d6b954fc800b4a86"
  },
  {
    "rule": "A criterion's first paragraph names the source of its supported input, one that How work runs section 3 admits. Of rows written by hand in a program's shapes, it takes the rows it lists and no others.",
    "document": "docs/work-orders/TEMPLATE.md",
    "section": "WO-NNN — Reader outcome",
    "message": {
      "sessionKey": "25e980c443b65a3c3e1854ef90dc74dc3af4f0acd046a5b983cb3c6428ec53d4",
      "recordedAt": "2026-12-18T15:37:37.979Z"
    },
    "captureDigest": "sha256:7edb62fd0ae2423bc69473d0e0f278be06368b18f169a5c3d6b954fc800b4a86"
  }
]
```

<!-- dotln-rules-recorded:end -->

## Duties

| The planner's duty | Done |
| --- | --- |
| 1. Each message of the operator's is answered | Done, late: the session ended 2 turns before it acted, and _Readings_ says why |
| 2. Each claim about the code has its line or output | Done: each count in _Readings_ names its record, its line or its command |
| 3. Each earlier fix has a verdict | Done, in _Earlier fixes_ |
| 4. Each failure, condition, follow-up and instance entry has a disposition | Done for the 2 follow-ups on its subject and the 4 conditions that hold. 400 other pending rows were not read |
| 5. Each control that can run ran | Done: the 5 kept reproductions at `d4605d17f`. The pass files no criterion |
| 6. The criteria review and the refutation | Done: 2 rounds of 3 reviews found 31 things and each is taken, and the refutation's 1 hold is answered by a repair |
| 7. What the pass delivers is compared with what was asked | Done: each of the 4 things asked has its answer here. Each instance's orders stay queued behind WO-344 |

## Validation and cost

| Check | Result |
| --- | --- |
| The kept reproductions of WO-344 at `d4605d17f` | 31 of 31 cases of the first 4 returns pass, and 8 of 12 of the fifth |
| The design review, round 1, by `gpt-6.3-astra` pinned at `max`, with no readback printed | 5 findings, 0 blocking, each taken: the guide points to §3, a suite and a boundary keep their grounds, a role's record is a caller's value, and a caller's value has its source |
| The criteria review, round 1, by the same worker | 8 findings, 1 blocking, each taken. The blocking one: the sentence left a role's own record outside supported input |
| The consistency review, round 1, by the same worker | 8 findings, 2 blocking, each taken. The blocking ones: a stale source lock in the software-engineer edition, and a link that an exported instance could not follow |
| The design review, round 2, by the same worker | 2 notes, 0 blocking, each taken. The 5 earlier fixes held |
| The criteria review, round 2, by the same worker | 4 findings, 1 blocking, each taken. The blocking one: the sentence left out what an earlier real run left outside the tree, such as a release tag. 7 of the 8 earlier fixes held, and the eighth now names the steps of the release |
| The consistency review, round 2, by the same worker | 4 notes, 0 blocking, each taken. The 8 earlier fixes held |
| The refutation | [Receipt 079](../refutations/2026-12-18-planning-1d96ac52bcacdb8d-079.md), `gpt-6.3-astra` at `max` over the 30 orders of the horizon, 0 h 8 min: 1 hold and 24 known issues. The hold, on WO-183's criterion 5, is answered by the rename of the rung, and the planner alone read that repair |
| `npm run plan -- check` after the repair | Passes: 79 receipts, 7 rules recorded and 0 advisories. Its 2 criteria advisories and 52 preflight advisories name file paths and figures in 17 orders, none of them the rung's number |
| `npm run test:docs` at `d6f156f1f`, the commit before these last rows | 29 of 29 tasks passed in 0 h 3 min |
| `node scripts/terms.mjs branch` | 19 changed files screened, and 0 lines listed to read |
| Workers | 8 uses of the cap of 20: 6 reviews, 1 launch refused for its flags, and the refutation, which the hook did not count |
| Tokens | 77,804,380 in this session at 2026-12-18T17:47Z, from the host's transcript by `node scripts/harness.mjs usage`. 31,708,833 in the 6 reviews, from their reports, and 128,731 in the refutation, from its usage row |
| Time | 2 h 10 min from the dispatch to this reading |
