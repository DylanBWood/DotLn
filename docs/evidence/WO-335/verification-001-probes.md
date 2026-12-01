# WO-335 verification 001 probes

The verifier's independent probes of the candidate at code identity
`8e6a716bfc38e4ef1f0edfc7b3903af5c6315b184799024a5eeac8f4ad4f31d8` (the
identity of the executor's passing complete review row). They were run on
2026-12-01 by the verifier session that filed
[VER-001](../../verifications/WO-335/VER-001.md). Every probe ran under
`node scripts/harness.mjs bounded`, one process at a time. No probe wrote to
the repository's code.

## How the probes ran

The case runner is the order's own `precedingPromptCase` in
`scripts/test-harness.mjs`, which invokes the emitted session and finish hooks
in a fresh fixture. To plant faults and add cases without touching the
candidate, the verifier copied the worktree into its session scratch as APFS
clones. The copy omits `.git`, `docs/control/local` and `.runtime`. The
copy's compiled `packages/skeleton/dist/src/harness-host.js` was byte-identical
to the candidate's. The copy's test file computes its source root from its own
location, so each fixture took the copy's compiled hook. Each fault was
planted from a saved pristine copy. Each edit had to match exactly once. The
pristine bytes were restored and compared after each run.

## Criterion 1 rows and their controls

`--test-name-pattern='^preceding prompt (0[1-9]|1[0-2]) '`, one process per
fault. "Fails" is an `ERR_ASSERTION` on the case's line count, shown as actual
and expected.

| Planted fault (compiled hook) | Rows that failed | Assertion | Criterion's Control |
| --- | --- | --- | --- |
| None | none, 12 of 12 passed | — | — |
| No line ever: the line field set to `undefined`, as at the base | 1, 2, 12 | `0 !== 1` | Rows 1, 2 and 12 fail at the base |
| The line on every message: `preceding?.line` replaced by the line itself | 3, 4, 5, 6, 7, 8, 9, 10, 11 | `1 !== 0` | Rows 3 to 11 fail under the line on every message |
| An interrupt read in its first form alone | 4 | `1 !== 0` | Row 4 |
| Decide from the tolerant readers: the transcript's `unreadable` callback and the journal's row-count callback emptied | 9, 11 | `1 !== 0` | Rows 9 and 11 |
| Pass over the host's rows: the preceding prompt must have a source other than `host-task-notification` or `host-agent-handback` | 12 | `0 !== 1` | Row 12 under the fault that passes over the host's rows |

Each row failed only under its named fault, and the twelve rows passed on the
unfaulted copy. This reproduces the record of
[WO-335-D002](decisions.md#wo-335-d002) independently.

## The live host

- **A host task notification mid-turn (criterion 1 row 7).** The verifier
  session ran on Claude Code 2.1.333 with the candidate's emitted hooks. Its
  `resume: verify` prompt had been journaled with no Stop after it when it
  started a background command. The host delivered the command's
  `<task-notification>` mid-turn. The hook journaled it with source
  `host-task-notification`, route `mid-turn` and route source
  `host-task-notification-envelope`. The context it returned held the
  observed-facts block and no `DotLn: at hook observation time` line.
- **The host's order of rows for that queued delivery.** In the session's
  transcript, the `queue-operation` enqueue was written first, and the hook's
  saved cursor was that enqueue's byte position. Then came the hook's journal
  row at 18:42:52.688 UTC, the `queue-operation` remove at 18:42:52.704, and
  only then the `queued_command` attachment. The attachment carries the
  enqueue's earlier timestamp but was written after the remove.
- **An idle prompt.** The same session's typed `resume: verify` was saved with
  the cursor at the transcript's extent at hook time, before the host wrote
  that prompt's row. The operator's earlier `/model` local command wrote no
  prompt row to the journal.
- **The form of an interrupt.** The verifier read the structure only, with
  no content, of every row mentioning the interrupt marker in this project's
  own Claude Code transcripts (28 files). Every interrupt the host wrote was a
  `user` row whose `message.content` is one `text` part holding exactly
  `[Request interrupted by user]`: 14 rows on 2.1.317, 2.1.318, 2.1.321,
  2.1.322, 2.1.330 and 2.1.332. Each is the form the hook detects and the
  fixtures write. Every other mention was text inside a larger record: a tool
  result or tool input, a queued message, or a copy of an API request. No
  transcript in that set holds the `for tool use` form, and no 2.1.333
  transcript in it holds an interrupt.
- **When an interrupt is written.** The one interrupt in that set followed by
  another prompt (2.1.330) was written 47.4 s before that prompt's row. A
  prompt hook at the next message would have read it.
- **Queue rows around interrupts.** Seven of the 14 interrupts had queue
  entries among the rows before them. In each, every entry had been dequeued
  or removed before the interrupt. No transcript in the set shows a message
  still queued when its turn was interrupted.

## Variations

These are cases the verifier appended to its scratch copy of the test file.
The real-transcript cases read a copy of the verifier session's own 2.1.333
transcript, split at its first queue entry. Its path and contents are not
recorded here.

| Case | Expected | Result |
| --- | --- | --- |
| V1, an interrupt whose content is a plain string | no line | passed |
| V2, a worker hand-back journaled after a Stop, no Stop after it, then an operator message | the line | passed |
| V3, two operator follow-ups in one turn | the line on each | passed |
| V4, a Stop, then a `compact` session start | no line | passed |
| V5, a tool-use interrupt after a rejected tool result, as the host writes it | no line | passed |
| V6, the preceding prompt followed by the real transcript's rows: assistant, tool, queue, attachment and hook rows | the line | passed |
| V7, V6 with an interrupt appended | no line | passed |
| V8, constructed: a queued message, an interrupt, a `remove` of that queue entry, the same words sent again, then a follow-up | no line on the resent message, then the line | failed: the resent message got no line, as expected, but the follow-up also got none (`0 !== 1`) |
| V9, a hook timed over 24 valid rows of 1.5 MiB, with an intact and with an old torn journal | measurement | 121–122 ms with an intact journal, 145–146 ms with old damage |

V8 is the input of [WO-335-D010](decisions.md#wo-335-d010). The resent
prompt's saved cursor is the position of the stale enqueue, which the
implementation reads as a native submission awaiting delivery because it does
not read `remove` rows. The next follow-up's interval then starts before the
interrupt. No recorded transcript shows this sequence (above), so it is a
constructed input.

```js
// V8, appended to the scratch copy of scripts/test-harness.mjs.
precedingPromptCase(
  "V8 characterizes the same words resent after a removed queue and an interrupt",
  true,
  (f) => {
    f.enqueue("Resend this");
    f.user(precedingFixtureInterrupt);
    f.append({
      type: "queue-operation",
      operation: "remove",
      content: "Resend this",
    });
    const resent = f.submit("Resend this");
    assert.equal(
      (resent.hookSpecificOutput?.additionalContext ?? "")
        .split("\n")
        .filter((line) => line.startsWith("DotLn: at hook observation time "))
        .length,
      0,
      "resent message after interrupt",
    );
  },
);
```

## An extent-only rule

[WO-335-D011](decisions.md#wo-335-d011) rests on this run. Two edits to the
compiled hook: always save the hook's file extent as the cursor, and return no
line when the preceding prompt has no saved cursor. Then every
`^preceding prompt ` case ran: the executor's 40 and the verifier's V1 to V9.

| Result | Cases |
| --- | --- |
| Passed, 43 of 49 | 01–12 (all criterion rows), 13–24, 26–32, 35, 37, 38, V1–V9 (V8 included) |
| Failed, 6 of 49 | 25 and 36, which expect the line from a legacy journal through the digest fallback; 33, 34, 39 and 40, which expect no line after a queued message delivered across an interrupt |

## Limits

- The verifier could not send a message itself while a turn was running. The
  operator's mid-turn message rests on the executor's
  [starter episode](episode.md) and on V3 and V6.
- No 2.1.333 interrupt was observed. The `[Request interrupted by user]` form
  rests on 2.1.317 to 2.1.332. The `for tool use` form was not observed in
  this corpus, so it rests on the order's citation and the fixtures.
- No host was observed ending a turn on an API error. The executor's
  [WO-335-D007](decisions.md#wo-335-d007) records the same boundary as
  unobserved.
