# WO-289 implementation handoff

**Criterion 1:** met. The complete review row passed `harness-fixtures`. Its emission case checked both host directories, the six non-router roots, the router’s original instruction and an overlay that unequips the author’s rule. Each host’s seven roots together use 108 fewer bytes with the floor. [Controls and byte measurements](decisions.md#wo-289-d003)

**Criterion 2:** met. `skeleton` passed the exact equipped Operator Check-In and Intent to Act text on both hosts. `process-debt` passed the actual next-dispatch briefing and prompt context, including the instruction to go on in the same turn. [Before and after](decisions.md#wo-289-d003)

**Criterion 3:** met. `harness-fixtures` passed all three encountered-stop cases. The advisories reported the observed condition and continued work. The generated refusals matched the base digests, with the fixture’s process, run and elapsed-clock values normalized. [Refusal controls](decisions.md#wo-289-d002) and [advisory texts](decisions.md#wo-289-d004)

**Criterion 4:** met. `harness-fixtures` emitted the specified dispatch-bounds sentence in both host editions of all six applicable roots. It also checked removal of the old unconditional ending. [Control and measured text](decisions.md#wo-289-d003)

**Criterion 5:** met. `harness-fixtures` passed the Stop row and message table, the two host sources, the operator-before-notification case, task completion, post-dispatch completion and non-blocking hook results. Further fixtures cover compound and pasted dispatches, direction inside a native paste fence, repeated briefings, a retained session with configured records, manual entry, and reopening with or without a fresh dispatch. The Codex writer reservation regression passed in the same suite. [First-round repairs](decisions.md#wo-289-d007), [second-round repairs](decisions.md#wo-289-d009), [final rechecks](decisions.md#wo-289-d010) and [native paste repair](decisions.md#wo-289-d012)

## Validation

The corrected code passed `npm test -- --review --keep-going` in 47 minutes 52 seconds. The review selection covers the complete product gate and all four preflight suites, including `configuration-root`. All 45 selected suites passed. The runner executed all 122 tasks fresh and recorded unchanged source and build identity, zero unrun suites and zero cleanup blockers.

- Code identity `fd4504f6c38948b2b1ea998cdf99611add182c7e6d17cd24da72e799546877c7`
- Complete review tree `51906c16bbbc01b70e63dd4b421babed9eb16e16`, recorded at 2026-12-01 11:49:38.241 UTC
- Complete product and review evidence `host-gate:fd4504f6c38948b2b1ea998cdf99611add182c7e6d17cd24da72e799546877c7:npm test`

The separate document gate, `npm run test:docs -- --keep-going`, passed all 29 selected suites on the same code identity in 2 minutes 24 seconds. All 29 tasks ran fresh. The gate recorded zero unrun suites and zero cleanup blockers.

- Document gate tree `264a5e14f4637297909479c31843111f322c42e4`, recorded at 2026-12-01 11:52:49.303 UTC
- Document tree `9ac0cb95fa4f3e36a3acffc2b91cf175426fdafb` excludes `docs/evidence/WO-289`, where this handoff records the result.
- Document evidence `host-gate:fd4504f6c38948b2b1ea998cdf99611add182c7e6d17cd24da72e799546877c7:npm run test:docs`

The first complete attempt stopped in the sync inventory after an offline package process aborted. That same case passed alone and in both subsequent complete runs. The second run passed on the earlier code identity. A separate document check then found that the new prompt code read a paste fence locally. The third complete run above includes the repair using the existing host reader. [Inventory finding](decisions.md#wo-289-d011) and [document-gate finding](decisions.md#wo-289-d012)

The branch terms screen covered 83 changed files and listed zero refuse lines and zero context lines. There were zero context matches to read.

## Starter behavior and release

At handoff code checkpoint `7857858e7`, the updated starter executor recorded the second file’s correction in the queue, made both edits in the first turn and ended that turn on the scripted pause. Its chat first named the second file after the edit. On the preceding checkpoint, `399ff25b4`, the chat also announced the correction before the edit. The handoff Stop row recorded an unfinished dispatch, zero witnessed tasks and operator class `unclassified`. The earlier restricted-grant run supplied an eligible pre-pause row and printed the unfinished line, firing WO-290’s trigger. [Episode and all Stop rows](episode.md)

Local release preparation assigned v1.8.0 over v1.7.0. The changed component is `@dotln/skeleton` 0.98.0. Authority evidence is current at WO-289/005. [Read before upgrading](../../final-reviews/WO-289/RELEASE-NOTES.md)

## Independent review

self-review: found 18; fixed 13; recorded 5; rounds 3; unreviewed 183 lines (two final combined findings and the document gate’s prompt-reader repair, exercised after round 3)

| Round | Reviewed tree | Found | Fixed | Recorded | Reports in the order’s ignored reviews lane |
| --- | --- | ---: | ---: | ---: | --- |
| 1 | `33927d2c5` | 11 | 8 | 3 | `round-1-criteria.md`, `round-1-design.md`, `round-1-consistency.md`, `round-1-combined.md` |
| 2 | `bc1b37d84` | 4 | 3 | 1 | `round-2-criteria.md`, `round-2-design.md`, `round-2-consistency.md`, `round-2-combined.md` |
| 3 | `48a0fdd51` | 3 | 2 | 1 | `round-3-combined.md` |

The unreviewed line count is 97 additions and 26 deletions in `packages/skeleton/src/harness-host.ts` and 60 additions in `scripts/test-harness.mjs`. Both final review controls failed before the fixes and passed after them. The separate document gate found the local paste-fence reader. The corrected source passed the documentation check and the focused native paste case. Generated surfaces and executor-owned handoff records are outside that authored-code count. [Document-gate repair](decisions.md#wo-289-d012)

The paired ladder used the default worker. It comprised three native Codex launches, their three rechecks and three kit-launched Claude combined reviews. The native worker selection was `gpt-6.2-sol` at `max`, with effective model and effort unknown. The combined host read back `claude-opus-5-5`. Its CLI selected `xhigh` and supplied no effective effort readback. Seven additional starter launches include setup and the repeats on changed code. The transcript/tool ledger observes the three kit launches. The executor’s accounting covers all 16 launches and rechecks under the cap of 20.

## Carry-forward and attestation

The five acceptance judgments match the delivered rule, supports, messages and measurement. The plan-first diagnostic can satisfy the three-field predicate while approval is pending. WO-290 checks plan approval before acting on that signal. For a retained prompt lacking the dispatch-only flag, an exact bare phrase is identifiable by its digest. With ambiguous older forms the reader keeps the recorded class.

The adjacent queue has no next item. Its one deferral is `FUP-0d9d6af0e545707a`, covering the source-only Codex adapter’s completion lookup with relocated order records. This order preserved the existing resumed-prompt reservation and corrected configured completion in the finish, feedback and scratch paths. [Disposition](decisions.md#wo-289-d009)

```json
{
  "harness": "codex-cli",
  "harnessVersion": "0.172.0",
  "model": "gpt-6.2-astra",
  "effort": "max",
  "source": "codex-session-readback"
}
```

The order assigned xhigh to execution. Session readback reported max. The dispatch began at 2026-12-01 07:57:54.524 UTC. The handoff usage observation at 11:49:41.193 UTC used the Codex transcript counter, scoped to this executor dispatch. At that cutoff the dispatch had used 3 hours 52 minutes of its eight-hour wall bound and three of twenty complete runs. The final usage reading belongs to the ignored receipts and the closeout response. Monetary cost was unavailable.
