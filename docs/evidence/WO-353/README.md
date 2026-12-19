# WO-353 implementation handoff

The short publish command now takes its subject from the order and its title from the first heading of the body it will send. A passing final review prints a runnable line even before the records commit exists. Publication stays a separate action. Existing explicit flags still work.

The most useful verification case is the recorded draft in `scripts/test-target-worktree-publish.mjs`. It changes the heading after the draft, runs the printed line in the target checkout, then runs the refusal's last line there. The draft branch survives the title change. Only the matching reviewed head advances the command to the launchpad records. The clean case exercises a records-only child and an already open request.

## Checks and limits

- The third complete review passed 47 suites with 124 fresh tasks. The second document run passed all 29 suites. The earlier failures and their corrections are in [D009 through D013](decisions.md#wo-353-d009). The branch screen found zero refuse-mode lines and zero context-mode lines to read in 109 files before the last document gate.
- The [Claude Code session](host-session.md) observed an allowed replacement for a piped planning publish, one local push, a recorded pull request and a continuing turn. The host ran in default permission mode. The stream had no independent shell trace. Automatic classification of all shell commands remains untested. All publication effects used disposable local repositories and a recording forge.
- A draft or a different head cannot establish publication of the reviewed change. A historical log without the matching head may therefore leave a drive waiting. Unmapped title symbols use `chore`. An ambiguous update merge can still need the explicit `--from` option.
- The [upgrade wording](decisions.md#read-before-upgrading) is ready for the final reviewer. It gives the body locations, the harness installation step and the request for observations under `autoMode.classifyAllShell`. The [trial](decisions.md#wo-353-d004) calls for counting altered calls again at the fifth following release.

## Review

| Round | Reports | Findings | Fixed | Recorded |
| --- | --- | ---: | ---: | ---: |
| [1](decisions.md#wo-353-d006) | Criteria, design, consistency, combined | 22 | 18 | 4 |
| [2](decisions.md#wo-353-d007) | Four rechecks | 11 | 3 | 8 |
| [3](decisions.md#wo-353-d008) | Combined review of the changes since round 2 | 4 | 2 | 2 |

The counts include each reviewer's finding. D006 also groups the first round into 17 distinct judgments. Four submissions lacked a required trace and were replaced on the same inputs. The nine accepted reports came from 13 worker launches. The two live Claude sessions were separate.

The executor inspected the changes after round 3. They cover the close diagnostic, journal assertions, portable fixture and snapshot checks, shared heading rule, test forge, redaction check, shell separator and document corrections. The [phase record](handoff-1.json) gives the line count, judgments, actor and usage cutoffs.
