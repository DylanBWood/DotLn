# A drive starts while the primary checkout is off main, and main works on an order whose configuration has keys it does not know

`drive: WO-NNN` did not start in two ordinary situations. During a planning pass the primary checkout holds a planning branch, no worktree holds `main`, and the drive stopped with "no main-branch control-plane worktree found". And when an order added a configuration key and used it in its own `dotln.config.json`, as WO-288 does with `kinds`, main's lookup loaded that worktree's whole configuration with main's validator and refused the key. `drive`, `drive status`, `drive why` and the integration a final review runs from main all stopped before they reached the order. The operator switched the primary checkout back to `main`, or ran each phase by hand.

After this change:

- **Main reads only the document roots of another checkout.** `checkoutRoots` in `scripts/lib/config.mjs` validates the version and the `roots` section of another checkout's configuration and reads nothing else. The lookups that cross checkouts use it: the target registry, the clone map and pending starts, the order-worktree lookup, the drive's budget, event and activation reads, the integration's paths, the closeout selection and release close's retraction read. A checkout's own commands still load their own configuration strictly and refuse an unknown key by name.
- **Settings come from the control plane.** A drive takes its sandbox election, its worker selection and the level of its budget stop from the control plane's configuration. Main's integration script takes repository registrations and the plan-first election from its own checkout, and the order's documents, target binding and Git state from the order's.
- **The primary checkout is the control plane when no worktree holds `main`.** Status, why and the drive answer there, and the drive's record is written under that checkout's control root.
- **A drive's account stays reachable when checkouts change.** A drive begun in a linked checkout on `main` leaves an ignored owner record in the primary checkout and an empty marker in that checkout's Git registration. The account is found after a branch switch or `git worktree move`. If the checkout is registered and offline, status, why and the drive name its path relative to the primary. If Git removed it, the lookup falls back to the current control plane and then the primary, and the next drive uses a surviving account or starts one. The drive's lock follows the primary checkout, so two checkouts cannot drive one order at once.
- **A stopped drive says more.** A drive that stops on a thrown failure prints its masked stop line and the account it just saved, a refusal before any attempt prints the last recorded drive, and a configuration error names `dotln.config.json`.
- **The guides and the router agree with the command.** The router's first instruction, the kit guide, product 07 and the operator reference say where a drive is started. `@dotln/skeleton` is 0.95.1 with the console's pin, in release v1.5.1 (patch).

Validation: the complete review run passed all 46 suites, 123 tasks run fresh, at code identity `770fb909ea23` in 0 h 50 min. [Verification VER-001](../../verifications/WO-294/VER-001.md) met every criterion and failed the order on one regression: after Git removed a linked `main` checkout a drive began in, the drive's commands refused and named no checkout to restore. The repair bound the owner to its Git registration, and [VER-002](../../verifications/WO-294/VER-002.md) passed with VER-001's probe run unchanged. The [final review](FINAL-001.md) ran each criterion's case and that probe again, read the release surfaces, corrected three passages of the guides and boarded one cleanup.

Limits:

- No live host ran. Every launch in the evidence is a stand-in host that records its working directory and phrase.
- Reading the roots alone assumes an order has not changed what a root key means. An order that reinterprets one would be driven and integrated from main on the older reading.
- An order started under an older kit keeps that kit's lookup for its own native Codex entry, so a phase launched from an off-main primary may still be refused inside the order's worktree. The stand-in host does not exercise that step ([WO-294-D008](../../evidence/WO-294/decisions.md#wo-294-d008)).
- The drive's lookup still reads an owner record that names no Git registration, a form no release wrote. Its removal is boarded ([WO-294-D019](../../evidence/WO-294/decisions.md#wo-294-d019)).
- Release close still needs `main` checked out and current, and says so itself.
- WO-288, the order that showed the defect, stays held. From this tree its status reads; no drive was started against it.

Upgrading: nothing is required. A drive now reads `drive.sandbox`, the worker table and the budget stop's level from the control plane's `dotln.config.json`, where it read the order worktree's copy, so a change made only on an order's branch no longer reaches that order's drive.

Reports: [verification VER-001](../../verifications/WO-294/VER-001.md), [verification VER-002](../../verifications/WO-294/VER-002.md), [final review FINAL-001](FINAL-001.md) and [the order's decisions](../../evidence/WO-294/decisions.md).

<!-- dotln-process-meter:start -->

Observation cutoff: 2026-11-30T14:29:39.606Z; source: canonical control events and the recorded gate, usage and harness observations collected by npm run meta.

| Dispatch | Wall clock | Tokens | USD | Commands | Steps | Bound stops | Bound acceptances |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| WO-294/executor | 4 h 38 min | 117,320,560 | unknown | unknown | 679 | 0 | 0 |
| WO-294/verifier | 0 h 43 min | 36,170,629 | unknown | 186 | 209 | 0 | 0 |
| WO-294/reviewer | 0 h 0 min | 101,569 | unknown | 83 | 110 | 0 | 0 |

No dispatch is recorded for release-close, planner, refuter, router: no completed phase attempt, usage observation, journal row or bound event names those roles for WO-294.

Against WO-298, the previous closed order: wall clock 0 h 2 min less; tokens 121,558,756 more; USD unknown; commands 102 more; steps 81 more; bound stops unchanged; bound acceptances unchanged.

<!-- dotln-process-meter:end -->
