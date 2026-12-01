## Release overview

A target work order can now start from the tip of its registered base branch. File the repository id once during planning. When the order starts, DotLn fetches the branch and records the commit used by the worktree.

## Read before upgrading

An order already filed with a commit keeps its pin and starts there. A new order needs only `**Repository:** <id>`. A target heading filed with the version placeholder stays as filed. A newly derived target order still pins the commit its contract was compiled against.

The start now creates every target worktree with the clone's Git hooks off, for an order pinned to a commit as well. A `post-checkout` hook that used to run when the worktree was created no longer does. If a target repository relies on one to prepare a new worktree, run that step in the worktree after the start. Git commands a session runs there afterwards use the repository's hooks as before.

Consumers of the control log and JSON status can now see a repository id without a base commit when an unpinned order was withdrawn before start. Every target activation still records a full commit. Refresh the work-order index with `npm run work-orders -- index` after updating the kit.

## Substantive changes

The start reads the target's `origin` through a host-owned Git repository. If the fetch fails or times out, DotLn selects the cached remote-tracking commit and prints its id and committer date. A clone without `origin` supplies its local base branch. If a partial clone lacks a file needed for checkout, the start names a missing Git object and stops before creating either worktree. Restore the required objects in the registered clone and rerun the printed start command. Retry uses the recorded commit even if the branch has advanced.

## Progressive polish

The workstream board shows the registered base branch while an unpinned order awaits activation, then shows the recorded commit. A planning check that detects changed order bytes identifies the file and line and explains how to restore the judged text or record an authorized amendment.

## Evidence and compatibility

The start fixtures use separate local Git repositories for the target clone and its advancing remote. They check the new worktree's HEAD, the registrations and the activation event. The index fixtures cover pinned and unpinned orders before and after activation. [Execution decisions](../../evidence/WO-291/decisions.md)

Three limits are known and recorded for later work. The workstream board compares an order's base with the clone's local base branch, so an order started at a fetched tip reads `diverged` and stale until that branch catches up. On a partial clone a successful start imports the whole base branch, its history and files included. The fallback advisory names the commit and its date and does not say why the fetch missed. Every Git fixture is a local repository on one host. No network transport, credential helper or forge was exercised. [Verification](../../verifications/WO-291/VER-001.md)
