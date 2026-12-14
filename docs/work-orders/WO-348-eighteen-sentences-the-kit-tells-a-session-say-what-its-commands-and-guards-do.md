# WO-348 — Eighteen sentences the kit tells a session say what its commands and guards do (version assigned at activation)

**Model:** any capable model. State the model and effort actually run
(07-execution-guide.md §Model-specific notes).
**Effort:** executor xhigh; verifier xhigh; reviewer high.
**Track:** delivery
**Review ladder:** paired
**Release classification:** patch. Text changes in the role roots, a
worker's definition and briefs, two messages, one stop's row and one
seeded file. No command, check or guard changes what it does. The
classification is assigned at activation under the standing opt-out
default.
**Judged base:** `cc3c6fe41`.
**Cost:** Replaces eighteen sentences where they stand; the estimate is a
net addition of fewer than 900 bytes over the fourteen role roots and
fewer than 40 lines elsewhere. It removes a finding that six of the last
seven final reviews recorded (the scratchpad a role's grants name and a
guard refuses), three review returns refused for a form their brief did
not state, three records of a decision's dispatch field written without
its prefix, and fifteen entries two instances wrote for core.
**Nomination provenance:** Fifteen entries of the two instances' files
for core and five register rows, each read against this repository's
source by the planning pass of 2026-12-13, and that pass's reading of the
critics' record
([the pass document](../planning/passes/standard-pass-instance-returns-2026-12-13.md#orders-filed-and-amended)).
The register rows are FUP-b6592b8000b51120, FUP-fab6c96ffe7d5f46,
FUP-24450c23af604b92, FUP-33d170b0e1f40ae5 and FUP-187c6e9dea8903cb.
**Depends on:** none.
**Recommended placement:** after WO-307, which rewrites the gate wait
that row 7 names. It blocks no instance's next order.
**Architecture:** [How work runs](../product/14-how-work-runs.md#2-what-a-criterion-is),
section 2: this order changes what a session is told, so its criteria
judge the text the kit emits, and its handoff reports what sessions told
the new text did.

**Objective:** Where the kit tells a session, a worker or an owner how one
of its commands or guards behaves, the sentence is true of the command or
guard at this commit, for the eighteen sentences that were found false or
silent.

**Observed gap (dated 2026-12-13 at `main` `cc3c6fe41`, v1.14.0):**

Each row was read in the source this pass names. "Says" is the text at the
base; "does" is the behavior the text describes.

| Row | Where it is told | Says | Does |
| --- | --- | --- | --- |
| 1 | the grants sentence of six role roots (`packages/compiler/src/harness.ts:704`) | the host scratchpad granted is the one Claude Code prints for the session | the grant builds an older path from the transcript's path and the session's id (`packages/skeleton/src/harness-host.ts:6986-7011`); the path Claude Code 2.1.346 prints is another, and the guard refuses it |
| 2 | the completion flags' sentence (`packages/skeleton/src/loadouts/contributor.ts:314`) | a subagent's shell carries the root's effort | an instance recorded a worker's shell carrying its own |
| 3 | the same sentence | `unknown is admitted` for any field | the same root's sentence on readback says to use `unknown` only for a value nobody supplied |
| 4 | the decisions sentence (`contributor.ts:311`) | a decision names the operator dispatch | the document check takes that field only as one line that opens with one of eight prefixes and holds at most 240 characters after it (`scripts/docs-check.mjs:392-402`) |
| 5 | the executor's review sentence (`contributor.ts:384`) | prepare a worker with `--prepare` | for a target order the subject is bound only with `--order` and `--target` |
| 6 | the same sentence | record every round's counts and reports in `selfReview` | that field's keys hold no list of reports (`scripts/lib/phase-result.mjs:130`) |
| 7 | the wait's sentence of six role roots (`contributor.ts:113`) | the wait awaits a gate run | it awaits this root's own runs; a target gate registers none (`scripts/lib/target-gate.mjs:161-251`), and the wait answers `{"run":null}` beside one |
| 8 | the executor's sentence on a failed run (`contributor.ts:1156`) | start a fresh complete run with `--keep-going` | a target gate takes no such flag (`scripts/target-gate.mjs:7-13`) and runs every declared command |
| 9 | the reviewer's sentence on a defect record (`contributor.ts:444`) | finding the criterion judgeable, fail | the completion admits a `met` judgment over the record (`scripts/lib/off-ramps.mjs:291`) |
| 10 | the verifier's and the reviewer's roots | nothing of the heading's version | `release prepare` writes it during execution (`scripts/lib/release-preparation.mjs:331-334`), and a scope criterion meets that write |
| 11 | a worker's Git forms (`harness.ts:480`) | `git log` and `git show` with a format | a driven helper's shell admits those reads only as `git --no-pager` (`packages/skeleton/src/harness-command.ts:1450-1451`) |
| 12 | the review worker's brief (`scripts/lib/review-worker.mjs:949`) | write nothing outside your system temporary directory | the grant is `os.tmpdir()`, and on macOS `/tmp` is outside it |
| 13 | the note a drive gives a helper (`scripts/lib/drive-prompts.mjs:13`) | public GitHub reads through `gh` | the helper's shell admits `gh repo view` and `gh search repos` and refuses the rest (`harness-command.ts:1155-1259`) |
| 14 | the review prompt's output section (`packages/skeleton/src/change-review-protocol.ts:396`) | for each consumer, the changed contract, command run and observation | the recorder takes exactly the keys `consumer`, `contract`, `command` and `observation` (`:719`) and refuses another key |
| 15 | the row of the `gh-repository` stop (`packages/skeleton/src/stops.mjs:104`) | it protects a pull request or an issue opened on the wrong repository | it also refuses a read that names no repository |
| 16 | the hook's advisory where the built adapter is missing (`harness.ts:1255`) | run the bootstrap | the operator's message of that turn was not journaled, so no rule can be recorded from it |
| 17 | the line for a title refused for its shape (`scripts/lib/outward-lint.mjs:28-41`) | `subject.shape` | the rule admits a title that opens with an emoji, or `<type>: <subject>` (`:447-457`) |
| 18 | the convention a new root is seeded with (`scripts/kit/repository-profile.template.md:11`) | name no credential, hostname or internal service | a root that elects `features.private-destination` admits its own services by name everywhere else |

**Design (scope discipline):**

- Each row's sentence is replaced where it stands, in its source, and the
  roots are emitted again. The fragment a row's sentence must hold after
  the change is in criterion 1 to 4. Where a root would pass its byte
  budget, the executor shortens the sentence it is changing.
- Rows 8, 9 and 10 have a sentence in the guides that says the same; the
  write-back changes it with the root.
- No guard and no command changes. Row 1 keeps the grant as it is and
  says what it admits.
- **Sessions told the new text.** The verification and the final review
  of this order run on roots it emitted. The final review reports, from
  the order's own records, what those sessions did at rows 4, 7 and 11
  where one arose: the form of each decision's dispatch field as first
  written, how a gate was awaited, and a worker's first Git read. Its
  release notes and pull request say the same. No criterion counts them.
- **What reopens this subject:** a final review or an instance records a
  session acting on one of these sentences where the kit did otherwise.
- **Alternatives not taken.**
  - _A grant for the scratchpad Claude Code prints._ It differs on what
    the guard admits: the printed path cannot be derived from what a hook
    receives, so the grant would admit every session's scratchpad of the
    user. Reopen: the host gives a hook the path, or the owner asks for
    that grant.
  - _A wait that awaits a target gate's run._ It differs on what changes:
    the gate's registration of a run, against one sentence. Reopen: a
    session is again recorded waiting on a target gate with the wait.
  - _A check that compares each role sentence with the command it
    names._ It differs on scale: a generator over every command. Reopen:
    after this order's release, three final reviews in five record a
    sentence a command contradicts.
- The grounds for returning this order and the scope of re-verification
  are in [How work runs §3](../product/14-how-work-runs.md#3-what-ends-an-order).

**Execution plan:**

1. Record the activation-base commit in the first decision. Before any
   source changes, run each criterion's cases at that base and keep the
   output: every row fails there. If a row holds at the base, record the
   output in a decision and in the standing file, end the dispatch
   without a handoff and return the order for amendment.
2. Change the sentences, a criterion at a time, and emit the roots.
3. Write-backs, then the Evidence gate.

**Acceptance criteria (all required)**

1. The role roots say what the kit does (rows 1 to 10). The list is
   frozen at `cc3c6fe41` in the table above. Supported input: the fourteen
   role roots that `node scripts/harness.mjs emit` writes. Command:
   `npm test -- --only harness-fixtures`, cases of
   `scripts/test-harness.mjs`.

   | Given (one input) | Then (one observable) |
   | --- | --- |
   | each generated root | it holds no `host-scratchpad is only the scratchpad Claude Code prints` |
   | each generated root that prints its outside-write grants | it holds `which Claude Code no longer prints` |
   | each generated root | it holds no `subagent shells carry the root's value` |
   | the executor's generated root for Claude | it holds `a subagent's shell can carry its own value` |
   | each generated root | it holds no `unknown is admitted` |
   | the executor's generated root for Claude | it holds `opens with the dispatching phrase's prefix` |
   | the same root | its decisions sentence holds `at most 240 characters` |
   | the same root | the sentence that names `--prepare` holds `--order WO-NNN --target <id>` |
   | each generated root | it holds no `counts and reports in your handoff record` |
   | each generated root | it holds no `awaits a gate run and nothing else` |
   | the executor's generated root for Claude | it holds `a target gate is awaited through the host's completion signal` |
   | the same root | it holds `the same target-gate command runs again` |
   | each generated root | it holds no `finding the criterion judgeable, fail with a blocking finding whose ground names it` |
   | the reviewer's generated root for Claude | it holds `a met judgment stands over the record` |
   | the verifier's generated root for Claude | it holds `lifecycle writes inside every scope` |
   | the reviewer's generated root for Claude | it holds `lifecycle writes inside every scope` |

   Control: every row fails at the base (checked at `cc3c6fe41` on this
   checkout's seven roots for Claude: the six fragments a row forbids
   stand in six, three, three, one, six and one of them, and no root
   holds a fragment a row requires). The executor's first step runs the
   cases there.

2. A worker is told the forms its shell admits (rows 11 to 14). Supported
   input: the worker definition an emit writes, the brief the review
   helper renders, the note a drive gives a helper and the review
   prompt. Commands: `npm test -- --only harness-fixtures` (rows 1 to 4,
   cases of `scripts/test-harness.mjs` and `scripts/test-drive.mjs`),
   `npm test -- --only plan-refutation` (rows 5 and 6, cases of
   `scripts/test-review-worker.mjs`) and `npm test -- --only skeleton`
   (rows 7 and 8, cases of `packages/skeleton/test/change-review.test.ts`).

   | Given (one input) | Then (one observable) |
   | --- | --- |
   | the generated worker definition | it holds `git --no-pager log --format='%h %s'` |
   | the same definition | it holds `git --no-pager show --format=` |
   | the note a drive gives a helper | it holds `gh repo view` |
   | the same note | it holds no `public GitHub reads through gh or` |
   | the brief of a prepared criteria review | it holds no `outside your system temporary directory` |
   | the same brief | it holds `os.tmpdir()` |
   | the prompt of a consistency review | its output section holds `consumer`, `contract`, `command` and `observation` as key names |
   | the same prompt | its output section holds `no other key` |

   Control: every row fails at the base (checked at `cc3c6fe41`: the
   definition holds neither Git form; `scripts/lib/drive-prompts.mjs:13`
   and `scripts/lib/review-worker.mjs:949` hold the fragments rows 4 and
   5 forbid; the output section, `change-review-protocol.ts:392-408`,
   names no key of a traced consumer).

3. A stop's row, an advisory and a refusal say what happened (rows 15 to
   17). Supported input: the stops table, a hook run with no built
   adapter, and a title the outward lint refuses for its shape. Commands:
   `npm test -- --only harness-fixtures` (rows 1 and 2, cases of
   `scripts/test-harness.mjs`) and `npm test -- --only outward-lint`
   (row 3).

   | Given (one input) | Then (one observable) |
   | --- | --- |
   | the refusal of a `gh pr view` that names no repository, in a clone whose origin and upstream differ | it holds `opened on, or read from, the wrong repository` |
   | the advisory a prompt hook prints where the built adapter is missing | it holds `send it again after the bootstrap` |
   | the line printed for a title refused for `subject.shape` | it holds `<type>: <subject>` |

   Control: every row fails at the base (checked at `cc3c6fe41`:
   `packages/skeleton/src/stops.mjs:104`,
   `packages/compiler/src/harness.ts:1255` and
   `scripts/lib/outward-lint.mjs:28-41`, where the line is the rule's
   name alone).

4. The seeded convention follows the root's election (row 18). Supported
   input: the files a new root is seeded with. Command:
   `npm test -- --only launchpad`, cases of
   `scripts/test-launchpad-seeds.mjs`.

   | Given (one input) | Then (one observable) |
   | --- | --- |
   | the seeded `docs/repositories/README.md` | it holds no `name no credential, hostname or internal service` |
   | the same file | it holds `features.private-destination` |

   Control: both rows fail at the base (checked at `cc3c6fe41`:
   `scripts/kit/repository-profile.template.md:11`).

5. Write-backs land in the affected product documents and in
   `docs/evidence/WO-348/decisions.md`; the decisions index is refreshed.

6. `npm test`, `npm test -- --review` and `npm run test:docs` are green,
   and `git diff --check` is clean.

**Preflight:** `npm test -- --only harness-fixtures`,
`npm test -- --only skeleton`, `npm test -- --only plan-refutation`,
`npm test -- --only outward-lint`, `npm test -- --only launchpad`,
`npm test -- --only compiler`.

**Evidence gate:** under `docs/evidence/WO-348/`: the decisions, with the
base run of each criterion's cases and the measured bytes of each root
before and after; the handoff's complete run, review run and document
gate.

**Write-back duty:** `docs/product/07-execution-guide.md`, where it says
what the reviewer does over a standing defect record (its two passages
disagree at the base) and where it scopes `--keep-going`; `docs/KIT.md`,
where it states that flag, the host scratchpad and the gate wait;
`docs/work-orders/TEMPLATE.md`, the sentence on the heading's version.
The release's Read before upgrading names row 18 for a root that edited
its seeded convention.

**Known issues and carry-ins:** WO-315 deletes the sentence beside row
6's in the same rule. WO-307 rewrites the gate wait; whichever of the two
orders runs second keeps both changes in row 7's sentence. Row 2's cause
on each host is not established: the sentence stops claiming what one
instance's record contradicts. Row 1 leaves the refusal itself in place:
a session that follows the host's own instruction to use the printed
scratchpad is refused once and told the DotLn scratch path.

**Non-goals:** Any change to a guard, a grant, a command or a check; the
gate wait's reach; the effort advisory's comparison; a new role sentence
on any other subject.
