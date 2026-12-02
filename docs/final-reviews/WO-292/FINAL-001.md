# WO-292 final review FINAL-001

**Verdict:** pass. Both criteria are met at the integrated identity, the
release surfaces are prepared, and no finding blocks. This review lists two
findings of its own: one it fixed and one it boarded.

**Subject:** branch `wo-292` against `main` at `a1e599bef` (v1.8.1), the
working tree at code identity
`2ac57ef15af84180114fabdd76f0f17c249009e69b9bcf3b9592399ab98130eb`, and
one verification, [VER-001](../../verifications/WO-292/VER-001.md), which
passed. The review read the order, the whole diff against the base, the
handoff, the decisions, the verification and the publication contract.

**Actor:** Claude Code 2.1.334, the version the session's hook observed,
with model `claude-fable-5-2`. Effort is `max`, the value of this session's
`CLAUDE_EFFORT`: it is the effort selected for the session and no readback
of effective effort. The order recommends `high` for the reviewer. The
attestation records the selected value, as the result transition requires.

**Actor attestation:** {"harness":"claude-code","harnessVersion":"2.1.334","model":"claude-fable-5-2","effort":"max","source":"claude-session-readback"}

**Process cost:** entry 98,876 tokens; handoff 40,068,052 tokens; source claude-transcript-message-usage

Both counters are dispatch-scoped transcript totals, read with
`node scripts/harness.mjs usage`. The entry cutoff was
`2026-12-02T14:12:16.363Z` and the handoff cutoff
`2026-12-02T14:51:27.244Z`. Cached input reads make up most of the handoff
total. Monetary cost was unavailable. No worker was launched and no complete run was started, so
the dispatch used none of its 20 worker uses and none of its three
complete runs, and it stayed inside its wall-clock bound.

**Disclosure:** as in the verification, this worktree's own hooks run the
compiled runtime under review, because the order's emit pinned them to it.
The verdict rests on the fixture's installed hooks, the recorded gate rows
and this review's probes, not on the session's own records.

## Criteria

**Criterion 1:** met. The complete review row (`npm test -- --review`, exit
0, recorded `2026-12-02T00:27:27.035Z`, tree `25e2a7bb`) stands at the
integrated code identity; the handoff and VER-001 record that its 45 suites
include `target-worktree`. This review ran the twelve row cases, the
changed `WO-287 criterion A1` case and the four supplemental writer cases
again in one bounded process, and all passed. Its probes then varied the
exit, the checkout and the runtime: none wrote a worktree that was current,
left a skip unnamed or kept an admission past a normal exit.

**Criterion 2:** met. The same row stands for it. This review ran the five
row cases and the two supplemental Read cases again, and all passed. Probe
P1 added two spellings of the fixed harness lane that this host's file
system folds to it; the installed hook refused each as `settings.user` and
admitted a tracked launchpad file in the same run.

| Row | This review |
| --- | --- |
| 1.1 to 1.3, levels unrecorded or different | `WO-292 1.01` to `1.03` passed; P3 and P4 saw the `written` line |
| 1.4, current guards | `1.04` passed; P3 and P5 saw no line and no write |
| 1.5 and 1.6, gone path | `1.05` and `1.06` passed |
| 1.7 and 1.8, live holder | `1.07` and `1.08` passed |
| 1.9 and 1.10, contention | `1.09` and `1.10` passed |
| 1.11, after release | `1.11` passed |
| 1.12, no admission at exit | `1.12` passed; P2 is the forced exit, judged below |
| 2.1 to 2.5, the Read rows | `2.01` to `2.05` passed; P1 for the fixed lane |

The outputs are in
[the probe record](../../evidence/WO-292/final-review-001-probes.md).

## Integration

`npm run worktree -- integrate WO-292` took in nothing. The branch's base,
`origin/main` and the tag v1.8.1 are all `a1e599bef`, and `origin/main`
was read again there after the probes. The code identity is therefore the
one the complete review row and VER-001 judged, and no complete run is
owed. The order names two orders as integration: WO-294 is already under
the base, and WO-307 has not merged. Whichever of WO-307 and this order
merges second keeps both changes to `scripts/harness.mjs`.

## What the verification named as unread

- **An emit ended by a forced exit (P2).** The probe ended the emit just
  after it published a worktree's receipt. The guards were current and the
  ended process's reservation stayed, as
  [WO-292-D010](../../evidence/WO-292/decisions.md#wo-292-d010) records.
  Row 12 of criterion 1 judges the emit's own exit, which `1.12` shows
  releasing; a process ended from outside can release nothing, and
  the writer protocol answers that case by reclaiming a dead holder. P2
  shows the reclaim working in the target's lane: the next session's first
  write took the writer, and the close's check was clear once that session
  released. What stays open is the time before any session writes there: a
  release close keeps the worktree, and the launchpad's `writer --show`
  and `writer --release` read only the launchpad's own reservation.
  VER-001 reads the close's check as giving `main`'s answer in the default
  layout, so a target session that dies holding the writer leaves the same
  state on `main`. D010's follow-up stands.
- **Case spellings of the fixed lane (P1).** Refused under both further
  spellings. This was a check that the recorded rule holds on a
  case-folding file system, and no search for a spelling that passes.
- **The emit's time (P3).** 244 to 257 ms with the worktree current and
  679 ms with one refresh, in agreement with the executor's figures in
  [WO-292-D009](../../evidence/WO-292/decisions.md#wo-292-d009).

## The verification's two findings

- **VER-001's F1, the skip line in a linked launchpad worktree**
  ([WO-292-D012](../../evidence/WO-292/decisions.md#wo-292-d012)).
  Reproduced (P4). It stays a follow-up. The emit there writes no target
  file and exits 0, and no row of criterion 1 runs there. The two kit
  commands that run the emit in an order worktree do not show its output:
  `worktree integrate` captures it and `npm run sync` prints only its
  artifact table. A repair would choose between the two rules D012 names
  and would give the release a code identity that neither the review
  ladder nor the verification judged.
- **VER-001's F2, ignored launchpad records read from a target**
  ([WO-292-D013](../../evidence/WO-292/decisions.md#wo-292-d013)). The
  review concurs with its route. The target admitted no Read that the
  launchpad's own guard refuses, which is what criterion 2 and the order's
  own reopening case ask. Which ignored records a target session may read
  is planning's decision.

One behavior was judged and is no finding. A registered worktree that a
live session holds is named as `skipped: occupied` at every emit, whether
or not its levels were behind. Row 8 asks for that line of any worktree a
live session holds, `1.08` pins both cases, and the kit guide sends the
reader to `check`, which names only a worktree that is behind.

## Release surfaces

- **Version.** `npm run release -- prepare` reported that the target
  v1.9.0 remains current. It is the next minor above v1.8.1
  ([WO-292-D005](../../evidence/WO-292/decisions.md#wo-292-d005)).
  `@dotln/skeleton` is 0.99.0, and the console's pin, the lock file and
  the fixture inputs agree with it.
- **Release notes.** Rewritten in this review (finding F1 below). The
  executor's draft named the three skips, as the write-back duty asks. Its
  upgrade paragraph put the flag for a Codex-profile installation in the
  sentence that offers the new Read behavior, and that profile installs no
  hook on Read. Its last section gave no verification result and no known
  limit. [The notes](RELEASE-NOTES.md) now state the Read rule as the
  Claude target profile's, the flag as what keeps a Codex installation's
  profile, the step for a worktree started before the update, what a
  target session can now read, and the four boarded limits.
- **Pull-request body.** [PR.md](PR.md) was written in this review, and
  release preparation placed the meter block last.
- **Generated surfaces.** `node scripts/harness.mjs check` reported 37
  generated surfaces and exited 0.

## Standing documents

Five standing documents changed.

- **`docs/KIT.md`.** Passes. Its changed passages are replacements in
  place, in the two sections the order names and in the Stops section's
  sentence on the emit: where a drive starts each phase and under which
  guards, what the emit refreshes and skips, and the Read rule. No dated
  account was added, and the sentence that an earlier kit's worktree is
  named by no command is gone. The link into the order's decisions carries
  the Core evidence title an export needs. This review added two sentences
  to the passage on the refresh: a worktree whose levels match is not
  written, and the scoped emit installs the current guards there (finding
  F2 below). The two export cases that read the guide passed after the
  edit.
- **`README.md`** and **the work order's heading.** Each replaces a version
  with v1.9.0.
- **`docs/evidence/current.json`.** The authority pointer is replaced with
  WO-292, edition 004.
- **`docs/siblings/tag-observations.json`.** One keyed row is added for
  the commit that v1.8.1 tags. It is a table a command keeps, with no
  prose.

## Consistency

Each changed contract was traced to its consumers.

| Contract | Consumers read |
| --- | --- |
| `withHarnessCommandWriter` takes the launchpad and raises the occupied refusal inside its `try` | The emit's refresh, and the same-root commands, whose interrupted-command case passed. The release frees only the caller's own actor. |
| `writerDirectoryBlocker`, factored out of the teardown check | The target close, which now reads the hook's lane and the configured one. The built runtime is newer than both sources. |
| The installation receipt, published by one rename, and the installation state recorded in the bundle | `checkTargetHarness`, the drift reader and the hook's protection of installed state. An earlier receipt with no levels reads as behind. |
| The emit's lines and the remedy in `check`'s drift line | The changed `A1` case, the kit guide's two passages, and the two kit commands that capture the emit's output. |
| The skeleton version | The console's pin, the lock file, the fixture inputs, the emitted hooks and manifest, and authority edition 004. |
| The kit guide's link into core evidence | The export's link writer, covered by the extended export case. |

## Follow-up rows

Before this review's dispositions, `followups --touching` listed 29
pending rows for the branch and the order, and all were read. Three were
disposed because the change reached their seam:

- FUP-006dca0456304cdc stays `open`: the seam of links into core evidence
  was met again in round 1 and fixed there.
- FUP-558ef58d7a128b96 stays `deferred` with its condition: this order
  delivers the seventh of its ten items.
- FUP-7ac7ad3f20d0548f is `settled` by the rewritten notes.

The rows of D010, D012, D013 and D015 are new and wait for planning. Two
deferred rows, FUP-309b78e0eebac4d8 and FUP-747cfe30de394892, give as
their reason work the order was cut from before execution. Neither row's
condition has occurred, so both are left for the pass that retires this
order. The other rows only matched a path.
[WO-292-D014](../../evidence/WO-292/decisions.md#wo-292-d014)

## Checks

- **Complete review row:** consumed as described under criterion 1.
- **Formatting:** `npm run format` ran after the last edit.
- **Branch terms screen** (`node scripts/terms.mjs branch`): it screened
  the branch's 56 changed files, this report included, and listed 0 refuse
  lines and 0 context lines, so the review read 0 lines.
- **Document gate:** `npm run test:docs` runs once after this report's last
  edit, and the completion consumes its row.

## Findings

F1 was present in the verified subject and inside the verification's
scope, which read the release notes, so its class is `escape`. The
executor had recorded the wording in
[WO-292-D008](../../evidence/WO-292/decisions.md#wo-292-d008) for the next
edit of the upgrade guidance. This review made that edit, and the document
gate judges the result.

F2 asks for behavior the order's criteria and design do not: the order has
the emit write no worktree that is current, and reads current as a matter
of levels. Its class is `new-scope`. The executor recorded the behavior in
D002, and its draft notes gave the scoped emit. This review adds the
reproduction (P5), the observation that neither `check` names such a
worktree, and the follow-up that
[WO-292-D015](../../evidence/WO-292/decisions.md#wo-292-d015) boards.
The order's cost line says the release deletes the target emit an owner
must remember after each update. That holds for a change of levels and for
an installation that recorded none, and not for a release that changes
what a target guard does, this one included.

<!-- dotln-findings:start -->

```json
[
  {
    "id": "F1",
    "route": "follow-up",
    "class": "escape",
    "summary": "The draft release notes offered the new Read behavior in the sentence that names the Codex profile flag, and gave no verification result or known limit; rewritten in this review (WO-292-D014, settles FUP-7ac7ad3f20d0548f)."
  },
  {
    "id": "F2",
    "route": "follow-up",
    "class": "new-scope",
    "summary": "The emit refreshes a registered worktree by stop levels alone, so a guard change a release carries reaches a worktree at matching levels only through emit --target, and no check names it (WO-292-D015, FUP-da18148d261438de)."
  }
]
```

<!-- dotln-findings:end -->

## Outcome

The outcome matches the order's objective for what its criteria state: a
registered target worktree's guards follow the launchpad's levels at the
ordinary emit, and a session there reads what the launchpad lets it read.
It falls short of the cost line in one respect, which F2 names and the
release notes and the kit guide now state.

Three choices carried a trap. Repairing the linked worktree's skip line
here would have traded a line no kit command prints for an unverified
identity, so it stays boarded. The release notes and the guide were
changed only where a probe or the source shows the fact. No source file
was edited, and the code identity was read again after the last document
edit: it is unchanged.
