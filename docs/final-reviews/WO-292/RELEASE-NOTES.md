## Release overview

An instance that drives an order against a registered repository works in a target worktree, under guards the kit installed there. Those guards kept the stop levels of their own last emit. After the owner changed a level or took a release, each target worktree went on answering at the old levels until the owner ran a separate emit for it, and a worktree installed before levels were recorded was not named as behind by any command.

From this release the launchpad's ordinary `node scripts/harness.mjs emit` brings each registered target worktree's guards to the launchpad's levels. A Claude Code session in a target worktree can also use the Read tool on ordinary files in the launchpad's main checkout, such as the kit guide and the documents its order cites, which the target's guard refused before. This is for anyone who runs or drives work in a target worktree. No stop, command or record type is added.

## Read before upgrading

**The emit now writes into registered target worktrees.** `node scripts/harness.mjs emit` in the launchpad's main checkout is a step of taking an update and the step after a change to the `stops` section. After it writes the launchpad's own bundle it visits each registered target worktree. Where a worktree's recorded stop levels differ from the launchpad's, or its installation recorded none, the emit takes that worktree's writer reservation, installs the bundle again in the profile already installed there, releases the reservation and prints `harness emit: target worktree "<path>" written`. A worktree whose levels match is not written and gets no line. [Target guard rules](../../KIT.md#what-a-hook-does-in-this-instance)

**Three cases are skipped, each named in one line.** The launchpad's own emit still finishes and exits 0, and a skipped worktree keeps the guards it had.

- `skipped: worktree is gone`: the registered directory no longer exists.
- `skipped: could not refresh guards (<reason>)`: the bundle could not be written, or the installation's records could not be read.
- `skipped: occupied`: a live session holds the worktree's writer. The line is printed for such a worktree whether or not its levels were behind.

Clear the cause, or wait for the session to release, and run the emit in the launchpad again. `node scripts/harness.mjs check` and `check --target <worktree>` name a worktree whose levels are still behind, which also tells an occupied worktree that needed a refresh from one that did not.

**One step for a target worktree started before this update.** The emit decides by stop levels alone. A worktree whose levels already match is left as it is, so its guards go on running the release that installed them, without the new Read judgment, and `check` does not name it. To give it the new judgment, wait until no session is working in that worktree and run `node scripts/harness.mjs emit --target <worktree>` from the launchpad. A worktree started after the update has it from the start. [Why the emit leaves it](../../evidence/WO-292/decisions.md#wo-292-d015)

**A Codex-profile installation.** The Read judgment belongs to the Claude target profile, whose guards are hooks that run before a tool call. The Codex target profile (`target-worker-codex`) installs no such hook, in this release as before, so nothing changes for a Codex session's reads. The launchpad's emit refreshes a Codex-profile worktree in its own profile. The scoped emit installs the Claude profile where none is named, so add `--profile target-worker-codex` when you run it on a Codex-profile worktree.

**What a target session can now read.** The guard follows links to find where the file is. Where that is inside the launchpad's main checkout, it judges the read as the launchpad's own guard would. It still refuses a credential file by its name (`.env`, `.ssh`), the launchpad's harness state under `docs/control/local/harness/` and under a configured control root, and any path that resolves outside both checkouts. Along with tracked files it admits ignored launchpad records outside harness state, such as drive records, local process records and the local terms list, because the launchpad's own guard admits those reads. A shell command reading the same files was already admitted before this release. Whether a target session should read those records is open for planning. [The open question](../../evidence/WO-292/decisions.md#wo-292-d013)

## Substantive changes

**The launchpad's emit.** It reads the registry of target worktrees and, for each one behind, writes under that worktree's writer reservation, the same one a session's first guarded write takes. Where a session and the emit ask at once, one of them gets the reservation. If the session does, the emit skips the worktree as occupied. If the emit does, a write the session makes while the emit holds the worktree is refused under the `writer-reservation` stop, as any second writer's is, and the session's next write after the emit has released is admitted. A write that fails partway puts back the previous installation, its receipt and the worktree's exclude records, so the next emit can try again. The installation receipt is published by one rename, so a reader never meets half of one. An explicit profile chosen by a scoped emit just before the launchpad's emit is kept.

**The target guard's Read rule.** A Read is judged by where the file really is, with links followed before a later `..` is applied, from the directory the session stands in. A file inside the launchpad's main checkout takes the launchpad's file rules. Credential names and harness state are refused on the spelled path and on the resolved one, and the harness-state lane is also refused under a spelling that differs only in case, on a file system that folds case. Only the Read tool's judgment changes: writes, searches and shell commands in a target worktree are judged as before.

**Release close.** The close of a target order now checks the writer lane the target's hooks use, as well as the configured one, so it keeps a worktree whose guards an emit is refreshing.

**`check`.** The launchpad's `check` writes nothing and goes on naming each registered worktree whose levels are behind. It now also names one whose installation recorded no levels, and gives the plain emit in the launchpad as the remedy. The scoped `check --target` and a guard that cannot reach the launchpad's runtime name the scoped emit, which also serves a worktree no registry lists.

## Progressive polish

The kit guide's passages on how a session reaches the target, on stops and on what a hook does in an instance now describe the refresh, its three skips and the Read rule, and the sentence that an earlier kit's worktree is named by no command is gone. The target-worktree suite gains seventeen cases for the order's rows and six beside them, one earlier case changes with the behavior it pinned, and the export case covers the guide's new link into core evidence. [The kit guide](../../KIT.md#how-a-session-reaches-the-target)

## Evidence and compatibility

This release is v1.9.0, prepared on `main` at v1.8.1. `@dotln/skeleton` moves from 0.98.1 to 0.99.0 and the console's pin follows; `@dotln/compiler` stays at 0.45.0. Node and Git requirements are unchanged. An installation receipt written by an earlier kit is still read, and one that recorded no levels is treated as behind and refreshed.

The complete review run passed all 45 suites at the reviewed code identity. The verification found both criteria met and varied what the cases held constant: a second registration behind a gone one, a level changed and changed back, damaged receipts and a damaged registry, a holder whose process had exited, a Codex-profile installation, and thirteen launchpad paths read through the target's guard and the launchpad's own. The target admitted no read that the launchpad's guard refused. `main` had not moved, so integration took in nothing. The final review ran the seventeen row cases again and five probes of its own. [Verification](../../verifications/WO-292/VER-001.md), [final review](FINAL-001.md) and [final-review probes](../../evidence/WO-292/final-review-001-probes.md)

The emit's time grows by the worktrees it writes. On the fixture with one registered worktree it took about 250 ms with the worktree current and about 680 ms when it refreshed it; with three worktrees behind it took 1.5 s, against 0.27 s before this release. On core, which registers no target worktree, it took 338 ms against 330 ms. Each figure is a single observation. [Timings](../../evidence/WO-292/decisions.md#wo-292-d009)

Known limits. Core registers no target worktree, so the evidence is fixtures of an exported instance and the probes above, and the change has not yet run in a live instance. A worktree skipped as occupied stays behind until the next emit. Four cases are boarded for planning:

- An emit ended by force just after it publishes a worktree's receipt leaves that worktree's guards current and the ended process's writer reservation recorded. The next session that writes in the worktree reclaims it. Until then a release close keeps the worktree, and the launchpad's `writer --show` and `writer --release` read only the launchpad's own reservation. [Decision](../../evidence/WO-292/decisions.md#wo-292-d010)
- An emit run by hand in a target order's linked launchpad worktree prints a skip line saying the target's installation receipt is missing. It writes nothing and exits 0; the main checkout's emit owns that worktree's guards. [Decision](../../evidence/WO-292/decisions.md#wo-292-d012)
- The emit refreshes by stop levels alone, as the upgrade step above says. [Decision](../../evidence/WO-292/decisions.md#wo-292-d015)
- Which ignored launchpad records a target session may read. [Decision](../../evidence/WO-292/decisions.md#wo-292-d013)
