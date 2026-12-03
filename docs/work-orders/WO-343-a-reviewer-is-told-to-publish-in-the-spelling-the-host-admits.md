# WO-343 — A reviewer is told to publish in the spelling the host admits (version assigned at activation)

**Model:** any capable model. State the model and effort actually run
(07-execution-guide.md §Model-specific notes).
**Effort:** executor high; verifier high; reviewer high.
**Track:** delivery
**Review ladder:** paired
**Release classification:** patch. The reviewer's instructions, the line
one command prints for a launchpad order and the route's stop name another
spelling of the same command. No command behaves differently, the emitted
allow list does not change, what a target order's reviewer is printed does
not change, the hook's grant for a target's publish does not change and no
stop is added. Assigned at activation.
**Cost:** Removal line: removes a spelling. After this order the kit writes
the publish that is run in the launchpad checkout one way, where today the
reviewer's root, one line of one command, the route's stop and two guides
write it in a form that the emitted allow list does not admit and that the
kit's own hook tells a session to replace. Changes one sentence of the
reviewer's root, the command in two source lines that print it, four
expected strings in three test files and three passages of two guides, and
adds about twelve cases.
`packages/skeleton/src/loadouts/contributor.ts` is a registered evidence
source: the editions it stales are re-minted with `npm run sync`. No file
of `FEEDBACK_SOURCE_PATHS` is edited. One complete review run at handoff.
**Nomination provenance:**
[WO-297-D012](../evidence/WO-297/decisions.md#wo-297-d012--critical-errors-the-reviewed-branchs-publish-was-run-in-a-spelling-the-projects-allow-rule-does-not-cover-and-the-denial-was-repeated-and-reported-where-its-cause-could-be-read "Core evidence"),
whose follow-up (`FUP-f6686358b769fef3`) the operator classified critical
on 2026-11-29 for the next planning session. That session is the pass of
2026-12-03
([its document](../planning/passes/standard-pass-2026-12-03.md#what-is-filed-and-why-three-orders)),
whose own subject is sessions that end a turn to ask or work on past the
operator (ignored capture SHA-256
`2990c71dce54c3615dd23e07fe94cdbe2410061d36a21ef5fd01fa38441692f0`).
Clean-room screen: the readings are this repository's source and its own
records.
**Depends on:** none.
**Recommended placement:** fourth, after WO-290. WO-342 changes other
sentences of `contributor.ts`, and each order's sentences stand whichever
lands first.
**Cites (read these sections):** `docs/product/14-how-work-runs.md`,
section 3; WO-297's decision D012; `packages/compiler/src/harness.ts`,
`PUBLISH_HELPER_ALLOW_RULES` (lines 1820 to 1831);
`scripts/lib/drive-route.mjs`, `publishStep` (lines 75 to 79).

**Objective:** A reviewer who follows its instructions, or the line a
command prints, publishes the reviewed branch without the host stopping
the command. Every publish command the kit writes to be run in the
launchpad checkout is one the emitted allow list admits.

**Observed gap (dated 2026-12-03 at `main` `af7ecf073`, v1.9.1):**

- The reviewer's root tells the session to run
  `npm run worktree -- publish <id> --title <reviewed-title> --body-file <contained-committed-PR.md>`.
  Its next sentence says that a publish which a stop or the host declines
  is not tried again, in that form or another, and that the session says
  what declined it, gives the operator the command and ends its turn
  (`packages/skeleton/src/loadouts/contributor.ts:427`; the second
  sentence is WO-298's).
- The emitted allow list admits `node scripts/worktree.mjs publish *` and
  no `npm` form (`PUBLISH_HELPER_ALLOW_RULES`,
  `packages/compiler/src/harness.ts:1827-1831`; this checkout's
  `.claude/settings.json`, lines 11 to 13). The planner's root names its
  own publish in the `node` spelling and says that the other has no rule
  (`contributor.ts:475`).
- Of the fourteen generated role roots, the reviewer's two hold the `npm`
  spelling, once each, and no root holds the `node` spelling of this
  command (read on 2026-12-03).
- `scripts/resume.mjs` holds the `npm` spelling in three lines. One is
  printed as written: the line a passing final review of a launchpad order
  prints (line 2733). The other two are a target order's, its final-review
  briefing (line 1662) and the line its passing final review prints (line
  2732, reached only where the order names a repository, lines 2596 to
  2602). Both pass through `briefingCommands` (line 1536), which prints
  each `npm run <script> --` of a target order's text as the launchpad's
  own script under its absolute path (`launchpadInvocation`,
  `scripts/lib/target-worktrees.mjs:241`), because a target session works
  in the target worktree. What a target order's reviewer reads therefore
  holds no `npm` form, and the `npm` form in those two lines' source is
  what that function looks for.
- The route's stop for a branch that awaits its publish, which a drive and
  `resume status` both print, tells its reader to run the `npm` spelling
  in the launchpad checkout, for a launchpad branch and for a target
  branch (`publishStep`, `scripts/lib/drive-route.mjs:75-79`). It passes
  through no such function.
- For a target's publish the kit's own hook grants the `node` spelling
  alone, and its advisory tells a session that used another to use the
  node spelling (`packages/skeleton/src/harness-host.ts:3088`;
  `docs/product/07-execution-guide.md`, line 674; `docs/KIT.md`, line
  939). The route's stop for a target branch tells a session to use the
  other.
- Four expected strings hold the `npm` spelling in place:
  `scripts/test-drive.mjs:2023` and `:2025`, `scripts/test-resume.sh:564`
  and `scripts/test-worktree.sh:247`. So do `docs/PLAYBOOK.md:480` and
  `:725` and `docs/product/07-execution-guide.md:699`.
- On 2026-11-29, in WO-297's final review, the host denied the `npm` form
  twice and the `node` form then ran with no prompt (WO-297-D012). WO-291's
  final review published in the `node` form and cited that decision
  (`docs/final-reviews/WO-291/FINAL-001.md:94`). WO-298 installed the
  sentence on a declined publish with the spelling unchanged, and its
  final review recorded the conflict as planning's to settle
  (`docs/final-reviews/WO-298/FINAL-001.md:57`, finding F4).
- The follow-up asked to be settled before WO-298 was activated. It has
  stood with no disposition through that activation and the seven after
  it.
- Read together, the root's two sentences tell a reviewer, on a host that
  admits only the emitted rules, to make one attempt that is declined and
  then to hand the publish to the operator. How often an instance's
  reviewer has done so is unknown: no instance's record was read.

**Design (scope discipline):**

- **One spelling.** The reviewer's root names
  `node scripts/worktree.mjs publish <id> --title <reviewed-title> --body-file <contained-committed-PR.md>`
  and calls it the spelling the emitted allow rule admits, as the
  planner's root does of its own. The line a launchpad order's passing
  final review prints (`scripts/resume.mjs:2733`) and the route's stop
  print `node scripts/worktree.mjs publish` where they print
  `npm run worktree -- publish` today, with the words after it unchanged,
  and the three passages of the guides give it. The four expected strings
  follow.
- **A target order's two lines stay as they are written.** Their source
  keeps the `npm` form that `briefingCommands` reads, and a target order's
  reviewer is printed the launchpad's script under its absolute path, as
  today. Written into those lines, the `node` spelling would name a path
  under the target worktree, which holds no such script.
- **The sentence on a declined publish stays** as WO-298 fixed it. Once
  the root names the admitted spelling, a publish the host declines is one
  that the operator's own settings declined.
- **Not added:** a sentence on what a session does when the host denies an
  act the operator approved in advance, which the follow-up also asked
  for. After this order the kit's own text no longer produces that case
  for the publish. Reopen: the host again denies a session's publish of a
  reviewed branch.
- **Nothing else moves.** The allow list, the hook's grant and its
  advisory, the publish command's own usage lines and every other `npm`
  command the same lines print (`npm run worktree -- integrate`,
  `npm run resume --`) stay as they are.
- **What returns this order, and what is read again.** These are the rules of section 3, What ends an order, of `docs/product/14-how-work-runs.md`. The order carries them in its own text until the verifier's and the reviewer's instructions say the same (WO-319). A criterion is met when its named evidence holds at the tree's identity and no ground below applies. The order returns to repair on:
  - a scenario below or a required suite failing at that identity, reproduced alone where possible and under the recorded concurrency and limits where the failure depends on them;
  - a kept reproduction of an earlier blocking finding that still shows its violation;
  - on supported input, in what this order adds or alters, a counterexample to an invariant a criterion states, a wrong result accepted or a record lost or misfiled;
  - a regression against `main` on supported input;
  - a breach of the clean-room floor or of an authority or credential boundary.

  Supported input is what a kit writer produces or a documented command's contract admits, and a faithful fixture of either counts whoever typed it. A refusal that names its remedy returns nothing where the contract permits that refusal. A check that could not run neither passes nor returns, and counts as no failed judgment. Anything else is recorded as a follow-up with what reopens it.

  The first verification attacks the whole change. After a repair, the verifier reproduces the blockers, judges again what the repair reaches and widens its read where that reach is uncertain. The final review judges the integration, the release surfaces and what the verification named as unread. Every new code identity still gets the full product gate.

Rejected:

- _A second allow rule for the `npm` form._ It differs on what the rule
  trusts. The emitted rules each name one script after `node`, and a rule
  on an `npm` script admits whatever the package file maps that name to.
  The hook's grant for a target's publish would still take the `node`
  spelling alone.
- _Both spellings in the text, each with its rule._ It differs on what a
  reader has to hold: one command, or two and which host takes which.

**Execution plan (the executor follows these steps in order; observed at
`af7ecf073`, 2026-12-03):** A step's check is one case run under
`node scripts/harness.mjs bounded -- node --test --test-name-pattern`, or
for a shell suite the script itself under
`node scripts/harness.mjs bounded --`.

1. The controls, before any source changes. Write the cases of criteria 1
   and 2 and run each alone. Each row its control says fails at the base
   fails there, and rows 5 and 6 of criterion 1 and rows 5 to 8 of
   criterion 2 are each shown failing under their named fault. A row that
   does neither goes back to planning with its output, and the order
   stops.
2. `packages/skeleton/src/loadouts/contributor.ts`, the reviewer's rule.
   Check: the case of criterion 1, row 1.
3. `scripts/lib/drive-route.mjs`, `publishStep`, with the two expected
   strings of `scripts/test-drive.mjs` and the one of
   `scripts/test-worktree.sh`. Check: the case of criterion 2, row 1.
4. `scripts/resume.mjs`, line 2733 alone, with the expected string of
   `scripts/test-resume.sh`. Check: the suite's script, for row 4, and
   the case of criterion 2, row 5, which still holds.
5. `node scripts/harness.mjs emit`, `npm run sync`, `npm run meta`.
6. Write-backs, then the handoff sequence of §Discipline.

**Deliverables:** the reviewer's sentence; the printed commands; the
expected strings; the cases; the write-backs.

**Acceptance criteria (all required)**

1. The reviewer's root names a publish command that the emitted allow list
   admits. Supported input: the role roots and the settings that
   `node scripts/harness.mjs emit` writes. A rule's "shell pattern" is
   the text between its `Bash(` and the `*)` that ends it: for
   `Bash(node scripts/worktree.mjs publish *)` it is
   `node scripts/worktree.mjs publish` and one space. Command:
   `npm test -- --only harness-fixtures`, cases of
   `scripts/test-harness.mjs`.

   | Given | Then |
   | --- | --- |
   | the reviewer's generated root for Claude | it holds `node scripts/worktree.mjs publish <id> --title <reviewed-title> --body-file <contained-committed-PR.md>` |
   | the reviewer's generated root for Codex | it holds that command |
   | each of the fourteen generated role roots | it holds no `npm run worktree -- publish` |
   | the reviewer's command with `WO-999`, a title and a body path in its three places | it begins with the shell pattern of one rule in the emitted `permissions.allow` |
   | the planner's publish command with a title and a body path in its places | it begins with the shell pattern of one such rule |
   | the reviewer's generated root for Claude | it holds the sentence that begins `A publish that a stop or the host declines is not tried again` once |

   Control: rows 1 to 4 fail at the base (checked: `contributor.ts:427`
   holds the `npm` spelling, and the shell pattern of no rule of
   `PUBLISH_HELPER_ALLOW_RULES` begins it). Row 5 holds at the base by
   the same comparison (the emitted list holds
   `Bash(node scripts/refute-plan.mjs publish *)`, this checkout's
   `.claude/settings.json`, line 12) and fails under the fault that
   takes the planner's rule out of the emitted list. Row 6 holds at the
   base and fails under the fault that drops the sentence. The executor's
   first step plants each and records each row failing.

2. A publish command that the kit prints to be run in the launchpad
   checkout is in that spelling, and a target order's reviewer is printed
   what it is printed today. Supported input: fixture orders in the states
   the rows name, made by the kit's own lifecycle commands. "The absolute
   form" is the launchpad's `scripts/worktree.mjs` under its absolute
   path, as `launchpadInvocation` writes it. Commands:
   `npm test -- --only harness-fixtures` (rows 1 and 2, cases of
   `scripts/test-drive.mjs`), `npm test -- --only worktree` (row 3),
   `npm test -- --only resume` (row 4) and
   `npm test -- --only target-worktree` (rows 5 to 8).

   | Given | Then |
   | --- | --- |
   | the route of a fixture order whose launchpad branch has no record of a publish | its stop's text holds `node scripts/worktree.mjs publish WO-999 --title` |
   | the route of a fixture order whose target branch has no record of a publish | its stop's text holds `node scripts/worktree.mjs publish WO-999 --target-worktree --branch` |
   | `resume status` for the fixture order of `scripts/test-worktree.sh`, after its passing final review | the output holds `node scripts/worktree.mjs publish WO-099 --title` |
   | the passing final review of the fixture order of `scripts/test-resume.sh` | the line the command prints holds `node scripts/worktree.mjs publish WO-099 --title` |
   | the final-review briefing of a fixture order against a registered target, printed in its target worktree | it holds the absolute form followed by ` publish`, the order's id and ` --target-worktree` |
   | the same briefing | it holds no `node scripts/worktree.mjs publish` |
   | the line the passing final review of that order prints | it holds the absolute form followed by ` publish`, the order's id and ` --target-worktree` |
   | the same line | it holds no `node scripts/worktree.mjs publish` |

   Control: rows 1 to 4 fail at the base (checked:
   `scripts/lib/drive-route.mjs:78` and `scripts/resume.mjs:2733` hold the
   `npm` spelling; the expected strings hold it today at
   `scripts/test-drive.mjs:2023` and `:2025`,
   `scripts/test-worktree.sh:247` and `scripts/test-resume.sh:564`). Rows
   5 to 8 hold at the base (read: `briefingCommands`,
   `scripts/resume.mjs:1536-1548`) and fail under the fault that writes
   the `node` spelling into a target order's two lines, lines 1662 and
   2732, which that function then passes over. The executor's first step
   plants it and records each row failing. The behaviours that must still
   hold are the other commands those lines print and the hook's cases on a
   target's publish, which this order does not edit.

3. Write-backs land in the affected product documents and in
   `docs/evidence/WO-343/decisions.md`; the decisions index is refreshed.

4. `npm test`, `npm test -- --review` and `npm run test:docs` are green,
   and `git diff --check` is clean.

**Preflight:** `npm test -- --only harness-fixtures`,
`npm test -- --only launchpad-planning`,
`npm test -- --only harness-probe`, `npm test -- --only process-debt`,
`npm test -- --only harness-evidence`,
`npm test -- --only plan-refutation`,
`npm test -- --only runner-fixtures`,
`npm test -- --only authority-evidence`,
`npm test -- --only feedback-evidence`, `npm test -- --only resume`,
`npm test -- --only worktree`, `npm test -- --only target-worktree`.

**Evidence gate:** under `docs/evidence/WO-343/`: the decisions, with each
control's failing output; the handoff's complete run, review run and
document gate.

**Write-back duty:** `docs/PLAYBOOK.md`, the two passages that give the
reviewed branch's publish. `docs/product/07-execution-guide.md`, the
passage on the durable publication mechanism. The release's Read before
upgrading says that a reviewer is now told the admitted spelling, and that
an instance whose own settings admit the other form needs to change
nothing.

**Known issues and carry-ins:**

- That the host runs the `node` form with no prompt rests on the publishes this repository has recorded: WO-297's and WO-291's final reviews and the planning passes'. No case can show a host's permission decision. Reopen: a reviewer's publish in the `node` form is declined in a root whose settings are the emitted ones.
- An instance's own settings can still decline the publish. The root's next sentence then has the session hand the operator the command, as WO-298 decided.
- Codex takes its permissions from its own configuration, and what it does with this command is the host's. Copilot reuses the emitted settings.
- A target order's reviewer is printed the publish with the launchpad's absolute path and an environment prefix, and the emitted allow rules name the relative spelling of the launchpad checkout. The host's own permission therefore decides that command, today and after this order. Reopen: a recorded denial of a target order's printed publish.
- The reviewer's root names the launchpad's spelling. A target order's reviewer works in the target worktree and takes the command its briefing prints, as it does today.

**Non-goals:** the emitted allow list; the hook's grant and advisory for a
target's publish; the sentence on a declined publish; release close's own
publish; the publish command's usage lines; a general rule on acts the
host denies.

**Operator-review assumptions:** one spelling, the `node` one, for every
publish that the kit writes to be run in the launchpad checkout; a target
order's printed publish stays as it is; the sentence on a declined publish
stands as it is.
