## Release overview

**Before** The kit guide told an instance's owner to read a release's Read before upgrading, and only core's own GitHub Release held it; the starter's tag gave the release's name and core's commit alone.

**Now** The starter's tag and Release for a release carry its Read before upgrading, and two lines in the kit guide print the newest release's note in an instance that holds no starter tag.

**For example** In the release suite's starter, git for-each-ref --format='%(contents)' refs/tags/v0.2.1 prints Starter v0.2.1, the Core commit line and, under Read before upgrading, - Rename the widget folder.

## Read before upgrading

- **The starter's tags and Releases carry a release's Read before upgrading from this release on.** Print it with the two lines under Take a starter update in the kit guide; for an earlier release, read core's Release.

## Substantive changes

- **Starter refresh** The starter's tag message and Release body end with the release's Read before upgrading, each order's items and then the derived notices, and a live refresh handed no note is refused.
- **Retried refresh** A retry rewrites neither the tag nor the Release, and it reports current a Release that was published with the earlier one-sentence body.
- **Kit guide** Take a starter update gives two lines that fetch every starter tag under refs/upstream-releases/ and print the newest release's note, and the named preview prints its own release's note.
- **Operator page** Step 5, Taking a release, opens with the block that prints the newest release's note.
- **Resumed workers** A worker resumed by message counts as running until the notice that answers that message, so a turn's end no longer removes the input prepared for it.
- **Prepared reviews** A review prepared for a session's workers belongs to the session's host process and stays until the dispatch ends.

## Progressive polish

- The launchpad suite's starter refresh setup is one function, which the earlier case and the new case call.
- The v0.81.0 update case reads the block after Preview the revision, since the section's first block now prints the note.

## Evidence and compatibility

[WO-351](../../work-orders/WO-351-a-starters-tag-and-release-carry-the-upgrade-note-of-the-release-they-refresh-to.md) (v1.18.1). Verification ran npm test at 2026-12-22T01:52:31.489Z.

**Not checked**

- **A release close with a note against the live starter; v1.18.1's own close is the first.** A fault there leaves a wrong or missing note on a starter tag that is never rewritten.
- **A resumed worker on Copilot, or on any host that exports no process id.** There a turn's end can still remove a prepared review's input, as on main (WO-351-D009).
- **An update's publish with every starter tag under refs/upstream-releases/ was read in code and not run.** Its verdict and its 2.5 s of added time rest on WO-351-D004's one measurement with 71 tags.
- **npm run worker -- review --prepare in a live session; only the owner function was called live.** A prepared input could get another owner than the suite's case shows and go at a turn's end.
- **The ladder's 9 review reports, which VER-001 read against WO-351-D006 to D009.** A finding the executor judged wrongly would pass unseen by this review.
