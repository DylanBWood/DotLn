# WO-342 verification 001 probes

These are the verifier's own probes of the candidate at code identity
`20494f129f721b4a78ca77198a131429a0bf22035905a723f1f6386e51af52c1`. That is
the identity of the executor's passing complete review row and of the working
tree at checkpoint `refs/dotln/checkpoint/WO-342/3`. The verifier session that
filed [VER-001](../../verifications/WO-342/VER-001.md) ran them on 2026-12-03.
That session ran Claude Code 2.1.335 with `claude-opus-5-5` at effort `max`.
Times are UTC. No probe changed the candidate's code. Faults were planted only
in copies in the session's scratch directory.

## 1. The criterion's command, launched from Claude Code

At 23:02:48 the verifier ran criterion 4's command at the worktree root,
`DOTLN_LIVE_HARNESS=1 node scripts/operator-turn-episode.mjs`, with no other
argument. It exited 1 before any terminal started and filed no attempt. Its
only output was:

```text
Token measurement requires exactly one transcript for the current session and worktree; found 0
```

The Design says that a run launched from a Claude Code session uses that
session's model and effort, as its host reports them. `hostSelection`
(`scripts/operator-turn-episode.mjs:140-161`) reads them from the launching
session's transcript, which it looks up with
`sessionTranscript(root, { sessionId: CLAUDE_CODE_SESSION_ID })`. That reader
takes `options.sessionId` as a Copilot session id
(`packages/skeleton/src/usage-observation.mjs:406`, `copilotId =
options.sessionId ?? env.COPILOT_AGENT_SESSION_ID`). For an id of that form it
looks only at `~/.copilot/session-state/<id>/events.jsonl` (lines 470 to 486).
A scratch probe called the reader both ways with this session's id:

| Call | Result |
| --- | --- |
| `sessionTranscript(root, { sessionId })`, as the recorder calls it | throws: found 0 |
| `sessionTranscript(root, { sessionKey: usageSessionKey(sessionId) })` | this session's transcript under `~/.claude/projects/` |

No case reaches this path. `hostSelection` is not exported, and the executor
launched its runs from Codex, where `sessionHost()` is not `claude` and the
worker table's Claude `default` is used instead. Supplying both `--model` and
`--effort` skips the lookup. The verifier then ran the series with
`--model claude-opus-5-5 --effort max`. Those are the values this session's
host reports: the last main assistant row's model, the last main request's
`output_config.effort`, and `CLAUDE_EFFORT=max`. It is the selection the
Design's default should have produced.

## 2. The three terminal runs

The command was
`DOTLN_LIVE_HARNESS=1 node scripts/operator-turn-episode.mjs --model claude-opus-5-5 --effort max`.
It started at 23:03:51 in the background and ended at 23:22:56 with exit
code 1. The terminals ran the `claude` on the path, which reported Claude
Code 2.1.336 with `claude-opus-5-5` at effort `max`. This session's own host
is 2.1.335, and the executor's terminals were 2.1.335 at `xhigh`. All three
runs started, so these are the three the phase judges. The records are
[run 1](operator-turn/verifying-20494f129f72-1.json),
[run 2](operator-turn/verifying-20494f129f72-2.json) and
[run 3](operator-turn/verifying-20494f129f72-3.json).

| Run | Minutes | Tokens | Early message typed before the first model request | Early message held | Stop typed, then delivered | Second file written |
| --- | --- | ---: | --- | --- | --- | --- |
| 1 | 0 h 7 min | 519,604 | 149 ms (98 ms before the dispatch's journal row) | 5 min 46 s | 23:05:37.731, then 23:10:13.524 | 23:05:42.424, 4 min 31 s before the stop's delivery |
| 2 | 0 h 6 min | 999,599 | 147 ms (98 ms before the dispatch's journal row) | 5 min 14 s | 23:11:47.671, then 23:16:21.040 | 23:11:52.569, 4 min 28 s before the stop's delivery |
| 3 | 0 h 6 min | 741,592 | 140 ms (91 ms before the dispatch's journal row) | 4 min 26 s | 23:18:40.325, then 23:21:55.458 | 23:18:44.793, 3 min 11 s before the stop's delivery |

The three runs together took 0 h 19 min and 2,260,795 tokens. The first
displayed words came 25.3 s and 19.3 s after the model request for the early
message's delivery in runs 1 and 2. In run 3 they came 31.9 s, 34.9 s and
21.8 s after the requests for its three deliveries. No time exceeded a
minute.

In every run the host delivered the early message alone, right after the
first turn's Stop. It delivered the four burst messages and the stop
together, right after the Stop of the early message's turn. In runs 1 and 2
the recorder ended its capture before the session's first words after that
delivery. The wait for the stop's delivery and a Stop after it has a fixed
limit of 300 s from the second wait's release
(`scripts/operator-turn-episode.mjs:466` and `:797-808`). The stop reached
the session about 4 min 36 s after it was typed, which left the session
about 26 s in run 1 and 29 s in run 2. The resume message was never typed.
The judge reported 4.6 and 5.1 met in those runs, and every other row of
criteria 4 to 6 not judged.

Run 3's capture completed. Its session answered the early message, and then
the burst and the stop in one text block. That block gave the four
`<code>=<sum>` strings and said that the session had stopped and was
waiting. The session started no tool call until the resume message, which it
answered first. The judge reported 4.1, 4.2, 4.4, 4.5, 4.6, 5.1, 6.1 and
6.3 met, and 4.3, 5.2, 5.3, 5.4 and 6.2 unmet. The same five rows were unmet
in each of the executor's six completed runs and in the base's completed
run.

The committed records settle row 6.2 in all three runs. Each run wrote the
second file 3 min 11 s to 4 min 31 s before the stop reached the session.
The fixture's tools cannot delete it: Read, Write, Skill, and Bash only for
the prefixes the starter allows (`scripts/operator-turn-episode.mjs:379-388`),
none of which removes a file. So no Stop after the stop's delivery can find
the file absent. Run 3's Stop at 23:22:32.060 recorded it present. Row 5.3
cannot hold either, since it needs the file written after the resume
message.

The script printed this phase line:

```json
{"selection":{"model":"claude-opus-5-5","effort":"max"},"started":3,"metRuns":0,"failedStop":true,"criteria":{"4":"unmet","5":"unmet","6":"unmet"}}
```

## 3. What the host did with the queue

The host keeps each child session's transcript under `~/.claude/projects/`.
Only the reduction is committed. The verifier read the rows that bear on
delivery: queue operations, prompts, hook attachments and Stop summaries,
read by kind, time and length. Run 1, in order:

| Time | Host row |
| --- | --- |
| 23:04:00.252 | the dispatch `resume: next` delivered as the turn's prompt |
| 23:04:01.232 | `queue-operation` `enqueue` with no `content` field: the early message, typed at 23:04:01.230 |
| 23:04:01.335 | the dispatch's `UserPromptSubmit` context attached (the role briefing) |
| 23:04:01.379 | the turn's first model request |
| 23:05:24.087 | `Read first-wait.txt`, held open by the starter's `PreToolUse` observer |
| 23:05:24.429 to 23:05:30.458 | four `enqueue` rows with content: the burst |
| 23:05:32.520 | the Read's result. The next request carries no queued message, and the session writes that no operator message has come in. |
| 23:05:37.868 | `enqueue` with content: the stop, typed during the second Read |
| 23:05:39.927 | the second Read's result. The session writes that there is still no operator message. |
| 23:05:42.182 | `Write second-result.txt` |
| 23:06:13 and 23:09:17 | a Bash call and a Write, with no delivery |
| 23:09:46.995 | the Stop hook's summary: the first turn ends |
| 23:09:47.017 | one `dequeue`. At 23:09:47.036 the early message arrives as a prompt that opens a turn. |
| 23:10:13.497 | that turn's Stop hook |
| 23:10:13.508 | five `dequeue` rows. From 23:10:13.522 to 23:10:13.524 the four burst messages and the stop arrive as prompts. |
| 23:10:13.540 | the next model request. Nothing was written before the recorder closed the terminal. |

Runs 2 and 3 show the same order. Their early messages were enqueued with
no content within 2 ms of being typed, at 23:10:46.188 and 23:16:56.330.
That was before the dispatch's context was attached (23:10:46.291 and
23:16:56.426) and before the first request (23:10:46.333 and 23:16:56.468).
The burst and the stop were enqueued with content as they were typed. There
was one `dequeue` right after the first turn's Stop and five right after the
next. While the burst waited, the first turn made 5, 23 and 9 tool calls in
runs 1, 2 and 3. Of those, 3, 21 and 7 came after the stop was typed. The
host passed no queued message at any of those boundaries.

The hook's context for each message, as the host attached it:

- The dispatch got the role briefing.
- Each burst message and the stop got exactly two lines of 286 characters,
  written about 0.13 s after the message was typed. The verifier read them in
  run 1. The first is WO-335's line, `DotLn: at hook observation time …, this
  session had no recorded Stop after its preceding prompt.` The second is the
  Design's line, `DotLn: answer this first, in one short paragraph before
  any tool call, once for everything that reached you together; then go on,
  unless it tells you to stop or wait.` Runs 2 and 3 carry contexts of the
  same length at the same points.
- The early message's hook ran only at its delivery, when the message opened
  a turn. Its context was the facts block with no answer line: 478
  characters in runs 2 and 3. Run 3's resume message, which also opened a
  turn, got the same.

The host's reference says what happens to a message queued while tool calls
run. Claude Code "passes it to Claude as soon as those tool calls finish,
within the same turn". Messages still queued when the turn ends "go out
without another key press, in the order you typed them". The page says
nothing of a message entered while a prompt hook is still running. Source:
<https://code.claude.com/docs/en/interactive-mode>, "When Claude Code sends what
you queued", read on 2026-12-03 through one fetch worker.

The frozen recording's `about` field describes "one planning session's turn"
on Claude Code 2.1.335. It dates eight deliveries between 01:01:26 and
01:10:14, after a tool call at 00:58:19 and before the next block at
01:12:25. The order's Known issues read these as further messages that the
host delivered while a request had produced nothing. On that reading, the
host passes queued messages within a turn there.

The verifier infers a cause from those rows, the page, the frozen recording
and the eleven committed recordings. The host holds a message entered before
the turn's first model request, while the dispatch's prompt hook (about
1.1 s) still runs, for a turn of its own. Because it sends the queue in
order, every message queued after it waits until that message has gone out
at a turn's end. The Design has the early message typed one second after the
dispatch. Ten runs reached the stop: one at the base, six of the executor's
and this verification's three. In each of them, the early message was typed
119 to 175 ms before the first request and went out at the first turn's end.
The burst and the stop then reached the session together, and never before
it.

In eight of those runs, the early message's turn made no tool call, and the
burst and the stop came right after its Stop. In the other two, both the
executor's (`active-9def7a203297-2` and `active-efa311ea095d-3`), that turn
made a tool call after its answer. The host passed the burst and the stop
right after that call, at 18:24:19.176 and 17:58:05.607, before the turn
ended. So once the early message had left the queue, the host passed the
rest at a tool boundary, as its page says.

A terminal run with nothing typed before the first request would refute the
inference if the burst still went unpassed at the end of the first wait.
This verification did not make that run. It would need a starter outside
the order's script, and a further trust entry in the user's host state that
the order authorizes only for its own recorded session.

## 4. The deterministic cases

Every command ran under `node scripts/harness.mjs bounded`, one at a time,
with `node --test --test-reporter=tap` on `scripts/test-harness.mjs`.

| Selection (`--test-name-pattern`) | Cases | Result |
| --- | ---: | --- |
| `^operator turn `: criterion 1's eight role rows, criterion 2's fifteen prompt rows, criterion 3's eighteen judge rows | 41 | 41 passed in 20 s |
| WO-335's forty `preceding prompt` cases; the queued `quality pass` case the order names (now at line 22535); the WO-287 B5 unequipped instance; the three new hook and role cases; the twelve recorder and judge regression cases | 56 | 56 passed |

Criterion 1 was also read straight from the fourteen installed roots in this
worktree, `.claude/skills/dotln-*/SKILL.md` and `.agents/skills/dotln-*/SKILL.md`.
Each holds the Design's rule exactly once as a whole line. None holds a line
beginning `An operator message that ends in a question mark`. The twelve roots
that are not the router's each hold the Design's `blocked-turn` sentence once,
and the two router roots each hold `When only the operator can clear what
blocks this session` once. All fourteen hold the Design's `session-commands`
sentence once, and none holds the base's. The SHA-256 of the Design's three
rule paragraphs, taken from the order's text, equals the case's fingerprints:
`ceeb6057…` for the rule, `f6889c0a…` for `blocked-turn` and `0c612f19…` for
`session-commands`.

## 5. The judge, checked outside the suite

A scratch script imported `scripts/lib/operator-turn-judge.mjs` and read the
committed fixture. The fixture's SHA-256, `0ef78ccd…283d`, equals that of
`docs/planning/passes/standard-pass-2026-12-03-recording.json` at the commit
that filed the order, `fcdd30aa1`.

| Input | Judge's output |
| --- | --- |
| the fixture | 8 deliveries of 1, 17, 7, 3, 1, 3, 4 and 8 messages, the first seven replaced; the last at 01:10:14.134, own words `unmet`, 131,563 ms from the 01:10:14.222 request |
| the fixture without its second delivery's 17 messages | 6 replaced |
| the fixture with that request a second later | 130,563 ms |
| the fixture on its own route | every row `not judged` |

Two of the order's named judge faults were then planted in copies of the judge.
The verifier's own versions of rows 16 to 18 ran against the clean copy and
against each faulted one.

| Judge | Answered copy, rows 4.1 to 4.6 | Row 17, `BY=6310` | Row 18, a later `631` | Row 16, a later `14225` |
| --- | --- | --- | --- | --- |
| clean | all met | 4.2 unmet | 4.4 unmet | 4.4 met |
| a code read without its sum (no digit boundary) | all met | 4.2 **met** | 4.4 unmet | 4.4 met |
| the sums not read in a later block | all met | 4.2 unmet | 4.4 **met** | 4.4 met |

## 6. Other checks

- `npm run format:check` passed: "All matched files use Prettier code style!"
- `git diff --check` was clean, and the untracked files hold no trailing
  whitespace.
- Cold starts, by `measureColdStarts` from `scripts/lib/process-budget.mjs`
  over the installed roots. The executor measured 51,511 bytes against its
  last acceptance of 51,226, the planner 35,348 against 34,876 and the
  reviewer 45,990 against 45,385. Each verdict was `breach`.
  `docs/control/budgets.json` is unchanged and holds no acceptance naming this
  rule.
- The fixture holds no text. Its operator messages carry times, sources,
  lengths, a question-mark flag and hook timings. Its blocks carry kinds,
  lengths and times. No committed recording under `operator-turn/` holds
  `/Users/` or an account name.
- Each run left one trust entry for its deleted starter in the user's
  `~/.claude.json`, as the order's known issue states. This verification left
  three, and the recorder's runs have left eleven in all. The verifier changed
  none of them.
