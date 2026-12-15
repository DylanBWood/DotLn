# WO-318 FINAL-002: a planning dispatch keeps an accepted worker cap

- **Verdict:** pass
- **Subject:** tree `655a606bb4e0aaa585a1ea77469a203bd9a1333b`, code identity `be36b780fac7925afa587e98c1aba914ef3e35379ca1e9d8c61d7b749ee975cd`
- **Actor:** Claude Code 2.1.347, `claude-fable-5-2`, effort max as the session's `CLAUDE_EFFORT` readback selected it (selected, not effective)
- **Date:** 2026-12-14, dispatched at 23:30 UTC and completed after midnight UTC
- **Record:** [FINAL-002.json](FINAL-002.json), evidence in [final-002](../../evidence/WO-318/final-002/), decision [WO-318-D021](../../evidence/WO-318/decisions.md#wo-318-d021)

## The verdict in brief

The order passes. Both criteria are met at the code identity that
[VER-003](../../verifications/WO-318/VER-003.md) judged, and this review
changed no source or test byte.

FINAL-001 returned the order because a grant typed in a live Claude Code
session was refused. That reproduction now passes, and so do the two kept
reproductions of VER-001's regression.

VER-003 could not read a live planner session or the rows the host writes
for a queued message and for another session's message. I read them in
recorded sessions instead of fixtures. The repaired check confirms every
prompt the owner typed or queued in nine recorded sessions, 61 of them in
live planner sessions, and it confirms no task notification.

That read found one thing to board, F1 below. The owner check does not look
at the mark the host puts on a queued message to say who sent it. Two other
checks keep another session's message from becoming a grant on the rows the
host writes, so it is a follow-up and no ground to return the order.

Integration took in nothing, because `main` has not moved. The release
surfaces are current by their checks, and `v1.15.0` is free.

One limit remains, and the release notes state it. No planner session has
run under the new hooks, so the owner has not yet typed a grant end to end
on a live host. The first planning pass that needs more workers will be that
test. If the command refuses there, the configured cap stays, the refusal
names its remedy, and
[D018](../../evidence/WO-318/decisions.md#wo-318-d018) says what reopens the
design.

## What the verification named as unread

| VER-003 named | What I did |
| --- | --- |
| A live Claude Code planner session | Ran none. Replayed the candidate's check on the prompts that live planner sessions' hooks journaled, and observed the other links of the live chain in this session. Both are below |
| The rows the host writes when it delivers a message queued during a turn | Read and replayed. Both delivery forms are confirmed at the hooks' own extents |
| The rows for a message another session sends | Read. They carry a mark the owner check does not look at: F1 |
| The rows for a message a remote client sends | Unread. The recorded sessions hold no row with an origin kind other than human, task notification and peer, so I cannot tell such a row apart if one is there |
| Live Codex and Copilot planner sessions | Unread. The repair does not change their paths |
| The request bundles of the repair's reviews | Unread |
| The bytes of the generated surfaces | Judged by their checks. I also compared the runtime the installed hooks load with the current build: see [Release surfaces](#release-surfaces) |

### The repaired check on recorded sessions

[replay-delivery.mjs](../../evidence/WO-318/final-002/replay-delivery.mjs)
reads a checkout's session journals and the transcripts of the same
sessions. For every prompt a hook journaled with a transcript extent, it
finds the submission in the transcript at or after that extent and asks the
candidate's `planningPromptDelivery` about it, with the journaled extent,
file identity and route. It prints counts, journal fields and row marks. It
compares message text in memory and prints none of it.

| | Main checkout | This worktree |
| --- | --- | --- |
| Sessions with such prompts | 4, from 2026-12-03 to 2026-12-14 | 5, on 2026-12-14 |
| Hooks that journaled the extents | That checkout's own, which do not hold this order | The candidate's |
| Host versions of the delivery rows | 2.1.335, 2.1.337, 2.1.346 | 2.1.346, 2.1.347 |
| Prompts the owner typed or queued | 62, of which 61 in planner sessions | 5, in verifier and reviewer sessions |
| Journaled by the hook as | All unattributed, by `host-route-unavailable` | All unattributed, by `host-route-unavailable` |
| Confirmed by the check | 62 of 62 | 5 of 5 |
| Task notifications | 40, of which 9 journaled unattributed | 18 |
| Refused by the check | 40 of 40 | 18 of 18 |
| Extents off a record boundary | 0 | 0 |

The 62 prompts of the main checkout were delivered in three forms, and the
check confirms each form:

- 7 typed rows, with prompt source `typed`;
- 44 user rows with prompt source `queued`, for a message delivered at the
  end of a turn;
- 11 queued commands in prompt mode, for a message delivered during a turn.

Every one of those rows carries the origin kind `human`.

This is the evidence FINAL-001 lacked a fixture for. It also shows how far
the first design was from the host: the hooks attributed none of these 67
prompts to the owner, so a grant could never have been recorded from one.

### The other links of the live chain

The replay supplies the check's input from the journal. In a live planner
session the candidate's hook must also write a locator file and the command
must find it. I observed each link in this reviewer session, on Claude Code
2.1.347:

- The installed hooks import the pinned runtime
  `.runtime/harness/1e6b57c8d7212f5c`. Its `harness-host.js`,
  `subagent-budget.js` and `observed-facts.js` are byte-identical to the
  current build of the source.
- The scratch directory the hook made for this session lies under the
  `TMPDIR` that the Bash tool reads, so a command finds what the hook wrote.
- `CLAUDE_CODE_SESSION_ID` in the Bash tool hashes to this session's key, so
  a command knows which session it runs in.
- FINAL-001's reproduction runs the installed hook and the command together
  on a fixture, and it passes.

No planner session ran under these hooks. A planner session opens a planning
branch from clean `main` in the main checkout, which this dispatch does not
authorize, and a grant must be the owner's own message.

### Refusals I looked for and did not count as findings

A row that submits other text between the hook and the delivery ends the
search when the message was not queued. A compaction summary written in that
gap would do it. The command then refuses, and
[the kit guide](../../KIT.md#a-planning-pass-that-needs-more-workers) names
the remedy: the owner types the grant again. Product 14 section 3 returns
nothing for a refusal that names its remedy. None of the 67 recorded prompts
met this case.

## F1: the owner check reads no origin on a queued command

**Follow-up. Class: escape.**

[census-delivery-rows.mjs](../../evidence/WO-318/final-002/census-delivery-rows.mjs)
counts the rows that carry a submission in the main checkout's 15
transcripts, from 2026-11-14 to 2026-12-14, written by Claude Code 2.1.325 to
2.1.346.

| Sender | Rows the host writes | Marks |
| --- | --- | --- |
| The owner, typed | 30 user rows | Prompt source `typed`, origin kind `human` |
| The owner, queued | 61 user rows and 145 queued commands | Prompt source `queued`, or command mode `prompt`; origin kind `human` |
| A task notification | 60 user rows and 121 queued commands | Prompt source `system`, or command mode `task-notification` |
| Another session | 52 queued commands | Command mode `prompt`, origin kind `peer`, text inside the host's agent-message envelope |

None of the 473 enqueue rows names a command mode.

`planningOwnerRow` in `packages/skeleton/src/harness-host.ts` excludes a row
by marks on the row itself, among them its prompt source and `row.origin`,
and it admits a queued command only in prompt mode. A queued command keeps
its origin in `attachment.origin`, which the function does not read. So the
check gives the same answer for the owner's queued command and for another
session's.
[probe-owner-mark.mjs](../../evidence/WO-318/final-002/probe-owner-mark.mjs)
shows it on rows of the live shape: O1, the owner's, is confirmed; O2, a
peer's with the same words, is confirmed too; O3, a task notification, is
refused.

It cannot become a grant on the rows the host writes, for two reasons I
checked:

- The host wraps every message from another session in its agent-message
  envelope: all 52 deliveries and all 82 of their enqueue rows. The prompt
  hook attributes that envelope to the host. `grantMessage` asks the delivery
  check only about a prompt the hook left unattributed. In the replay the
  hooks journaled all 18 such messages with attribution `host`, so the check
  is asked about none. Asked alone, it would confirm 15 of them.
- The grant must also pass `grantsWorkers`, whose first sentence has to be
  the grant or its scope. The envelope's text is neither, on one line or on
  several.

So no acceptance can be recorded from another session's message, and
criterion 2's rows hold. What is missing is the third guard standing on its
own. The follow-up is to read `attachment.origin` and admit a row that
carries an origin only when its kind is `human`
([WO-318-D021](../../evidence/WO-318/decisions.md#wo-318-d021)).

It is an escape by the rule's wording. The owner check is the repair's, it
was in the subject VER-003 judged, and VER-003's
[decision](../../evidence/WO-318/decisions.md#wo-318-d020) set aside
requiring the owner's marks because no supported input showed a row of
another sender that passes. VER-003 did name these rows as unread, and
product 14 gives that read to the final review, so the route worked as
designed. It is not from integration, and it adds no scope.

## Criterion judgments

### Criterion 1: met

The named evidence holds at this code identity and no ground applies.

- VER-003 ran all 28 `WO-318 planning cap` cases alone at `be36b780…`, and
  its V3-1 and V3-4 took a grant through the installed native hook: launch
  21 refused at cap 20, launches 21 to 23 admitted after the grant, launch 24
  refused, and re-entry carried the count and the ceiling. The complete
  review row passed at the same identity. The identity has not changed, so I
  did not run the cases again.
- I read the cap fold and both adapters. The native hook and the helper's
  own launch reach one function, `dispatchSubagentBudget`, and one counter,
  keyed by the session that opened the pass.
- The counter's other readers keep the session's own key.
  `subagentSpawnerUses` and the driven-session reads serve a drive, which
  runs an order's phases.
- The live session reads its budget through the same fold: this reviewer
  session reported 0 of 20 uses with the remainder unknown.

### Criterion 2: met

- FINAL-001's kept reproduction, alone under the bounded wrapper: exit 0, one
  `DispatchBoundAccepted`, cap 23, and the hook's observation unchanged.
- The replay above: on the rows a live host wrote, the acceptance's evidence
  of its owner is found for every typed and queued prompt and for no
  notification.
- VER-003's cases and plants cover the seven rows: recorded once, budget
  digest unchanged, another dispatch at 20, ended after publication, cutoff
  and cancellation, and a worker's return with the same text and hash
  recording nothing.
- F1 does not reach a row of the criterion: no acceptance is recorded from
  another session's message.

## Integration

- **This review's integration.** `npm run worktree -- integrate WO-318` took
  in nothing. After a fetch, `origin/main` and this branch's base are both
  `75aaa41fb`. The worktree's status held 57 lines before and after.
- **Carried-forward claims.** None rests on an earlier base.
  [D009](../../evidence/WO-318/decisions.md#wo-318-d009) stands as FINAL-001
  completed it, and VER-003 judged an integrated tree.
- **Version.** `origin` holds `v1.14.0` at `cc3c6fe41` and no later tag.
  `npm run release -- prepare` kept `v1.15.0`.
- **The starter's receipt.** The worktree inherited the starter sibling's
  refresh to `v1.14.0`, which `main` does not hold yet: one receipt, the
  siblings index and the tag observations. It is published as its own commit,
  as [D003](../../evidence/WO-318/decisions.md#wo-318-d003) kept it.

## Release surfaces

I read the whole change against `75aaa41fb` as the verification left it: 52
tracked files, 2,561 lines added and 476 removed, and the order's untracked
records. This review's register and index writes add 60 lines to those
files.

**Standing documents.** Each changed standing document replaces the text it
changes, and none adds a dated account under a standing heading.

| Document | What changed | Judgment |
| --- | --- | --- |
| [Kit guide](../../KIT.md#a-planning-pass-that-needs-more-workers) | A new section on a pass that needs more workers, a re-entry sentence in the first-pass steps and four sentences on how worker uses are counted | Passes. I checked the delivery paragraph against the code sentence by sentence. Its sentence on a queued message with no command mode is dense, and the paragraph after it says what to do |
| [Product 07](../../product/07-execution-guide.md#operator-opened-planning-pass) | The planning-pass precondition, rewritten with re-entry, the grant and the delivery rules, and one command entry | Passes. It says a direct prompt needs its own user delivery. The code would also take a queued command there. In the recorded sessions all 331 queued commands follow an enqueue row of the same message, so that case does not arise |
| [Product 14 section 5](../../product/14-how-work-runs.md#5-how-a-pass-ends-and-how-the-process-changes) | The paragraph on a pass whose owner set the budget | Passes. Its second sentence folds two facts into one: the host attributes the message to the owner, and the kit records the acceptance against the original dispatch |
| Planner skill, both copies | One sentence on re-entry and the grant command | Passes |
| `README.md`, `docs/OPERATOR.md` | The version line | Passes |

**Generated surfaces.** They are current by their checks, listed under
[Checks](#checks). The expected console outputs changed in the feedback
policy hash and the feedback edition's path, which
[D005](../../evidence/WO-318/decisions.md#wo-318-d005) names with the
package versions.

**The publication.** [PR.md](PR.md) and
[RELEASE-NOTES.md](RELEASE-NOTES.md) are beside this report. The branch goes
out as three commits: the change, the starter's receipt and the order's
records.

**The order's estimate.** The cost line named 85 to 105 production lines. The
kit's sources gain 874 lines and lose 138, and the suites gain 1,096. The
planning receipt's cost row for the order holds no metrics. The PR text and
the release notes state the difference.

## Earlier findings and the register

- **FINAL-001 F1.** Its kept reproduction passes. The register row of
  [D017](../../evidence/WO-318/decisions.md#wo-318-d017) is settled.
- **VER-001 F1.** Both kept reproductions pass: after `resume: status` and
  after `resume: release close`, `plan start` opens the branch and the
  session keeps its role.
- **VER-002 F1** ([D016](../../evidence/WO-318/decisions.md#wo-318-d016)),
  the remedy two planning refusals name on a branch with no dispatch, and
  **VER-003 F1** ([D020](../../evidence/WO-318/decisions.md#wo-318-d020)), the
  missing case for where the delivery scan starts. Both stand as their
  verifications recorded them. I repaired neither. Each is a source or test
  edit that makes a new code identity, owes a complete run of about
  1 h 11 min and would put code its reviewer wrote into the release
  unverified. Neither breaks a criterion or a behavior `main` had. Their
  register rows are now open for the next planning pass.
- **Adjacent work.** Both entries, 0001 and 0002, are completed.
- **The planning receipt.** It judged the order aligned, with one known
  issue: neither criterion names its suite. Its condition did not occur. All
  three verifications located the cases.
- **The register.** `npm run plan -- followups --touching` listed 33 pending
  rows. I disposed four and the new row:

  | Row | Disposition |
  | --- | --- |
  | WO-300-D014, four points on the review recorder | Deferred again. Its condition occurred, because this order edited `scripts/lib/review-worker.mjs`, and none of the four points changed |
  | WO-318-D017, repair F1 | Settled by the repair |
  | WO-318-D016, the unbound pass's remedy | Open |
  | WO-318-D020, the scan-start case | Open |
  | WO-318-D021, the owner mark | Open |

  The other 29 rows only matched a path. One needed a second look.
  WO-234-D028 was written for the next order to touch
  `scripts/lib/dispatch-bound.mjs`, which this order does. The pass of
  2026-12-13 replaced that condition with an observed read error that names
  no file, and this order met none, so I left the row.

## Checks

| Check | Result |
| --- | --- |
| `npm run worktree -- integrate WO-318` | Took in nothing |
| FINAL-001 F1 reproduction, alone, bounded | Exit 0, one acceptance, cap 23 |
| VER-001 F1 reproductions, each alone, bounded | Both exit 0 |
| `probe-owner-mark.mjs` O1, O2 and O3, each alone, bounded | 3 passed |
| `node scripts/harness.mjs check`, bounded | Exit 0, 37 generated surfaces |
| `npm run sync` | All 18 artifacts current, and the worktree unchanged by it |
| `npm run publication:check` | Pass |
| `npm run release -- check-surfaces --local` | Pass, 57 lines |
| `npm run release -- prepare` | `v1.15.0` remains current; it wrote the meter block and the meter snapshot |
| `npm run format:check`, then `npm run format` | Pass; the formatter changed nothing |
| `git diff --check` | Pass |
| The complete review row | Passing at `be36b780…`, recorded 2026-12-14 at 21:29 UTC, 46 required suites, consumed and not rerun |

`npm run test:docs` runs after this report and its record are written. Its
row is the evidence for the documents.

## Process cost

- **Tokens.** The source is `claude-transcript-message-usage` at dispatch
  scope. Entry was 106,859 total tokens at 23:30 UTC and the handoff reading
  33,001,127 at 00:11 UTC, before the document gate and the completion, which
  add to it.
- **Time.** At 00:11 UTC the dispatch had used 0 h 40 min of 8 h 0 min and
  none of its three complete runs.
- **Workers.** I launched none.
- **Tradeoffs.** Consuming the complete review row at an unchanged identity
  saved a run of 1 h 11 min. Reading recorded sessions cost a few minutes of
  scripts and put the check on 67 real prompts, where a fixture would have
  repeated what the verification already had. Leaving the three follow-ups
  boarded costs a later order. Repairing them here would have cost a complete
  run and risked the activation's third failed judgment on a run that failed
  for another cause.

## Disclosures

- The order recommends high effort for the reviewer. This session ran at the
  operator's selected max, recorded as supplied.
- I read the main checkout's session journals and transcripts, and this
  worktree's, by script. The scripts compare message text in memory and
  print counts, journal fields, row marks and host versions. I read and
  printed no message text. The replay wrote its locator files under a
  private temporary directory and nothing into a real session's scratch.
- The usage, standing and worker readbacks come from the harness this order
  changes. My session runs as a reviewer, which the planning fold does not
  reach.
- `npm run release -- check-surfaces --local` runs each package's publish
  refusal check as a dry run. I ran no publish command.
- `node scripts/terms.mjs branch`, run after this report was written,
  screened 127 changed files and listed no line in either mode, so I read
  zero lines in context.

## Unread

- A grant typed by the owner in a live planner session under the new hooks.
- The rows the host writes for a message a remote client sends.
- Live Codex and Copilot planner sessions.
- The request bundles of the repair's combined review and recut rounds, and
  the round reports of both executions.
- The bytes of the generated surfaces beyond the three runtime modules
  compared above.
- The evidence editions `authority`, `artifact-identity`, `verification/001`
  and `feedback-001`. They are current by `npm run sync`.
- The 28 planning cap cases were not run again at this identity.

The outcome matched the review's goal. Three traps could have changed it.
Passing on fixtures alone is what FINAL-001 caught, so I put the repaired
check on the rows live sessions wrote before judging criterion 2. Returning
the order on a ground product 14 does not admit would have spent the
activation's last judgment on a guard that two others cover, so I tested F1
against each ground and boarded it with its reproduction. Editing source to
close the follow-ups would have discarded the passing complete run, so I
left the code as verified and wrote documents and evidence only.
