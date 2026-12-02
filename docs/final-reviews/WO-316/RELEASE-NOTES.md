## Release overview

Three messages the kit gives an instance's operator now say what the operator needs in order to act. A refusal of `update --finish` lists the paths that keep the checkout from being clean, the decision a release preparation writes has a title, and the usage of the follow-ups command says what a request holds. Each replaces a step done by hand: running `git status` after the refusal, titling a generated heading, and reading the kit's source for a request's fields. Nothing the three commands accept or refuse has changed.

## Read before upgrading

No action is needed, and no command accepts or refuses anything it did not before. Three messages read differently, which matters to a script or a habit that depends on their text:

- **`node scripts/launchpad.mjs update --finish`** in a checkout that is not clean still refuses and leaves `main` where it was. Its message keeps the opening line `update --finish requires a clean tree; checkout is dirty`, then lists each path as `git status --porcelain --untracked-files=all` prints it, one to a line, and ends with the remedy: commit, move or remove the listed paths, then run the same command again. It lists every path, so a checkout with many untracked files prints a long message.
- **`npm run release -- prepare`** writes a new decision under a titled heading: `## <id> — Assign application target <version>`, or `## <id> — Retime application target <old> to <new>` after a version collision. A link to such a decision uses the titled heading's anchor. Decisions already in a record keep the headings they have.
- **`npm run plan -- followups`** prints a usage of three lines where it printed one. The first line holds the command's forms, as before. The second names the seven fields of an `--apply` request and the six statuses, and the third says what a batch is.

## Substantive changes

**Taking a starter update.** When `update --finish` refuses a dirty checkout, the refusal names what is in the way: tracked edits, untracked files and both names of a rename, each with Git's status letters, followed by what to do about them. The check runs before the fetch and again before the import, and both refusals carry the paths.

**Preparing a release.** The decision that records an assigned or retimed target has a title that says which target was assigned, or which was retimed to which, so it can be found among an order's decisions as an authored one is. Its reasons describe the instance's own release and no longer cite one of core's work orders by number, which an instance does not hold. A preparation whose target is already current appends nothing, as before.

**Disposing follow-ups.** The usage of `npm run plan -- followups` names the fields of an `--apply` request (`expectedRevision`, `id`, `sourceRevision`, `status`, `reason`, `reopenWhen` and `targets`), the statuses a row may take (`open`, `deferred`, `allocated`, `declined`, `duplicate` and `settled`) and the form of a batch. The kit guide adds which statuses need a reopening condition and what `targets` holds for each.

## Progressive polish

In the kit guide's section on taking upstream updates, three decision links that stood in a paragraph of their own now sit on the Decisions line of the subsection each belongs to.

## Evidence and compatibility

- The complete review run passed at code identity `d37988cf64141c7f58baa3d04a898682ced7cc581f3bbb3807dbc5ca19134e96`: 43 suites and 118 tasks. Final review changed no source after it, and `main` had not moved, so integration took in nothing.
- [VER-001](../../verifications/WO-316/VER-001.md) judged all three criteria met, and [FINAL-001](FINAL-001.md) confirmed them with its own runs, recorded in [the review's runs and probes](../../evidence/WO-316/final-review-001/results.md).
- Tried beyond the order's cases: a preparation that reads origin's tags; refusals for a staged and unstaged edit of one file, an unmerged path, an untracked directory, a file replaced by a symlink, and names holding a line break or a quote; and a listing of 20,000 untracked files, which reached the command's error output whole.
- Not run: Windows, and any Git version but 2.55.0. The refusal's listing is Git's own output, so a name with a space, a quote or a non-ASCII letter appears quoted as that Git prints it.
- Known limits. The usage and the request validator each keep the lists of fields and statuses, and a field added to the validator alone would fail no case. Two other texts the kit writes into an instance still name one of core's work orders: the generated history page's Sources and limits section, and the release entry of an order that committed no reviewed notes. Both are unchanged in this release and recorded for planning in [WO-316-D012](../../evidence/WO-316/decisions.md#wo-316-d012--board-two-more-places-where-the-kit-writes-an-order-number-of-cores-into-an-instance).
- Compatibility: no schema, saved record or command form changes. Decisions written by earlier preparations stay as they are.
