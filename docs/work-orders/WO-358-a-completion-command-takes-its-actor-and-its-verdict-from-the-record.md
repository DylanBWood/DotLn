# WO-358 — A completion command takes its actor and its verdict from the record, and no kit text leaves a blank the kit can fill (version assigned at activation)

**Model:** any capable model. State the model and effort actually run
(07-execution-guide.md §Model-specific notes).
**Effort:** executor xhigh; verifier xhigh; reviewer high.
**Track:** delivery
**Review ladder:** paired
**Release classification:** minor. The completion commands gain a form with
no flags, and the kit's texts name it. The flagged form still runs. The
classification is assigned at activation under the standing opt-out
default.
**Judged base:** `b90d6a3e8`.
**Cost:** Adds one reader of the session's actor and one list of the blanks
that stay; the estimate is 90 to 130 production lines in
`scripts/resume.mjs`, `scripts/lib/harness-runtime.mjs`,
`scripts/lib/phase-result.mjs` and
`packages/skeleton/src/loadouts/contributor.ts`, with their cases. It
removes five typed flags from every completion, a typed verdict, and an
actor typed a second time in the record.
**Nomination provenance:** The operator's dispatch of 2026-12-15 (ignored
capture SHA-256
`ccd117c875809982887e0c4bd0d8a89480aecd4abe54c20ed9df94bfc491ba4c`): the
commands a session runs are the kit's to return whole, publishing being
the case that failed.
**Depends on:** WO-353, whose shared sentence on a printed command this
order's texts use.
**Recommended placement:** after WO-357.
**Architecture:** [The execution guide](../product/07-execution-guide.md),
where it says how a phase is completed and how an actor is attested.

**Objective:** An executor, a verifier and a reviewer finish a phase with
one short command. They type no model, version, effort or verdict that the
kit can read.

**Observed gap (dated 2026-12-15 at `main` `b90d6a3e8`, v1.15.0):**

- **A completion command has five flags the kit can read.** Each of the four
  needs `--harness --harness-version --model --effort --source`
  (`scripts/resume.mjs:790-796`). For Claude Code the kit already compares
  the effort with `CLAUDE_EFFORT` and the version with the one the hook
  observed (`scripts/resume.mjs:845-880`).
- **Every recorded actor was a readback.** Since 2026-10-01 the two
  repositories recorded 715 completions: 434 from `claude-session-readback`
  and 281 from `codex-session-readback`. None was an attestation the kit
  could not have read itself.
- **The actor is typed twice, and the two differ.** Of 92 completion
  commands in this machine's Claude journals, two were refused because the
  actor in the report was not the one in the flags.
- **The verdict is typed twice.** The record holds it, and the command
  states it again and refuses a difference
  (`scripts/lib/phase-result.mjs:367-370`).
- **Thirty-two commands in the role texts keep a blank.** Some blanks are
  the session's to fill: a criterion, a reason, a suite. The others are
  facts the kit holds. Nothing lists which is which, so a new blank
  arrives unnoticed. The fourteen texts hold 422 commands in code spans and
  86 in sentences.

**Design (scope discipline):**

- **`sessionActor(root, env)` returns the actor**: the harness from the
  host's own variables, the version the hook or the thread report
  observed, the effort from `CLAUDE_EFFORT` or the thread report, the
  source that names the reading, and the model. Codex's thread report
  holds the model. Claude's is the model of the session's latest
  assistant row in the transcript the usage reading already opens.
- **The four completion commands need no flag.** Without flags they record
  what `sessionActor` returns. Where a value cannot be read, the refusal
  names that one value and prints the command with every other flag filled
  in. A flag that is given is judged as today.
- **The verdict is the record's.** `verification-result` and
  `final-review-result` without a verdict take the one the record holds. A
  stated verdict that differs is refused, as today.
- **The record may leave `actor` out.** The event holds it. A record that
  states one is compared, as today.
- **Every printed next step is a whole command on a line of its own**, and
  the briefing prints the completion command in that form.
- **A blank that stays is on a list with its reason.** The role texts'
  commands come from one table, `KIT_COMMANDS`, in which each blank names
  who fills it: the operator's words, the session's judgment, or a value
  another command printed. A check refuses a command in an emitted role
  root that is not from the table, and a blank without a reason.
- **Alternatives not taken.**
  - _Drop the actor from the event._ It differs on what later readings
    need: the meter and every comparison of hosts read it. Reopen: no
    reader of the actor is left.
  - _The hook fills the flags in as the command runs._ It differs on
    reach: Codex has no tool-call hook. Reopen: Codex gains one.
- **Trial.** The baseline is two refusals in 92 runs and 32 commands
  with a blank. The fifth release after this one counts both again.
- The grounds for returning this order and the scope of re-verification
  are in [How work runs §3](../product/14-how-work-runs.md#3-what-ends-an-order).

**Execution plan:**

1. Record the activation-base commit in the first decision, and criterion 1's
   two host rows from a live session of each host. Before any source changes,
   run criterion 1's rows 1 and 2 and criterion 2's rows 1, 4 and 5 and keep
   the outputs. If a control fails to show its named failure, record
   it, end the dispatch without a handoff and return the order for amendment.
2. `scripts/lib/harness-runtime.mjs:167-185`: `sessionActor`. Check: a
   case for each host, and one for each value that cannot be read.
3. `scripts/resume.mjs:784-910`: the flags become optional together. Check:
   criterion 1.
4. `scripts/resume.mjs` at the two judgment commands and
   `scripts/lib/phase-result.mjs:367-370`: the verdict and the optional
   `actor`. Check: criterion 2.
5. `packages/skeleton/src/loadouts/contributor.ts`: `KIT_COMMANDS`, the
   texts that use it, and the check; then `npm run sync`. Check:
   criterion 3.
6. Write back to product 07, the kit guide and the playbook.
7. Run the Evidence gate.

**Acceptance criteria (all required)**

1. A completion command without flags records the session's own actor.
   Supported input: fixture orders whose phase is owed, with the host's
   variables the rows name, and `scripts/fixtures/session-actor/` (new): an
   assistant row of a Claude Code transcript and a Codex thread's report as
   the hosts wrote them in step 1, words and identifiers replaced. Command:
   `npm test -- --only resume`.

   | Given (one input) | Then (one observable) |
   | --- | --- |
   | a Claude Code session with `CLAUDE_EFFORT=xhigh`, an observed version and a transcript whose latest assistant row names `claude-opus-5-5`, and `implementation-ready` | the event's actor names that model |
   | the same session | the event's actor names the effort `xhigh` and the source `claude-session-readback` |
   | a Codex thread whose report names its model, effort and version, and `implementation-ready` | the event's actor names that model |
   | a Claude Code session with no readable transcript | the refusal names the model as the one value missing |
   | the same session with the full flags | the event is recorded with them |

   Control: rows 1 to 4 fail at the base, which prints its usage
   (`scripts/resume.mjs:813-814`). Row 5 holds at the base and fails under
   the planted fault that ignores given flags.

2. A judgment command takes the verdict and leaves the actor to the event.
   Supported input: a fixture order that `npm run resume -- verify` has opened
   (phase `verifying`), with a filed record. Command:
   `npm test -- --only resume`.

   | Given (one input) | Then (one observable) |
   | --- | --- |
   | `verification-result` with no verdict and a record that says `fail` | the event's verdict is `fail` |
   | `verification-result pass` and a record that says `fail` | the refusal names the two verdicts |
   | the same | the order's log has no new event |
   | a record with no `actor` field | the event is recorded |
   | a record whose `actor` names another model than the session's | the refusal names the two models |
   | the same | the order's log has no new event |

   Control: row 1 fails at the base, which prints its usage
   (`scripts/resume.mjs:813-814`). The base runs of the other rows pass the five
   flags. Row 4 fails there over the missing field
   (`scripts/lib/phase-result.mjs:343`), and row 5 over a refusal that names the
   expected model alone (`:396-399`). Rows 2, 3 and 6 hold there and fail under
   the planted fault that reads neither field.

3. No command in an emitted role text holds a blank without a listed
   reason. Supported input: the fourteen emitted role roots. Command:
   `npm test -- --only harness-fixtures`.

   This is an invariant held by construction. The choke point is
   `KIT_COMMANDS`; the prohibited raw operation is a command written in a role
   text. The check reads the whole text of the fourteen roots, code spans and
   sentences alike: each `npm run`, each `npm test`, each `node` before a path
   to a script, whatever variables stand before it, and each `git` or `gh`
   before a word in lower case.

   | Given (one input) | Then (one observable) |
   | --- | --- |
   | the roots this repository emits | the check passes |
   | a role text with the added span `npm run resume -- waive <x>` | the check names that command |
   | the same command in a sentence, with no code span | the check names it |
   | the added span `DOTLN_LAUNCHPAD=/a node /a/scripts/resume.mjs waive <x>` | the check names it |
   | `git branch --list <x>` in a sentence, with no code span | the check names it |
   | a table row whose blank has no reason | the check names that row |

   Control: run when the check is built. Given the fourteen roots as they
   stood at the base, the check names each command that is not from the
   table. Rows 2 to 6 are planted bypasses.

4. Write-backs land in the affected product documents and in
   `docs/evidence/WO-358/decisions.md`; the decisions index is refreshed.

5. `npm test`, `npm test -- --review` and `npm run test:docs` are green,
   and `git diff --check` is clean.

**Preflight:** `npm test -- --only resume`,
`npm test -- --only harness-fixtures`, `npm test -- --only worktree`,
`npm test -- --only process-debt`, `npm test -- --only launchpad-planning`,
`npm test -- --only harness-probe`, `npm test -- --only plan-refutation`,
`npm test -- --only runner-fixtures`.

**Evidence gate:** under `docs/evidence/WO-358/`: the decisions, with each
control's failing output and the table of blanks that stay; the handoff's
complete run and document gate.

**Write-back duty:** `docs/product/07-execution-guide.md` where it says how
a phase is completed and attested; `docs/KIT.md` and `docs/PLAYBOOK.md`
where they spell a completion command. The release's Read before upgrading
says that the flags may be left out and that scripts that pass them still
run.

**Known issues and carry-ins:** A Claude Code session that changed its
model during a phase records the latest one; the usage reading keeps every
model by message. The record's `subject` stays the session's to copy, since
it is what shows that the record was written for this tree.

**Operator-review assumptions:** None.

**Non-goals:** The publish commands, which are
[WO-353](WO-353-a-publish-is-one-command-the-kit-finishes-and-an-altered-one-runs-as-the-kit-wrote-it.md)'s;
the record's `cost` and `subject`; the commands that record the operator's
words.
