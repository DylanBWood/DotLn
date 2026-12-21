# WO-350 — An export rewrites every link to a file it does not carry (version assigned at activation)

**Model:** any capable model. State the model and effort actually run
(07-execution-guide.md §Model-specific notes).
**Effort:** executor xhigh; verifier xhigh; reviewer high.
**Track:** delivery
**Review ladder:** paired
**Release classification:** patch. The guides an export carries change in
their links alone, and `UPSTREAM.md` lists more paths. No command an
instance runs behaves differently. The classification is assigned at
activation under the standing opt-out default.
**Judged base:** `cc3c6fe41`.
**Cost:** Replaces the title test in one function of
`scripts/launchpad.mjs` with a test of the link's target; the estimate is
30 to 60 production lines and four cases. It retires a convention that
each order's write-back must follow by hand and that the records of
eight orders name, and it repairs 478 links in the guides an instance
reads.
**Nomination provenance:** The follow-ups of
[WO-298-D016](../evidence/WO-298/decisions.md) and
[WO-298-D011](../evidence/WO-298/decisions.md) (register rows
FUP-006dca0456304cdc and FUP-135483d7dfc48aac), their recurrences in
later final reviews, and an entry an instance wrote for core about links
in a carried document that lead to files the instance lacks, each read by
the planning pass of 2026-12-13
([the pass document](../planning/passes/standard-pass-instance-returns-2026-12-13.md#orders-filed-and-amended)).
**Depends on:** none.
**Recommended placement:** last, after WO-360. A reader in an instance
meets its links, and no order stops on one.
**Architecture:** [The kit guide](../KIT.md), where it says what
`UPSTREAM.md` holds and how a carried guide's links into core's records
open in an export.

**Objective:** In an exported root, every link of a carried guide opens
something the root holds or its own index command writes: the file it
names, or the list in `UPSTREAM.md` that locates core's copy. No author
marks a link for that to happen.

**Observed gap (dated 2026-12-13 at `main` `cc3c6fe41`, v1.14.0):**

- An export rewrites a link of a carried guide to its Upstream pointers
  only where the link carries the title `Core evidence`
  (`kitDocumentBytes`, `scripts/launchpad.mjs:857-891`). Every other
  relative link is carried as written.
- By this pass's count of inline links, the eight Markdown documents an
  export carries as guides (`KIT_FILES.documents`,
  `scripts/launchpad.mjs:320-332`) hold 566 links into core's record
  folders (`evidence`, `planning`, `work-orders`, `control`), and 88
  carry the title. The other 478 are 356 in the execution guide, 100 in
  the kit guide, 7 in the playbook, 5 each in product documents 08 and 14
  and in the operator reference.
- Not every link names a file an instance lacks. Read against the
  starter refreshed to v1.14.0, 5 of the 566 name a file the export seeds
  as the instance's own (the sequence and the planning folder's page),
  and 4 name the two index pages an instance's own command writes
  (`docs/work-orders/README.md` and `HISTORY.md`). Outside the record
  folders 10 more links name a seed, and 11 name a core document the
  export does not carry.
- In an instance such a link names a path the instance does not hold, or
  one it does: an instance numbers its own orders from one, so a link to
  core's record of an order opens the instance's own record of that
  number where it has one.
- The export's own note says that links marked `Core evidence` lead to
  Upstream pointers (`scripts/launchpad.mjs:815`), and the kit guide
  states the title as the rule (`docs/KIT.md:45-48`). Each order that
  adds such a link in a write-back must add the title. The records of
  WO-290, WO-292, WO-294, WO-316, WO-335, WO-341, WO-343 and WO-301 each
  name the convention: a title missing, added by hand or left as it was.

**Design (scope discipline):**

- **The target decides.** For each relative link of a carried guide, the
  export resolves the target from the guide's place in core, after the
  rebase of harness-security links it makes today. A link with a scheme,
  a link that begins with `/` and a link to a fragment of its own
  document are left as they are, as today. The title is no longer read.
- **What keeps its link, and what is rewritten.** A link keeps its form,
  rebased as today, where the target is a file the export writes. That is
  a kit file or a seed: a seed is the instance's own file of that path,
  which is what a guide's link to the sequence or the idea ledger means
  in an instance. A link to one of the two index pages keeps its form
  too, since the instance's own index command writes them. Every other
  target is rewritten to the Upstream pointers section of `UPSTREAM.md`,
  with the link's text unchanged.
- **The pointers list what was rewritten.** The Upstream pointers section
  lists each rewritten target's path once, beside the paths it lists
  today.
- **The convention is retired in the guides.** The kit guide's sentence
  states the new rule, and the export's note says the same. The titles
  already written stay where they are and mean nothing.
- **Alternatives not taken.**
  - _A check that every link into core's records carries the title._ It
    differs on who does the work: each author and reviewer, against the
    export. Reopen: the rewrite by target is found to change a link an
    instance needs as written.
  - _Removing the links from the guides._ It differs on what a reader of
    core keeps: the path from a rule to its decision. Reopen: the owner
    asks that the guides cite no record.
  - _A link to the forge's copy of core's file at the pinned commit._ It
    differs on what an instance may reach: a private core has no public
    copy. Reopen: core is published and an instance's reader asks for the
    file itself.
- The grounds for returning this order and the scope of re-verification
  are in [How work runs §3](../product/14-how-work-runs.md#3-what-ends-an-order).

**Execution plan:**

1. Record the activation-base commit in the first decision. Before any
   source changes, run criterion 1's rows 1 and 2 at that base and keep
   the output. If a control fails to show its named failure, record the
   output in a decision and in the standing file, end the dispatch
   without a handoff and return the order for amendment.
2. Change the rewrite and the pointers list, then the two sentences. Run
   the clean cases first and then the controls that plant a fault, and
   keep both outputs for the handoff.
3. Run the Evidence gate.

**Acceptance criteria (all required)**

1. Every link of a carried guide opens something the export holds.
   Supported input: the export the suite builds from this repository at
   the candidate, and fixture guides with the links the rows name.
   Command: `npm test -- --only launchpad`, cases of
   `scripts/test-launchpad-export.mjs`.

   | Given (one input) | Then (one observable) |
   | --- | --- |
   | each carried guide of the export built from this repository | no relative link in it names a path the export does not write, the two index pages apart |
   | a carried guide whose source holds an untitled link to `evidence/WO-301/decisions.md` | the export's copy links `UPSTREAM.md#upstream-pointers` in its place |
   | the same link | its text is unchanged in the export's copy |
   | the same export's `UPSTREAM.md` | its Upstream pointers section lists `docs/evidence/WO-301/decisions.md` once |
   | a carried guide's link to another carried guide | the export's copy resolves to that guide |
   | a link titled `Core evidence` to a record the export does not carry | the export's copy links `UPSTREAM.md#upstream-pointers` in its place |
   | a link with the scheme `https:` | it is unchanged |
   | a link to a fragment of its own document | it is unchanged |
   | a carried guide's link to a file the export seeds, `planning/sequence.md` | it is unchanged in the export's copy |
   | a carried guide's link to `work-orders/README.md` | it is unchanged in the export's copy |

   Control: rows 1 and 2 fail at the base (counted at `cc3c6fe41`: 478
   links of the carried guides lead into core's record folders with no
   title, and `kitDocumentBytes` rewrites only titled links); the
   executor's first step runs them there. Rows 3 and 4 fail at the base
   with row 2. Rows 5 to 10 hold at the base, and each fails under a
   planted fault, in order: every relative link is rewritten; a titled
   link is skipped; a link with a scheme is rewritten; a fragment link is
   rewritten; a seed is not counted as a file the export writes; a link
   to an index page is rewritten.

2. The guides state the rule the export applies. Supported input:
   `docs/KIT.md` and the note an export writes into `UPSTREAM.md`.
   Command: `npm test -- --only launchpad`, cases of
   `scripts/test-launchpad-export.mjs`.

   | Given (one input) | Then (one observable) |
   | --- | --- |
   | `docs/KIT.md` at the candidate | it holds no `A link titled` |
   | the note of an export's `UPSTREAM.md` | it holds no `Links marked Core evidence` |
   | the same note | it holds `a file this export does not carry` |

   Control: every row fails at the base (checked at `cc3c6fe41`:
   `docs/KIT.md:47` and `scripts/launchpad.mjs:815`).

3. Write-backs land in the affected product documents and in
   `docs/evidence/WO-350/decisions.md`; the decisions index is refreshed.

4. `npm test`, `npm test -- --review` and `npm run test:docs` are green,
   and `git diff --check` is clean.

**Preflight:** `npm test -- --only launchpad`.

**Evidence gate:** under `docs/evidence/WO-350/`: the decisions, with each
control's failing output and the count of links the export rewrites in
each guide; the handoff's complete run, review run and document gate.

**Write-back duty:** `docs/KIT.md`, the paragraph on `UPSTREAM.md`;
`docs/product/07-execution-guide.md`, where it tells an author to title a
link. The release's Read before upgrading says that links in the carried
guides now open the pointers list where they named a core record.

**Known issues and carry-ins:** Reference-style links were not counted by
this pass; the rewrite reads them as it reads inline links, and the
executor records what it finds. The exemption an instance's document
check gives the carried guides stays as it is. One seed shares its path
with a record of core's: the first order,
`docs/work-orders/WO-001-environment-truth.md`. No carried guide links it
at the base, and a link to it would open the instance's own first order.
Reopen: a carried guide gains a link to that path.

**Non-goals:** The titles already written, the pointers list's form, a
public copy of core's records, and any link in a document the export does
not carry.
