## Release overview

DotLn v1.5.1 lets a drive start when it should. `drive: WO-NNN` now starts while the primary checkout is on a planning branch, and for an order whose own configuration holds a key or a feature the kit on `main` does not know. Status, the account of a stop and the integration a final review runs from `main` work on such an order too. It is for anyone who drives orders: a planning pass no longer holds up every drive, and an order that adds a configuration key no longer has to be run by hand.

## Read before upgrading

- Nothing is required of an instance.
- A drive now reads `drive.sandbox`, the worker table and the level of its budget stop from the control plane's `dotln.config.json`: the checkout on `main`, or the primary checkout when no worktree holds `main`. It read the order worktree's copy before. A value changed only on an order's branch no longer reaches that order's drive.
- When no worktree holds `main`, the primary checkout is the control plane whatever branch it holds, and a drive started there applies that branch's copy of the configuration.
- A checkout's own commands refuse an unknown key in their own configuration as before. No refusal is added.
- Release close still needs `main` checked out and current.

## Substantive changes

- **Reading another checkout.** A command that reads an order's worktree from another checkout validates that worktree's configuration version and `roots` section and reads nothing else of it. The order can add a section or elect a feature only its own kit knows. A malformed `roots` section still stops the lookup and names the worktree's `dotln.config.json`.
- **A drive's control plane.** The checkout on `main` is the control plane. When no worktree holds `main`, the primary checkout is, and status, why and the drive answer there. A linked checkout on `main` whose directory is unavailable no longer stops the drive's lookup: the primary checkout serves, as it already did for an order's write grant.
- **Where a drive's account is.** A drive keeps its account and counters under the control root of the checkout where it began. For a linked checkout, the primary checkout records its path and Git registration, and that registration gets one empty marker file per order. The account is found after a branch switch or a move. An offline checkout is named by its path relative to the primary, and its account returns when it is restored. After Git removes the checkout, the drive uses a surviving account in the current control plane or the primary, or starts a new one.
- **One drive of an order.** The drive's lock follows the primary checkout, so a second drive of the same order is refused whichever checkout starts it.
- **Integration from main.** Main's `worktree integrate`, run in an order's worktree, builds its paths from the order's roots and takes repository registrations and the plan-first election from its own checkout. An order's own integration reads its own settings, as its briefing does.
- **A stopped drive.** A drive that stops on a thrown failure prints its masked stop line and the account it saved. A refusal before any attempt prints the last recorded drive. A configuration error names `dotln.config.json`.
- **Guides.** The router's first instruction, the kit guide, product 07 and the operator reference say where a drive is started and where its account is read.

## Progressive polish

The installed hook wrappers and the harness manifest are regenerated, and their snapshot references and hashes change. A fixture manifest and the new fixture helper are declared as sources of the suites that use them, and two tests that plant a read failure in a copied module no longer depend on a function's exact signature. The publication lock, the release history and the starter's refresh record for v1.5.0 are refreshed.

## Evidence and compatibility

- **Compatibility:** a patch release. It removes two refusals and adds none. No command, record shape or configuration key is removed. `@dotln/skeleton` is 0.95.1, and the console pins it.
- **Verification:** the complete review run passed all 46 suites at code identity `770fb909ea23999a8ad6a730a7dff4973f0c7a88a222f8bac9e5d83c853e12cf` in 0 h 50 min. [Verification VER-001](../../verifications/WO-294/VER-001.md) failed the order on one regression in the drive's account lookup, the repair answered it, and [VER-002](../../verifications/WO-294/VER-002.md) and [the final review](FINAL-001.md) passed.
- **Known limitations:** no live host ran, and every launch in the evidence is a stand-in. An order started under an older kit keeps that kit's lookup for its own native Codex entry after a drive begins off `main` ([WO-294-D008](../../evidence/WO-294/decisions.md#wo-294-d008)). Reading the roots alone assumes an order has not changed what a root key means. The lookup still reads an owner record without a Git registration, a form no release wrote ([WO-294-D019](../../evidence/WO-294/decisions.md#wo-294-d019)).
- **Source:** tag `v1.5.1`, which release close cuts from the merged change. [The order's decisions](../../evidence/WO-294/decisions.md) record each site that moved and the command that showed it.
