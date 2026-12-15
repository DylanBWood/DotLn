# WO-318 FINAL-001: a planning dispatch keeps an accepted worker cap

- **Verdict:** fail
- **Subject:** tree `29ce285baadd560bbe7333d7c2cfa02dec040a00`, code identity `b6be5b09b4d749abde9c94945220193d076b933909a96ba4ad8ec5ea0ca41d44`
- **Actor:** Claude Code 2.1.346, `claude-fable-5-2`, effort max as the session's `CLAUDE_EFFORT` readback selected it (selected, not effective)
- **Date:** 2026-12-14
- **Record:** [FINAL-001.json](FINAL-001.json), evidence in [final-001](../../evidence/WO-318/final-001/), decision [WO-318-D017](../../evidence/WO-318/decisions.md#wo-318-d017)

## The verdict in brief

The order returns on one blocking finding. In a live Claude Code planner
session the owner's grant cannot be recorded, so the higher cap this order
delivers never reaches the native hook there.

Claude Code runs the prompt hook before it writes a typed message to its
transcript. The installed hook therefore journals a typed message as
unattributed, and `accept-overrun subagentCap --planning` accepts only a
message journaled as the operator's. The command refuses the owner's grant,
although the host's transcript holds his message by the time the command runs.

The order's cases, the executor's evidence and both verifications passed
because each wrote the transcript row before it ran the hook.
[VER-002](../../verifications/WO-318/VER-002.md#unread) named live planner
sessions as unread, and
[product 14 section 3](../../product/14-how-work-runs.md#3-what-ends-an-order)
gives that read to the final review.

Everything else I judged holds: the integration, the generated surfaces, the
release surfaces and criterion 1. I prepared no pull-request text and no
release notes, committed nothing and published nothing.

This is the activation's second failed judgment. VER-001 was the first. At a
second failure the repair briefing brings a fresh planner and a fresh refuter
to judge the returned criterion.

## F1: a grant typed in a live Claude Code session is refused

**Blocking. Ground: criterion 2. Class: escape.**

### What happens

[probe-live-order.mjs](../../evidence/WO-318/final-001/probe-live-order.mjs)
holds two cases. Each opens a pass from a fresh planner session through the
installed `.claude/hooks/session.mjs` and `npm run plan -- start next`. Each
then sends the kit guide's own example, "I authorize 23 workers for this
planning dispatch.", and records it with the guide's command. The cases differ
only in when the host's transcript row for that message is written.

| | Control | Reproduction |
| --- | --- | --- |
| Order of events | The transcript row, then the prompt hook | The prompt hook, then the transcript row |
| The hook journals the message as | `operator`, by `transcript-user` | `unattributed`, by `host-route-unavailable` |
| `accept-overrun subagentCap --planning --ceiling 23` | Exit 0 | Exit 1 |
| The transcript holds the typed row when the command runs | Yes | Yes |
| `DispatchBoundAccepted` rows | 1 | 0 |
| Cap that `harness usage` reports | 23 | 20 |

The reproduction's refusal reads `planning cap requires a host-attributed
owner message accepting this worker ceiling for this planning dispatch`. The
reproduction case asserts that the grant is recorded, so it fails on this
candidate and passes once a typed grant can be recorded.

### Where the code decides

- `recordWorkerGrant` in `scripts/lib/dispatch-bound.mjs` finds the message's
  journal row and requires `attribution === "operator"` on it.
- `promptRoute` in `packages/skeleton/src/harness-host.ts` sets that field
  when the hook runs. It gives `operator` only where the transcript's last
  retained row is the typed user row, or a queued command, whose bytes equal
  the prompt. A typed prompt with no such row is `unattributed`.
- Nothing reads the transcript again when the acceptance command runs.

The order left `promptRoute` as it was and made the grant depend on it.
Product 07 already says that unmatched prompts stay unattributed, in its
passage on observed facts, and `plan failures` counts them.

### Why the reproduction's order is the live one

- **This session.** The owner started this session with the final-review
  phrase, on Claude Code 2.1.346. For that typed phrase the hook recorded a
  transcript extent of 3,548 bytes. The host wrote the typed row at byte
  3,889, after the hook had read. The hook journaled the phrase as
  `unattributed`, by `host-route-unavailable`.
- **This worktree's journals.** They hold 3 Claude prompt-hook rows, written
  on 2026-12-14 by this candidate's installed hooks. None is attributed to
  the operator.
- **The main checkout's journals.** They hold 968 Claude prompt-hook rows from
  2026-10-01 to 2026-12-14. One has the route source `transcript-user`, the
  shape every fixture used. 15 are attributed to the operator, all between
  2026-10-11 and 2026-10-22 and all by an enqueue row. Since 2026-11-01 there
  are 450 rows, and none is attributed to the operator. 346 of the 450 belong
  to 14 planner sessions.

[live-attribution-census.mjs](../../evidence/WO-318/final-001/live-attribution-census.mjs)
produced the counts. It reads journal metadata and prints totals only.
[results.json](../../evidence/WO-318/final-001/results.json) records them
with both cases' output.

### Why the earlier evidence passed

The `prompt()` helper of the order's cases in `scripts/test-dispatch-bound.mjs`
writes the user row to the transcript and then calls the prompt recorder.
VER-001's V1 probe, which ran the installed hook, did the same. The order's
Preflight asks for a synthetic capture through the host adapter and does not
say what the live host supplies. So every row of both criteria holds on a
transcript shape that the live record shows once in 968 rows.

### Why it returns the order

Product 14 section 3 returns an order for a counterexample to a stated
invariant, on supported input, in what the change adds.

- **Supported input.** The journal row in the reproduction is what the kit's
  own writer, the installed prompt hook, produces for a typed message. The
  message and the command are the kit guide's.
- **In what the change adds.** The grant check is new in this order.
- **The stated invariant.** Criterion 2 says an acceptance is recorded once,
  from a message of the owner's that the host attributed. In the reproduction
  the host's transcript attributes the message to him: it holds a user row
  with his exact bytes when the command runs. The acceptance is recorded zero
  times.
- **The refusal names no remedy.** It asks for a host-attributed owner
  message, which the owner has already sent. Nothing he can do in a Claude
  Code session changes the result.

It is not a defective criterion. A candidate can meet criterion 2, because
the host's evidence exists when the acceptance command runs.

It is an escape. The defect is in the grant check as this order wrote it, and
it was present in both verified subjects. Main's movement did not cause it,
and repairing it adds no scope: the Objective already asks that the owner's
accepted cap reach admission through the native hook.

A count of live runs is never a criterion
([product 14 section 2](../../product/14-how-work-runs.md#2-what-a-criterion-is)).
This finding does not rest on one. The reproduction is a fixture with one
verdict at this tree. The live record establishes only that the fixture's
order of events is the host's.

### Repair rule

A repair shows these at its tree:

1. The reproduction case passes beside its control. The owner's grant, typed
   in the live order, is recorded once and the cap reads 23.
2. Criterion 2's rows still hold with their plants. The worker-return row
   matters most: a worker's copy of the text and hash still records nothing.
3. The repair states what the grant does for a message queued while the
   planner worked. The hook then finds an enqueue row without a command mode
   and journals the message as `unattributed`. That was the route of 59 of the
   450 rows since 2026-11-01. I had no faithful sample of the rows the host
   writes when it delivers such a message, so I built no fixture for it.
4. The grant passages of the kit guide and product 07 describe the repaired
   route.

What the grant accepts as evidence of its owner is the repair's design. I
prescribe none.

## Criterion judgments

### Criterion 1: met

The named evidence holds at this code identity and no ground applies to it.
VER-002 ran all 19 `WO-318 planning cap` cases alone at `b6be5b09…`, and the
complete review row passed there. I read the seven rows' cases, the cap fold
and both adapters. I did not run the cases again, because the code identity
has not changed since.

The fold and both adapters admit launches up to an accepted ceiling once an
acceptance exists. In a live Claude Code session none can exist until F1 is
repaired. Recording the acceptance is criterion 2's subject, so the finding
is grounded there and not here.

### Criterion 2: unmet

F1. The seven rows hold on the order's fixtures. The criterion's own sentence
fails for a message delivered in the live order.

## Integration

- **Bases.** The order was activated at `cc3c6fe41`. The executor integrated
  `main` at `75aaa41fb` on 2026-12-14
  ([WO-318-D009](../../evidence/WO-318/decisions.md#wo-318-d009)).
- **This review's integration.** `npm run worktree -- integrate WO-318` took
  in nothing. The worktree is not behind `main`, which is still `75aaa41fb`.
- **What main moved.** 28 documents, and no file under `scripts`, `packages`
  or the installed hooks.
- **Resolved paths.** D009 lists two projections,
  `docs/publication/software-engineer-toc.md` and
  `docs/work-orders/README.md`, and no authored conflict. Both are current:
  `npm run sync` changed nothing.
- **Carried-forward claims.** None rests on the earlier base. Checkpoints 3 to
  10 all have `75aaa41fb` as their parent, so both verifications judged
  integrated trees, and VER-001 replayed the two base controls against
  `75aaa41fb`. I completed D009's line to say so.
- **Version.** `v1.15.0` is free. The latest tag is `v1.14.0`.

## Release surfaces

I read the whole change against `75aaa41fb`: 51 tracked files and the order's
untracked records. Each changed standing document replaces the text it
changes and adds no dated account under a standing heading: the kit guide's
new section, product 07's planning-pass precondition and command line,
product 14 section 5, the planner skills and the version lines of the
operator guide and the README.

The kit guide says the host must have attributed the grant message to the
owner. That sentence is true to the code. Under F1 the condition is one a
typed message in Claude Code does not meet, and the repair rule covers the
passage.

The generated surfaces are current by their checks, listed under
[Checks](#checks). I did not read their bytes.

## What the verification named as unread

| VER-002 named | What I did |
| --- | --- |
| Live Claude Code planner sessions | Read the live record and reproduced F1. I ran no live planner session |
| Live Codex planner sessions | Unread. The Codex prompt adapter does journal in live sessions: the main checkout holds 37 of its observation rows. No row of the kind the grant reads exists in either lane |
| The Copilot host | Unread |
| The generated surfaces | Judged by their checks, not read |
| The evidence editions | Read `feedback-001/edition.json` and `authority/002/authority.ref.json`. The rest are current by `npm run sync` |
| The review request bundles and round reports | Unread |
| The base controls at `cc3c6fe41` | Not run again. Main moved no code between the bases, and VER-001 replayed them at `75aaa41fb` |

## Earlier findings and the register

- **VER-001 F1**, the regression that returned the order once. VER-002 ran
  its kept reproduction at this code identity and it passed. I did not run it
  again.
- **VER-002's follow-up**
  ([WO-318-D016](../../evidence/WO-318/decisions.md#wo-318-d016)) stays open
  in the register.
- **Adjacent work.** Both entries, 0001 and 0002, are completed with their
  gate evidence.
- **The register.** 32 pending rows match this change or this order by text.
  I disposed none, because the order returns. The next final review judges
  them.

## Checks

| Check | Result |
| --- | --- |
| `node scripts/harness.mjs check`, under the bounded wrapper | Exit 0, 37 generated surfaces |
| `npm run sync` | All 18 artifacts current, and the worktree unchanged by it |
| `npm run publication:check` | Pass |
| `npm run release -- check-surfaces --local` | Pass |
| `npm run format:check` | Pass |
| The complete review row | Passing at `b6be5b09…`, recorded 2026-12-14 at 08:28 UTC. A failing review consumes no row |
| F1 control, under the bounded wrapper | Exit 0 |
| F1 reproduction, under the bounded wrapper | Exit 1, at the assertion that the grant is recorded |

`npm run test:docs` runs after this report and its record are written. Its
row is the evidence of the result.

## Process cost

- **Tokens.** The source is `claude-transcript-message-usage` at dispatch
  scope. Entry was 111,998 total tokens at 16:58 UTC. The handoff reading is
  in the record. It was taken before the document gate and the completion,
  which add to it.
- **Time.** At 17:30 UTC the dispatch had used 0 h 31 min of 8 h 0 min and
  none of its three complete runs.
- **Workers.** I launched no workers.
- **Tradeoffs.** The complete review row at an unchanged identity saved a run
  of 1 h 14 min. Going straight to a failing record once the blocker
  reproduced saved the release preparation, which a repair would make stale.
  Returning the order costs a repair, a verification and another final
  review. Passing it would have released a route that no live Claude Code
  session can complete, and left the next capped pass where the pass of
  2026-11-25 stood.

## Disclosures

- The order recommends high effort for the reviewer. This session ran at the
  operator's selected max, recorded as supplied.
- The usage, standing and worker readbacks come from the harness this order
  changes. My session runs as a reviewer, which the planning branch of the
  fold does not reach.
- The live observation is of a reviewer session's first prompt and of journal
  counts. I ran no planner session. The reproduction stands in for one.
- I read journal metadata in the main checkout to count attributions. I read
  no prompt text and no other session's transcript.
- `node scripts/terms.mjs branch` listed no line to read before this report's
  gate.

## Unread

- The review request bundles and the round reports of both executions.
- The bytes of the generated surfaces: the `.claude/hooks` bundles, the
  harness manifest, the console's expected `selfhost` outputs,
  `package-lock.json` and the projections.
- The evidence editions `authority`, `artifact-identity` and
  `verification/001` beyond `authority/002/authority.ref.json`.
- A live Claude Code planner session, a live Codex planner session and the
  Copilot host.
- The rows the host writes when it delivers a message queued during a turn.
- The 32 register rows that match this change by text.

The outcome matched the review's goal. Two traps could have changed it.
Passing on fixtures alone would have released a route the owner cannot use on
his host, so I read the live record that the verification left unread.
Returning the order on a ground product 14 does not admit would have spent a
judgment on preference, so I kept a reproduction with one verdict at this
tree and tested the finding against each ground before recording it.
