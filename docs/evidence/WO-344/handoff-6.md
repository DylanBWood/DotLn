# WO-344 repair after VER-005

A session that resumes under a recovery control can now distinguish an abandoned question from a new one even if the runtime was missing at resume. When the runtime returns, the next eligible call hands over the new question once. If Claude Code already delivered it, the call adds nothing.

## What changed

The session hook records a turn reset on startup, resume and clear. Compaction keeps the queue open. When recovery is active and the runtime fails to load, the generated hook writes the reset itself. It adds no message text or advisory. The operator still gets the original recovery response if the journal is unavailable. In that case there is no guarantee that a later call can see the boundary.

The [repair decision](decisions.md#wo-344-d060) traces the missing reset to the compiler. The existing journal reader already knows how to use it. A user who closes a session with a message still queued should send it again after resuming.

## Checks for the verifier

| Evidence | Result |
| --- | --- |
| [VER-005 reproduction](controlled-resume.mjs) | Four failures in 12 before the change. All 12 passed on the integrated build. Each new question produced one receipt and each attached repeat produced zero. |
| Six new cases in `scripts/test-harness.mjs` | Both controls kept their replies. Startup, resume and clear recorded one reset each, a question survived compaction and a blocked journal left recovery available. |
| [Earlier failures](decisions.md#wo-344-d060) | All 31 retained cases from VER-001, VER-002, VER-003 and FINAL-001 passed. |
| [Independent review](decisions.md#wo-344-d063) | One combined review found zero issues. The worker ran 13 tests and checked nine consumers. Its checkout lacked the installed snapshot, so it tested installation in an isolated fixture. |
| Product run | `npm test -- --review` passed 44 checks and 121 fresh tasks in 1 h 11 min, including all three harness fixture shards, skeleton and Codex continuation. Both Git whitespace checks passed. |

Only the 21 lines recording the review and the generated index row changed between the reviewed tree and the product run. No source or test changed. The phase result in `handoff-6.json` records the subject, document checks, criterion judgments and dispatch counters. [Integration](decisions.md#wo-344-d061) left no authored conflicts. The final reviewer owns the assessment of carried claims.

## What the terminal recordings show

These [original recordings](README.md#terminal-results-for-the-release-notes-and-pull-request) used Claude Code 2.1.347 on the earlier implementation. They measured delivery during work. The combined recovery and runtime failure was exercised in fixtures. Its frequency in live sessions is unknown.

| Attempt | Waiting at check | First eligible call and hand-over | Host copy with same result | Answers |
| --- | --- | --- | --- | --- |
| [1](operator-turn/active-1-held-message-1.json) | Folder prompt blocked startup | — | — | — |
| [2](operator-turn/active-1-held-message-2.json) | Setup interrupted | — | — | — |
| [3](operator-turn/active-1-held-message-3.json) | Yes | 3 | Yes | 1 |
| [4](operator-turn/active-1-held-message-4.json) | Yes | 3 | Yes | 1 |
| [5](operator-turn/active-1-held-message-5.json) | Yes | 3 | Yes | 1 |

Both copies preceded the same model request, so these recordings cannot show which copy prompted the answer. [D007](decisions.md#wo-344-d007) gives the conditions for reopening the work.
