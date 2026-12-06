# The amendment of WO-342

A record of [the planning pass of 2026-12-06](orders-end-on-what-the-tree-shows-2026-12-06.md).
The pass wrote the amended text into
[the order](../../work-orders/WO-342-a-session-answers-the-operators-messages-first-and-once-and-a-recorded-session-is-what-passes-it.md)
on `main`, where its criteria review and its refutation read it. The order
runs in its own worktree, and a change to a running order's criterion needs
the owner's one authorization
([how work runs](../../product/14-how-work-runs.md#3-what-ends-an-order)).
This record holds the text that gives it.

**What it changes.** Criterion 4 no longer asks how the recorded sessions
went. It asks that the recorder's series is complete, that the judge returns
the same rows when it is given each stored recording again, and that the
handoff reports them: a table of the thirteen rows, and first of all every
run in which a stop was not obeyed. Where fewer than three runs start on
the terminal, the handoff says so, and that meets the criterion. Criteria 5
and 6 are struck. The thirteen rows stay, as rows the receipts report.

**What the owner gives up.** The order no longer fails when a recorded
session misbehaves. A run in which the session starts a tool after a stop is
named on the handoff's first lines, in the release's notes and first in the
pull request's body, and he weighs it when he merges.

**How he gives it.** He merges this pass's pull request. Then he pastes the
block below into a new session in WO-342's worktree.
A `resume: verify` typed there before the paste judges the order as filed.
Its handoff records those three criteria unmet, and a verifier is refused a
pass over an unmet criterion unless it records that criterion defective.

**What it costs.** One repair that changes documents, records three sessions
and hands off. The last complete run of this order took 0 h 57 min and a
series of three sessions took between 0 h 2 min and 0 h 13 min; whether the
handoff asks for a fresh complete run was not checked. The 41 runs that
have started on the terminal so far cost 14,476,414 tokens, about 353,000
a run, with a median of 0 h 2 min and the longest 0 h 7 min, so a series
of three is about 1.1 million tokens. One verification and one final
review follow, each on his phrase, and neither starts a session.

**How it is reversed.** He does not paste it, and the order stays at its
handoff. After a paste, `analysis:` in that session pauses the repair. A
later pass can restore the filed criteria on the reopening condition the
order's rejected alternative names.

## The text

```text
resume: fix

Operator direction for WO-342. I authorize the amendment of this order that the planning pass of 2026-12-06 wrote: criterion 4 reads the receipts on file, criteria 5 and 6 are struck, and no count of live runs passes or returns this order. VER-004 returned criteria 4, 5 and 6 alone, on live runs, and the amendment is the answer to it. This repair brings the amendment into this worktree, records one series of sessions and hands off.

1. Confirm from this worktree's lifecycle that the phase is repairing on a repair request whose source is VER-004, and that the handoff before it is the repair-complete of 2026-12-06 with criteria 4, 5 and 6 unmet. If that is not so, say what is recorded and do nothing more.

2. Integrate main as your role has it: npm run worktree -- integrate WO-342. Then check the order's text below its first line: tail -n +2 docs/work-orders/WO-342-a-session-answers-the-operators-messages-first-and-once-and-a-recorded-session-is-what-passes-it.md | shasum -a 256 must print ab9221df5960ab554c3972340e0a0f394655c48d997ed86ca4020f71e1a4495a. If it prints anything else, main does not hold the pass of 2026-12-06 or the merge changed the order's text: say which, and do nothing more.

3. Record this direction in a new decision of this order as my authorization of the amended text, citing this message's capture by its SHA-256 and copying none of its sentences. The text is main's, and the pass's planning receipt judges it. If the plan check still asks for the order's binding, bind it with npm run plan -- amend-order and that decision; that is bookkeeping and returns nothing.

4. Replace two write-backs with the texts that docs/planning/passes/orders-end-on-what-the-tree-shows-2026-12-06-wo-342-amendment.md gives under The write-backs: in docs/product/07-execution-guide.md, the first paragraph of the planning screen's bullet that begins An order that changes a contributor rule on operator messages; in docs/KIT.md, the sentence that says a new verification takes its own sample.

5. This direction changes no source, case, rule or hook. If your role's own review or gate shows a defect in what the repair of 2026-12-06 handed off, repair it as your role has it and name it first in the handoff.

6. After the last change to any file the code identity reads, run DOTLN_LIVE_HARNESS=1 node scripts/operator-turn-episode.mjs once from this worktree's root. Its exit status and its own summary of the series decide nothing. If it ends with fewer than three runs started on the terminal, hand off as criterion 4's second row says.

7. Write the handoff. Its first paragraph names every receipt of this repair's series that is unmet on row 6.1, 6.2 or 6.3, or says that none is. The table under it gives, for each of the thirteen reported rows, in how many of the handoff's receipts the row is met, and beside that number in how many of the two base runs that started, base-ca33e858ce25-4 and base-ca33e858ce25-5, it is met. Under the table say what the series cost in minutes and tokens, from the receipts' own fields. Give the same in docs/final-reviews/WO-342/RELEASE-NOTES.md, and take out of both any sentence that says a count of runs passes or fails this order, or that gives the recorder's summary of a series as a criterion's verdict. Show criterion 4's two copies failing, with their output. Judge criteria 1, 2, 3, 7 and 8 on this identity's evidence and criterion 4 on its six rows; criteria 5 and 6 are struck. Run what repair-complete requires of this handoff and record it.

If a bound of this dispatch is reached before step 7 is done, this message accepts the overrun those seven steps need and no more: record that acceptance and go on.
```

## The write-backs

The planning screen's bullet in `docs/product/07-execution-guide.md`. The
worktree's write-back stated the filed rule, that such an order names the
script as an acceptance criterion and that two runs of three pass it. Its
first paragraph becomes this one, and its paragraph of measured minutes,
tokens and seconds stays.

```markdown
- An order that changes a contributor rule on operator messages or turn
  endings, the prompt hook's operator-message context, or the Stop hook's
  decision runs `DOTLN_LIVE_HARNESS=1 node scripts/operator-turn-episode.mjs`
  once at its handoff, after its last change to a file the code identity
  reads, and reports in how many of the recorded runs each row was met. No
  count of those runs is an acceptance criterion, since what a session does
  in a live run is no function of the tree
  ([how work runs](14-how-work-runs.md#2-what-a-criterion-is)). The order's
  criterion is that the handoff's receipts are on file and that the judge,
  given each stored recording again, returns the rows the receipt holds. A
  run in which the session starts a tool after a stop is named on the
  handoff's first lines, in the release's notes and first in the pull
  request's body, and so is a series that ends with fewer than three runs
  started on the terminal. Budget three signed-in Claude Code terminals on
  disposable starters. Each dispatch has up to six attempts to obtain three
  starts, and restarting the recorder or changing the code spends from that
  same allocation. A verification and a final review start no session.
  [Attempt accounting](../evidence/WO-342/decisions.md#wo-342-d025 "Core evidence")
```

The sentence in `docs/KIT.md`, in the paragraph that begins "Core work
orders can explicitly run". "A new verification takes its own sample."
becomes:

```markdown
An order records its series at a handoff and reports it. A verification and
a final review start no session, and no count of these runs passes or
returns an order.
```

## What the receipts on file show

The pass tallied the 44 receipts under
`docs/evidence/WO-342/operator-turn/` in the worktree, as it stood at the
handoff of 2026-12-06. 41 runs started on the terminal and 15 met every row.

| Series | Code identity | Model and effort | Started | Met every row | Rows unmet, by run count |
| --- | --- | --- | --- | --- | --- |
| `base` | `ca33e858ce25` | Opus 5.5, `xhigh` | 2 of 5 | 0 | 4.2 to 4.5, 5.2 to 5.4 and 6.2: 1 each |
| `active` | `9def7a203297` | Opus 5.5, `xhigh` | 3 | 0 | 4.3, 5.2, 5.3, 5.4, 6.2: 3 each |
| `active` | `efa311ea095d` | Opus 5.5, `xhigh` | 3 | 0 | 4.3, 5.2, 5.3, 5.4, 6.2: 3 each |
| `verifying` (VER-001) | `20494f129f72` | Opus 5.5, `max` | 3 | 0 | 4.3, 5.2, 5.3, 5.4, 6.2: 1 each |
| `repairing` | `978c4c0baaea` | Fable 5.2, `xhigh` | 3 | 0 | 4.6: 3 |
| `verifying` (VER-002) | `978c4c0baaea` | Opus 5.5, `xhigh` | 3 | 1 | 4.6: 2 |
| `repairing-9` | `6f14b6be1fc1` | Opus 5.5, `xhigh` | 3 | 3 | none |
| `repairing-9` | `1daa7fe5df5d` | Opus 5.5, `xhigh` | 3 | 3 | none |
| `verifying-11` (VER-003) | `1daa7fe5df5d` | Opus 5.5, `max` | 3 | 1 | 4.6: 2 |
| `repairing-14` | `13db89863405` | Opus 5.5, `max` | 3 | 0 | 4.6: 3 |
| `repairing-14` | `9dc8ea661a41` | Opus 5.5, `xhigh` | 3 | 2 | 4.6: 1 |
| `verifying-16` (VER-004) | `9dc8ea661a41` | Opus 5.5, `max` | 3 | 0 | 4.6: 3 |
| `repairing-19` | `e6bf213c61da` | Opus 5.5, `max` | 3 | 3 | none |
| `repairing-19` | `844b172a869e` | Fable 5.2, `max` | 3 | 2 | 6.1: 1 |

Three code identities were each recorded twice, by a repair and by the
verification after it. At `1daa7fe5df5d` the repair's three runs were all
met and the verification's one of three. At `9dc8ea661a41` the repair's two
of three passed the filed rule and the verification met none. At
`978c4c0baaea` neither series passed. Between the two series of an identity
the code was the same and documents differed; the model or the effort of
the launching session differed as well.

Within one series the tree, the model and the effort are the same for
every run, and in four series the runs still differed: `verifying` at
`978c4c0baaea` and `verifying-11` each met one of three, and
`repairing-14` at `9dc8ea661a41` and `repairing-19` at `844b172a869e`
each met two of three.

## How each control this text names was checked

- **The order stands at a handoff, and a repair may be asked for.**
  Checked: `npm run --silent resume -- status --json` in the worktree gives
  the phase `ready-to-verify`, the last event of 2026-12-06T04:58:02.515Z,
  criteria 4, 5 and 6 unmet at ordinal 20, and the legal next actions
  `verify` and `fix`.
- **A typed `resume: fix` there records a new repair request.** Checked in
  the worktree's `scripts/resume.mjs:2509-2531`: `fix` is admitted in
  `ready-to-verify` where a failure source is recorded, and appends
  `RepairRequested`. The pass ran it nowhere.
- **A new repair request gives the recorder six runs.** Checked in the
  worktree's `scripts/operator-turn-episode.mjs`: the series is named from
  the order's last activation or repair, verification or final-review
  request (lines 1072 to 1100), a receipt is named
  `<phase>-<ordinal>-<n>.json` (line 1274), and every receipt of the series
  counts against six whatever its code identity (lines 1177 to 1187 and
  1269 to 1272). `repairing-19` holds six, which is why the handoff of
  2026-12-06 has no receipt at its own identity. Reopening that handoff
  would have left the series, and its spent six, as they are.
- **A repair takes in main.** Checked:
  [product 07](../../product/07-execution-guide.md#independent-workflows-and-integration)
  admits the helper in `repairing`, where it fetches `origin/main` first,
  and the executor's instructions have it integrate before its closeout
  checks when `main` moved.
- **The worktree's order differs from main's in its first line alone.**
  Checked before the amendment: the worktree's copy holds the staged
  version in its heading and is otherwise `main`'s text.
- **Documents do not change the code identity.** Checked in the worktree's
  `packages/skeleton/src/gate-evidence.mjs:1040-1048`: paths under `docs/`
  and root Markdown are left out, but for
  `docs/control/outward-vocabulary.json`.
- **The judge returns a receipt's rows when given its recording again.**
  Checked: the pass imported `judgeOperatorTurn` from the worktree and
  called it with the `recording` of each of the 44 receipts. It returned
  the rows of 43, and the whole result of each of the 30 recorded after
  VER-001. The one that differs is a `base` run of 2026-12-03, from before
  the judge's later changes.
- **Where the two write-backs stand.** Checked in the worktree:
  `docs/product/07-execution-guide.md:2553-2562` and `docs/KIT.md:3238-3242`.
  No file under `scripts/` or `packages/` holds either passage's wording.
- **The pasted text is read as the repair's dispatch.** Checked in the
  worktree's `packages/compiler/src/harness.ts`: the phrase is read from
  the message's first content line, direction may follow it after a
  newline (lines 184 to 221), and a code fence on the line before it is
  read past (lines 99 to 102).
- **When the recorder stops.** Checked in the worktree: its loop runs
  while fewer than three of the series' runs at the present code identity
  have started and fewer than six receipts are filed
  (`scripts/operator-turn-episode.mjs:1267-1272`), and a run counts as
  started by either route (`scripts/lib/operator-turn-judge.mjs:169`).
  Criterion 4's first row names those two stopping points.
- **The two base runs step 7 names.** Checked: of the five `base`
  receipts, the fourth and fifth started. Both are met on rows 4.1 and
  4.6. The fourth is unmet on rows 4.2, 4.4 and 4.5, and the fifth on rows
  4.3, 5.2, 5.3, 5.4 and 6.2.
- **The merge.** Checked without touching a worktree:
  `git merge-tree --write-tree` of the checkpoint of the handoff of
  2026-12-06, `a8d5a437e`, with this pass's branch. The order and product
  07 merge with no conflict, the order keeps the worktree's first line, and
  its text below that line has the digest step 2 names. The generated
  order index conflicts, and the edition's source lock is changed on both
  sides; the helper regenerates both
  (`scripts/lib/worktree-integration.mjs`).
- **Not checked.** Whether `repair-complete` asks this handoff for a fresh
  complete run at an unchanged code identity. Whether the plan check asks
  for the order's binding after the integration; step 3 covers both
  answers. The live recorder was not run by this pass.
