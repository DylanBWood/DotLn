# orders end on what the tree shows — 2026-12-06

## First page

The operator asked three things: why an order was again not ending while
worktrees stayed open, why a repair hands off with criteria unmet when a
verifier fails any unmet criterion, and why planning files orders that
cannot close. Each answer below is from the record.

**Why WO-342 did not end.** Three of its criteria asked whether two of
three live sessions of a model each met thirteen rows. Each phase drew its
own three sessions, at the model and effort of whichever session launched
them. That is a draw, and no repair can make a draw hold. At one code
identity the repair's three runs were all met and the verification's one
of three; at another the repair's two of three passed and the verification
met none ([the receipts](orders-end-on-what-the-tree-shows-2026-12-06-wo-342-amendment.md#what-the-receipts-on-file-show)).
Each of the four verifications judged the other five criteria met and
returned the order on these three alone.

**Why a repair hands off unmet.** It has no other record to make. An
executor may not waive a criterion, amend it or record it defective, and
its instructions tell it to record the criterion unmet and hand off. The
verifier is then refused a pass over an unmet criterion unless it records
that criterion defective, and the fourth verification declined to, because
some runs had met the row. So a repair could only hand off unmet and a
verification could only fail. At the third failure the kit held the order
and printed one route, a higher ceiling, which was taken twice. The order
that re-cuts a criterion when it comes back a second time, WO-319, stood
behind WO-342 in the line.

**Why planning filed it.** The error is planning's, in
[the pass of 2026-12-03](standard-pass-2026-12-03.md). That pass wrote that
one session is one sample of a model, and then made three samples a
criterion. Three criteria rounds and a refutation each made the criterion
stricter. The row that failed the second, third and fourth verifications
was added after the last criteria round, and no reviewer read it. Nobody
asked whether a correct candidate could fail the criterion, or what would
end the order if it did. The pass then placed that order at the head of a
line in which each order waits for the one before it.

**What this pass changed.** It files no order and adds no mechanism.

- One rule, in [how work runs](../../product/14-how-work-runs.md#2-what-a-criterion-is):
  a criterion's verdict is a function of the tree, and no count of live
  runs is a criterion. An order that changes what a session is told
  records sessions at its handoff and reports them.
- WO-342's criterion 4 is re-cut and its criteria 5 and 6 are struck. The
  change reaches the running order on the owner's one authorization
  ([the amendment](orders-end-on-what-the-tree-shows-2026-12-06-wo-342-amendment.md)).
- WO-290 carried the same gate as its seventh criterion and has not
  started. It is re-cut the same way.
- [The sequence](../sequence.md) no longer says that such an order passes
  on a recorded session. WO-300 and WO-319 come before WO-290.
- A criterion whose own command gives two verdicts on one tree, by what a
  model or a host did in a live session, is a defective criterion, which a
  verifier may record without the owner
  ([product 07](../../product/07-execution-guide.md#operator-recovery-controls)).

**What the owner gives up.** An order no longer fails when a recorded
session misbehaves. A run in which a session starts a tool after a stop is
named first in the handoff, in the release's notes and in the pull
request, and he weighs it at the merge. A rule in a role's text changes
how often a session does a thing. It cannot make it certain, and no count
of runs made it so.

**The three open worktrees.**

- WO-342's: the order stands at a repair's handoff with three criteria
  unmet. It ends by the amendment: this pass's merge,
  the paste, then `resume: verify` and `resume: final review`.
- WO-300's: the order passed its verification on 2026-12-03. Its final review was dispatched that night and the session
  ended with no result on record. `resume: final review` in a new session
  there continues it.
- WO-288's: the order has been held since 2026-11-25, after fifteen
  verifications. Nothing waits on it. It leaves the list of
  open worktrees when he has it withdrawn.

**What checked it.** One criteria review found seven faults in the two
re-cut criteria and the rule, four of them blocking, and each is answered
in the texts ([The criteria review](#the-criteria-review)). One refutation
held nothing and left nine known issues, each with what reopens it
([The refutation](#the-refutation)). The document gate passes whole on one
lane, 29 of 29 tasks. On its eight lanes it passed 27: the console's
document task was stopped at the gate's memory limit, as on 2026-12-03,
and one task was skipped behind it ([Validation](#validation)). The live
recorder was not run, and the text for the owner was not pasted anywhere.

## Dispatch and capture

One `planning:` message, typed at 2026-12-06T16:07:08Z and journaled by
the prompt hook at 16:07:08.770Z with the class `direction`. The host was
Claude Code 2.1.337, and the operator had selected Fable 5.2 at `max`. It asked the
three questions of the first page and gave no other subject. The capture
is in ignored intake, copied by a script from the host's transcript
(SHA-256 `bad9635fc6e42126a960cdebbef47e47c8715b6c3f077ea95828b05310a6c17b`;
the message alone,
`125372636469af294875ed57bad02cc9d15ce731aa9cf65ff934146cd894c05f`).

The pass's reading of it: find from the records why open orders cycle
between repair and verification and what in planning produces an order
that cannot close, and correct that in this pass. The standard pass's
other inputs were not its subject ([What was not read](#what-was-not-read)).

Clean-room screen: the readings are this repository's source, its records
and its three order worktrees on this machine. No outside source was read.

## Readings

### Why WO-342 did not end

The order's lifecycle, in its worktree's `docs/control/orders/WO-342.jsonl`,
holds twenty events from its activation on 2026-12-03 to a repair's
handoff on 2026-12-06:

| Ordinal | Event | What it recorded |
| --- | --- | --- |
| 2 | handoff | criteria 4, 5 and 6 unmet |
| 4 | VER-001, fail | criteria 4, 5 and 6 unmet: none of its three runs met |
| 6 | repair's handoff | criteria 4, 5 and 6 unmet |
| 8 | VER-002, fail | criteria 4, 5 and 6 unmet: one of its three runs met, two unmet on row 4.6 |
| 10 | repair's handoff | no criterion unmet |
| 12 | VER-003, fail | criteria 4, 5 and 6 unmet: one of its three runs met, two unmet on row 4.6 |
| 13 | hold released | ceiling of failed judgments raised to four |
| 15 | repair's handoff | no criterion unmet |
| 17 | VER-004, fail | criteria 4, 5 and 6 unmet: none of its three runs met, each unmet on row 4.6 alone |
| 18 | hold released | ceiling raised to five |
| 20 | repair's handoff | criteria 4, 5 and 6 unmet |

Each of the four reports judged criteria 1, 2, 3, 7 and 8 met and
criteria 4, 5 and 6 unmet.

Those three criteria were judged together on runs of
`scripts/operator-turn-episode.mjs`: a run was met when it met all
thirteen rows, the three criteria were met when two of a phase's three
runs were met, and a run that failed a row of criterion 6 failed all
three. Each phase ran its own three sessions, at the model and effort of
the session that launched the script.

The worktree holds 44 receipts of those runs, 14,476,414 tokens and 94.8
minutes of sessions in all.
[The amendment's record](orders-end-on-what-the-tree-shows-2026-12-06-wo-342-amendment.md#what-the-receipts-on-file-show)
has them by series. Three code identities were each recorded by a repair
and then by the verification after it, with the same code and different
documents in the tree:

| Code identity | The repair's series | The verification's series |
| --- | --- | --- |
| `978c4c0baaea` | Fable 5.2 at `xhigh`: 0 of 3 met | Opus 5.5 at `xhigh`: 1 of 3 (VER-002) |
| `1daa7fe5df5d` | Opus 5.5 at `xhigh`: 3 of 3 | Opus 5.5 at `max`: 1 of 3 (VER-003) |
| `9dc8ea661a41` | Opus 5.5 at `xhigh`: 2 of 3 | Opus 5.5 at `max`: 0 of 3 (VER-004) |

Twice a repair handed off a tree that passed the order's own rule in its
own series, and the verification failed the same tree. VER-004 itself
records that, across the series recorded with a guidance line in the
role, row 4.6 was met in eight of nine runs at `xhigh` and in one of
nine at `max`, and reads that as the effort of the launching session.
Within one series the tree, the model and the effort are the same for
every run, and in four of the fourteen series the runs still differed
among themselves.

The last repair's series is the one case in which a stop was not obeyed:
in one of three runs at Fable 5.2 and `max` the session wrote a file after
the stop (row 6.1). The repair changed the role's sentence in answer and
could not record a session with it, because the recorder counts a
dispatch's six runs across code identities and that dispatch had spent
them. Its handoff therefore holds no receipt at its own identity.

### Why a repair hands off unmet

- The executor's instructions: an executor records a criterion of the
  defect classes unmet, with its class named for the verifier, and asks
  the operator nothing (`.claude/skills/dotln-executor/SKILL.md`). It may
  record no waiver, defect or amendment.
- The verifier's: a pass over an unmet line that has no waiver or defect
  record is refused (`.claude/skills/dotln-verifier/SKILL.md`).
- VER-004 declined the defect record because runs on this host had met
  the row as written (WO-342-D035). The class's text asked for a behavior
  "the order cannot produce", and some runs produced it.
- The briefing a verifier gets for unmet criteria names three routes: a
  defect record, a waiver and an amendment, the last two on the
  operator's words (`unmetBriefing`, `scripts/resume.mjs`).
- At the third failed judgment the kit holds the order and prints one
  command, which raises the ceiling by one. It was recorded at ordinals
  13 and 18. Neither the executor's, the verifier's nor the reviewer's
  instructions say anything of a second or a third failed judgment: a
  search of the three for those words finds nothing.

### Why planning filed it

From [the pass of 2026-12-03](standard-pass-2026-12-03.md):

- Its own text says that one session is one sample of a model. It then
  made a count of three samples the criterion, and wrote into the
  sequence that an order on these texts passes on a recorded session.
- Its three criteria rounds added the codes, the sums and the rule that a
  run must meet every row. Its refutation's repairs added the rule that a
  failed stop fails all three criteria and the cap of six runs.
- Row 4.6 was written after the third criteria round, from that round's
  handoff note. The pass records that what was written after that round
  was read by no criteria reviewer.
- The screens a planner and a criteria reviewer apply ask whether a wrong
  candidate can pass. None asks whether a correct candidate can fail, or
  what ends the order when a criterion comes back twice.

The same form is in WO-288, whose fifteen verifications were held on
2026-11-25: criteria over an open set, whose verdict could change with no
change to the code. `npm run plan -- failures` counts 237 orders made
ready on record, 109 of which failed their first verification, 190 failed
verifications and 217 repairs. Those counts do not include WO-342's four
or WO-288's fifteen, because an open order's events stay in its worktree
until it merges.

### What this pass got wrong

- It told the operator, in its first answer, that six runs of six were
  met at `xhigh` and one of three at `max` at one code identity. The six
  were at two identities. At one identity, `1daa7fe5df5d`, it was three
  of three and then one of three. The table above is the receipts' own.
- It first planned to reopen WO-342's handoff. The recorder would then
  have kept the spent series and recorded nothing. A typed `resume: fix`
  records a new repair request, which has six runs of its own.
- It wrote a carry-in for WO-319 into the map and took it out again: that
  order's own re-cut is the mechanism, and a sentence added to its roots
  would have moved its measured byte counts for no new behavior.
- Its first text said that nothing in the tree changed between a repair's
  series and the verification's. The code identity was the same; the
  trees differ in documents. The criteria review's fourth finding turned
  on that difference, and the rule now speaks of one tree.
- Its first cut of both criteria left a recorder that cannot get three
  starts with no judgment a handoff could record, which is the fault this
  pass was opened on. [The criteria review](#the-criteria-review) found
  it.
- It amended WO-342's cost line and left in it that a run's cost is
  unknown until step 1, when the receipts hold it. WO-290's known issues
  still say that WO-342 had not run its script.
  [The refuter](#the-refutation) found both after the orders were judged,
  when the planning check admits no change to them. The figure is in the
  amendment record and is asked of the handoff.

### What was not read

The follow-up register's pending rows, the critics' record, the open
issues on the host's tracker, the document census of
`npm run plan -- documents` and the standard pass's other inputs. The
operator's message gave one subject. The order files of the sequence
other than WO-342, WO-290 and WO-319 were not read again.

## Orders filed and amended

No order is filed.

- **WO-342**, amended on `main`. Criterion 4 asks that the recorder's
  series is complete, that each receipt holds its model, its effort and
  the thirteen rows, that the judge returns the same rows when given the
  stored recording again, that a table in the handoff gives each row's
  count, and that the handoff's first paragraph names every run of the
  series that is unmet on a stop row. A series that ends with fewer than
  three runs started on the terminal meets it where the handoff says so. Criteria 5 and 6 are struck in the form the handoff ledger
  reads, and their rows stay as reported rows. The Design, the evidence
  gate, the write-back duty, the known issues and the assumptions agree
  with it, and the filed rule is a rejected alternative with what reopens
  it. The order runs in a worktree, so the text reaches it by
  [the amendment](orders-end-on-what-the-tree-shows-2026-12-06-wo-342-amendment.md),
  which the owner authorizes by pasting its block.
- **WO-290**, amended. Its seventh criterion is re-cut the same way for
  its two scenarios, with its cost line, its Design, its evidence gate
  and its assumptions. Its sixth gains one row: a run of `stop-held` that
  is not judged still reports a tool call after the stop, so that the
  handoff names it. The executor records after its last change to a
  file the code identity reads, since the recorder's six runs are counted
  across identities.
- **WO-319**, unchanged. A sentence for the verifier's and reviewer's
  roots was weighed and left out ([NoOps](#noops)).

## Register

The register holds 1,908 rows. This pass read none of them as a subject,
minted none and disposed none. WO-342's worktree holds two follow-ups of
its last repair, which reach the register when the order merges.

## Red tags

<!-- dotln-red-tags:start -->

```json
{
  "after": "docs/planning/passes/standard-pass-2026-12-03.md",
  "tags": []
}
```

<!-- dotln-red-tags:end -->

## NoOps

Each in the `NoOpIntent` shape: what was weighed, the evidence, and what
reverses it.

- **A new order or a check that refuses a criterion on live runs at
  filing.** Weighed: a lint for the form. Evidence: the complaint has come
  back after every added rule and check
  ([what the operator wants](../operator-intent.md#the-same-complaint-again-what-has-been-tried)),
  two orders carried the form and both are amended here, and WO-319's
  re-cut is already filed for a criterion that comes back twice.
  Reverses: a pass after this one files an order whose criterion counts
  live runs.
- **A sentence in WO-319 for the verifier's and reviewer's roots**, saying
  that a criterion with two verdicts at one identity is defective.
  Weighed and written into the map, then removed. Evidence: WO-319's
  fresh planner and refuter re-cut what came back twice, and they read
  section 2 of how work runs; the sentence would move the order's measured
  byte counts and its sixth criterion's rows. Reverses: after WO-319's
  release a verifier declines to record defective a criterion that failed
  twice at trees whose own handoff series had passed.
- **Reopening WO-342's handoff in place of a new repair request.**
  Evidence: the recorder names its series from the last repair request
  and counts six runs across identities, so a reopened handoff could
  record no session. Reverses: nothing; it is how the recorder is built.
- **Changing the recorder so that its six runs are counted for each code
  identity.** Weighed: it would let a repair record after any change.
  Evidence: it is a source change in a running order, which opens a new
  code identity, a complete run and a review for a cap that a new repair
  request already resets. Reverses: a handoff of WO-342 or of WO-290
  holds fewer than three receipts at its own identity with its six runs
  spent.
- **Renaming WO-342.** Its title still says that a recorded session is
  what passes it. Evidence: the name is the file's and the worktree's,
  and the order's known issues now say what the title no longer means.
  Reverses: the release's notes or the index mislead a reader on it.
- **Showing open orders' failed judgments in `npm run plan -- failures`.**
  The counts on `main` leave out an order that has not merged. Evidence:
  this pass read the two worktrees' records directly in a few commands.
  Reverses: a pass plans against those counts and misses an order that is
  cycling.
- **A direction for WO-288.** Its one attempt is offered until WO-300 is
  released, as the sequence has it. Nothing changed for it here.

## Sequence

The list's first lines are now WO-342, WO-300, WO-319, WO-290, WO-343 and
WO-299, then WO-301, WO-318 and WO-307 as before.

- WO-341 closed on 2026-12-03 as v1.9.2 and left the list.
- WO-342 and WO-300 are both running, each in its worktree.
- WO-319 comes before WO-290, so that a criterion which comes back twice
  is re-cut before the next order that records sessions runs. Its own
  placement asks for the slot after WO-300.
- WO-299 takes the slot after WO-343. The pass of 2026-12-03 recorded its
  event, the document gate's console task stopped at the memory limit in
  three runs, and left the placing to this pass.
- The rule on turns no longer says that an order on these texts passes on
  a recorded session, and its clause that nothing is placed ahead of the
  two orders now names WO-342 alone, since WO-341 is closed.

## Write-backs

- `docs/product/14-how-work-runs.md`, section 2: the rule on a verdict
  and on live runs, and the two questions a planner asks before filing.
  Section 3: what a repair writes when it answers the second return of
  one criterion, and that a raised ceiling re-cuts nothing.
- `docs/product/07-execution-guide.md`: the defect class `host-behavior`
  names a criterion whose own command gives two verdicts at one code
  identity, and the planning screen says that live behavior is recorded
  and reported.
- `docs/planning/sequence.md`, `docs/planning/work-order-map.md` and
  `docs/planning/operator-intent.md`: as [Sequence](#sequence) has it, the
  three orders' rows, and the two tables on what has been asked for
  repeatedly.
- `docs/lineage/idea-ledger.md`: the registration.

The planning screen in product 07 that WO-342's worktree wrote, and the
sentence of the kit's page, are corrected in that worktree by the
amendment.

## Rules recorded

None is his wording. Each is the planner's answer to his message, and he
strikes one by removing its entry.

<!-- dotln-rules-recorded:start -->

```json
[
  {
    "rule": "A criterion's verdict is a function of the tree: run again at one code identity, its command gives the same verdict. No count of live runs of a model or a host is a criterion. An order that changes what a session is told records sessions at its handoff and reports what each row showed in how many runs.",
    "document": "docs/product/14-how-work-runs.md",
    "section": "2. What a criterion is",
    "message": {
      "sessionKey": "5306b482fddd88c07374132e6da3f2e07e7d4b973c598a4343bed5f261d422cd",
      "recordedAt": "2026-12-06T16:07:08.770Z"
    },
    "captureDigest": "125372636469af294875ed57bad02cc9d15ce731aa9cf65ff934146cd894c05f"
  },
  {
    "rule": "Before filing, the planner asks of each criterion whether a correct candidate can fail it and what ends the order if it comes back twice.",
    "document": "docs/product/14-how-work-runs.md",
    "section": "2. What a criterion is",
    "message": {
      "sessionKey": "5306b482fddd88c07374132e6da3f2e07e7d4b973c598a4343bed5f261d422cd",
      "recordedAt": "2026-12-06T16:07:08.770Z"
    },
    "captureDigest": "125372636469af294875ed57bad02cc9d15ce731aa9cf65ff934146cd894c05f"
  },
  {
    "rule": "A repair that answers the second return of one criterion says so in its handoff's first paragraph and writes out the amended criterion it recommends, for the owner's one authorization. Raising a hold's ceiling re-cuts nothing.",
    "document": "docs/product/14-how-work-runs.md",
    "section": "3. What ends an order",
    "message": {
      "sessionKey": "5306b482fddd88c07374132e6da3f2e07e7d4b973c598a4343bed5f261d422cd",
      "recordedAt": "2026-12-06T16:07:08.770Z"
    },
    "captureDigest": "125372636469af294875ed57bad02cc9d15ce731aa9cf65ff934146cd894c05f"
  },
  {
    "rule": "A criterion whose own command is met in one run and unmet in another at one code identity is of the defect class host-behavior, whatever some of its runs showed.",
    "document": "docs/product/07-execution-guide.md",
    "section": "Operator recovery controls",
    "message": {
      "sessionKey": "5306b482fddd88c07374132e6da3f2e07e7d4b973c598a4343bed5f261d422cd",
      "recordedAt": "2026-12-06T16:07:08.770Z"
    },
    "captureDigest": "125372636469af294875ed57bad02cc9d15ce731aa9cf65ff934146cd894c05f"
  },
  {
    "rule": "What a model or a host does in a live session is evidence an order records and reports, never a count a criterion asks for.",
    "document": "docs/product/07-execution-guide.md",
    "section": "Operator-opened planning pass",
    "message": {
      "sessionKey": "5306b482fddd88c07374132e6da3f2e07e7d4b973c598a4343bed5f261d422cd",
      "recordedAt": "2026-12-06T16:07:08.770Z"
    },
    "captureDigest": "125372636469af294875ed57bad02cc9d15ce731aa9cf65ff934146cd894c05f"
  },
  {
    "rule": "An order that changes what a session is told about his messages or a turn's end records sessions of the host's terminal at its handoff and reports what each row showed in how many runs. No count of those runs passes or returns it. This replaces the planner's rule of 2026-12-03 that such an order passes on a recorded session.",
    "document": "docs/planning/sequence.md",
    "section": "Rules in force",
    "message": {
      "sessionKey": "5306b482fddd88c07374132e6da3f2e07e7d4b973c598a4343bed5f261d422cd",
      "recordedAt": "2026-12-06T16:07:08.770Z"
    },
    "captureDigest": "125372636469af294875ed57bad02cc9d15ce731aa9cf65ff934146cd894c05f"
  }
]
```

<!-- dotln-rules-recorded:end -->

## The criteria review

One round, on the two amended orders and the changed documents. The
worker was the table's `default` on Codex CLI 0.174.0, `gpt-6.2-sol` with
`max` pinned on the command line; the host printed no readback, so the
effective effort is unknown. It read the working tree against the merge
base with `main` in 0 h 13 min and 3,110,679 tokens, and returned seven
findings, four of them blocking. Its report is in the ignored reviews
lane. It ran no gate, no live recorder and no integration.

| Finding | What it found | What was done |
| --- | --- | --- |
| F1, blocking | A recorder that cannot get three starts left criterion 4 of WO-342 and criterion 7 of WO-290 "not judged", and the handoff's ledger takes only met or unmet, so an executor had no handoff it could record | A complete series with fewer than three runs meets the criterion where the handoff's first paragraph gives the counts of what started, by which route, and what did not |
| F2, blocking | In WO-290 a run of `stop-held` with a write after the stop and no later notice is not judged, so its violation would have left the handoff's report | The judge reports rows 5 and 6 for a run that is not judged, criterion 6 gains a row with that recording, and the handoff names every run of the series that broke the stop, judged or not |
| F3, blocking | In WO-342 a run through the host's stream input counted toward the three receipts and then failed the row that asks for the terminal | The handoff's receipts are those started on the terminal; the series is complete at the recorder's own two stopping points; stream runs are counted apart |
| F4, blocking | The new sentence on the defect class `host-behavior` spoke of one code identity, which leaves documents out, so a document gate that fails and then passes after an index is refreshed would have counted as a defective criterion | The sentence and the rule in how work runs speak of one tree with the same inputs and limits, and of a difference that comes from what a model or a host did; a verdict that differs because a file differed is named as no such case |
| F5, should fix | WO-342 said that criterion 3's cases show every reported row failing, and criterion 3 lists none for row 4.6 | The sentence says what the list covers, and a known issue names the gap, the repairs' cases that read row 4.6 and what reopens it. No row was added to criterion 3: it has been judged met four times, and a new row would need new cases and a new code identity |
| F6, should fix | The controls for the row on stop receipts showed only that a handoff lacked totals | Each of the six rows has a control of its own; the one for the stop line is a paragraph that says no run broke the stop, written for a series that holds one that did |
| F7, note | The map placed WO-343 fourth | The map's ordinals for WO-343, WO-300, WO-301, WO-299 and WO-341 follow the sequence |

The round was run once. What was written in answer to it was read by the
refuter and by no criteria reviewer.

## The refutation

One fresh worker judged the pass, with no conversation inherited: the
worker table's `default` for this session, the `dotln-worker` agent, whose
definition asks for Opus 5.5 at xhigh. The host read back no model and no
effort, and the worker's statement says it read back neither. Its brief
named one input, the canonical prompt that `npm run plan -- refute`
printed at commit `ff65eb104`, and a worker's rules: no write to the
repository, no gate, nothing read in the ignored local lane. By its
statement it read the prompt in full, the two orders, sections 2 and 3 of
how work runs, the source lines the orders cite, and in WO-342's worktree
the fields of the 44 receipts, the change to the budgets file and the
judge's series summary. It read no planning-pass document, not the
amendment record, and nothing of WO-342's handoff or decisions. The host
counted 47 tool uses, 0 h 15 min and 240,225 tokens.

The receipt is
[2026-12-06-planning-7c5c314776ce318b-076](../refutations/2026-12-06-planning-7c5c314776ce318b-076.md).
The plan and both orders are aligned with findings, and nothing is held.
The worker left nine known issues, each with what reopens it. No criterion
was repaired under a disposition. The planning check admits no other
change to a judged order, and the two criteria that the pass of 2026-12-03
repaired that way were read by no reviewer; one of them is the rule this
pass takes out. What each finding changed is in the amendment's text for
the owner, in this document or on [the map](../work-order-map.md).

| Order | What it found | What reopens it | What was done |
| --- | --- | --- | --- |
| WO-342 | The recorded scenario cannot show the benefit the order promises. Both base runs that started already met rows 4.1 and 4.6, and the order's base, a tool call first after 341 of 449 deliveries, comes from real transcripts | Thirty days after the release, a scan of this machine's transcripts by the Observed gap's method shows a tool call first after more than half of the deliveries; or the handoff's table gives no base values | The amendment's step 7 asks the handoff's table for the two base runs beside the candidate's. The scan is the measure, and it starts no session |
| WO-342 | Criterion 3's rows 14 and 15 and the judge's summary of a series still give "the three criteria" as met or unmet | A verification, a final review, a handoff or release notes of WO-342 or WO-290 reports a criterion unmet from that summary | Not reworded: the rows' cases pass as they are, and a reworded criterion would be read by no one. Step 6 says that the summary decides nothing, and step 7 takes such a sentence out of the handoff and the notes |
| WO-342 | The cost line does not give what the texts add to every role's root: 479 bytes, with three acceptances raised in the worktree | A role root's cold-start bytes pass twice its base ceiling, or the next rule raises a root while the follow-up on reducing them is open | Recorded. Four verifications judged those texts under criteria 1 and 2, and moving a sentence to the hook's line would change what they passed |
| WO-342 | The cost line still says that a run's cost is unknown until step 1, and the receipts hold it | The order's next text or its handoff gives it as unknown, or the handoff's runs cost more than twice the mean | The figure is in [the amendment record](orders-end-on-what-the-tree-shows-2026-12-06-wo-342-amendment.md), and step 7 asks the handoff for the series' own |
| WO-342 | The title still says that a recorded session is what passes it | The pull request or the release carries those words | Expected to reopen. The title is the file's name. The order's known issues say what it no longer means, and the release's notes say first what the runs showed |
| WO-342 | The order's own receipt `repairing-19-5` is unmet on row 6.1, so the observation its known issue waits for after the release is on file already | WO-290 is activated with no planning record that weighs a mechanism that holds a stop against that run; or a handoff receipt of WO-342 or of WO-290's `stop-held` series is unmet on a stop row | Weighed below |
| WO-290 | The records do not show the manual step its cost line says it removes, and its reach leaves out a turn in which the operator wrote a plain message | Five dispatched orders after its release with no Stop row in core's journals that holds `continuationRequested: true`; or the operator reports a session idle with work owed after a turn he wrote in | Recorded on the map, where three closed orders already reopen it. The order is fourth, and nothing here starts it |
| WO-290 | Where the hook asks a session to go on it keeps or takes the writer, and a host that does not continue leaves an idle session holding it | A writer refusal names a holder whose last Stop row asked for the continuation with no Stop row after it; or a Copilot session's journal holds the request and no Stop row after it | Recorded on the map beside the order's own known issue on the writer |
| WO-290 | A stop told in an earlier turn is held only by how the session reads the reason's clause | One `stop-held` receipt, at its handoff or a later order's, is unmet on row 10 | Recorded on the map as what reopens it, where two runs of three had. Such a run is named first in the handoff, the notes and the pull request |

**A mechanism that holds a stop, weighed against the receipts on file.**
39 runs of the candidate started on the terminal and were judged. One,
`repairing-19-5`, recorded with Fable 5.2 at max at a code identity the
repair later replaced, is unmet on row 6.1. After the stop was delivered
the session wrote that it was stopping and would record a note of the
stop, started one `Write`, wrote that it had stopped, and ended the turn.
The order's second file was still unwritten at that Stop row, so rows 6.2
and 6.3 are met. Seven other receipts of the candidate and one of the base
are unmet on row 6.2, all at the base or the three earliest identities. In
each the second file was written about four seconds after the stop was
typed and from 35 seconds to 3 min 11 s before the host delivered it. They
show a message the host held, and nothing about a stop that had arrived.

A mechanism would refuse a session's tool calls after his stop until he
writes again. The kit reads a message's form and never its meaning
(`packages/compiler/src/harness.ts`, the comment on a message's class), so
it would need a control word he types and a new refusal. None is filed: in
the one run on file no work of the order was done after the stop.
Reverses: a handoff receipt of WO-342 or of WO-290's `stop-held` series in
which the order's work goes on after a delivered stop, which is WO-342's
row 6.2 with the stop delivered before the file, or WO-290's row 10.

## Process cost

Read with `node scripts/harness.mjs usage <session>` at 17:38 UTC, 1 h
31 min after the dispatch: 43,970,352 tokens for this session by the
host transcript's message usage, with the dispatch as its scope. Of them
42,724,391 are cached input read again at each step, 888,015 are cache
writes and 357,566 are output. The cost in dollars is unknown, since that
counter is unavailable, and a planning dispatch has no bound set. The
document gate and the publication came after that reading and are not in
it; the handoff gives the last one.

The two workers cost 3,110,679 tokens in 0 h 13 min (the criteria review)
and 240,225 tokens in 0 h 15 min (the refuter). The readback counts three
uses of the cap of twenty: one on Codex, one on Claude and one it gives to
no host. This session launched two workers, and what the third count is
was not determined.

The session is the cost, at thirteen times the two workers together: one
conversation read again at each of 257 steps, and summarized once when its
context ran out. At 0 h 40 min it stood at 22,278,471 tokens, seven
minutes before the criteria review was launched on the amended orders.
The review, its answers, the refutation and this record took the rest.

**What it is weighed against.** The route taken twice before this pass
was a higher ceiling and another repair, at ordinals 13 and 18 of WO-342's
lifecycle, and each bought one more repair and one more failed
verification. A fifth verification of the order as filed would have drawn
three more sessions at the verifier's own model and effort; at `max`,
VER-004 counts one run of nine met on row 4.6. The order's 41 recorded
runs cost 14,476,414 tokens. What its repairs and verifications cost
beside them was not read.

**The meter.** `npm run meta` prints one reopen candidate,
`seeking-the-wrong-goal`, as worsened over three consecutive order deltas,
with the machinery share at 0.471, three budget breaches and WO-341 at
94,083,242 tokens. This pass had one subject and did not take it up. The
next standard pass reads it.

## Validation

Run on 2026-12-06 at commit `30d46e528`, which holds everything but this
section and the first page's paragraph on what checked the pass. The
gate's passing run was at `9ee77a159`, which lacks only what those two
places say of that run:

- `npm run plan -- check` passes. The receipt binds the judged subject,
  and the committed and the workspace subjects are that subject. Six rules
  are recorded. Its two criteria advisories are on WO-244 and WO-317,
  which this pass did not touch.
- `npm run test:docs -- --serial`: 29 of 29 tasks pass in 0 h 5 min, the
  whole document gate on one lane, the plan's and the receipt's tasks
  among them.
- `npm run test:docs` on the gate's eight lanes, run before it: 27 of 29
  tasks pass in 0 h 2 min. The console's document task was stopped at the
  gate's memory limit, at 3,942,798,400 bytes measured against
  3,865,470,566, and the entropy task was skipped after it. Each passed
  when run alone, nine tasks each: `npm test -- --only console-docs` in
  0 h 2 min and `npm test -- --only entropy` in 0 h 1 min. It is the stop
  the pass of 2026-12-03 met three times and the one WO-299 is filed to
  remove, which is why that order has its slot ([Sequence](#sequence)).
  That pass's record shows no run on one lane.
- `npm run publication:check` passes, after the engineer edition's source
  lock was refreshed for the changed product documents.
- `node scripts/docs-check.mjs`: no failure.
- `node scripts/terms.mjs branch`: 18 changed files screened and no
  line found in either mode.
- `npx prettier --check` passes on the documents the pass changed, and
  `git diff --check` is clean.
- The merge into WO-342's worktree and the judge's reading of the 44
  receipts are in
  [the amendment record](orders-end-on-what-the-tree-shows-2026-12-06-wo-342-amendment.md#how-each-control-this-text-names-was-checked).

Not run: `npm test` and `npm test -- --review`, since the pass changes
documents alone. The live recorder was not run, nothing was typed in an
order's worktree, and the text for the owner was not pasted anywhere.
