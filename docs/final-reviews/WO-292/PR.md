# :passport_control: Bring registered target worktrees' guards to the launchpad's levels at each emit, and let a target session Read launchpad files

An instance that drives an order against a registered repository runs its executor, verifier and final reviewer in a target worktree, under guards the kit installed there. Those guards kept the stop levels of their own last emit, and the launchpad's emit wrote none of them: it only named a worktree that was behind, and it did not name one installed before levels were recorded. A session there was also refused the Read tool on any file outside its own roots, the kit guide and the documents its order cites among them, although a shell command reading the same file was admitted. An instance with a target order in flight was stopped on both.

`node scripts/harness.mjs emit`, run in the launchpad's main checkout, now visits each registered target worktree after it writes the launchpad's own bundle. Where a worktree's recorded levels differ from the launchpad's, or it recorded none, the emit takes that worktree's writer reservation, installs the bundle again in the profile installed there, releases the reservation and names the worktree as written. It skips, and names in one line, a worktree that is gone, one it cannot write and one a live session holds, and its own exit status stays 0. A failed write puts the previous installation back. `check` writes nothing and goes on naming a worktree that is behind.

In the Claude target profile's guard, a Read is now judged by where the file really is, with links followed. A file inside the launchpad's main checkout takes the launchpad's own file rules. A credential file by name, the launchpad's harness state and a path that resolves outside both checkouts stay refused. No other tool's judgment changes, and no stop, command or record type is added.

The complete review run passed all 45 suites at the reviewed code identity, and the verification found both criteria met after varying what the cases held constant, with thirteen launchpad paths read through the target's guard and the launchpad's own. `main` had not moved, so integration took in nothing and that run stands. This review ran the seventeen row cases again and five probes of its own, which cover the three things the verification left unprobed: an emit ended by force, case spellings of the harness-state lane, and the emit's time. [Verification](../../verifications/WO-292/VER-001.md), [final review](FINAL-001.md), [probes](../../evidence/WO-292/final-review-001-probes.md) and [release notes](RELEASE-NOTES.md)

One upgrade step a reviewer should know. The emit decides by stop levels alone, so a target worktree started before the update whose levels already match keeps the guard of the release that installed it, without the Read rule, until its owner runs `emit --target` on it. The executor recorded that behavior and its draft notes gave the step. This review reproduced it by probe, found that neither `check` names such a worktree, boarded the question of whether the emit should refresh it, and added the step to the kit guide. It also rewrote the draft notes' upgrade guidance, which could be read as offering the Read behavior to a Codex-profile installation; that profile installs no hook on Read. [Decision](../../evidence/WO-292/decisions.md#wo-292-d015)

Three more cases are boarded for planning, and none fails a criterion. An emit ended by force just after it publishes a worktree's receipt leaves the guards current and a dead writer reservation that the next session's write reclaims; until then a release close keeps the worktree. An emit run by hand in a target order's linked launchpad worktree prints a skip line for a target it does not own, writes nothing and exits 0. A target session can read ignored launchpad records outside harness state, as the launchpad's own guard lets a launchpad session do, and whether it should is planning's question. Core registers no target worktree, so the evidence is fixtures of an exported instance and these probes. [Decisions](../../evidence/WO-292/decisions.md#wo-292-d014)

The branch also carries the record of the v1.8.1 release close in a commit of its own: the starter's refresh receipt, its registry row, the tag observation and the release-history row.

<!-- dotln-process-meter:start -->

Observation cutoff: 2026-12-02T14:52:17.712Z; source: canonical control events and the recorded gate, usage and harness observations collected by npm run meta.

| Dispatch | Wall clock | Tokens | USD | Commands | Steps | Bound stops | Bound acceptances |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| WO-292/executor | 1 h 55 min | 60,421,753 | unknown | unknown | 358 | 0 | 0 |
| WO-292/verifier | 0 h 29 min | 30,534,119 | unknown | 128 | 137 | 0 | 0 |
| WO-292/reviewer | 0 h 39 min | 40,068,052 | unknown | 146 | 217 | 0 | 0 |

No dispatch is recorded for release-close, planner, refuter, router: no completed phase attempt, usage observation, journal row or bound event names those roles for WO-292.

Against WO-335, the previous closed order: wall clock 1 h 12 min less; tokens 24,571,209 more; USD unknown; commands 77 more; steps 55 more; bound stops unchanged; bound acceptances unchanged.

<!-- dotln-process-meter:end -->
