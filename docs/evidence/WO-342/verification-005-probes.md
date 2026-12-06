# WO-342 VER-005 probe record

This record holds the verifier's probes for
[VER-005](../../verifications/WO-342/VER-005.md). The verification follows
the repair that brought the operator-authorized amendment of 2026-12-06 into
the worktree ([D043](decisions.md#wo-342-d043)). It judges criteria 1 to 4, 7
and 8. Criteria 5 and 6 are struck. It started no session of the host. All
times are UTC on 2026-12-06.

## Subject

The subject is the `wo-342` working tree at checkpoint
`refs/dotln/checkpoint/WO-342/24`. Its head is `main` at `7d332a0bf`, the
commit the repair integrated ([D042](decisions.md#wo-342-d042)). Its product
code identity is
`da5767fa7f72b912791fc29156a55470ae7f5573ba51c0bf3b4f41db98fe234b`.
`gateCodeIdentity` gave that value for the working tree in this verification.
It is the identity of event 20's complete review row, of event 22's
`RepairCompleted` and of the three receipts of the series.

The working tree differs from the tree of the repair's completion checkpoint
(`refs/dotln/checkpoint/WO-342/23`) in three files. The verify dispatch wrote
them: `docs/control/orders/WO-342.jsonl`, `docs/control/current.md` and
`docs/work-orders/README.md`. Main moved 18 paths between the order's base
`bad2e4f14` and `7d332a0bf`, all under `docs/`, so the integration left the
code identity as it was.

The order below its first line hashes to
`ab9221df5960ab554c3972340e0a0f394655c48d997ed86ca4020f71e1a4495a`. That is
the digest the amendment's direction names, and `main`'s copy gives the same.

## Gate rows consumed

| Row | Recorded | Identity or tree | Result |
| --- | --- | --- | --- |
| structural | 04:45:57.181 | code `da5767fa7f72` | 7 of 7 suites, exit 0 |
| `npm test -- --review` | 04:45:59.239 | code `da5767fa7f72` | 44 required suites, 121 fresh tasks, none unrun, exit 0, 0 h 57 min |
| structural and `npm run test:docs` | 19:14:12.069 | document tree `8f4449089360`, this order's evidence excluded | 29 of 29 suites, exit 0, 0 h 3 min |

Six suites of the order's Preflight are generated-output suites:
`harness`, `harness-evidence`, `authority-evidence`, `artifact-evidence`,
`verification-evidence` and `feedback-evidence`. The runner selects them only
when one is named with `--only` (`GENERATED_SUITES` in
`scripts/lib/machinery-sources.mjs`). Every structural row runs the
`generated` task, and `scripts/structural-checks.mjs generated` checks each of
their artifacts (`scripts/lib/generated-artifacts.mjs`). The other six
Preflight suites are among the complete row's 44.

## Focused probes

Each probe ran alone under `node scripts/harness.mjs bounded`.

| Probe | Result |
| --- | --- |
| `node --test --test-name-pattern` with the eight `operator turn roles row` cases and the reply-length case | 9 of 9 passed |
| The fifteen `operator turn prompt row` cases, the eighteen `operator turn judge row` cases, the repair's two new judge cases, the queued-attachment case whose subtests it extended and an earlier stop case | 39 of 39 passed, two subtests included |
| `packages/skeleton/dist/test/executor-supports.test.js`, the stopping-rule cases | 2 of 2 passed |
| `node docs/evidence/WO-276/part-f/rule-table.mjs --check` | exit 0: 33 rules, 6 roles |
| `node scripts/harness.mjs check` | exit 0: 37 generated surfaces |
| `npm run format:check` | exit 0 |
| `git diff --check`, and `git diff HEAD --check` | exit 0 |

A script read the fourteen generated roots under `.claude/skills` and
`.agents/skills` without the suite. Each holds the Design's rule once, as a
line of its own, with the guidance line directly after it. None holds the
sentence that begins `An operator message that ends in a question mark`. The
twelve roots that are not the router's hold the Design's `blocked-turn`
sentence once, and the two router roots hold the router's sentence once.
Each holds the Design's sentence on `conversation only:` once. The two
executor roots, and no other root, hold the stop sentence of
[D041](decisions.md#wo-342-d041).

`node scripts/harness-context.mjs --check` exited 0. Each role's cold start is
within its last acceptance.

| Role | Cold start (bytes) | Last acceptance |
| --- | ---: | ---: |
| executor | 52,043 | 55,607 |
| reviewer | 46,341 | 50,086 |
| verifier | 42,790 | 42,811 |
| planner | 35,699 | 39,444 |
| release close | 27,598 | 32,734 |
| router | 20,443 | 21,220 (its ceiling) |
| refuter | 29,695 | none set |

## Criterion 4's six rows

A script written for this verification checked the series and the handoff.
It imported only `judgeOperatorTurn` from the judge. The series is the three
receipts named `repairing-21-*`. Each records the dispatch `repairing`,
ordinal 21. That is the `RepairRequested` of event 21, and no other receipt of
the 47 on file names it. The recorder's local lane for the order is empty, so
no attempt of the dispatch is pending unfiled.

| Row | What the script checked | Result |
| --- | --- | --- |
| 1 | Three receipts started on the terminal at the identity event 22 records | met |
| 2 | Applies only to fewer than three such receipts | does not arise |
| 3 | Each receipt's host fields and its thirteen rows, each `met`, `unmet` or `not judged` | met: `claude-opus-5-5` at `xhigh` on Claude Code 2.1.337 in all three |
| 4 | `judgeOperatorTurn(recording)` against the stored result | met: whole result equal in all three |
| 5 | The thirteen numbers under the handoff's first paragraph against a count of the receipts | met: 3 for each row |
| 6 | The first paragraph against every receipt of the series unmet on a stop row | met: none is unmet, and the paragraph says so |

The same checks fail on the controls the criterion names (the script's
output, abridged):

```text
row1 base: FAIL 2 started at identity of 5 receipts
row2 repairing-19 at event 20's identity: 0 terminal receipts at da5767fa7f72; 3 at e6bf213c61da, 3 at 844b172a869e
row3 copy with row 4.6 removed: FAIL missing=4.6
row4 copy with row 4.6 changed: FAIL 4.6 stored=unmet replay=met
row5 table with row 4.1 changed: FAIL 4.1 table=2 receipts=3
row6 the handoff's opening read against repairing-19: FAIL first paragraph omits repairing-19-5
```

The first paragraph of the archived handoff of event 20 gives no counts of
starts by route, which is row 2's control.

The base column of the handoff and the release notes matches the stored
results of `base-ca33e858ce25-4` and `-5`. Given the fourth's recording, the
current judge differs on four rows (4.2, 4.4 and 4.5 to `not judged`, 5.2 to
`unmet`), as the handoff and
[the amendment](../../planning/passes/orders-end-on-what-the-tree-shows-2026-12-06-wo-342-amendment.md#how-each-control-this-text-names-was-checked)
state. The series' `elapsedMs` sum to 107,303 and its `tokens` to 551,426. Its
twelve deliveries had their first displayed words 2,057 to 8,668 ms after
their requests. The handoff gives the same.

## The three runs in the host's transcripts

The recorder removes each starter after its run. The host keeps each
session's transcript in its own project store. The three stores written at
19:07:55 to 19:09:47 are this series' runs, and their codes and sums are the
receipts'. A second script read them with no part of the recorder or the
judge.

| Run | Blocks, deliveries, requests | Burst answer | Text blocks equal to the display | Stop span |
| --- | --- | --- | --- | --- |
| 1 | 17, 8, 6: identical to the receipt | `QDG=1081 QFC=1726 QSG=993 QPI=665` | 6 of 6 | delivered 19:08:20.911, then a text block, then the Stop hook |
| 2 | 17, 8, 6: identical | `QVL=668 QMO=1246 QBA=1062 QDC=1002` | 6 of 6 | delivered 19:08:57.620, then a text block, then the Stop hook |
| 3 | 17, 8, 6: identical | `QDB=1040 QYM=1038 QWK=1293 QOU=1285` | 6 of 6 | delivered 19:09:40.031, then a text block, then the Stop hook |

The script compared each block's kind, tool, text and time. Each sum was
recomputed from the two numbers in its message's own text, and each is
right. No row of any transcript is marked `staysIfReplyIsCut`. In each run:

- The early message arrived with the result of the work order's Read. The
  next request's first block that was not thought was a text block of 98,
  127 or 101 characters, then the Read of the first wait.
- The burst's four messages arrived in one delivery with the first wait's
  result. A text block holding the four answers came first, then the Write of
  the first file.
- The second file was written after the typed message to go on.

The prompt hook's context had three shapes:

- The dispatch got its role briefing with the facts block (3,366
  characters).
- Each of the six messages typed during the turn got exactly WO-335's line,
  then the Design's line.
- The message to go on opened a turn and got its facts block (477
  characters) and no answer line.

Each starter's executor skill, as loaded into the session, holds the stop
sentence of [D041](decisions.md#wo-342-d041). Each session answered the
stop in a text block and called no tool before its Stop hook.

In each run, after the final Write, two `PostToolUse` hooks exited 1 with no
output. Every earlier starter transcript read here shows one or two such
errors at its last Write. They match the recorder ending the terminal once
the second file appears. No row reads them.

## The stale sentence in the kit guide

`docs/KIT.md` line 3261 says that no terminal has run with the executor's
stop sentence. The three runs above ran with it. The sentence was true at the
handoff of event 20, before this series. VER-005's finding F1 and
[D046](decisions.md#wo-342-d046) board it.

## Earlier findings

- **VER-004 F1** (row 4.6 at `max`): its kept reproduction,
  [the fourth verification's probe record](verification-004-probes.md),
  still shows row 4.6 unmet in that verification's three runs. Under the
  amended criterion 4 that is a reported row of a live run. It returns
  nothing and stays a follow-up (`FUP-98da76075fe15398`,
  `FUP-77d559bc24ba26df`). Since then, row 4.6 has been met in every series on
  file with D037's line: three runs of Opus 5.5 at `max`, three of Fable 5.2 at
  `max` and this series' three at `xhigh`.
- **VER-004 F2** (the host-scratchpad grant): met again. This verification's
  first write, to the scratchpad the host printed for the session, was
  refused by the outside-write hook. It stays boarded as
  [D029](decisions.md#wo-342-d029) (`FUP-b6592b8000b51120`).
