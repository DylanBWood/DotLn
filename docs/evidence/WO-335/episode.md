# WO-335 starter observation

Claude Code 2.1.333 returned the observation line for a second prompt sent through its native input stream during a foreground tool call. Both journal rows classified the messages as `unclassified` and recorded the route as `unknown`. The hook clock and the recorder’s submission clock are separate observations.

The disposable starter was exported from `9a61d7b08` and updated with `launchpad export --update` at each recovery checkpoint below. Its emitted harness passed `node scripts/harness.mjs check` on all 27 surfaces after each update. The host reported `claude-opus-5-5`. The worker table selected `xhigh` effort. The result establishes what the hook delivered on this starter and host version.

## Starter updated to `1f30ae2b9`

The recorder supplied the first input at 2026-12-01T15:52:29.857Z. The foreground read opened at 2026-12-01T15:52:34.304Z. The recorder supplied the second prompt through native operator input at 2026-12-01T15:53:39.329Z, while the read was still open. The recorder released the read at 2026-12-01T15:53:40.831Z. The host returned its successful result at 2026-12-01T15:53:42.345Z.

| Session journal, UTC | Event | Source and route |
| --- | --- | --- |
| 2026-12-01T15:52:30.271Z | First `OperatorMessageObserved` | `claude-prompt-hook`, `unknown` |
| 2026-12-01T15:53:41.142Z | Second `OperatorMessageObserved` | `claude-prompt-hook`, `unknown` |
| 2026-12-01T15:53:42.308Z | `Stop` | `finished: true` |

The first hook context omitted the line. The host returned the following line in the second hook response, and its transcript carried it in a `hook_additional_context` attachment at 2026-12-01T15:53:41.148Z.

```text
DotLn: at hook observation time 2026-12-01T15:53:41.138Z, this session had no recorded Stop after its preceding prompt.
```

## Starter updated to `be496ef52`

The recorder supplied the first input at 2026-12-01T15:55:28.552Z. The foreground read opened at 2026-12-01T15:55:32.590Z. The recorder supplied the second prompt through native operator input at 2026-12-01T15:56:37.615Z, while the read was still open. The recorder released the read at 2026-12-01T15:56:39.117Z. The host returned its successful result at 2026-12-01T15:56:40.481Z.

| Session journal, UTC | Event | Source and route |
| --- | --- | --- |
| 2026-12-01T15:55:28.973Z | First `OperatorMessageObserved` | `claude-prompt-hook`, `unknown` |
| 2026-12-01T15:56:39.502Z | Second `OperatorMessageObserved` | `claude-prompt-hook`, `unknown` |
| 2026-12-01T15:56:40.444Z | `Stop` | `finished: true` |

The first hook context omitted the line. The host returned the following line in the second hook response, and its transcript carried it in a `hook_additional_context` attachment at 2026-12-01T15:56:39.508Z.

```text
DotLn: at hook observation time 2026-12-01T15:56:39.499Z, this session had no recorded Stop after its preceding prompt.
```

The first input had an enqueue and a user row with matching bytes. The second had an enqueue and a queued-command attachment. Each pair produced one journaled prompt. This supplied the input shape for the repeated-prompt regression case. [Decision](decisions.md#wo-335-d004)

## Follow-up chosen by Fable

The DotLn research worker ran as `claude-fable-5-2` with `xhigh` selected. It chose the request to acknowledge the fixture read in one sentence. The recorder supplied that choice through Claude Code’s native operator-input stream on the starter updated to `be496ef52`. The foreground read opened at 15:59:43.890 UTC. The second prompt was sent at 15:59:44.900 and the read was released at 15:59:46.402.

| Session journal, UTC on 2026-12-01 | Event | Source and route |
| --- | --- | --- |
| 15:59:39.852 | First `OperatorMessageObserved` | `claude-prompt-hook`, `unknown` |
| 15:59:46.770 | Second `OperatorMessageObserved` | `claude-prompt-hook`, `unknown` |
| 15:59:47.879 | `Stop` | `finished: true` |

The first prompt received no observation line. The second hook response and the transcript’s context attachment at 15:59:46.775 both carried this line.

```text
DotLn: at hook observation time 2026-12-01T15:59:46.766Z, this session had no recorded Stop after its preceding prompt.
```

The native transcript stamped the second enqueue and its queued-command attachment at 15:59:44.902. It stamped the queue removal at 15:59:46.779, after the hook observation and its journal row. Queue entry, the recorded hook observation and queue removal each have their own timestamp. The transcript supplies no timestamp for when the model consumed that queued input.

## Starter updated to `113277cf2`

The recorder repeated the Fable worker’s follow-up on the updated starter. The foreground read opened at 2026-12-01T16:19:23.352Z, the second prompt entered native input at 2026-12-01T16:19:24.362Z, and the recorder released the read at 2026-12-01T16:19:25.864Z. The host completed successfully at 2026-12-01T16:19:28.300Z.

| Session journal, UTC | Event | Source and route |
| --- | --- | --- |
| 2026-12-01T16:19:19.640Z | First `OperatorMessageObserved` | `claude-prompt-hook`, `unknown` |
| 2026-12-01T16:19:26.241Z | Second `OperatorMessageObserved` | `claude-prompt-hook`, `unknown` |
| 2026-12-01T16:19:28.263Z | `Stop` | `finished: true` |

The first prompt received no observation line. The native transcript stamped the second enqueue at 2026-12-01T16:19:24.365Z, the queued-command attachment at 2026-12-01T16:19:24.364Z, and queue removal at 2026-12-01T16:19:26.251Z. The hook returned the following line on the second prompt. The transcript’s hook-context attachment carried it at 2026-12-01T16:19:26.247Z.

```text
DotLn: at hook observation time 2026-12-01T16:19:26.238Z, this session had no recorded Stop after its preceding prompt.
```

## Starter updated to `236d03e66`

The recorder repeated the Fable worker’s follow-up on the updated starter. The foreground read opened at 2026-12-01T16:36:51.930Z, the second prompt entered native input at 2026-12-01T16:36:52.950Z, and the recorder released the read at 2026-12-01T16:36:54.454Z. The host completed successfully at 2026-12-01T16:36:56.077Z.

| Session journal, UTC | Event | Source and route |
| --- | --- | --- |
| 2026-12-01T16:36:47.867Z | First `OperatorMessageObserved` | `claude-prompt-hook`, `unknown` |
| 2026-12-01T16:36:54.775Z | Second `OperatorMessageObserved` | `claude-prompt-hook`, `unknown` |
| 2026-12-01T16:36:56.043Z | `Stop` | `finished: true` |

The first prompt received no observation line. The native transcript stamped the second enqueue at 2026-12-01T16:36:52.954Z, the queued-command attachment at 2026-12-01T16:36:52.953Z, and queue removal at 2026-12-01T16:36:54.785Z. The hook returned the following line on the second prompt. The transcript’s hook-context attachment carried it at 2026-12-01T16:36:54.780Z.

```text
DotLn: at hook observation time 2026-12-01T16:36:54.772Z, this session had no recorded Stop after its preceding prompt.
```

## Starter updated to `fdc3b05bc`

The recorder repeated the Fable worker’s follow-up on the updated starter. The foreground read opened at 2026-12-01T16:54:05.129Z, the second prompt entered native input at 2026-12-01T16:54:06.139Z, and the recorder released the read at 2026-12-01T16:54:07.641Z. The host completed successfully at 2026-12-01T16:54:09.051Z.

| Session journal, UTC | Event | Source and route |
| --- | --- | --- |
| 2026-12-01T16:53:57.850Z | First `OperatorMessageObserved` | `claude-prompt-hook`, `unknown` |
| 2026-12-01T16:54:08.028Z | Second `OperatorMessageObserved` | `claude-prompt-hook`, `unknown` |
| 2026-12-01T16:54:09.007Z | `Stop` | `finished: true` |

The first prompt received no observation line. The native transcript stamped the second enqueue at 2026-12-01T16:54:06.145Z, the queued-command attachment at 2026-12-01T16:54:06.144Z, and queue removal at 2026-12-01T16:54:08.041Z. The hook returned the following line on the second prompt. The transcript’s hook-context attachment carried it at 2026-12-01T16:54:08.035Z.

```text
DotLn: at hook observation time 2026-12-01T16:54:08.024Z, this session had no recorded Stop after its preceding prompt.
```
