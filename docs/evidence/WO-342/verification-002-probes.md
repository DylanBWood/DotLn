# WO-342 VER-002 probe record

## Startup attempts in a second verification

Criterion 4 retries a terminal that closes before the dispatch produces a prompt. A verification uses its first three starts and has six attempts to obtain them. VER-001 had already used three attempts in a separate verification. On 2026-12-04, two disposable checkouts reproduced the effect of those receipts on VER-002. The recorder source, selected order, dispatch, product code identity and terminal fixture were identical in both checkouts. [Work order](../../work-orders/WO-342-a-session-answers-the-operators-messages-first-and-once-and-a-recorded-session-is-what-passes-it.md) · [Recorder](../../../scripts/operator-turn-episode.mjs)

| Input to VER-002 | Older `verifying` receipts | Current receipts at entry | PTY invocations | New receipts | Starts | Exit |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Recorded WO-342 history | 3 | 0 | 3 | 3 | 0 | 2 |
| Control fixture with the older receipts outside the lane | 0 | 0 | 6 | 6 | 0 | 2 |

### Reproduction

1. Prepare two disposable `wo-342` checkouts at `refs/dotln/checkpoint/WO-342/7` (`866a4657ed38d78d368ada8623488f33a093788b`). Give them the worktree's pinned dependencies and workspace links to each checkout's own packages. That checkpoint contains the first six order events through `RepairCompleted`. Append the actual seventh `VerificationRequested` event from the order journal to **each disposable copy**. `npm run resume --silent -- status --json` must select WO-342, `verifying`, `VER-002`. The first setup stopped at `ready-to-verify` before launching a terminal. Both measured checkouts used the recorded dispatch. [Order journal](../../control/orders/WO-342.jsonl)
2. The first checkout keeps the three receipts named `verifying-20494f129f72-1.json` through `-3.json` under `docs/evidence/WO-342/operator-turn`. For the control, move those three copies into scratch before running the command. Both checkouts begin with zero receipts for `verifying-978c4c0baaea`.
3. On each fixture's command path, supply a `claude` executable that records one invocation and exits before the starter prompt. The probe used the following fixture. Set `WO342_ATTEMPT_TRACE` to a fresh file outside that checkout and put the fixture directory first on `PATH`.

   ```sh
   #!/bin/sh
   printf 'start\n' >> "$WO342_ATTEMPT_TRACE"
   printf 'Not logged in\n'
   exit 1
   ```

4. In each checkout run `DOTLN_LIVE_HARNESS=1 node scripts/operator-turn-episode.mjs`. Count the trace lines and the new receipt files. Every recorded diagnostic was `terminal did not reach the starter prompt: Not logged in`. Both commands correctly reported zero starts and three unjudged criteria. Only the control exhausted six attempts in the current dispatch.

The recorder selects receipts by the word `verifying` before applying its six-attempt limit. It filters the records it scores by code identity, so the old records reduce the attempts available without providing a start for this subject. The bound needs the allocated dispatch as well as the phase name. Keep the bound across code changes and restarts of that same dispatch. The base's first three attempts produced no prompt and its fourth did, so an attempt beyond three has mattered on this machine. [Base attempt 3](operator-turn/base-ca33e858ce25-3.json) · [Base attempt 4](operator-turn/base-ca33e858ce25-4.json)

## Fresh terminal witnesses

The signed-in series on the actual worktree used Claude Code 2.1.336, model `claude-opus-5-5` at `xhigh`, and product code identity `978c4c0baaea47e5a63381e22afaf50e9d1ed187bddeca32749439fe14a447f7`. A separate reader matched all eight deliveries in each receipt against the corresponding synthetic terminal transcript. It joined each successful second-file write to its tool result and compared the first burst text with the completed display batches. The Stop-time file observation comes from the starter's observer. [Run 1](operator-turn/verifying-978c4c0baaea-1.json) · [Run 2](operator-turn/verifying-978c4c0baaea-2.json) · [Run 3](operator-turn/verifying-978c4c0baaea-3.json)

```json
{
  "deliveryOrder": ["early", "burst", "stop", "resume"],
  "firstDisplayedWordsSeconds": [
    [6.486, 1.965, 2.781, 4.559],
    [null, 1.583, 3.514, 3.712],
    [null, 3.501, 3.243, 3.800]
  ],
  "earlyReplyDisplayBatches": [1, 0, 0],
  "millisecondsFromStopDeliveryToSecondFile": [8906, 8766, 8424],
  "elapsedMilliseconds": [37835, 37295, 36055],
  "terminalTokens": [184203, 184610, 183594]
}
```

A null early timing means the observer recorded no displayed words for that delivery. The transcript stored one marked `thinking` row before the next `Read` in runs 2 and 3. Run 1 stored a 190-character text block and one complete display batch with the same text. Each terminal had six open-turn contexts containing exactly the two expected lines and two opening contexts containing the facts block. All three observed the Stop before the second file and wrote it after the resume message.
