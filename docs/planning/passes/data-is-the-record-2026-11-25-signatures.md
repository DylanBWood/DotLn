# The room's signatures, planning pass of 2026-11-25

A record of
[the planning pass of 2026-11-25](data-is-the-record-2026-11-25.md). The
room's last act was for each of its four seats to sign the SHA-256 of
[the manifest](data-is-the-record-2026-11-25-manifest.md) of the final
files, or to put on record why it did not. The manifest was built twice,
because the first signatures showed one order wrong. This record was
written after the second manifest, which does not list it.

## The first manifest

It listed 79 files at commit `fad230bde`, and its SHA-256 was
`6e3a34c4727e740cb39b6a2daad644cc6c3c4295a3bb7c524f727243dc83887e`. The
seats were asked at 03:22Z on 2026-11-29 and had all answered by 03:25Z.
It was never committed, since the second took its place, and its bytes
are kept in the ignored planning lane.

| Seat | Model, as its host reports | Answer | Dissent |
| --- | --- | --- | --- |
| Claude Opus 5.5 | `claude-opus-5-5` | Signed | None |
| Claude Fable 5.2 | `claude-fable-5-2`, with no readback of effort | Signed. It computed the digest from the manifest's bytes and matched the 79 rows against the commit and against the files changed from `main` | None beyond the one the planning document records for it |
| GPT-6.2 Astra | Launched as `gpt-6.2-astra`. The seat says its host reports the GPT-6 family | Signed | None |
| GPT-6.2 Sol | Launched as `gpt-6.2-sol`. The seat says its host reports a GPT-6 model and no exact name | Did not sign | Its block follows |

**Sol's block, in its words,** without its link to the order's line:

> WO-293, Design “The drive,” and criterion 5 row 12. The filed rule gives the recorded `advise` level precedence, so the drive still stops after the owner sets `judgment-bound` to `off`. Replace the level rule with “For a pending repair, the drive uses the root’s current `judgment-bound` level. A recorded hold requires the owner’s accepted ceiling to release it.” Replace row 12 with “Given `needs-fix` after three failed verifications, with the last judgment recorded at `advise` and the root now set to `off`, `routeOrder` returns action `fix`.”

## What the chair did with it

The brief had said that the chair changes a filed order only where a
seat's text shows the order wrong as filed, and that anything else is
recorded as dissent.

- **It checked the block against the text, and Sol was right.** A failed
  judgment records the level the stop had when it was made, and WO-293 had
  a drive take the level from the last judgment's event. The order's own
  `stop.next` prints the stop set to off as a way on, its assumptions say
  the owner can do that, and
  [the page](../../product/14-how-work-runs.md#3-what-ends-an-order) says
  that set to off nothing stops. With the rule as filed, none of that held
  for a drive that had already stopped.
- **It corrected WO-293 in five places and no other order.** The drive's
  level rule and row 12 of the fifth criterion are Sol's text. The reason
  the order gives for recording the level now excepts the drive. The chair
  appended a row 19, the mirror of row 12, so that the rule is pinned in
  both directions, and the control names both rows.
- **It probed `main`'s route on both rows' inputs.** Each gives
  `verification-bound`, so each row fails at the base as the criterion
  form requires.
- **It did not bend the kit's rule.** The kit refuses a changed criterion
  on a judged order unless a hold's disposition or an amendment the
  operator authorized binds the new text. Neither existed. The ledger
  registers the correction as a pass of 2026-11-29, and a fresh refuter
  judged WO-293 alone
  ([receipt](../refutations/2026-11-29-planning-d8d392a395a083be-074.md)):
  aligned with findings, no hold, nine known issues, each on the order's
  catalog row.
- **It ran the gates again** on the corrected plan, and they pass. The
  planning document's last section has the runs.

## The second manifest

It lists 81 files at commit `38679aaf9`, and its SHA-256 is
`2a5d7df3eba69923d82ba716aa94d8b5a9d4ab88024b6f9334d74ea904a74a6e`. The
seats were asked at 03:55Z on 2026-11-29, and the only thing put in
question was the correction. All four had answered by 03:58Z.

| Seat | Model, as its host reports | Answer | Dissent |
| --- | --- | --- | --- |
| Claude Opus 5.5, the author of WO-293 | `claude-opus-5-5` | Signed | None |
| Claude Fable 5.2 | `claude-fable-5-2`, with no readback of effort | Signed. It computed the digest again, matched the 81 rows, read the five changes against the order and the page, and probed `main`'s route on the inputs of rows 12 and 19 itself, with the same result | None. It adds that Sol's block was right and that it had signed the first manifest without finding the rule |
| GPT-6.2 Astra | Launched as `gpt-6.2-astra`. The seat says its host reports the GPT-6 family and no exact model | Signed | None |
| GPT-6.2 Sol | Launched as `gpt-6.2-sol`. The seat says its host reports a GPT-6 model | Signed | None |

All four seats signed the second manifest, and none dissents from it. The dissents the seats recorded in the rounds stand in the planning document, under "The room".

## What the signatures cost

The two Claude seats were re-tasked twice each. Their host reports about
0.9 million tokens for each run of the Opus seat and between 0.35 and 0.38
million for each of the Fable seat's. The two Codex seats were launched
twice each and
reported 292,118 tokens between them over the four launches. The
second judgment used 164,760 tokens in seven minutes. From the first
request for signatures to the last answer the step took 36
minutes, of which the first signatures took three.
