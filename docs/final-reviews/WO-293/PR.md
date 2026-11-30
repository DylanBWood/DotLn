# :safety_vest: Pause core repairs after three failed judgments

A core work order now waits for its owner before another repair when it reaches three failed judgments in one activation. Verification and final review share the count. For example, two failed verifications followed by a failed final review reach the limit even if a verification passed between them. Status shows the count and the command to release the hold. At a count of three, authorizing a ceiling of four allows one more failure.

An exported instance defaults to an advisory. An attended session can keep repairing. An unattended drive stops before the next repair. The owner can run an attended repair, authorize a higher ceiling for this activation, or set `judgment-bound` to `off`. An existing hold requires the owner's authorization to raise its ceiling. [Operator guide](../../KIT.md#when-an-order-keeps-failing)

Each failed result records its report ID, plainly unmet criteria and blocking findings alongside the count. A retry with the same report bytes, verdict and actor reuses the recorded result. Earlier failures count on replay, and their historical phases are preserved. Tools consuming `status --json` should accept schema version 2. [Upgrade notes](RELEASE-NOTES.md)

All 56 acceptance cases passed. Verification also replayed 210 order logs and found that every previously recorded state field retained its value. The complete review gate passed all 46 required suites on the integrated code. [Verification probes](../../evidence/WO-293/verification-001-probes.md) · [Final review](FINAL-001.md)

<!-- dotln-process-meter:start -->

Observation cutoff: 2026-11-30T19:17:18.504Z; source: canonical control events and the recorded gate, usage and harness observations collected by npm run meta.

| Dispatch | Wall clock | Tokens | USD | Commands | Steps | Bound stops | Bound acceptances |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| WO-293/executor | 3 h 6 min | 86,400,097 | unknown | unknown | 522 | 0 | 0 |
| WO-293/verifier | 0 h 25 min | 33,846,254 | unknown | 119 | 150 | 0 | 0 |
| WO-293/reviewer | 0 h 5 min | 6,473,190 | unknown | unknown | 45 | 0 | 0 |

No dispatch is recorded for release-close, planner, refuter, router: no completed phase attempt, usage observation, journal row or bound event names those roles for WO-293.

Against WO-294, the previous closed order: wall clock 2 h 16 min less; tokens 26,873,217 fewer; USD unknown; commands 150 fewer; steps 169 fewer; bound stops unchanged; bound acceptances unchanged.

<!-- dotln-process-meter:end -->
