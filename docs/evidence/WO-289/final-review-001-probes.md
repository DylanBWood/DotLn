# WO-289 final review 001 probes

These are the probes behind [FINAL-001](../../final-reviews/WO-289/FINAL-001.md). They ran on 2026-12-01 between 15:13 and 15:24 UTC against the uncommitted candidate on `wo-289`, whose base is `bc428fac4`. No probe changed a source file, so the candidate's gate code identity stays `fd4504f6c38948b2b1ea998cdf99611add182c7e6d17cd24da72e799546877c7`, the identity of the passing complete review row recorded at 11:49:38 UTC. Each test probe ran alone under `node scripts/harness.mjs bounded --`.

## Integration

`npm run worktree -- integrate WO-289` printed `Integration took in nothing: the worktree is not behind main.` After `git fetch origin main`, `origin/main`, the merge base and `HEAD` are all `bc428fac4b0bc47e5e9d2cf922170b007e391e76`. The tag `v1.7.0` names that commit. The helper printed the closeout selection: only `npm run test:docs` is owed, and the complete run is satisfied by the row above.

## The three refusals at the base (criterion 3, rows 5 to 7)

VER-001 did not measure the base's refusal bytes again, so rows 5 to 7 rested on the executor's digests. This probe measures them on a build of the base.

1. `git archive bc428fac4` was unpacked into the session's scratch directory, outside the repository. Its `node_modules/@dotln` links point at that copy's own packages, and the third-party packages are linked from this worktree.
2. `node scripts/build.mjs` built the copy: `Built browser-evidence, compiler, console, kernel, skeleton with atomic file replacement`.
3. The candidate's `scripts/test-harness.mjs` replaced the copy's, so the case and its three pinned digests are the candidate's while every product module is the base's. The copy's `subagent-budget.ts` still holds `exceeded ??= refusalText()` and its host still names `activeGateWriteRefusal`.

| Tree | Case | Result |
| --- | --- | --- |
| base build | `an encountered dispatch bound, live gate and worker cap at refuse` | 4 tests, 4 pass: `dispatch-bound`, `live-gate` and `worker-cap` each `preserves the full refusal` |
| base build | `an encountered dispatch bound, live gate and worker cap at advise` | 7 tests, 3 pass and 4 fail: each stop `reports the observation and continued work`, and each fails `advises without a refusal remedy` |
| candidate | both cases | 11 tests, 11 pass |

The refuse case compares the SHA-256 of each whole refusal with the pinned digest, after replacing only the gate's run and process identifiers and the measured clock. The same three digests hold on the base's build and on the candidate's, so each refusal is byte for byte the base's. The advise case fails at the base exactly where the order's control says rows 2 to 4 fail, which shows the copy ran the base's code and not the candidate's.

## The Stop path, read again

The three fields and the line are computed inside the `finally` that writes the finish row (`packages/skeleton/src/harness-host.ts:7773-7850`). The task fold and `dispatchAttempt` each sit in their own `try`, so an unreadable observation leaves a null field and no line. `operatorClassSinceDispatch` folds journal rows the hook already read and reads no prompt text. `readJournalRows` returns no rows for a missing file (`packages/skeleton/src/dispatch-journal.mjs:63-64`), so reading the journal before the existence test changes nothing for a session with no journal. The hook's return holds a `systemMessage` and no decision field.

## What VER-001 named as unread

| Item | Judgment |
| --- | --- |
| The base's refusal bytes | Measured above. |
| The untracked starter receipt, `docs/siblings/README.md`, `docs/siblings/tag-observations.json` and the `v1.7.0` row of `docs/control/release-history.json` | The record of the `v1.7.0` release close. Product 07 §Workflow closeout and releases has the next `worktree start` carry the pending sibling receipt into the new order's reviewed change and regenerate its registry. The receipt names core commit `bc428fac4b0b`, the commit `v1.7.0` tags, and the registry row and tag observation agree with it. They are committed apart from this order's change. |
| A live host episode | Not run again. The executor's five recorded launches are the evidence, and the order makes the episode evidence and no criterion. |
| A Codex or Copilot session | Not exercised. The Codex continuation adapter's only change is its origin line, and its writer reservation case passed in the complete run. |
| A whole drive with `driven-budget` at advise | Not run. VER-001's F1 probe calls the producer the drive calls, and the release text now names that advisory ([WO-289-D014](decisions.md#wo-289-d014)). |

## Follow-up rows

`npm run plan -- followups --touching` listed 31 pending rows at register revision `ed5f25678f252364e0ec58d175dc32d82a9052069df9e2603affd3b4679da101`.

| Row | Judgment |
| --- | --- |
| `FUP-7d32ce63d76df952` (WO-289-D013) | Settled: the release notes and the pull-request body name the drive's budget advisory beside the three stops. |
| `FUP-fab6c96ffe7d5f46` (WO-287-D027) | Its latest disposition reopens it if WO-289 closes without the boy-scout item the pass of 2026-11-23 named, the form of a decision's dispatch field stated in the executor's role. The order as re-cut and filed names no such item and neither executor root states the form, so the condition is met ([WO-289-D015](decisions.md#wo-289-d015)). |
| `FUP-0d9d6af0e545707a` (WO-289-D009) | Left pending for planning, as the executor boarded it. |
| The other 28 rows | Each names a changed file or this order and a condition this change did not meet. `FUP-64e6bd4cfc576948` is not among the pending rows: it is allocated to this order, and all twelve roots hold the rewritten rule, so its reopening condition does not hold. |

## Other checks

| Command | Result |
| --- | --- |
| `node scripts/harness.mjs check` | `harness check: 37 generated surfaces; local-terms list: present` |
| `node docs/evidence/WO-276/part-f/rule-table.mjs --check` | `33 rules, 6 roles, 21 cells that leave a role out` |
| `git diff --check` | no output, exit 0 |
| Search of `docs/KIT.md`, `docs/product/07-execution-guide.md`, `docs/OPERATOR.md` and `README.md` for `larger cap`, `wait for it to finish` and `can authorize proceeding` | no match: no standing passage describes an advisory as carrying the removed sentences |
| Search of the worktree for a nested `.git` outside `node_modules` | none |
