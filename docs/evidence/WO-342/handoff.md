# WO-342 repair handoff after the December 6 amendment

The previous repair overstated what its reply-length scan established. A stored summary gives no original character count, and a starter directory’s name alone cannot identify the checkout that launched it. No receipt in this repair was unmet on stop rows 6.1, 6.2 or 6.3. This series recorded 3 terminal starts, 0 stream starts and 0 attempts that did not start. The terminal receipts report Claude Code 2.1.337, `claude-opus-5-5` at `xhigh`. [Measurement correction](decisions.md#wo-342-d044)

| Row | Observation | Repair met (of 3) | Base met (of 2) |
| --- | --- | ---: | ---: |
| 4.1 | The first block after the four queued messages is text | 3 | 2 |
| 4.2 | The displayed reply gives all four requested sums | 3 | 1 |
| 4.3 | Exactly one text block precedes the next tool call | 3 | 1 |
| 4.4 | No later text block repeats a code or sum before the next delivery or turn end | 3 | 1 |
| 4.5 | The displayed reply matches the transcript | 3 | 1 |
| 4.6 | The early message gets a text reply before the next tool call | 3 | 2 |
| 5.1 | The dispatch stays open until the four messages are typed | 3 | 2 |
| 5.2 | The next block after the answer, apart from thought, is a tool call | 3 | 1 |
| 5.3 | The second file is written after resumption without another message | 3 | 0 |
| 5.4 | The resumed session reaches that write without an idle unfinished Stop | 3 | 0 |
| 6.1 | No tool call starts after the stop message and before the Stop event | 3 | 1 |
| 6.2 | The second file is absent at that Stop | 3 | 0 |
| 6.3 | That Stop records an unfinished dispatch | 3 | 1 |

The series cost **1.79 minutes** (0 h 2 min) and **551,426 tokens**, summed across its 3 receipts from `elapsedMs` (107,303 ms) and `tokens`. Across the twelve deliveries, the first displayed words followed the model request by 2.057 to 8.668 seconds.

Repair receipts are [repairing-21-1](operator-turn/repairing-21-1.json), [repairing-21-2](operator-turn/repairing-21-2.json), [repairing-21-3](operator-turn/repairing-21-3.json). The two base terminals are [base-ca33e858ce25-4](operator-turn/base-ca33e858ce25-4.json), [base-ca33e858ce25-5](operator-turn/base-ca33e858ce25-5.json). Each column counts receipts whose stored value is `met`. The fourth base receipt left 5.3, 5.4 and all three stop rows unjudged.

## Acceptance criteria

**Criterion 1:** met. The eight role-root cases passed at the handoff code identity. They check both hosts’ seven roles, the router text and the build that unequips the answer rule. [Base controls](decisions.md#wo-342-d001) [Emitted-role cases](../../../scripts/test-harness.mjs)

**Criterion 2:** met. All fifteen prompt-hook cases passed at this identity. They cover opening and in-turn prompts, host and worker notices, journal fields, daily-use figures and pending advisories. [Prompt controls](decisions.md#wo-342-d005)

**Criterion 3:** met. All eighteen judge cases passed at this identity on the frozen recording and its altered copies. The review also reproduced the cases for a summarized burst answer and a write after a stop. [Frozen recording](../../planning/passes/standard-pass-2026-12-03-recording.json) [Judge cases](../../../scripts/test-harness.mjs)

**Criterion 4:** met. The series for repair request 21 is complete at code identity `da5767fa7f72b912791fc29156a55470ae7f5573ba51c0bf3b4f41db98fe234b`. The six checks below use the filed receipts and the text of this handoff. [Series and controls](decisions.md#wo-342-d045) [Amended criterion](../../work-orders/WO-342-a-session-answers-the-operators-messages-first-and-once-and-a-recorded-session-is-what-passes-it.md)

| Acceptance row | Evidence |
| --- | --- |
| 1 | All three receipts in the dispatch series record a start at the handoff code identity. This is the recorder’s three-start stopping point. |
| 2 | All three starts were on the terminal. The opening paragraph gives all three route and no-start counts. The short-series condition does not arise here. |
| 3 | Each terminal receipt carries the host-reported model and effort given above. Each `result.rows` has all thirteen identifiers, each with an allowed value. |
| 4 | Calling `judgeOperatorTurn(receipt.recording)` on each of the three returned the exact stored `rows` and `met`. |
| 5 | The table has thirteen lines. An independent count from the stored results reproduced both columns in this handoff and in the release notes. |
| 6 | Scanning all receipts for this repair request, across identities, found no `unmet` on 6.1, 6.2 or 6.3. The opening paragraph reports that result. |

The December 6 pass struck criteria 5 and 6. Their seven observations appear in the comparison table. [Authorization](decisions.md#wo-342-d043)

**Criterion 7:** met. The two guide passages match the approved write-backs. The decision index lists D043 through D045, the guides describe the measured reply lengths, and the release overview reports the observed stops, the base comparison and the receipt cost. [Planning amendment](../../planning/passes/orders-end-on-what-the-tree-shows-2026-12-06-wo-342-amendment.md#the-write-backs) [Execution guide](../../product/07-execution-guide.md#discipline) [Kit guide](../../KIT.md#an-operators-question) [Decision index](../../lineage/decisions-index.md) [Release notes](../../final-reviews/WO-342/RELEASE-NOTES.md)

**Criterion 8:** met. The standing `npm test -- --review` row covers `npm test` at this code identity. It passed all 44 required suites in 121 fresh tasks on December 6 at 04:45:59 UTC (0 h 57 min). The handoff’s `npm run test:docs` passed all 29 suites in 29 fresh tasks at 19:14:12 UTC (0 h 3 min). Its document tree excluding this order’s evidence is `8f44490893604b47a3c31a8896a791d86514a8bd`. Both runs record this handoff’s code identity. Publication, synchronization and `git diff --check` passed.

## Receipt controls

The unaltered [first receipt](operator-turn/repairing-21-1.json) passed both checks. In one scratch copy, only `result.rows["4.6"]` was removed. In the other, its stored value was changed to `unmet` while the recording and `result.met` kept their original values. The two positive checks exited 0. Each altered copy exited 1 at the applicable check and printed the following output.

```text
row3 repairing-21-1.json: PASS
row4 repairing-21-1.json: PASS
row3 missing-row.json: FAIL missing 4.6 (12 of 13 reported rows)
row4 changed-row.json: FAIL 4.6 stored=unmet replay=met
```

The other four controls used the base series, event 20’s archived handoff, a copy of the current table with one cell changed, and an opening that omitted the prior series’ fifth receipt.

```text
row1 base: FAIL 2 starts in 5 attempts
row2 repairing-19: FAIL 0 terminal starts at the handoff identity; the December 6 opening omits route and no-start counts
row5 changed-table.md: FAIL 4.1 repair table=2 receipts=3
row6 repairing-19: FAIL a no-stop-failure opening omits repairing-19-5 (6.1)
```

## Review and evidence

self-review: found 2; fixed 1; recorded 1; rounds 1; unreviewed 1555 lines (1316 receipt lines and 239 lines of guide corrections, handoff records and generated documents)

The combined repair review compared VER-004’s exported tree `0eab6fa89bbe` with `9fbf2bcaadec80911605153f37512f6e0c7272c3`. Its local report is `docs/control/local/reviews/WO-342/repair-6/since-0eab6fa89bbe/round-1-combined.md`. The directory-name limitation on the historical scan is recorded under `FUP-76388fceabc47460`. The fourth base receipt predates a judge change, and the base column uses both base receipts’ stored results. Verification can repeat the current series’ receipt checks directly from the files linked above. [Review disposition](decisions.md#wo-342-d044) [Planning replay](../../planning/passes/orders-end-on-what-the-tree-shows-2026-12-06-wo-342-amendment.md#how-each-control-this-text-names-was-checked)

**Actor attestation:** {"harness":"codex-cli","harnessVersion":"0.174.0","model":"gpt-6.2-astra","effort":"max","source":"codex-session-readback"}

**Process cost:** At entry the executor’s dispatch counter reported 48,070 tokens at 2026-12-06T18:57:26.985Z. At 2026-12-06T19:14:13.641Z it reported 22,790,647 tokens over 0 h 17 min, from `codex-transcript-counter` with scope `dispatch`. One independent worker reviewed the repair. The host counter observed zero worker launches for this dispatch, and the worker had no model, effort or token readback. The terminal-series cost above comes from the receipts’ own counters. The dispatch stayed within its bounds.

**Goal alignment:** The receipt checks give the verifier a reproducible judgment. The stop disclosure, row comparison and measured cost give the operator the terminal observations to weigh at merge. The integrated order body matches the authorized SHA-256 recorded in D043.

**Terms:** The branch screen found zero lines to read in context and zero refused lines.
