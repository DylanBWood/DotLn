# WO-344 — ready to verify, made at tree `dbebba18bb309277b3a51a626da42cfbb49d7f11`

**What it does now.** A message typed while a Claude Code session works reaches the session once, when its next own tool call ends, whatever kind of call that is.

## Criteria

| Criterion | Observed result | Shown by |
| --- | --- | --- |
| 1 | Met: 38 new cases pass, FINAL-001's inputs among them, and 600 of 600 seeded scenarios agree | `scripts/test-harness.mjs`, `queue-shapes-sweep.mjs` |
| 2 | Met: the 9 rows pass, and a root without the answer rule asks for none under either recovery control | `held prompt 2.1` to `2.9`, 2 new cases |
| 3 | Met: the journal row holds the message's digest and none of its words | `held prompt 3.1` and `3.2` |
| 4 | Met: the section names the hand-over and holds no `waits longest` | `scripts/test-docs-check.mjs` |
| 5 | Met: product 07, `docs/KIT.md`, WO-344-D042 to D057 and the decisions index are written | `docs/lineage/decisions-index.md` |
| 6 | Met: the review run passes 44 checks, the document run 29 suites, and `git diff --check` is clean | gate rows, 2026-12-17 16:26 and 16:31 UTC |

## Where to look first

| Place | Why |
| --- | --- |
| `heldOperatorMessages` in `packages/skeleton/src/harness-host.ts` | It pairs queue rows with deliveries, and a wrong pair loses a message or repeats one. |
| `controlledHook` in `packages/compiler/src/harness.ts` | The generated hook runs it at each call and session start while a recovery control is on. |
| `transcriptMessages` in `packages/skeleton/src/observed-facts.ts` | The planning reader shares it and still refuses a position inside a row. |
| The 679 hook and test lines changed after the review's tree | No independent reader has read them. |
| A session resumed while a message waits | 1 live probe, on Claude Code 2.1.351 alone, shows that the host drops the message. |

## Duties

| Duty | Answer |
| --- | --- |
| 1 | Done: FINAL-001's 9 cases ran on the judged build before the first edit, and 3 got the message at call 1. |
| 2 | Done: the plan's steps date from handoff 1, and the complete run covers their checks on this code. |
| 3 | Done: 1 combined review found 3 and 3 are fixed, but its tree was older than the checkout (WO-344-D053). |
| 4 | Done: the code, the tests and both guides were read again after the last edit. |
| 5 | Done: product 07 and `docs/KIT.md` changed, and the roles' sentence needed no change. |
| 6 | Done: the review row and the document row stand at code identity `c708be930608`. |
| 7 | Done: D013, D014, D015, D023, D039 and D040 are fixed. The order names no file that D025 needs. |

## Not done

| What | Why |
| --- | --- |
| A call with no end hook, no start row or a hook that cannot load leaves the message to the next call. | The hook does not run there, or cannot show that the message waits (WO-344-D046). |
| A hook whose runtime fails its pins hands nothing over. | An unverified runtime adds no words to a session (WO-344-D055). |

## Review

Found 3, fixed 3, recorded 0, in 1 round. 679 lines are unreviewed.

## Process cost

Tokens unknown (`no-session`). 8 h 19 min from the dispatch at 2026-12-17 08:13 UTC to this handoff, from the order's log.
