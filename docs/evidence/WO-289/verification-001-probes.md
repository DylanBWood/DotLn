# WO-289 verification 001 probes

These are the probes behind [VER-001](../../verifications/WO-289/VER-001.md). They were run on 2026-12-01 between 14:44 and 15:02 UTC against the uncommitted candidate on `wo-289`. Its base is `bc428fac4`, and its gate code identity is `fd4504f6c38948b2b1ea998cdf99611add182c7e6d17cd24da72e799546877c7`, the identity of the executor's passing review, structural and document rows. Outside `docs/control/current.md`, `docs/control/orders/WO-289.jsonl` and `docs/work-orders/README.md`, which the verify dispatch refreshed, the working tree equals checkpoint `refs/dotln/checkpoint/WO-289/8`. The handoff episode's checkpoint `7857858e7` and checkpoint 8 differ only under `docs/`. Each probe ran alone under `node scripts/harness.mjs bounded --`.

## Installed roots (criteria 1, 2 and 4)

Counts are occurrences in `.claude/skills/dotln-<role>/SKILL.md`. The `.agents/skills` copies give the same counts and the same bytes. "Rule line" counts physical lines equal to the Design's `blocked-turn` line. "Old ending" is `then end your turn, because the host holds`. "Bound line" is the Design's `dispatch-bounds` sentence. "Former bound" is `Without authorization, admit diagnosis`. Bytes exclude the 7,943-byte floor (`CLAUDE.md`); the base column reads `git show bc428fac4:<root>`.

| Role | Rule line | Old ending | `Take the route you recommend` | Bound line | Former bound | Bytes at base | Bytes now |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| executor | 1 | 0 | 1 | 1 | 0 | 43,222 | 43,089 |
| verifier | 1 | 0 | 1 | 1 | 0 | 34,012 | 34,017 |
| reviewer | 1 | 0 | 1 | 1 | 0 | 37,563 | 37,568 |
| release-close | 1 | 0 | 1 | 1 | 0 | 18,820 | 18,825 |
| planner | 1 | 0 | 1 | 1 | 0 | 26,921 | 26,926 |
| refuter | 1 | 0 | 1 | 1 | 0 | 20,917 | 20,922 |
| router | 0 | 1 | 0 | 0 | 0 | 11,754 | 11,754 |

With the floor, the planner stands at 34,869 bytes against its 34,876-byte ceiling, which matches WO-289-D003. Both executor roots hold the Design's Operator Check-In line and an Intent to Act line ending in the Design's sentence. Neither holds `steering opportunity` or `turn boundary`. The runtime snapshot the installed hooks import, `.runtime/harness/bc064b64e842c395`, holds `before any tool call, then go on in the same turn`, `dispatchUnfinished` and the unfinished line.

## The executor's named cases, run again

| Case | Suite file | Result |
| --- | --- | --- |
| `emitted roles carry the turn and bound rules selected by the build` | `scripts/test-harness.mjs` | 15 tests, 15 pass |
| `the executor announces the next item and goes on in the same turn` | `packages/skeleton/dist/test/executor-supports.test.js` | 7 tests, 7 pass |
| `WO-131 prompt submission` (both cases) | `scripts/test-process-debt.mjs` | 4 tests, 4 pass |
| The Stop table, bare-opening, configured-records, reopened-handoff, manual-entry and resumed-Codex cases, and the three stops at `refuse` and at `advise` | `scripts/test-harness.mjs` | 8 cases, 57 tests, 57 pass |

The Stop case's subtests cover criterion 5's twelve rows in order: the opening dispatch, a host notification alone, a hand-back, an operator question, ordinary direction, a notification after that direction, a witnessed live task, and a recorded completion. Each also checks that the turn may end.

## Probes beyond the executor's fixtures

These cases were added to a scratch copy of `scripts/test-harness.mjs`, with its imports made absolute and the repository left unchanged. They use the file's own `fixture`, `invoke`, `input` and `wo178Rows` helpers.

**Verifier and reviewer dispatches.** The fixture order log holds `ImplementationReady` and then the phase's request. Its status names the phase, and the session submits the phrase. The Stop row is read before and after the completion is appended.

| Phrase | Session role, expected event | Pending row | Line | After completion |
| --- | --- | --- | --- | --- |
| `resume: verify` | verifier, `VerificationCompleted` | `dispatchUnfinished: true`, `tasksRunning: 0`, `operatorSince: null` | ``DotLn: this turn ended with WO-999's `resume: verify` unfinished, and nothing recorded needs the operator.`` | `dispatchUnfinished: false`, no line |
| `resume: final review` | reviewer, `FinalReviewCompleted` | same fields | the same line naming `resume: final review` | `dispatchUnfinished: false`, no line |

Every Stop output was allowed.

**An `analysis:` message after `resume: next`.** The prompt row records prefix `analysis:`, class `question` and source `claude-prompt-hook`. While analysis is on, the operator-control layer answers the Stop hook with its own pause message. No finish row is written and no unfinished line is printed. Operator control answered Stop the same way before this change, so the new line cannot claim that nothing needs the operator during an analysis pause.

**The three stops at both levels (criterion 3).** The session is the executor's in a fixture root and in an exported instance (`asInstance`). It writes during a live `npm test`, launches a second worker past `subagentCap` 1, and starts `npm test -- --review` with `wallClockMs` 0. Run identifiers and process numbers are shown as placeholders.

- `dispatch-bound` at advise: `DotLn advisory: wall clock=0 h 0 min, bound=0 h 0 min. dispatch standing: 0 h 0 min of 0 h 0 min; complete runs 0 of 3; exceeded. Stop dispatch-bound advises in this root and the work goes on; it protects a dispatch's wall clock and its number of complete runs. "stops": { "dispatch-bound": "refuse" } in dotln.config.json makes it refuse and "off" silences it; host permissions decide.`
- `live-gate` at advise: `DotLn advisory: write may change gate inputs during active gate npm test (run <id>, pid <pid>). Stop live-gate advises in this root and the work goes on; it protects the bytes a running gate is judging. "stops": { "live-gate": "refuse" } in dotln.config.json makes it refuse and "off" silences it; host permissions decide.`
- `worker-cap` at advise: `DotLn advisory: count 1, cap 1; docs/control/budgets.json subagentCap, or the cap accepted for this dispatch, would be exceeded. Stop worker-cap advises in this root and the work goes on; it protects the worker uses one spawning session may make. "stops": { "worker-cap": "refuse" } in dotln.config.json makes it refuse and "off" silences it; host permissions decide.`
- At refuse, each call was denied. Each reason keeps the remedy text in full: `Use analysis: to diagnose. The operator can authorize proceeding…`, `Stop that gate from this session with node scripts/harness.mjs evidence --stop … or wait for it to finish.` with the read-only list, and `Every launch, re-task and kit launch counts one use; … The operator can state a larger cap …`.

In the source, each refusal body is the old string rebuilt from the new observation and the unchanged remedy text. `dispatchBoundMessage` is `${dispatchBoundObservation} ${standing.routes}`. The live-gate reason at refuse is `${observation} ${GATE_STOP_TEXT} ${LIVE_GATE_READ_TEXT}`. The worker-cap `refusalText` is `${capObservation()}` plus the former remedy sentences. `stopRefusal` itself did not change.

## F1: the drive's budget advisory changes too

`admitSubagentTool` now stores the cap observation alone in `exceeded`. The drive's own worker admission (`admitWorker`, `scripts/lib/drive-session.mjs:663-700`) prints `stopAdvisory("driven-budget", admission.exceeded)` at advise. The hook's `admitDrivenTool` (`packages/skeleton/src/harness-host.ts:8026` and `:9339`) also passes it on with its drive prefix. So the `driven-budget` advisory also loses the request sentence. Its refusal is unchanged. To reproduce, from the repository root:

```sh
probe_dir="$(mktemp -d)"
cat > "$probe_dir/driven-probe.mjs" <<'EOF'
import { mkdtempSync, rmSync } from "node:fs";
import { join } from "node:path";
const [repo, out] = process.argv.slice(2);
const budget = await import(join(repo, "packages/skeleton/dist/src/subagent-budget.js"));
const { stopAdvisory, stopRefusal } = await import(join(repo, "packages/skeleton/src/stops.mjs"));
const root = mkdtempSync(join(out, "driven-root-"));
try {
  for (const enforce of [false, true]) {
    const dir = join(root, enforce ? "state-refuse" : "state-advise");
    budget.initializeSubagentCounter(dir, "drive-session");
    const admit = (id) => budget.admitSubagentTool(root, dir, { session_id: "drive-session", tool_use_id: id, tool_name: "Agent" }, true, { cap: 1, spawnerCap: 1, spawner: "router", enforce });
    const over = ["worker-1", "worker-2"].map(admit)[1];
    if (enforce) console.log("REFUSE", stopRefusal("driven-budget", over.refusal, { hook: true }));
    else console.log("ADVISE", `DotLn advisory: ${stopAdvisory("driven-budget", over.exceeded)}.`);
  }
} finally {
  rmSync(root, { recursive: true, force: true });
}
EOF
node scripts/harness.mjs bounded -- node "$probe_dir/driven-probe.mjs" "$PWD" "$probe_dir"
```

At the candidate it printed:

```text
ADVISE DotLn advisory: count 1, cap 1; docs/control/budgets.json subagentCap, or the cap accepted for this dispatch, would be exceeded. Stop driven-budget advises in this root and the work goes on; it protects the worker uses a whole drive may make. "stops": { "driven-budget": "refuse" } in dotln.config.json makes it refuse and "off" silences it.
REFUSE DOTLN_SUBAGENT_CAP_REFUSED: count 1, cap 1; docs/control/budgets.json subagentCap, or the cap accepted for this dispatch, would be exceeded. Every launch, re-task and kit launch counts one use; batch the remaining work into fewer uses. The operator can state a larger cap for this dispatch in ordinary language; record it with npm run resume -- accept-overrun subagentCap --ceiling <n|unlimited> --reason <text> --capture <path> --capture-hash sha256:<digest> <actor-flags>, and never by editing the budgets file. This is stop driven-budget, which protects the worker uses a whole drive may make. Its level is this root's owner's to set: "stops": { "driven-budget": "advise" } in dotln.config.json, then node scripts/harness.mjs emit; a session changes it only when its owner asks.
```

On `main` the advisory carried the refusal's two remedy sentences. At `bc428fac4`, `subagent-budget.ts` set `exceeded ??= refusalText()`. The `scripts/test-drive.mjs` advise cases check only the continued-work and refuse-line clauses, so they pass either way. No criterion, decision or release-note line names this fourth advisory. It follows the Design's rule that an advisory asks for nothing, so the new text is not wrong. Only the account of what changed is incomplete.

## Feedback source

The order's Cost says no file of `FEEDBACK_SOURCE_PATHS` is edited. Two are: `packages/skeleton/package.json` and `package-lock.json` carry the 0.98.0 label. The feedback projection drops `version` and `license`, but the console workspace still pins `"@dotln/skeleton": "0.98.0"` in the lockfile. That moves the subject from `sha256:2d07c30264b16731415f44b9a10b97ff9c7f59b8406b5d2c2ee3c4b7d89cc0c6` at the base to `sha256:8845c356e729d511663b02c905dbf77393216f9690b1a025ddd7d5c52f04622d`. `feedbackEditionIdentities` keeps the behavior identity `sha256:4c4c7dbb4b16b4ca011e155ffe21099bbe66d0f1b411dd8a9cded48dfcb166de` at both. Only the pins identity moves, from `sha256:38917767…` to `sha256:bdde472d…`, and `judgedDrift` with labels normalized is empty. `node scripts/feedback-evidence.mjs --check` passed and printed `Carried live feedback audit docs/evidence/WO-284/feedback-002, named by docs/evidence/WO-287/feedback-001; component release labels moved since.` No feedback re-mint or live episode is owed.

## Other checks

| Command | Result |
| --- | --- |
| `npm run format:check` | `All matched files use Prettier code style!` |
| `node scripts/harness.mjs check` | `harness check: 37 generated surfaces; local-terms list: present` |
| `node docs/evidence/WO-276/part-f/rule-table.mjs --check` | `33 rules, 6 roles, 21 cells that leave a role out` |
| Search of standing files for the replaced texts | the old `blocked-turn` sentence only in the router's two roots, its source constant `routerBlockedTurn`, two planning refutation records and the harness test's own copy; `reasonable opportunity for steering`, `a reasonable steering opportunity`, `turn boundary` and `steering opportunity` in no standing document |

None of these probes changed a tracked or untracked repository file.
