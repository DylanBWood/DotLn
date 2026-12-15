# WO-353 — A publish is one command the kit finishes, and an altered one runs as the kit wrote it (version assigned at activation)

**Model:** any capable model. State the model and effort actually run
(07-execution-guide.md §Model-specific notes).
**Effort:** executor xhigh; verifier xhigh; reviewer high.
**Track:** delivery
**Review ladder:** paired
**Release classification:** minor. The publish commands gain a form with
no arguments, the kit's texts name that form, and Claude's hook answers an
altered publish with the kit's own spelling. The flagged forms still run.
The classification is assigned at activation under the standing opt-out
default.
**Judged base:** `b90d6a3e8`.
**Cost:** Adds one function that says what an order publishes next and one
answer in the hook; the estimate is 180 to 240 production lines in
`scripts/lib/publish-command.mjs` (new), `scripts/worktree.mjs`,
`scripts/refute-plan.mjs`, `scripts/launchpad.mjs`, `scripts/resume.mjs`,
`scripts/lib/drive-route.mjs` and `packages/skeleton/src/harness-host.ts`,
with their cases. It removes the blanks for a title, a body path or a
branch from fourteen places that print or state a publish, their five
spellings, the near-miss advisory for a publish, and the sentence that
told a reviewer to end its turn.
**Nomination provenance:** The operator's dispatch of 2026-12-15 and its
later messages (ignored capture SHA-256
`ccd117c875809982887e0c4bd0d8a89480aecd4abe54c20ed9df94bfc491ba4c`): an
instance's session wrote a publish its own way, was denied and went idle,
although an earlier order was to have settled publishing, and a command
should be what a function returns. The instance's own report is in its
`FOR-CORE.md`, 2026-12-14. WO-343 named the event that reopens its
subject, and that event is on record.
**Depends on:** none.
**Recommended placement:** next after WO-344, since an instance's order
stopped on this for 24 minutes on 2026-12-14.
**Architecture:** [The execution guide](../product/07-execution-guide.md),
where it says how a reviewed branch, a target, a draft, a planning pass
and an update are published.

**Objective:** A session that is to publish runs one short command that the
kit printed whole. If it adds a pipe or a redirect, the host runs the kit's
command and the publish happens. No session stops because of how it typed
a publish.

**Observed gap (dated 2026-12-15 at `main` `b90d6a3e8`, v1.15.0):**

- **The kit prints publish commands with blanks** for a title, a body path
  and a branch, although the body stands at one fixed path and its first
  line is the title: after a passing final review
  (`scripts/resume.mjs:2949-2950`), at a drive's stop
  (`scripts/lib/drive-route.mjs:75-79`) and in the reviewer's and the
  planner's texts (`packages/skeleton/src/loadouts/contributor.ts:444` and
  `:492`).
- **Sessions add to the command.** In the Claude journals on this machine
  the publish helpers ran 56 times. 30 of those runs, 54 in 100, had
  something added: a redirect, a pipe to `tail` or `cut`, a variable, or
  another command after it. All 26 bare runs were admitted
  ([the count](../planning/passes/archive/every-document-says-what-it-holds-2026-12-15/README.md)).
- **An added pipe loses the rule that allows the command.** Claude Code
  requires every part of a pipe to be allowed
  (<https://code.claude.com/docs/en/permissions>). On 2026-12-14 at
  01:30:14Z the verifier of the instance's WO-048 added `2>&1 | tail -20` to
  the draft publish, and the host's automatic review denied it. The bare
  command ran at 01:57:35Z and opened the pull request.
- **The hook sees the alteration and only comments on it.** It finds the
  publish inside the pipe, journals `near-miss` and says to run the plain
  spelling, with no decision
  (`packages/skeleton/src/harness-host.ts:2885-2948`). That advice arrives
  with the host's denial.
- **For a target the kit gives two spellings.** Its guide and a drive's stop
  have the relative path (`docs/KIT.md:869`, `scripts/lib/drive-route.mjs:75-79`).
  The completion command prints `DOTLN_LAUNCHPAD=…` before an absolute one
  (`scripts/resume.mjs:1598-1610`), which the kit's own hook reads as a near
  miss. All 15 target publishes on this machine since 2026-11-15 ran the first.
- **The kit then tells the session to stop.** The reviewer's text says a
  publish that the host declines is not tried again in any form, and to
  end the turn (`packages/skeleton/src/loadouts/contributor.ts:444`,
  written by WO-298 and kept by WO-343). The instance's session ended its
  turn and waited 24 minutes for a message.
- **The operator's follow-up asked for this.** WO-297-D012 of 2026-11-29,
  marked critical, asked for one spelling, for a rule on a denied act that
  was approved in advance, and for WO-298 to be reconciled with it. WO-343
  did the first part.

**Design (scope discipline):**

- **One function returns the command.** `publishCommand(root, subject)`
  reads the control record and the publication log, and answers what is
  published next and the finished command for it.

  | What is published | The finished command | Title and body | Branch |
  | --- | --- | --- | --- |
  | an order's reviewed branch, or its records | `node scripts/worktree.mjs publish WO-NNN` | the order's `PR.md` beside the final review | the order's own |
  | a target order's draft, at `verified` | the same | `draft-body.md` in the order's evidence | the recorded one, or the derived one |
  | a target order's reviewed change | the same, run before the records | `TARGET-PR.md` beside the final review | the recorded one, or the derived one |
  | a planning or ideation pass | `node scripts/refute-plan.mjs publish` | `docs/control/local/plan/pr-body.md` | the pass's own |
  | an update | `node scripts/launchpad.mjs update --publish` | `docs/control/local/plan/update-body.md` | the update's own |

  The title is the body's level-one heading, which the body must already
  open with. A derived branch is the kind the title's gitmoji stands for
  and the order file's name without its number, for example
  `feat/scene-lives-of-their-own`.
- **A target order's command follows the session's directory.** In the
  launchpad, where all 15 on record ran, it is the relative path that the
  emitted rule admits. In the target's checkout it names the launchpad's script
  by its absolute path, with nothing before it: the script finds its launchpad
  by its own place (`scripts/lib/config.mjs:1512-1525`). There the host
  decides, since the hook admits a target's publish from the launchpad root
  alone (`packages/skeleton/src/harness-host.ts:3701-3706`).
- **Every text of the kit that names a publish takes it from there.** A
  refusal ends with the command that answers it, its `--confirm-terms` digest
  filled in.
- **What is next comes from the record.** For a target order in phase
  `closed` the command publishes the target while its reviewed commit is
  unpublished, and the records after that. When nothing is due, it says
  what is already published and exits 0.
- **Claude's hook returns the kit's command.** Where a Bash call is one
  publish or release-close helper with only a redirect, a pipe out of it, a
  `cd` to where the shell stands, or a later `echo`, `cat`, `head`, `tail` or
  `cut`, it answers `allow` with `updatedInput`: the bare command, and every
  other field unchanged. Its `additionalContext` names what it dropped. The host
  applies its own deny and ask rules (<https://code.claude.com/docs/en/hooks>).
- **It does this only where the bare command would run today.** A target's
  publish and a release close pass the checks their admissions make now. For
  the three publishes the emitted rules admit, the hook checks that the order
  is the dispatched one and its final review passed, or that the branch is
  the pass's or the update's own.
- **A call that also does other work is left as it is**, such as a commit
  before the publish. The hook prints the bare command as its advice. A
  flagged form, which filed orders spell, loses only what was added.
- **The sentence that ends the turn goes.** The reviewer's and the
  planner's texts say instead, once, from one shared record: "Run the
  publish command the kit printed, with nothing added. If the host
  declines that command, say so in the host's words, give the operator the
  command, and go on with every step that does not need it."
  Codex has no tool-call hook: there the finished command and this sentence
  are the mechanism.
- **Alternatives not taken.**
  - _An allow rule for the piped spelling._ It differs on what a rule
    opens: a rule wide enough for any pipe admits whatever follows the
    pipe. Reopen: the host offers a rule on one command of a pipe.
  - _The lifecycle command publishes by itself when the pass is
    recorded._ It differs on who sees the push: the host's review would
    then judge a completion command that also pushes. Reopen: a finished
    command is again left unrun at the end of a passing final review.
  - _The hook refuses an altered publish and names the bare one._ It
    differs on cost: one more turn each time, and it is a new stop. Reopen:
    the host stops applying `updatedInput`.
- **Trial.** The baseline is 30 altered of 56, one denied, and one turn that
  ended on it and waited 24 minutes. The fifth release after this one runs
  the same count. Reversal: remove the hook's answer; the finished command
  stands without it.
- The grounds for returning this order and the scope of re-verification
  are in [How work runs §3](../product/14-how-work-runs.md#3-what-ends-an-order).

**Execution plan:**

1. Record the activation-base commit in the first decision, and criterion 4's
   payload from a live Claude Code session. Before any source changes, run
   criterion 1's rows 1 and 2, criterion 3's rows 1 to 3, and rows 1 and 2 of
   criteria 4 and 6 and keep the outputs. If a control fails to show its named
   failure, record it, end the dispatch without a handoff and return the order
   for amendment.
2. `scripts/lib/publish-command.mjs`: the table above as data, the reader
   of what is next, the title from the heading and the derived branch.
   Check: a case per row of the table.
3. `scripts/worktree.mjs:1455-1502` and `:1726-1870`: accept the form with
   no arguments and take the rest from the module. Keep the flagged forms.
   Check: criterion 1.
4. `scripts/refute-plan.mjs:394-418` and `scripts/launchpad.mjs:3655-3695`:
   the same for the pass and the update. Check: criterion 2.
5. `scripts/resume.mjs:2945-2951` and `scripts/lib/drive-route.mjs:75-79`:
   print what the module returns. Check: criterion 3.
6. `packages/skeleton/src/harness-host.ts:3052-3086`: read a target's publish
   with no flags, its kind from the record. `:2885-2948` and `:8817-8840`:
   return the bare command for an altered publish the hook admits. Check:
   criterion 4, then criterion 5.
7. `packages/skeleton/src/loadouts/contributor.ts:444` and `:492`: the
   finished command and the shared sentence; then `npm run sync`. Replace
   WO-298's and WO-343's cases for the old sentence. Check: criterion 6.
8. Write back to product 07, the kit guide and the playbook.
9. In a disposable starter with a recording `gh`, have one live Claude
   session publish with a pipe added. Report what the host did with the
   command the hook returned, and whether the turn went on. Run the Evidence
   gate.

**Acceptance criteria (all required)**

1. `node scripts/worktree.mjs publish WO-NNN`, with nothing after the
   order, publishes what the record says is next. Supported input: the
   suites' fixture orders with a local remote and a recording `gh`.
   Commands: `npm test -- --only worktree` (row 1) and
   `npm test -- --only target-worktree` (rows 2 to 5).

   | Given (one input) | Then (one observable) |
   | --- | --- |
   | a launchpad order whose final review passed and whose `PR.md` opens with `# :bug: A drive starts off main` | the recorded `gh pr create` holds the title `:bug: A drive starts off main` |
   | a target order at `verified` whose `draft-body.md` opens with `# :sparkles: Add courses` and whose order file is `WO-999-scene-courses.md` | the pushed branch is `feat/scene-courses` |
   | the same order in phase `closed`, with the draft recorded on `feat/older-name` | the pushed branch is `feat/older-name` |
   | a target order in phase `closed` whose reviewed target commit is published | the pushed branch is the order's launchpad branch |
   | a target publish whose body holds one review word | its last line is `node scripts/worktree.mjs publish WO-999 --confirm-terms sha256:` and the digest |

   Control: rows 1 and 2 fail at the base, which prints its usage
   (`scripts/worktree.mjs:1493-1502`). Rows 3 and 4 fail under the planted
   fault that derives the branch and the subject without the publication
   log. Row 5 fails under the fault that prints the digest alone.

2. A planning pass and an update publish with no arguments. Supported
   input: a fixture planning branch and a fixture update branch, each with
   its body at its fixed path. Commands:
   `npm test -- --only plan-refutation` (rows 1 and 2) and
   `npm test -- --only launchpad` (row 3).

   | Given (one input) | Then (one observable) |
   | --- | --- |
   | `node scripts/refute-plan.mjs publish` on the planning branch | the recorded `gh pr create` holds the body's heading as its title |
   | the same with no file at the fixed path | the refusal names `docs/control/local/plan/pr-body.md` |
   | `node scripts/launchpad.mjs update --publish` on the update branch | the recorded `gh pr create` holds the body's heading as its title |

   Control: the three rows fail at the base, which prints its usage
   (`scripts/refute-plan.mjs:395-397`, `scripts/launchpad.mjs:3684-3685`).

3. The kit's printed next step holds the finished command. Supported
   input: fixture orders at the named point. Commands:
   `npm test -- --only resume` (rows 1 to 3),
   `npm test -- --only target-worktree` (rows 4 and 5) and
   `npm test -- --only harness-fixtures` (row 6).

   | Given (one input) | Then (one observable) |
   | --- | --- |
   | `final-review-result pass` for a launchpad order WO-999 | one line of its output is `node scripts/worktree.mjs publish WO-999` |
   | the same for a target order, run in its launchpad | one line of its output is `node scripts/worktree.mjs publish WO-999` |
   | the same for a target order, run in the target's checkout | one line of its output is `node`, the fixture launchpad's absolute `scripts/worktree.mjs` and `publish WO-999` |
   | that line, run in the target's checkout against the recording `gh` | the pushed branch is the target's |
   | the last line of that publish where it is refused over one review word, run there too | the pushed branch is the target's |
   | a drive's `awaiting-publish` stop for WO-999 | one line of it is `node scripts/worktree.mjs publish WO-999` |

   Control: rows 1, 2, 3 and 6 fail at the base
   (`scripts/resume.mjs:2949-2950`, `scripts/lib/drive-route.mjs:75-79`).
   Row 4 fails under the planted fault that prints the relative path, and row
   5 under the one that prints it in the refusal.

4. Claude's hook returns the kit's command for an altered publish or
   release close. Supported input:
   `scripts/fixtures/hook-input/altered-publish.json` (new), the PreToolUse
   payload Claude Code sent for a publish with a pipe added, recorded in step
   1 with its paths and identifiers replaced. Each row changes its command or
   its `timeout`, in a fixture where the bare command is legal. Command:
   `npm test -- --only harness-fixtures`.

   | Given (one input) | Then (one observable) |
   | --- | --- |
   | the launchpad order's publish with `2>&1 \| tail -20` added | `updatedInput.command` is the bare command |
   | the target draft's flagged publish with `2>&1 \| tail -20` added | `updatedInput.command` is the flagged command without the addition |
   | a target order's publish with no flags and the same addition, after its final review | `updatedInput.command` is the bare command |
   | the planning pass's publish with `2>&1 \| tail -20` added | `updatedInput.command` is the bare command |
   | the release close with `\| cat` added | `updatedInput.command` is the bare command |
   | the first call with a `timeout` of 300000 | `updatedInput.timeout` is 300000 |
   | the launchpad order's publish with `> out.txt 2>&1; echo "exit $?"` added | `updatedInput.command` is the bare command |
   | the same | `additionalContext` holds `out.txt` |
   | `cd` to the launchpad root, then the launchpad order's publish, in a shell that stands there | `updatedInput.command` is the bare command |

   Control: the rows fail at the base, whose answer holds no `updatedInput`
   and names only the kind of syntax
   (`packages/skeleton/src/harness-host.ts:2944-2947`).

5. The hook returns no command that would not have run, and drops no
   other work. Supported input: as in criterion 4, changed as each row
   says. Command: `npm test -- --only harness-fixtures`.

   | Given (one input) | Then (one observable) |
   | --- | --- |
   | `git commit -m x && ` before the publish | the answer holds no `updatedInput` |
   | `&& git push` after the publish | the answer holds no `updatedInput` |
   | the altered publish of an order whose final review failed | the answer holds no `updatedInput` |
   | the altered publish of another order than the one dispatched | the answer holds no `updatedInput` |
   | a variable assigned before the publish | the answer holds no `updatedInput` |
   | `cd` to another directory, then the publish | the answer holds no `updatedInput` |
   | `cd` to the launchpad root, then the publish, in a shell that stands in the target's checkout | the answer holds no `updatedInput` |
   | the altered publish after a typed correction | the answer holds no `updatedInput` |

   Control: the rows hold at the base. Row 2 fails under the planted fault
   that drops any later command, and the others under the one that returns the
   bare command before the admission's checks.

6. No role text tells a session to end its turn over a declined publish,
   and each names the finished command. Supported input: the fourteen
   emitted role roots. Command: `npm test -- --only harness-fixtures`.

   | Given (one input) | Then (one observable) |
   | --- | --- |
   | the reviewer's root on each host | it holds no `then end the turn` |
   | the reviewer's root on each host | it holds `node scripts/worktree.mjs publish <id>` followed by the closing backquote |
   | the planner's root on each host | it holds `node scripts/refute-plan.mjs publish` followed by the closing backquote |
   | the reviewer's and the planner's roots on each host | each holds the shared sentence on a declined publish once |

   Control: the four rows fail at the base
   (`packages/skeleton/src/loadouts/contributor.ts:444`, `:492`).

7. Write-backs land in the affected product documents and in
   `docs/evidence/WO-353/decisions.md`; the decisions index is refreshed.

8. `npm test`, `npm test -- --review` and `npm run test:docs` are green,
   and `git diff --check` is clean.

**Preflight:** `npm test -- --only harness-fixtures`,
`npm test -- --only worktree`, `npm test -- --only target-worktree`,
`npm test -- --only resume`, `npm test -- --only launchpad`,
`npm test -- --only plan-refutation`, `npm test -- --only process-debt`,
`npm test -- --only launchpad-planning`, `npm test -- --only harness-probe`,
`npm test -- --only runner-fixtures`.

**Evidence gate:** under `docs/evidence/WO-353/`: the decisions, with each
control's failing output; the recorded host session of step 9; the
handoff's complete run and document gate.

**Write-back duty:** `docs/product/07-execution-guide.md` where it spells a
publish (lines 676, 709, 2341 and 3791) and where it describes the near
miss; `docs/KIT.md` sections _Publish a target order_, _Which forms of the
command run_, _Publish the pass_ and the update's publish;
`docs/OPERATOR.md` and `docs/PLAYBOOK.md`, which spell the flagged forms.
The release's Read before upgrading says that the finished command exists,
where each body stands, and that an instance must re-emit its harness to
get the hook's answer.

**Known issues and carry-ins:** An instance that sets
`autoMode.classifyAllShell` has its allow rules judged again by the host;
whether the hook's `allow` settles the returned command there is unknown,
and no case can show it. The release asks the owner to say what happened.
In auto mode the host can still decline a call that a hook changed, for
example when a hook changed an earlier call of the same answer
(<https://code.claude.com/docs/en/hooks>, read 2026-12-15). The bare
command, sent again, then meets the emitted rule.
The host shows a command that a hook returned to no other PreToolUse hook
(WO-276-D074), so the kit's hook judges the bare command before it returns
it, and a hook of the owner's own sees only the command as it was asked.
Answers the instance's entry of 2026-12-14 for its WO-048, and closes
WO-048-D017, WO-048-D018 and WO-297-D012's second part. Takes the register
rows of WO-343-D008 (two texts) and WO-343-D009 (one builder).

**Operator-review assumptions:** A published title is the body's heading.
In core's last nineteen order pull requests fourteen titles were the
heading, and five said the same at another length. Reopen: the operator
wants a title that differs from its page's heading.

**Non-goals:** What a publish checks before it pushes; the release close's
printed command, which is already whole; the completion commands, which are
[WO-358](WO-358-a-completion-command-takes-its-actor-and-its-verdict-from-the-record.md)'s;
the text of the bodies, which is
[WO-354](WO-354-a-pull-request-and-its-release-notes-are-rendered-from-what-the-reviewer-recorded.md)'s;
electing `continue-unfinished-turn` for an instance; the publication of a
pass's documents into a target (`plan target-publish`), which no session in
this machine's transcripts has run.
