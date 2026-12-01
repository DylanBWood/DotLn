# WO-335 final review 001

**Subject:** the uncommitted `wo-335` candidate on base `9a61d7b08`, integrated with `origin/main` at that same commit, at gate code identity `8e6a716bfc38e4ef1f0edfc7b3903af5c6315b184799024a5eeac8f4ad4f31d8`

**Verdict:** pass

**Actor:** Claude Code 2.1.333, the version this session's hook observed, running model `claude-fable-5-2`. The effort is the session's selection, `max`, read from `CLAUDE_EFFORT`; that is the selected effort, not the effective one. The order recommends `high` for the reviewer.

**Actor attestation:** {"harness":"claude-code","harnessVersion":"2.1.333","model":"claude-fable-5-2","effort":"max","source":"claude-session-readback"}

**Process cost:** entry 165,282 tokens; handoff 33,599,646 tokens; source claude-transcript-message-usage

The criterion is met at the reviewed identity, as VER-001 judged it. `main` had not moved, so integration took in nothing and the claim is carried on its original evidence. This review edited documents only. It ran the twelve criterion cases again and four cases of its own, read the journal of the one recorded session the order's first carry-in rests on, rewrote the release notes and repaired one passage of the execution guide. It has two findings of its own, both fixed here, and neither blocks. The probes and their outputs are in [the final-review probes](../../evidence/WO-335/final-review-001-probes.md), and the decision is [WO-335-D012](../../evidence/WO-335/decisions.md#wo-335-d012).

## Integration

- **Bases.** The verified base and the integrated base are the same commit, `9a61d7b081860182fe9ff71fbbb17e03fdfe577b`. `npm run worktree -- integrate WO-335` fetched `origin/main` and printed `Integration took in nothing: the worktree is not behind main.` No path was resolved and no merge commit was made.
- **Carried-forward claims.** All of them. VER-001 judged gate code identity `8e6a716b…`, and that is still the candidate's identity: the briefing printed after this review's last document edit says a passing complete review row stands at the current code identity, recorded 2026-12-01 18:02:56 UTC.
- **Release target.** `npm run release -- prepare`, reading origin's tags, printed `WO-335 target v1.8.1 remains current.` The newest release is `v1.8.0`, which tags the base commit, so there is no version collision. `@dotln/skeleton` moves from 0.98.0 at the base to 0.98.1, with the console's pin and the lockfile in step.
- **Checks on the integrated result.** The closeout selection names the document gate alone. Its passing row at the candidate tree is what the completion consumes.

## Criteria

**Criterion 1:** met. `harness-fixtures` passed in the complete review row at this identity: `npm test` under the review selection, 45 required suites, none unrun or stale, recorded 2026-12-01T18:02:56.847Z. `skeleton`, the other Preflight suite, passed in the same row. The twelve rows are cases 01 to 12 of `scripts/test-harness.mjs`, and each drives the emitted session and finish hooks in a fresh fixture. I ran them again on the integrated tree under the bounded runner, 12 of 12. Row 2's window is asserted in every case that expects the line: the printed time lies between the case's clock before the hook and after it. VER-001 reproduced the Control in a copy of the compiled hook, where each planted fault failed exactly the rows the order names. I read the path the rows exercise. `openJournalPrompt` (`packages/skeleton/src/harness-host.ts:1954`) scans back from the journal's end, returns nothing at the first Stop row or session reset, and reads nothing before the last line that did not parse. `precedingPromptObservation` (`harness-host.ts:1996`) gives no line when the transcript read throws, when the message is the host's, or when an interrupt or an unreadable record stands at or after the preceding prompt's saved position. The one clock read at `harness-host.ts:7828` is the line's time and the observed-facts block's.

The passing row is the second complete run at this identity. The first stopped on a wall-clock assertion in `worktree-integration`, a suite whose sources this change does not touch. The same case passed alone and passed its original limit in the second run, so the failure was not reproduced ([WO-335-D009](../../evidence/WO-335/decisions.md#wo-335-d009)).

## What the verification named as unread

- **A message typed while a turn runs.** VER-001 could not send one to itself, and neither could I. I read instead the journal of the session the planning pass of 2026-11-23 took its timeline from, on Claude Code 2.1.330: event names, sources, routes and times only. It holds one prompt row for the queued message, written when the message was sent, and no Stop row of any shape between that row and the two prompts after it. By the journal alone the candidate would have found an open preceding prompt at each of those three prompts. I did not read that session's transcript.
- **The removed queue entry of VER-001's F1.** My case R4 repeats V8 and still fails as recorded. Case R3 is the same transcript with the hook's row for the queued message, as that host wrote it, and there the follow-up gets the line. The failure needs a queued message no hook had seen before the interrupt.
- **Interrupt forms and an API-error turn end.** Still unobserved on 2.1.333. The first form rests on the 14 rows VER-001 counted on 2.1.317 to 2.1.332, the tool-use form on the order's citation and the fixtures.
- **The `v1.8.0` release-close record.** The untracked starter receipt, `docs/siblings/README.md`, `docs/siblings/tag-observations.json` and the `v1.8.0` row of `docs/control/release-history.json` are bookkeeping of the previous release, not this order's work. The receipt names core commit `9a61d7b08186`, which `v1.8.0` tags, and the registry row and the tag observation agree with it. I commit them apart from the order's change.
- **Codex and Copilot sessions.** Not exercised. Codex registers its own prompt handler (`.codex/hooks.json`), which does not run the hook that gives the line, and the release notes now say so.

## Standing documents

One authored standing passage changes: the bullet "Reading a follow-up in order" in the Discipline section of `docs/product/07-execution-guide.md`. It states the current rule, what the line says and what it leaves unknown, as the write-back duty asks, and adds no dated account. I changed two things in it. It said the hook omits the line "when it cannot read the interval", a word the passage does not define, and it now names the journal and the transcript after that prompt, the Design's own terms. Its decision link had no title, which is F2 below.

The other changed pages are generated and were judged by their checks: the hooks and manifest by `node scripts/harness.mjs check` (37 generated surfaces), which differ from the base in runtime pins alone, and the commands page, the README's release line, the indexes, the sibling registry and the publication lock by `npm run sync`, where every artifact read current after the lock was regenerated for the passage's edit.

## Release surfaces

I rewrote the executor's release notes (F1 below). Read before upgrading now gives the line, says what it does not claim and that a message without it carries no information either way, names the two journal fields and what they hold, says how a journal from before the update is read, and says a Codex session gets no line. The evidence section gives what each host was seen to do and the known limits. The pull-request body is new, and `release prepare` rendered its meter block last. The reviewer's row of that block was rendered at this review's handoff reading.

## Findings

F1 is a follow-up of class `escape`, fixed in this review. The release notes drafted with the change said a session "can now see when its prompt hook observed that message and whether its journal still lacked a Stop", and that "existing session journals supply the required metadata". The hook gives the line under one condition and is silent in every other case, so the line's absence says nothing, and a prompt row written before the update holds no transcript position. The notes were in the verified subject and among the write-backs the verification read, which is the basis for the class.

F2 is a follow-up of class `escape`, fixed in this review. The execution guide is carried into an export, and the export sends a carried guide's link to its upstream pointers only where the link is titled `Core evidence` (`scripts/launchpad.mjs`, `kitDocumentBytes`). The new passage's decision link had no title, so an export would have carried it to a decisions file an instance does not hold. The eleven links into core evidence that the guide gained from WO-294 to this order's base all carry the title. The link now has it, and the export's own Markdown reader parses it with that title. The passage was in the verified subject and inside the verification's read, which is the basis for the class.

VER-001's F1 and F2 stand as it routed them, as follow-ups for planning, and stay counted there.

<!-- dotln-findings:start -->

```json
[
  {
    "id": "F1",
    "route": "follow-up",
    "class": "escape",
    "summary": "The release notes said a session can see whether a Stop was recorded and that existing journals supply the needed metadata; this review rewrote them."
  },
  {
    "id": "F2",
    "route": "follow-up",
    "class": "escape",
    "summary": "The execution guide's new passage linked its decision without the Core evidence title an export needs; this review titled it."
  }
]
```

<!-- dotln-findings:end -->

## Follow-up rows

`npm run plan -- followups --touching` listed 17 pending rows. `FUP-006dca0456304cdc`, one treatment for every carried link into core evidence, had its seam met again by F2, and I recorded that on the row, which stays open for planning. `FUP-9758e0b927916215` and `FUP-5bec395bab4df526` are VER-001's two follow-ups and stay pending as filed. The other 14 name a changed file and a condition this change did not meet, and are left as they are. Two of those name the commands page, whose only change here is its generated version.

## Known issues and carry-ins

- **The hook runs when the message is sent.** Not reopened. The journal of 2026-11-23 shows it on 2.1.330. In the starter episode on 2.1.333 the second prompt went in through the host's native input stream, and the hook's row came 1.9 s after the host queued the message and before the host removed it from its queue. No record shows a hook row written after the host delivered a message, which is the order's reopening condition. The line names only the hook's time, so it is true under either timing.
- **WO-290's continuation.** Not reopened. WO-290 is queued and unreleased.
- **`promptRoute` returns `unknown` for a typed message.** A non-goal, and unchanged in what it returns. It now reads the rows the prompt's one transcript read retained, which are the rows it read for itself before.
- **Row 12 against WO-289's `operatorSince` (planning receipt).** Not reopened. The diff leaves `operatorClassSinceDispatch` as it was, and the new scanner is its own function.
- **Interrupt forms (planning receipt).** Not reopened. No host was seen to write another form.

## Evidence gate

The decisions hold the control's failing output ([WO-335-D002](../../evidence/WO-335/decisions.md#wo-335-d002)). [The handoff](../../evidence/WO-335/handoff.md) names the complete review run and the document gate. [The starter episode](../../evidence/WO-335/episode.md) records a second prompt sent while the first was being answered, with the journal's rows and the context it received. A recorder supplied that prompt, and the order makes the session evidence and no criterion. The product source and cases at the episode's last checkpoint equal the candidate's: `git diff --stat fdc3b05bc -- packages/ scripts/test-harness.mjs` prints nothing.

## Limits

- I ran no complete gate. The complete review row at this identity is the executor's.
- R1 to R4 are fixtures of sequences no recorded transcript shows. R1 and R2 show the Design's own rule, that a Stop names no prompt, and are recorded as cases and not as findings.
- I read one session journal's row metadata in the main checkout. I did not read a transcript, the reviews lane or any intake capture.
- The change is larger than the order's cost line estimated, forty cases where it named about eleven. VER-001's F2 carries its cause, the rules that place a preceding prompt, to planning, and I leave it there.

## Process

- I launched no worker; the cap is 20.
- The document gate runs once after this report's last edit, and the branch terms screen before it. The screen covered 56 changed files, this report among them, and listed 0 refuse lines and 0 context lines, so I read 0 lines.
- The dispatch began at 21:58 UTC. The handoff usage reading at 22:26 UTC, 0 h 28 min in, is within the 8 h 0 min bound and used 0 of 3 complete runs. Both readings are dispatch-scoped transcript counters, the handoff total holds 33,018,541 cached input tokens and 145,708 output tokens, and the monetary cost is unavailable. The session's final reading belongs to the ignored receipts and the closeout response.
- Goal alignment: three traps could have changed the outcome, and I acted on each. A passed verification is not a reason to carry its judgment unread, so I ran the rows and read the whole diff. A constructed failing case is not a supported input, so I tested V8 against what the host on record wrote before leaving it a follow-up. Two of my own cases looked like findings until that record showed the host delivering a queued message with no Stop before it, so they are recorded as cases. The outcome matched the order's goal: the line states what the journal shows and nothing more.
