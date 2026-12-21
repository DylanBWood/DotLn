# WO-351 — A starter's tag and release carry the upgrade note of the release they refresh to (version assigned at activation)

**Model:** any capable model. State the model and effort actually run
(07-execution-guide.md §Model-specific notes).
**Effort:** executor xhigh; verifier xhigh; reviewer high.
**Track:** delivery
**Review ladder:** paired
**Release classification:** patch. A starter's tag message and its
Release body gain one section, and the two fields other code reads in a
tag message keep their place. The classification is assigned at
activation under the standing opt-out default.
**Judged base:** `ba2a2e7af`.
**Cost:** Adds one argument to the starter refresh and one section to two
texts it writes; the estimate is 20 to 40 production lines and five
cases. It removes a read that an instance's owner is told to make and
cannot make from the starter.
**Nomination provenance:** An entry an instance wrote for core on
2026-11-19, that the annotated tags of the starter's releases carry no
Read before upgrading, read against the source by the planning pass of
2026-12-13
([the pass document](../planning/passes/standard-pass-instance-returns-2026-12-13.md#orders-filed-and-amended)).
Read again, and its command corrected, by
[the pass of 2026-12-21](../planning/passes/the-line-serves-the-focus-2026-12-21.md#orders).
**Depends on:** none.
**Recommended placement:** first. It is the one order of the line that
moves a row of the focus.
**Architecture:** [The kit guide](../KIT.md), where it says how an
instance takes a release.

**Objective:** An instance's owner who holds only the starter reads a
release's Read before upgrading from the starter's tag before taking the
release, with two lines the guide prints and no version to fill in.

**Observed gap (dated 2026-12-21 at `main` `ba2a2e7af`, v1.18.0):**

- The kit guide tells an owner to read the release's Read before
  upgrading before the first step of taking it (`docs/KIT.md:4200`), and
  the operator's command list repeats it (`docs/KIT.md:4218`).
- That section is written into the notes of core's own Release
  (`scripts/release.mjs:3176-3192`). A starter refresh writes the
  starter's tag with the message `Starter <tag>` and `Core commit:
<commit>`, and the starter's Release with one sentence that names core's
  Release and commit (`scripts/lib/starter-refresh.mjs:152` and `:161`).
  Neither carries the section.
- An instance clones the starter and never core, so its owner reaches the
  section only where core's Release can be opened. The instance's entry
  records a release taken with no such note in reach.
- That clone holds no starter tag either. The guide clones and fetches
  with `--no-tags` (`docs/KIT.md:259` and `:4220-4221`), so that the
  starter's tags never mix with the instance's own. In a scratch clone set
  up that way, `git for-each-ref --format='%(contents)' refs/tags` printed
  nothing. The guide's fetch of a named release puts its tag under
  `refs/upstream-releases/` (`docs/KIT.md:4514`), and there the same
  command printed the tag's message.

**Design (scope discipline):**

- **The note travels with the refresh.** Release close hands the starter
  refresh the text of the release's Read before upgrading: the reviewer's
  items and the notices derived from the diff, as the notes print them.
  The starter's tag message gains a `Read before upgrading` section with
  that text after its `Core commit:` line, and the starter's Release body
  gains the same section. A release whose section is `None.` writes
  `None.`.
- **What reads a tag message still reads it.** The message still opens
  with `Starter <tag>` and holds the `Core commit:` line, which is how a
  starter tag is told from a release tag (`isStarterTag`,
  `scripts/lib/release-tags.mjs:107-117`).
- **What is already published stays.** The kit never edits a published
  Release, and a refresh compares an existing one with the body it
  expects (`ensureRelease`,
  `scripts/lib/github-repository.mjs:522-573`). A second refresh of the
  same release expects the body with the section. A refresh that finds a
  starter Release published with the base's one sentence admits that
  body too and reports it current. An existing tag is compared by the
  commit it names, as today (`checkSiblingTag`,
  `scripts/lib/starter-refresh.mjs:130-141`), and is not rewritten.
- **The guide gives two lines.** Where it tells an owner to read the
  section, the first line fetches every starter tag into
  `refs/upstream-releases/`, which adds no tag to the instance, and the
  second prints the newest release's message. A larger `--count` prints
  the notes of the releases before it, for an owner who skipped some. An
  owner who takes a named release and not the newest reads that release's
  note: beside the guide's preview of a named release (`docs/KIT.md:4514`)
  the same command names its ref. Run in the scratch clone:

  ```sh
  git fetch --no-tags upstream '+refs/tags/*:refs/upstream-releases/*'
  git for-each-ref --sort=-version:refname --count=1 --format='%(contents)' refs/upstream-releases
  ```

- **Alternatives not taken.**
  - _A file in the export that holds every release's note._ It differs on
    when the owner reads it: after the merge that the note is meant to
    precede. Reopen: an owner asks to read past notes from the checkout.
  - _The update's preview prints the note._ It differs on what the
    preview needs: the tag fetched and parsed, which is this order's
    carrier plus a reader. Reopen: an owner takes a release without the
    note once the tag carries it.
- The grounds for returning this order and the scope of re-verification
  are in [How work runs §3](../product/14-how-work-runs.md#3-what-ends-an-order).

**Execution plan:**

1. Record the activation-base commit in the first decision. Before any
   source changes, run criterion 1's row 1 at that base and keep the
   output. If the control fails to show its named failure, record the
   output in a decision and in the standing file, end the dispatch
   without a handoff and return the order for amendment.
2. Pass the section's text from release close to the refresh, write it
   into the tag message and the Release body, and change the guide's
   sentence. Run the clean cases first and then the controls that plant a
   fault, and keep both outputs for the handoff.
3. Run the Evidence gate.

**Acceptance criteria (all required)**

1. A starter's tag and Release carry the note of the release they refresh
   to. Supported input: a starter refresh of the suite's fixture, for a
   release whose Read before upgrading holds one reviewer's item and one
   derived notice, and for one whose section is `None.`; and a fixture
   starter whose Release for the tag was published with the base's body.
   Command: `npm test -- --only launchpad`, cases of
   `scripts/test-launchpad-update.mjs`.

   | Given (one input) | Then (one observable) |
   | --- | --- |
   | the starter's tag after a refresh for the release with two entries | its message holds the reviewer's item |
   | the same tag | its message holds the derived notice |
   | the same tag | its message opens with `Starter` and the tag's name, and one line of it is `Core commit:` and the commit |
   | the starter's Release for that tag | its body holds the reviewer's item |
   | the starter's tag after a refresh for the release whose section is `None.` | its message holds `Read before upgrading` and `None.` |
   | the guide's two lines, run in a clone of that starter made with `--no-tags` after the refresh with two entries | their output holds the reviewer's item |
   | the guide's line for a named release, run in a clone of a starter with two releases whose notes differ, for the older one | its output holds the older release's item and not the newer one's |
   | a second refresh of the same release | the starter's tag is reported current and is unchanged |
   | the same second refresh | the starter's Release is reported current |
   | a refresh for the release whose starter Release holds the base's one-sentence body | the Release is reported current |
   | the same Release | its body is unchanged |

   Control: rows 1, 2, 4, 5, 6 and 7 fail at the base (read at
   `ba2a2e7af`: the message is `Starter <tag>` and the `Core commit:` line
   alone, and the body is one sentence); the executor's first step runs row
   1 there. When the section is built, row 6 also fails under the planted
   fault that reads `refs/tags` in the second line, and row 7 under the one
   that prints the newest note whatever release is named. Rows 3 and 8 to
   11 hold at the base, and each fails under a planted fault, in order: the section is written before the `Core commit:`
   line's paragraph and replaces the opening; an existing tag is compared
   with the message of the base; an existing Release is compared with the
   base's body alone; it is compared with the new body alone; its body is
   rewritten to the new one.

2. The kit guide gives the two lines where it tells an owner to read the
   note. Supported input: `docs/KIT.md` at the candidate. Command:
   `npm run test:docs`.

   | Given (one input) | Then (one observable) |
   | --- | --- |
   | the block after the paragraph that tells an owner to read the section before taking a release | it holds `'+refs/tags/*:refs/upstream-releases/*'` |
   | the same block | it holds `--format='%(contents)' refs/upstream-releases` |
   | the block that previews a named starter release | it holds `--format='%(contents)' refs/upstream-releases/v` |

   Control: each row fails at the base (checked at `ba2a2e7af`: neither
   fragment occurs in `docs/KIT.md`).

3. Write-backs land in the affected product documents and in
   `docs/evidence/WO-351/decisions.md`; the decisions index is refreshed.

4. `npm test`, `npm test -- --review` and `npm run test:docs` are green,
   and `git diff --check` is clean.

**Preflight:** `npm test -- --only launchpad`.

**Evidence gate:** under `docs/evidence/WO-351/`: the decisions, with the
control's failing output and the message of a fixture starter's tag; the
handoff's complete run, review run and document gate.

**Write-back duty:** `docs/KIT.md`, the paragraph before the steps of
taking a release and the operator's command line beside it. The
release's Read before upgrading says that a starter's tags carry the
section from this release on.

**Known issues and carry-ins:** Tags and Releases already published keep
their text, so the note of an earlier release is read on core's Release.
The first release of a new starter takes the same route as a refresh
(`scripts/lib/starter-refresh.mjs:681`), and the executor records what it
writes there.

**Non-goals:** Rewriting a published tag, the notes of core's own
Release, the update's preview, and a file of past notes in the export.
