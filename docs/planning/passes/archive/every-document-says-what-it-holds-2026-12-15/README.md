# What the 2026-12-15 pass counted with

Kept beside [the pass](../../every-document-says-what-it-holds-2026-12-15.md)
so that the fifth release after WO-353 can count the same things again.

| File | What it is |
| --- | --- |
| [count-hosts.mjs](count-hosts.mjs) | Medians by host, from a repository's own control log and history: words in each document, comment lines for each 100 lines of code, words in a test title and twelve other counts of code. With `--commands`, the publish and completion commands in this machine's Claude transcripts: typed bare or altered, denied or refused, and how long a turn that ended on a denial waited |
| [commands-example.mjs](commands-example.mjs) | That count over a made-up transcript that holds each spelling once, with a target's absolute path among them |
| [count-comments.mjs](count-comments.mjs) | How today's comments meet the standard for code, by kind |
| [controls-at-base.mjs](controls-at-base.mjs) | The controls of WO-353 to WO-358 that need no fixture order |
| [form.txt](form.txt) | The task given to both models for the form test, in its second version |
| [code-task.txt](code-task.txt) | The task given to both models for the code test, with the standard as it stood then: no row for messages or strings, and no word that a comment starts with |
| [blind-reader.txt](blind-reader.txt) | The brief of the reader who sorts unlabelled work by its author |

```sh
node docs/planning/passes/archive/every-document-says-what-it-holds-2026-12-15/count-hosts.mjs . --since 2026-11-01
node docs/planning/passes/archive/every-document-says-what-it-holds-2026-12-15/count-hosts.mjs --commands
node docs/planning/passes/archive/every-document-says-what-it-holds-2026-12-15/commands-example.mjs
node docs/planning/passes/archive/every-document-says-what-it-holds-2026-12-15/controls-at-base.mjs
```

At `b90d6a3e8` the first prints, for Claude and for Codex: 15.3 and 2.9 comment
lines, 21 and 11 words in a title, 929 and 228 words in a pull request body.
The example prints 3 bare and 2 altered publishes, one of them denied, a wait of
24 minutes, and one completion refused over its actor.
