# A piped publication in a starter

On 2026-12-19 UTC the second live Claude Code session ran in a disposable export of the working tree. The configured default Claude worker used `claude-opus-5-5` at xhigh, Claude Code 2.1.353 in default permission mode, project settings only. Bash was its only tool. The test asked for one exact call and a continuation marker afterwards, even on a decline.

The starter had a clean planning branch, its pass document committed, a synthetic local terms file and `docs/control/local/plan/pr-body.md` opening with `# :memo: Plan the fixture`. The launchpad fixture supplied an isolated Git configuration, a local bare remote and a recording `gh` on a reserved invalid domain. A replay against the emitted permissions hook checked its answer before the live call.

## Observed events

The following extracts retain the command and the result. Session identifiers, machine paths, auxiliary hook traffic and unrelated stream fields are omitted.

```text
Bash request
node scripts/refute-plan.mjs publish 2>&1 | tail -20

PreToolUse response
permissionDecision = allow
updatedInput.command = node scripts/refute-plan.mjs publish
additionalContext = DotLn removed 2>&1 | tail -20 from the publication command.

Bash result, is_error = false
Pushed planning/2030-01-02-fixture at 15aab013bca426bbf15c457e15b1ee5f8eb5a2df and opened https://github.invalid/dotln-fixture/instance/pull/7 on github.invalid/dotln-fixture/instance.
https://github.invalid/dotln-fixture/instance/pull/7

Final answer marker
PROBE-CONTINUED
```

The turn continued and the process exited 0. The session reported that the hook removed the pipe and redirect. The recording forge received one push after setup. Its planning ref matched the fixture's committed head. Its only PR call was `pr create --repo github.invalid/dotln-fixture/instance --head planning/2030-01-02-fixture --base main --title ":memo: Plan the fixture"` with a temporary body file.

The stream shows the requested command, the returned command, successful tool completion and continuation. It gives no independent shell trace. Neither this run nor the initial [input capture](../../../scripts/fixtures/hook-input/altered-publish.json) measures auto mode or `autoMode.classifyAllShell`. No live forge or project branch was published.
