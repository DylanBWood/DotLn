# WO-316 final review FINAL-001: runs and probes

The final review ran these on 2026-12-02 between 19:35Z and 19:37Z, on the
integrated working tree at code identity
`d37988cf64141c7f58baa3d04a898682ced7cc581f3bbb3807dbc5ca19134e96`, the
identity the complete review row and
[VER-001](../../../verifications/WO-316/VER-001.md) judged. `main` had not
moved from `01da6a1ad51005a64e5fb4701fbccbac8a1d9be7`, so integration took in
nothing. The host was macOS 27.0.1 with Git 2.55.0 and Node 26.9.0.

Each run was one `node scripts/harness.mjs bounded -- <command>` process,
started after the one before it had ended. The three probe files beside this
record take the worktree and a scratch directory as arguments, build their
fixtures under that directory and remove them on every exit. `npm run format`
then rewrapped two of the probe files, and the three ran once more between
19:48Z and 19:51Z with the same results. The timing below is the first
run's.

## The order's cases, run alone

| Criterion | Command after `node scripts/harness.mjs bounded --` | Result |
| --- | --- | --- |
| 1 | `node --test --test-name-pattern 'local preparation writes a titled\|release preparation records a collision once\|a placeholder heading is assigned the next version\|under --integration a collision' scripts/test-release-preparation.mjs` | 11 pass, 0 fail |
| 2 | `node --test --test-name-pattern 'update finish' scripts/test-launchpad-update.mjs` | 8 pass, 0 fail |
| 3 | `node --test --test-name-pattern 'followups usage describes\|followups apply accepts' scripts/test-process-debt.mjs` | 7 pass, 0 fail |

The eleven of criterion 1 are the two new cases, one for an assignment and
one for a collision, each with its three steps (the heading names the target,
the reasons cite only the prepared order, a current target keeps the
decisions file byte for byte), and the three existing cases beside them: the
collision recorded once, the placeholder heading, and the collision under
`--integration` that appends no decision.

The eight of criterion 2 are the existing case of a clean fast-forward and
the new case with its six steps: a tracked edit refused before `main` moves,
its path and the remedy named, an untracked file refused before `main` moves,
its path and the remedy named, both names of a rename listed beside an
untracked file, and a clean checkout that finishes.

The seven of criterion 3 are the usage case with its three steps (fields,
statuses, batch) and the apply case with its two (a seven-field request at
the current revision applies, an eighth field is refused and the register is
unchanged).

The command itself, `npm run plan --silent -- followups --bogus`, printed the
three usage lines and exited 1:

```text
usage: plan followups [--all] [--cursor <cursor>] | --sync | --show <FUP-id> | --apply <request.json or batch.json> | --touching [<path or WO-NNN>…] [--cursor <cursor>] | --touching --work-order <WO-NNN> [--cursor <cursor>] | --export <file> [--all]
Each --apply request has exactly seven fields — expectedRevision (the register revision), id, sourceRevision (the row's source revision), status (open, deferred, allocated, declined, duplicate or settled), reason, reopenWhen and targets.
A batch is a nonempty JSON array of requests with the same expectedRevision.
```

## Preparation that reads origin's tags

VER-001 named the preparation without `--local` as not run. The order's cases
use `--local`, which reads the repository's own tags.

[`prepare-remote-tags.mjs`](prepare-remote-tags.mjs) builds two fixture
roots, one whose order heading holds the placeholder and one whose target
collides with a published version. Each root holds no local tag, and a bare
`origin` beside it holds the annotated tag `v0.13.2`, so only the origin
observation can supply the baseline. It runs `npm run release -- prepare` in
each and then a second time.

Run: `node docs/evidence/WO-316/final-review-001/prepare-remote-tags.mjs
"$PWD" <scratch>`. Result: 20 of 20 checks.

- The command reports the origin observation in both roots.
- The appended headings are exactly `## WO-099-D001 — Assign application
  target v0.13.3` and `## WO-099-D001 — Retime application target v0.13.2 to
  v0.14.0`.
- No string anywhere in either decision names an order other than `WO-099`.
  The order's cases check each rejected option's reason; this reads every
  string of the decision.
- Each decision's first evidence line is `release baseline v0.13.2 (origin
  tags)`.
- The order heading and the README claim carry the new target.
- The second preparation reports the target current and leaves the decisions
  file's bytes as they were.

## Dirty shapes the verification did not try, and a large listing

VER-001's probe tried six shapes: an unstaged and a staged modification, a
deletion, an untracked file in a nested directory, an untracked non-ASCII
name and a staged rename to a name with a space. It named a large listing as
not run.

[`finish-dirty-shapes.mjs`](finish-dirty-shapes.mjs) calls `finishUpdate`,
the function the command runs, in minimal checkouts on `main`, and then the
command itself for the large listing. For each shape it checks that the
refusal is exactly the opening line, the bytes `git status --porcelain
--untracked-files=all` prints and the remedy sentence, that it holds one line
for each entry, and that `main` has not moved.

Run: `node docs/evidence/WO-316/final-review-001/finish-dirty-shapes.mjs
"$PWD" <scratch>`. Result: 26 of 26 checks.

| Shape | What the refusal lists |
| --- | --- |
| a name holding a line break and a name holding a double quote | one line each; Git quotes the name and escapes the break and the quote inside it |
| one file with a staged and an unstaged edit | `MM a.txt` |
| a path left unmerged by a conflicted merge | `UU a.txt` |
| an untracked directory holding three files, one of them a level down | each of the three files |
| a tracked file replaced by a symlink | ` T a.txt` |
| 20,000 untracked files in 100 directories | every path: 880,130 bytes, built in 77 ms |

A checkout whose only change is an ignored file gets no dirty refusal, as at
the base: Git lists nothing there, and the order leaves what `update
--finish` requires alone.

For the large listing the command exited 1 and its error output, read through
a pipe, was `error: ` followed by the same 880,130 bytes and a line break,
with the remedy sentence last. Nothing was cut short.

## Another order number of core's in an instance's files

The order's first known issue says no module but the release preparation was
read for what it writes into an instance, and VER-001 named that search as
not made. The review searched the 241 scripts under `scripts/` and
`scripts/lib/` that are neither tests nor test fixtures for a string that
holds a core order number: 33 files hold 155 such lines. It read each such line in the modules that write an instance's
own pages and records (`scripts/work-orders.mjs`, `scripts/release.mjs`,
`scripts/resume.mjs`, `scripts/lib/meta.mjs`,
`scripts/lib/release-preparation.mjs`, `scripts/lib/worktree-integration.mjs`,
`scripts/lib/target-worktrees.mjs`, `scripts/launchpad.mjs`,
`scripts/worktree.mjs`, `scripts/lib/config.mjs`) and classed the rest by
file name only: the evidence, probe and qualification scripts core runs for
its own orders were not read line by line, and neither were the planning
migrations in `scripts/lib/plan-continuation.mjs`.

Two writers put one into an instance's files.

The first reaches every instance.
[`instance-history-page.mjs`](instance-history-page.mjs) takes an archive
copy of the exported starter's `HEAD`, whose `UPSTREAM.md` names core's
`01da6a1ad`, the v1.9.0 commit. It commits the copy as a fresh repository in
scratch and runs that copy's own `scripts/work-orders.mjs index`. The
starter's generator and this worktree's are the same bytes.

Run: `node docs/evidence/WO-316/final-review-001/instance-history-page.mjs
"$PWD" <starter checkout> <scratch>`. Result: the generator exited 0 and
wrote a 40-line `docs/work-orders/HISTORY.md`. `WO-190` is the only order
number on the page, on two lines of its Sources and limits section: the
bullet that opens `Two pages (WO-190)` and the Superseded bullet, which ends
its sentence on a control event with `(WO-190)`. The source is
`renderSources` in `scripts/work-orders.mjs`, which `historyPage` calls for
every root.

The second reaches an instance's order that closes without committing
reviewed release notes. `legacyReleaseNotes` in `scripts/release.mjs` lists
such an order under `Fallback: no reviewed notes for <order> (predates
WO-024)`. `activatesNotesContract` switches the release-note contract on for
core's root alone, so in an instance every order counts as earlier than the
contract, and one whose merge changes no `RELEASE-NOTES.md` takes that label.
This review read the source and did not run it. WO-282's final review ran the
release's reader in a kit root on 2026-11-16 and recorded the label there for
an order with no notes
([`release-note-entries.json`](../../WO-282/final-review-001/release-note-entries.json)).
The same file's label for historical notes, `predates WO-024's release-note
edition`, was read and not run.

The other lines read are messages, or apply to core's root alone:

- `scripts/resume.mjs` prints `pre-WO-019 activation` in a briefing.
- `scripts/lib/meta.mjs` reads a file under core's `WO-172` evidence only
  where `isCoreRoot` holds.
- `scripts/work-orders.mjs` also holds a list of two of core's orders and a
  card line that cites a third. Both apply to a card marked `deliveryGated`,
  which is set only where `isCoreRoot` holds.
- `scripts/worktree.mjs` and `scripts/resident-bind.mjs` name an order number
  as the example in a usage or refusal message.
- `scripts/launchpad.mjs` and `scripts/lib/config.mjs` name an instance's own
  first order and its derived-order range.

## WO-288's worktree

VER-001 named WO-288's worktree as not read. This order ports three
behaviors that worktree holds, and the order's second known issue says that
order's text stands, when it integrates `main`, only where this order's cases
pass. The review read the three built forms there, in the worktree of branch
`wo-288`, and ran nothing in it.

- The decision writer takes a title and writes the same heading form.
- The refusal there lists the dirty names on its opening line, separated by
  commas, with the remedy after them. This order prints Git's status lines,
  one to a line, and the remedy on a line of its own
  ([WO-316-D002](../decisions.md#wo-316-d002--show-gits-status-lines-in-the-update-refusal)).
- The usage there is one line: the forms, then two sentences on the request's
  fields, a batch and the statuses. This order's is three lines.

Both branches changed the same lines, so that order's integration will meet
them as conflicts. That is an inference from the two texts: no merge was
tried, since this order's change is not committed before its review passes.

## Not run

- Windows, and any Git version but 2.55.0. The refusal's listing is Git's
  own output, so its quoting and its status letters are that Git's.
- An export of this tree. The export builds from a commit, and no branch
  commit exists before the review's pass. The export case of
  `scripts/test-launchpad-export.mjs` that reads the guide's links passed
  after the review's edit of the guide (4 of 4 cases selected by `WO-074
  criterion 1`).
