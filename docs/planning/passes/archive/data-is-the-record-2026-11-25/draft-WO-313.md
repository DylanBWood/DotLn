# WO-313 — Sync selects a writer from the checker's result

**Draft, decided and not filed** by the planning pass of 2026-11-25 ([its document](../../data-is-the-record-2026-11-25.md)). It is no order: the index reads `docs/work-orders/` and not this folder, and nothing can start it.

**Its number is a label.** No filed order has it, and a pass that files this text keeps the number if it is still free.

**Files on:** a diagnostic's wording misclassifies a check, or a check selects the wrong writer or lets stale inputs authorize a write.

**What filing takes:** the owner's word, and then a pass. The criteria review reads the text before the refutation, and the blocks the room recorded on it are answered. It was written by the GPT-6.2 Astra seat of the room and attacked by the other three seats in round 7, and its author answered them in round 8. No seat read it again after it was set aside, and it has had no criteria review.

**The text below is its author's last revision, unchanged.**

---

**Patch delivery.** Architecture §1 **What programs read**.

**Promise.** An unrelated checker failure cannot select a writer by quoting a repair message.

**Observed this round.** I evaluated the base bodies of `reportedStale`, `checkArtifact` and `syncArtifacts` together in memory with an injected checker and counting writer. An unrelated failure produced `0` writes, `1` check and `refused`. Appending the exact line `Decisions index is stale; run npm run meta` produced `1` write, `2` checks and `regenerated`. Setting `timedOut` on the same result produced `0` writes, `1` check and `refused`. No artifact or child process was used. This extends the earlier observation from a classifier boolean to the selected effect. `scripts/lib/generated-artifacts.mjs:191`, `scripts/lib/generated-artifacts.mjs:240`, `scripts/sync.mjs:165`, `scripts/sync.mjs:194`.

Extend the existing check result and `inspect` interface. The registered producer supplies artifact, invocation, input identity, classified differences and `current`, `stale`, `failed` or `unavailable`. Publication supplies its own expected path/lock pairs. Keep wrapper observations of exit, signal and timeout. For a formatter use its machine result or compare the selected bytes. Mixed failures grant no repair. A subprocess uses a designated result channel. An arbitrary `stale: true` is insufficient.

Protect the input identity **at the write**. Use the writer's reservation where it covers all relevant writers, otherwise compare-and-replace the checked bytes or join a common reservation. An earlier digest comparison followed by an unlocked writer has a race. Where an automatic repair cannot establish that precondition, report it unavailable and name the existing manual repair command. Preserve independently elected restrictions on historical evidence and baseline fingerprints. `scripts/lib/generated-artifacts.mjs:163`, `scripts/lib/generated-artifacts.mjs:217`, `scripts/sync.mjs:114`.

**Acceptance criteria.** Rows 1–12 run `npm test -- --only sync-fixtures` through `syncArtifacts` or `npm run sync` with counting local doubles. Row 13 uses the same command and the frozen-list form.

| ID | Supported input | Observable | Control |
|---|---|---|---|
| 1 | An unrelated failure includes the exact stale-meta sentence above. | Writer calls are `0`. | Observed at the base, `1`. |
| 2 | The producer reports genuine sole index drift with different diagnostic wording. | Writer calls are `1`. | Plant selection by the old output regex. `scripts/lib/generated-artifacts.mjs:200`. |
| 3 | A result identifies another artifact. | Writer calls are `0`. | Plant acceptance of `stale: true` without artifact binding in the existing wrapper. |
| 4 | A stale result is replayed from another invocation. | The reported cause is `invocation-mismatch`. | Plant reuse of the previous check result in the existing counting-check double. |
| 5 | Another writer changes the input after the preliminary check. | The competing bytes still hash to their independently recorded `H`. | Schedule the competing edit immediately before the first write in the existing `syncArtifacts` writer double. An unlocked second check also fails this arm. |
| 6 | The designated result is missing. | Writer calls are `0`. | Plant fallback to the existing `DOTLN_ARTIFACT_STALE` output marker. |
| 7 | The check times out. | Writer calls are `0`. | Observed at the base. Plant dropping `timedOut` before the existing classifier. |
| 8 | The wrapper records termination by signal. | The result is `unavailable`. | Plant use of stale-looking captured output after a signalled check. `scripts/lib/generated-artifacts.mjs:163`. |
| 9 | Publication reports stale locks together with an unrelated failed assertion. | Writer calls are `0`. | Plant acceptance of any one stale-lock difference in the existing publication branch. `scripts/lib/generated-artifacts.mjs:217`. |
| 10 | The producer gives a lock for `edition-a` and stdout quotes a lock for `edition-b`. | The changed edition set is exactly `["edition-a"]`. | Plant `publicationLocks` extraction from printed lines. `scripts/sync.mjs:17`. |
| 11 | The fixture changes judged evidence whose rewrite requires a new edition. | Overwrites of the judged bytes are `0`. | Plant unconditional repair at the existing protected-evidence branch. `scripts/test-sync.mjs:764`. |
| 12 | `sync` runs again on the successfully repaired fixture. | The second run's changed-byte count is `0`. | Plant unconditional invocation of the mutating writer after the clean recheck. `scripts/test-sync.mjs:527`. |
| 13 | The base fixture's registered repair and protected classes are replayed individually. | The set of differences from the frozen expected per-class writer counts is `[]`. | **Frozen list.** Before edits, enumerate outcomes from the independent core/export expectations in `scripts/test-sync.mjs:335`, `scripts/test-sync.mjs:546` and `scripts/test-sync.mjs:764` at `77b5fc11e`. Include allowed release-block and workspace-pin repairs individually. Plant omission of one allowed class. |

**Removal.** Delete 48 lines of `reportedStale` and 15 lines of printed lock extraction. Add four functions plus producer adaptations, an estimated 225 production lines. This is B's largest net increase for an existing effect. The observed wrong writer selection, the covered artifact population and the absence of a second checker invocation justify it. No new record store, command, writer authority or stop row. `scripts/lib/generated-artifacts.mjs:191`, `scripts/sync.mjs:18`.

**Handoff and reversal.** Retain the frozen expected population, independent effect counts, competing write and recheck. Update existing regeneration help. Restore a producer's earlier implementation only behind an adapter that still distinguishes its permitted repair. A diagnostic alone cannot recover overwritten bytes.
