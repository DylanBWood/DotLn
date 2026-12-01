# WO-335 final review 001 probes

The final reviewer's own probes of the candidate at code identity
`8e6a716bfc38e4ef1f0edfc7b3903af5c6315b184799024a5eeac8f4ad4f31d8`, on base
`9a61d7b08`, which is also the integrated base. They were run on 2026-12-01
by the session that filed [FINAL-001](../../final-reviews/WO-335/FINAL-001.md).
Every case ran under `node scripts/harness.mjs bounded`, one process at a
time. No probe wrote to the repository's code, and no gate was run.

## The criterion's rows on the integrated tree

`node --test --test-name-pattern='^preceding prompt (0[1-9]|1[0-2]) ' scripts/test-harness.mjs`
ran in the worktree itself, from 22:06:36 to 22:06:47 UTC. All twelve cases
passed. `node scripts/harness.mjs check` had passed immediately before it
(37 generated surfaces), so the cases ran the emitted hooks the candidate
holds.

## How the added cases ran

The added cases use the order's own `precedingPromptCase`, which invokes the
emitted session and finish hooks in a fresh fixture. To add cases without
touching the candidate, the worktree was copied into session scratch as APFS
clones, without its Git pointer, `.runtime` and `docs/control/local`. `cmp`
found the copy's compiled `packages/skeleton/dist/src/harness-host.js` and its
`scripts/test-harness.mjs` identical to the candidate's before the cases were
appended. The copy's test file takes its source root from its own location,
so each fixture ran the copy's compiled hook.

## Results

`--test-name-pattern='^preceding prompt (01|R[1-4]) '`, one process, from
22:12:19 to 22:12:24 UTC.

| Case | Sequence | Expected | Result |
| --- | --- | --- | --- |
| 01, the order's first row, as the control | an open prompt, then a follow-up | the line | passed |
| R1 | a second message is journaled while the first turn is open; the turn records its Stop; the host delivers the second message; then a follow-up | the line on the second message, none on the follow-up | passed |
| R2 | the host queues a message while the first turn is open and runs no hook; the turn records its Stop; the hook then observes the queued message | no line | passed |
| R3 | a second message is journaled while the first turn is open; the host queues it; an interrupt; the host removes the queue entry; the same words are sent again; then a follow-up | the line on the second message, none on the resent one, the line on the follow-up | passed |
| R4, the verifier's V8 | R3 without the hook's row for the queued message | none on the resent message, then the line on the follow-up | failed: the follow-up got none (`0 !== 1`) |

## What the cases show

- **R3 and R4 bound the first follow-up of VER-001.** R4 is the input of
  [WO-335-D010](decisions.md#wo-335-d010) and still fails as that record
  says. R3 is the same transcript with one difference: the hook journaled the
  queued message when it was sent. The journal then holds one row for those
  words, the stale enqueue is not counted as a new submission, the resent
  prompt's cursor is the hook's file extent, and the follow-up gets the line.
  The failure therefore needs a queued message that no hook observed before
  the interrupt.
- **R1 and R2 are the Design's rule and no finding.** A Stop names no prompt,
  so the hook gives no line once a Stop row stands after the journal's last
  prompt row. R1 and R2 show where that leaves a message without the line.
  Neither sequence is in a host record this review read (below).

```js
// R3, appended to the scratch copy of scripts/test-harness.mjs. R4 omits the
// first three statements of the arrangement.
precedingPromptCase(
  "R3 gives the line after a resend whose removed enqueue the hook journaled",
  true,
  (f) => {
    const queued = f.submit("Resend this");
    assert.equal(finalReviewLines(queued), 1, "the queued message itself");
    f.enqueue("Resend this");
    f.user(precedingFixtureInterrupt);
    f.append({
      type: "queue-operation",
      operation: "remove",
      content: "Resend this",
    });
    const resent = f.submit("Resend this");
    assert.equal(finalReviewLines(resent), 0, "resent after the interrupt");
    f.user("Resend this");
  },
);
```

`finalReviewLines` counts the lines of a hook result's context that start
`DotLn: at hook observation time `.

## The recorded host session of 2026-11-23

The order's first carry-in rests on the session the planning pass of
2026-11-23 read, on Claude Code 2.1.330. Its journal is in the main checkout's
ignored harness directory. This review read the event name, typed event,
source, route, field names and time of its prompt, Stop and session-start
rows from 22:30 to 23:20 UTC, and nothing else. A journal row holds a digest
of a prompt and never its words. Every line of the file parses.

| Time, UTC | Row |
| --- | --- |
| 22:32:55.998 | Stop, `finished: true` |
| 22:37:49.912 | prompt, `claude-prompt-hook`, route `unknown` |
| 22:38:17.186 | Stop, `finished: true` |
| 22:38:25.566 | Stop, the finish hook's outcome row |
| 22:44:16.082 | prompt, `claude-prompt-hook`, route `unknown` |
| 22:44:26.424 | prompt, `claude-prompt-hook`, route `unknown` |
| 22:46:09.822 | prompt, `claude-prompt-hook`, route `unknown` |
| 22:46:31.503 | prompt, `claude-prompt-hook`, route `unknown` |
| 22:50:29.519 | prompt, `host-agent-handback`, route `mid-turn` |
| 22:52:01.584 | session start, the session hook's outcome row |

The pass's timeline has the host queue the message of 22:44:26 while the
session was answering the one before it, and hand it over at 22:45:38. The
journal holds one prompt row for that message, written when it was sent. No
Stop row of any shape follows 22:38:25.566 before 23:20. So on that host the
hook ran once for a queued message, when it was sent, and the host delivered
it without running the Stop hook first. By the journal alone, the candidate
would have found an open preceding prompt at each of the three prompts from
22:44:26 to 22:46:31. The transcript's side of that interval was not read.

## Limits

- No message was sent to this session while its own turn was running, so the
  live path rests on the executor's [starter episode](episode.md) and the
  verifier's live notification.
- The 2026-11-23 journal is one session on one host version. What 2.1.333
  does with a message the operator types while a turn runs was not observed:
  the starter episode supplied its second prompt through the host's native
  input stream, where the hook's row came 1.9 s after the host queued the
  message and just before the host removed it from its queue.
- R1 to R4 are fixtures of sequences no recorded transcript shows.
