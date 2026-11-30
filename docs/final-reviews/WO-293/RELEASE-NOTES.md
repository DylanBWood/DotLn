## Release overview

Core now pauses a work order after three failed judgments in one activation. Verification and final review share the count. Run `npm run resume -- status` to see how many judgments have failed, the ceiling and the command to release a held order.

## Read before upgrading

- In core, the third failed judgment holds the order. Release the hold by authorizing `accept-overrun failedJudgments` with an absolute ceiling above the current count.
- In an exported instance, the default level is `advise`. An attended session sees the advisory and can proceed to repair. A drive stops before another repair at the third failure unless the owner sets `judgment-bound` to `off`.
- The drive previously stopped at three failed verifications or two failed final reviews. It now stops at three failed judgments of either kind. Two failed final reviews can therefore be followed by a repair. Two failed verifications followed by a failed final review reach the limit.
- Update tools reading `status --json` to accept schema version 2. Its new `judgments` object gives the failed count, ceiling, level and held flag. A null ceiling means unlimited. The level comes from the last failure that recorded one, or from the root's setting if none did. The drive reads the root's current setting. Changing that setting leaves an existing hold in place.
- New failed verification and final-review events carry `judgment` and `returned` in the existing control-log schema. Read these fields when present. Older failures lack them, and passing results omit them.
- On a fresh host, have the kit's C compiler prerequisite available before activating an order. Lifecycle writes that use the checkout lock can now build its native helper before the first gate runs.

## Substantive changes

A failed result records the count, effective ceiling, stop level and what the judgment returned in one completion event. The returned items identify the report, plainly unmet criteria and blocking findings. Retrying an accepted result with the same actor, verdict and report bytes reuses the completion. A conflicting retry identifies the existing completion.

A verification or final review ending in a hold counts as a finished drive attempt. While held, the order has no next dispatch. Its last board beacon ages and status remains available. At the advisory ceiling the drive offers an attended repair, a higher ceiling for the activation or the root's `off` setting.

## Progressive polish

Both installed router instructions name the `held` and `judgment-bound` stops. The kit guide illustrates how much further an order can proceed when its owner raises the ceiling. [When an order keeps failing](../../KIT.md#when-an-order-keeps-failing)

## Evidence and compatibility

DotLn v1.6.0 builds on v1.5.1 at `e0a7049f8` and carries `@dotln/skeleton` 0.96.0. Older failed completions count toward their activation. Replaying them preserves the recorded phase, and their returned items remain unknown. A passing judgment preserves the count. A new activation starts at zero.

All seven criteria passed. Verification replayed 210 historical order logs, and the complete review run passed all 46 required suites at the reviewed code identity. [Verification](../../verifications/WO-293/VER-001.md) · [Final review](FINAL-001.md) · [Baseline controls and fault probes](../../evidence/WO-293/decisions.md#wo-293-d004--one-completion-owns-the-count-the-returned-items-and-any-hold)
