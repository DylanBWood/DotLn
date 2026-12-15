# A planning pass keeps the worker cap its owner grants in the session

The owner of a planning pass can now raise its worker cap by saying so in the planner session. The planner saves that message and records it with `npm run resume -- accept-overrun subagentCap --planning`. From then on the native hook and the review helper admit launches up to the granted ceiling for that pass. A planner who re-enters the pass with `npm run plan -- start <slug> --resume` keeps both the ceiling and the count of uses already charged. The grant ends when the pass is published, when its planner cancels it, or at a cutoff given when it was opened. Standing budgets do not change.

Until this change a planner without an order always ran under the configured cap. `accept-overrun` selected a work-order phase, and the cap fold returned the budgets file's value for a planner. The planning pass of 2026-11-25 reached its twenty uses with an independent read still owed, and the ways around it were an edit to the standing budget or a counter rebuilt by hand ([the order](../../work-orders/WO-318-a-planning-dispatch-keeps-an-accepted-worker-cap.md), [its design decision](../../evidence/WO-318/decisions.md#wo-318-d004)).

The grant must be the owner's own message, and the host's record decides that. In Claude Code the prompt hook runs before the host writes a typed message to its transcript, so the hook can only journal the message as unattributed. When the planner records the grant, the command reads the same transcript file from the byte the hook had reached and looks for that submission's own delivery: a user row for a typed message, or the delivery of a message queued during a turn. A task notification, a worker's copy of the words, an older copy from before the submission and a transcript replaced after the hook read it grant nothing. When the command cannot confirm the delivery it refuses, keeps the configured cap and says to retry after delivery or have the owner type the grant again. Under Codex the continuation hook journals the prompt of a planning pass and excludes a subagent's ([kit guide](../../KIT.md#a-planning-pass-that-needs-more-workers), [delivery decision](../../evidence/WO-318/decisions.md#wo-318-d018), [matching rules](../../evidence/WO-318/decisions.md#wo-318-d019)).

Both admission routes charge one counter, the one of the session that opened the pass. Two observations of a kit launch with the same invocation identifier cost one use, distinct invocations each cost one, and where the host cannot attribute uses the remainder is reported as unknown, as before.

One adjacent repair came with the order's activation. The reader of an order's Effort line refused the comma-separated form that two filed orders use. It now reads commas or semicolons, used consistently, and still refuses a mixed or incomplete line.

The complete run passed at the reviewed code identity on 2026-12-14 in 1 h 11 min, with 46 required suites. The order was returned twice before that. The first verification found that `plan start` refused a session whose role came from an earlier phrase, which `main` admitted ([VER-001](../../verifications/WO-318/VER-001.md)). The first final review found that a grant typed in a live Claude Code session was refused, because the order's cases wrote the transcript row before the hook ran and the host does the reverse ([FINAL-001](FINAL-001.md)). Both kept reproductions pass. The second final review then asked the repaired check about every prompt that nine recorded sessions' hooks had journaled, at the extents they journaled: it confirms all 67 prompts the owner typed or queued, 61 of them in planner sessions, and none of 58 task notifications ([FINAL-002](FINAL-002.md), [counts](../../evidence/WO-318/final-002/results.json)).

Three follow-ups are open in the register, and none changes a criterion or a behavior `main` had. On a planning branch that has no planning dispatch, two refusals name re-entry as the remedy, and re-entry finds no dispatch there. No suite case shows where the delivery scan starts, though the candidate holds the rule in a kept probe. The owner check reads no origin on a queued command, so asked alone it would confirm another session's delivery; the hook's attribution of that envelope and the grant grammar keep it from becoming a grant on the rows the host writes ([decision](../../evidence/WO-318/decisions.md#wo-318-d021)).

Two limits apply to the evidence. No planner session has run under the new hooks, so no grant has been typed end to end on a live host; the review put the check on the rows live planner sessions wrote and observed the other links of the chain one by one. Live Codex and Copilot planner sessions are unread: the Codex route is tested through its installed hook on a fixture, and Copilot reuses the Claude Code registration.

The change is larger than the order estimated. The kit's sources gain 874 lines and lose 138, where the order's cost line named 85 to 105 lines, and its suites gain 1,096 lines. The final review changed documents and evidence only, started no complete run and launched no worker.

<!-- dotln-process-meter:start -->

Observation cutoff: 2026-12-15T00:07:37.561Z; source: canonical control events and the recorded gate, usage and harness observations collected by npm run meta.

| Dispatch | Wall clock | Tokens | USD | Commands | Steps | Bound stops | Bound acceptances |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| WO-318/executor | 6 h 44 min | 112,904,873 | unknown | unknown | 720 | 0 | 0 |
| WO-318/verifier | 1 h 40 min | 99,767,964 | unknown | 447 | 533 | 0 | 0 |
| WO-318/reviewer | 0 h 38 min | 34,255,524 | unknown | 246 | 335 | 0 | 0 |

No dispatch is recorded for release-close, planner, refuter, router: no completed phase attempt, usage observation, journal row or bound event names those roles for WO-318.

Against WO-301, the previous closed order: wall clock 20 h 25 min less; tokens unknown; USD unknown; commands 1,593 fewer; steps 1,763 fewer; bound stops 1 fewer; bound acceptances 1 fewer.

<!-- dotln-process-meter:end -->
