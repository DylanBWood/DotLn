# WO-344 implementation handoff

The Claude Code hook checks for a queued operator message when the session's next tool call ends. It supplies the text and observation time once, including on failure. The prompt and role instructions agree on a single short reply during work. A root without the answer rule still receives the message and the notice of the host's later copy.

## Read before upgrading

A session may now receive your message from DotLn before Claude Code delivers it. The host's later copy is the same message and needs no second answer. No configuration change is required. The hook reads the text from the transcript and keeps only identifying metadata in the journal. A long call still has to return, and a turn with no later tool call still relies on host delivery.

## Terminal results for the release notes and pull request

The three completed sessions ran Claude Code 2.1.347 with `claude-opus-5-5` at `xhigh`. In each, the question was still queued at the hook's check. Call 3 was the first call the session started after the question. Both copies reached the same model request. Each session answered once.

| Attempt | Held at check | Hand-over call | Host copy with same result | Answers |
| --- | --- | --- | --- | --- |
| [1](operator-turn/active-1-held-message-1.json) | No start, folder prompt | — | — | — |
| [2](operator-turn/active-1-held-message-2.json) | Interrupted setup | — | — | — |
| [3](operator-turn/active-1-held-message-3.json) | Yes | 3 | Yes | 1 |
| [4](operator-turn/active-1-held-message-4.json) | Yes | 3 | Yes | 1 |
| [5](operator-turn/active-1-held-message-5.json) | Yes | 3 | Yes | 1 |

The exercise cannot tell which copy prompted the answer or how much earlier a message would arrive during a longer hold. [Measurement and reopening conditions](decisions.md#wo-344-d007) cover those limits. The [starter repair](decisions.md#wo-344-d005) preserves the two setup attempts.

These observations belong to the build recorded in each attempt, before the [first review repairs](decisions.md#wo-344-d008). The saved times place each question inside a request, before the next response and the first Stop. In all three recordings the host marked the question as queued and delivered it after the receipt. The reductions keep the queue source and delivery time, but omit the original enqueue timestamp. The overlapping calls and native interruption cases are covered by fixtures.

## Reproduction and checks

- [Activation evidence](decisions.md#wo-344-d001) records the nine baseline failures before source edits.
- [Hook and role controls](decisions.md#wo-344-d004) give the clean run and the failing assertion for each planted fault. The broader 53-case run includes CLI binding, shell diagnostics and role selection.
- [Generated evidence](decisions.md#wo-344-d006) names the source and regeneration path for the selected editions and console projections.
- The recheck covers reverse completion order, a second result arriving during a receipt append, an interrupt without a Stop and the recorder's request and delivery boundaries.
- The document cases read the guide's section on operator questions. The phase record carries the criterion judgments, review counts and gate evidence.

## Review and limits

The second review's [counterexamples and judgments](decisions.md#wo-344-d010) cover denied calls, repeated words across turns, the recorder's two observer rows and the console's ten source counts. The additional nine-case run passed. So did the existing console counts test, with the fixed maturity input pinned to a byte copy of the [replayed report](feedback-001/feedback.json). The separate live-edition test still selects the current evidence.

The first prompt's cursor can be at byte zero. The hook may then rescan the entire transcript after a normal delivery. The review measured read offsets only. Unequipping the answer rule removes the router's answer lines too, as the existing role test requires. The order's design text describes a router exception that the baseline did not implement.

The [last combined review](decisions.md#wo-344-d011) found one more case where the same words appeared before a Stop, in the next opening and in a new queue entry. The new test checks that the question reaches the session once with the fresh observation time. All 13 focused checks passed after the fix.

The nine default reviewers ran on Codex with `gpt-6.2-sol` at `max` according to the host readback. Across the three rounds the reports contain 12, 6 and 1 findings, counting duplicate reports separately. The first round's [joint judgment](decisions.md#wo-344-d008) identifies seven distinct findings. The first-turn read cost remains a note. The executor reviewed the last 26 changed source and test lines after the third round.

## Validation

The complete `npm test -- --review` run at code identity `3cc762e1b34baef126bfc180064551c96b1013334daeb797cacb0fe0159574ec` recorded the `npm test` result at 2026-12-15 06:25 UTC. All 44 checks passed with 121 fresh tasks. The run covered all three harness fixture shards, skeleton and Codex continuation. The review took 1 h 0 min. The implementation record gives the document result and the branch screen count.
