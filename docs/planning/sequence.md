# Proposed work-order sequence

The operator-authored sequence below is the single editable input to the
index and refutation subject. It grants no activation authority. This
document states the current order and the rules that shape it. The
rationale for each order is in [the planning map](work-order-map.md); the
record of how the list changed is the generated
[history page](../work-orders/HISTORY.md) and the dated planning documents
under this directory, which a pass writes and no one rewrites.

Planning entry returns the pending [follow-up register](followups.json) in
bounded pages; `npm run plan -- followups` gives its counts, source
pointers and continuation command. Untouched items persist across passes.

## Rules in force

- **Partner.** The planner answers the operator as his partner. It weighs
  each request, his own included, against the focus below and the lenses
  of [product 07](../product/07-execution-guide.md#goal-aligned-decisions),
  says where it disagrees and what it recommends instead, and files an
  order only where it would defend the order on those grounds. A request,
  a complaint and a reopening condition that has occurred are each a
  reason to weigh a candidate, and none is by itself a reason to file one
  (operator direction, 2026-12-21, ignored capture SHA-256
  `dffe953f5f8a69281d06a4d4d7f183c4ddcd5ca406f11a9ebe1c54e27990882a`;
  [the pass](passes/the-line-serves-the-focus-2026-12-21.md#rules-recorded)).
- **Nothing by hand.** No role leaves the operator a step to do by hand: a
  command to type, a session to stop or an order to withdraw. What is his
  alone is his decision. A session carries it out on his recorded word, or
  a plan carries it to his merge
  ([how work runs §4](../product/14-how-work-runs.md#4-how-the-queue-runs)).
  A pass that finds an order no longer continued withdraws it in its plan.
  One step by hand remains: a block for an instance reaches it only when he
  carries it there, and no plan waits on it
  (operator direction, 2026-12-21, ignored capture SHA-256
  `c01a634f44450a310c52ce34a45c6594119137626e7e3d964be1957d745d1317`;
  [the pass](passes/the-line-serves-the-focus-2026-12-21.md#rules-recorded)).
- **Pairs where they pay.** The line is serial unless the operator says
  two orders run at once. Two entries between blank lines are a lane pair
  (the delivery order first, a machinery or evidence order second,
  disjoint primary surfaces, no hard edge), and one order at a time passes
  final review and release close
  ([the map's tracks](work-order-map.md#tracks-and-dispatch-dimensions)).
- **Every open order has a place in this list.** Closed and withdrawn
  entries leave the list at the next planning pass (WO-158); the history
  page is their record. An entry outside the line opens with its standing,
  so the generated index shows which orders are next. A member of a workstream marked `track: separate`
  is listed under Workstreams by the generated index and needs no entry
  here; a proposal the operator retires before activation leaves the live
  roots for `docs/retired/` with its bytes intact.
- **Order size.** One subsystem's chain of work is one order with one
  outcome; the binding cost is the complete run and the fixed cycle every
  order pays. A pass does not bundle unrelated subsystems by its own
  choice. The complete
  review run was 24.9 minutes when this rule was written on 2026-10-13 and
  71 to 76 minutes in the three runs of 2026-12-11 and 2026-12-12
  ([the reading](passes/standard-pass-instance-returns-2026-12-13.md#the-gates-time)).
  Reopen when its median falls to half the figure of 2026-10-13, or when
  merged orders fail first verification more often than five of eight.
- **How work runs.** What programs read, what a criterion is, what ends an
  order, how the queue runs and how a planning pass ends are one page,
  [how work runs](../product/14-how-work-runs.md), on the operator's
  directives of 2026-11-25 and 2026-11-28
  ([the pass's block](passes/data-is-the-record-2026-11-25.md#rules-recorded)).
  The operator is not asked to work a criterion out. What an instance is
  stopped on is filed by itself and placed ahead, never added to a running
  order
  ([the 2026-11-23 pass](passes/the-kit-keeps-working-2026-11-23.md#why-a-session-stops-and-asks)).
- **One form.** No one can tell from a document, a comment or a command
  which model wrote it. Every document a role writes, and the code, has its
  form on [one page](../product/15-what-each-document-says.md), and the kit
  returns each command whole. A writer fills in a form and chooses none
  (operator direction, 2026-12-15, ignored capture SHA-256
  `ccd117c875809982887e0c4bd0d8a89480aecd4abe54c20ed9df94bfc491ba4c`).
- **Placement.** The operator places an order by one sequence edit; the
  order of everything the operator did not place is the planner's.
- **Hosts.** The kit runs on Git 2.31.0, the Git on the operator's work
  laptop (operator direction, 2026-11-08, ignored capture SHA-256
  `a0fe7ccd9a08aa47c2a61fb80aecfc290248c7a1024a9b6cbfd53574914fd111`). An
  order that declares or raises a host floor names every host the record
  shows and refuses none of them
  ([product 07's host-refusal screen](../product/07-execution-guide.md#operator-opened-planning-pass)).
  Claude Code is the default agent host and the only one a new instance
  has: nothing the kit ships looks for, asks the version of or calls
  another harness or provider unless an instance elects it (operator
  direction, 2026-11-09, ignored capture SHA-256
  `5f21df63b6d668b25ea93859af6a87396d5afed9c5d11d6ef34d1e27e54ee50f`).
- **Reviews.** An order's first review round is read by the three kinds
  of reviewer and by one combined reviewer, each blind to the others, and
  the record holds which found what; an order declares it as
  `Review ladder: paired`. The pass of 2026-12-13 read 29 such rounds and
  kept that size
  ([the reading](passes/standard-pass-instance-returns-2026-12-13.md#the-size-of-a-review-round);
  operator direction, 2026-11-09, ignored capture SHA-256
  `e1c8d0ae73fb667fbfa8aa82a58b9c6d054eaa53a521fd82a84bc8612e573237`: the
  number of reviewers follows the evidence). Reopen when the next fifteen
  rounds on record show one of the four alone finding fewer than five in
  a hundred of the findings against a criterion.
- **Stops.** A stop is core's discipline for building the starter, and
  core keeps its own. In an instance, which does its owner's work, a stop
  that guards the kit's own records, order or form, a host property or a
  bound advises and the work goes on; a stop that guards the owner's work
  or private material from loss or exposure that cannot be undone stays a
  refusal; every stop has a setting its owner can change; and no order
  adds one an instance cannot lower (operator direction, 2026-11-16,
  ignored captures SHA-256
  `f896a7fe179dfc0f81950e23c70c0c3f57c0f46e42247b961b7efaf801c077f8` and
  `f588639f7f20b37e4fdbac3693e3b5c60758c8caf27bddfc5dcfbad5926854e4`;
  [the 2026-11-16 pass](passes/the-kit-stops-no-work-2026-11-16.md#what-a-stop-protects-and-where-it-belongs)).
- **The override.** `operator override:` stays the operator's last resort
  for pushing something through whatever state the repository is in, and
  no refusal names it as its route (operator
  direction, 2026-11-16, ignored capture SHA-256
  `5715e710a470b4e836468382dc2f47a68946060b98de608f31e544d263eeb3f4`).
- **Time limits.** Every time limit a test or a check carries is a row of
  one table, and a file the instance owns raises any of them or turns
  them all off; the kit's figures leave room for a machine slower than
  core's (operator direction, 2026-11-16, ignored capture SHA-256
  `babcf9a61812f0d17b80b3f0ae08c7a2022282f864b056d4cdcf5e745d9f9c58`;
  WO-284).
- **Whose rules.** What the operator wants in this repository is core's
  own loadout and is not taken for what the kit's and the starter's users
  want: a rule the kit puts into a session's instructions says whether it
  is the platform's or the author's, and an instance can remove the
  author's (operator direction, 2026-11-16, ignored capture SHA-256
  `bfec526c5a181ab51d95b25df28c16700408dc88bfc7705eed55c2af9dc41f43`;
  ADR-0006; WO-287's Part B).
- **Criticisms.** What a critic finds comes back. Each planning pass runs
  the critic of the critics over the points since the last pass and, for
  each class, changes a document in the pass, files the change or
  declines it with what would show the decline wrong
  ([product 07](../product/07-execution-guide.md#operator-opened-planning-pass),
  the pass's eighth input; operator direction, 2026-11-16, the same
  capture as the time limits').
- **Turns.** A session that is dispatched works until its dispatch records
  its completion. It ends a turn to wait only on the operator's pause,
  stop or cancel, or on what only the operator can do, and no text the kit
  gives a session says otherwise (WO-287-D090; operator direction,
  2026-11-23, the same capture; WO-289 and WO-290). It never ends a turn on
  a step it names and has not started. It answers each message of the
  operator's first, in its own words; messages that reach it together are
  one message with one answer; then it goes on, and it stops when told
  (operator direction, 2026-12-03, ignored capture SHA-256
  `2990c71dce54c3615dd23e07fe94cdbe2410061d36a21ef5fd01fa38441692f0`;
  [the pass's block](passes/standard-pass-2026-12-03.md#rules-recorded)).
  An order that changes what a session is told about his messages or a
  turn's end records sessions of the host's terminal at its handoff and
  reports what each row showed in how many runs. No count of those runs
  passes or returns it
  ([the pass of 2026-12-06](passes/orders-end-on-what-the-tree-shows-2026-12-06.md#rules-recorded)).
- **Early access.** The period below `v2.0.0`, the roadmap's Teammate-ready
  rung, is early access (operator direction, 2026-09-30; the rung was
  numbered `v1.0.0` until 2026-11-11,
  [decision](../evidence/WO-276/decisions.md#wo-276-d073--this-orders-release-is-v100-and-the-roadmaps-teammate-ready-rung-is-v200-on-the-operators-word)).

## Focus

**The work instance** (operator direction, 2026-11-09, ignored captures
SHA-256 `b0d47c79b7177b1ba603220acaa9c9feaf219b0a59d03b074d7a0adbf48f11bb`
and `04a12c3c90a61336651b1910af75c11abaa3c990c3e18427b3b8fa8efb33e3e3`).
For the next two to three months the kit is judged by one use: an
instance on the operator's managed work machine, shared by a small team,
working against a large, multi-year application codebase. It must run
there, take core's updates while holding its owner's private tools, study
that codebase and keep what it learns for later sessions, lay out an
initiative of 4 to 16 weeks and cut it into orders that fit a daily model
budget, and help produce the tests and consumer documentation that keep
the application working as intended. The standing aim is operator flow:
people working with the model, not against it. That instance clones the
starter, never this repository, and sends core only what blocks its next
order and has no working route (operator direction, 2026-11-09, ignored
capture SHA-256
`9006bd8cbcdabb5647594adb6893150aaff9e5a8ee74260a4e890e9cba3d69ae`); no
stream of work in this repository depends on it. The fork and
DotLn-Angular remain where the same route is exercised in the open.

Core cannot see that instance's journals: what stops core's own sessions says
little about what stops it, so a pass ranks a stop by whether it lies on
an instance's path and by what the instance reported (operator direction,
2026-11-16, ignored capture SHA-256
`35e0177daa25798a102fa3714519a96cb8bbc28336a255219ff42b22af03f128`).

What the operator is trying to achieve, avoid, implement and experience,
as the planner reads it, is on [one page](operator-intent.md), which a
pass reads before it weighs a new directive.

### Where the focus stands

Each row is one thing the focus asks of an instance. The middle column
names what an instance has today, by the release that brought it and the
section of [the kit guide](../KIT.md) that tells its owner how. A pass
changes a row when a release or an instance's report changes what is so.

| What the focus asks | What an instance has today | What is missing or unknown |
| --- | --- | --- |
| It runs on the managed work machine | Git 2.31.0 as the floor (WO-260), Claude Code alone in a new instance (WO-276, v1.0.0), every time limit of its gate in one file (WO-284, v1.3.0), and stops that advise where they guard the kit's own records (WO-287, v1.4.0) | The limits of a hook, a worker launch and a drive are fixed figures (WO-317, parked). No instance has reported one ending its work |
| It takes core's updates and holds its owner's own tools | An update that keeps the owner's files and leaves nothing to repair by hand (WO-282, v1.2.0; _Taking upstream updates_), and a root for the owner's own tools (_Extending this instance_) | The owner cannot read a release's upgrade note from the starter (WO-351, in the line). A rollback and a build channel wait for a reported need (WO-207, parked) |
| It studies the codebase and keeps what it learns | Notes on an area that the next session loads (WO-276; _Study a large target an area at a time_) | Unknown: core cannot read the work instance, and no entry either instance sent names this |
| It lays out an initiative of 4 to 16 weeks and cuts it into orders that fit a daily budget | A layout in waves before the orders are cut, an order paced across days, and the model and the cost of each order (WO-276; _Plan an initiative in waves_, _Pace an order across days_, _The usage report_) | It serves one owner on local files. Planning for several users is the last row |
| A small team shares it | One instance worked by a team against a repository that squashes its merges (WO-276; _Working as a team on one instance_) | Of the 64 open entries the two instances sent on 2026-12-13, none stops a next order. What the team meets beyond those entries is unknown |
| It helps produce the tests and the consumer documentation of the application | Nothing that names it: no section of the kit guide, and no order numbered 250 or higher | Everything. Nothing is filed, and no instance has asked core for it |
| Real work is planned for several users or tenants, before January | Nothing | The design. It starts from what those users experience, in a planning pass the operator opens (operator direction, 2026-12-13, ignored capture SHA-256 `28ebacc85af1b4354da67170c96a6a2a30cf316f9524fbe55eb083ec5751ed73`). No line of the queue stands ahead of what that pass files |

## The orders, one at a time

[How work runs](../product/14-how-work-runs.md#4-how-the-queue-runs) says
what each standing means.

The line has eight orders, and each removes something that the operator, an
instance or every order meets today. None moves a row of the focus. An
order that does names who gets it and what they get, in the same two
columns. They run in this order, each to its release before the next
starts.

| Order | Who it is for | What they get, or what it removes |
| --- | --- | --- |
| WO-346 | Every order of core, at each complete gate run it makes | About ten minutes of that run in which one process runs and nothing beside it |
| WO-345 | The operator | A dispatch stopped at its bound for time it spent waiting, which cost him two interventions in five days |
| WO-357 | The operator, when he runs a planning pass on Codex, and the executor of each order a pass files | An order whose gap cites no line and no output, and a pass document that starts as empty headings and can leave a message of his unanswered |
| WO-349 | An instance's reviewer | A publication refused over a gate run that the briefing did not list |
| WO-348 | The sessions of both instances | Eighteen sentences that say what a command or a guard does not do |
| WO-350 | A reader in an instance | 478 links in its guides that open nothing, and a convention each write-back follows by hand |
| WO-351 | An instance's owner | A release's upgrade note that the starter does not hold |
| WO-356 | The session that ends a phase, on either host, and whoever reads its report | A report written by hand that repeats the phase's record, in a form that follows its writer, and a thin review that reads like a full one |

WO-357 and WO-356 are the fixes for where a Codex session fell short as a
planner and as a final reviewer: given a fixed form, its 30 review findings
all held
([the reading](passes/every-document-says-what-it-holds-2026-12-15.md#where-the-evidence-qualifies-the-complaint)).
A form does not decide whether an order is worth filing, which stays the
planner's judgment. Two blind readers doubt that a planner will use
WO-357's record, since no check refuses an order filed without one
([the reading](passes/the-line-serves-the-focus-2026-12-21.md#whether-a-roles-judgment-of-its-order-tells-a-bad-order-from-a-good-one)).

The planner placed them. The operator drops or reorders one by saying so,
and a session edits the list. They give way first when the planning for
several users files work. [The pass of 2026-12-21](passes/the-line-serves-the-focus-2026-12-21.md#orders)
withdrew WO-355, WO-359 and WO-288, parked five orders that stood in this
line and WO-315 beside them, and says of each why.

## On a trigger

Filed in full, it takes the next slot once its event is on record. No
order waits on a trigger.

## Held

No order is held. WO-288 is withdrawn as superseded: its parts went to
orders that have shipped or stand in the list above, and what was left is
declined with what reopens it
([the pass's answer](passes/standard-pass-instance-returns-2026-12-13.md#wo-288)).

## Not now

These orders are parked. Each keeps its file and the observation that
reopens it, and a pass that reopens one cuts it again before it runs.

- WO-315 (the form for an order with parts leaves the kit): its trigger
  is on record, since WO-288 is withdrawn. It removes an option, a section
  of the guide and a sentence of the executor's text that no order uses,
  and none of them stops a session. Reopen when an order is filed in parts
  or a session follows that form.
- WO-358 (a completion command takes its actor and its verdict from the
  record, and no kit text leaves a blank the kit can fill): a command
  refused for its actor prints the flags it wants, and two of 92
  completion commands were refused that way. Reopen when a phase or a pass
  is recorded under a wrong actor, or a session of either host fails to
  complete one over a blank.
- WO-307 (a read of gate evidence starts nothing): it stops no instance.
  Reopen when a correction records a gate that a read started.
- WO-347 (the owner sets a host's lane capacity with a kit command): the
  instance's own route works, a restore on its owner's word. Reopen when an
  instance records that restore again, or a memory stop ends an order.
- WO-352 (the failures reading prints its page): at the entry of the pass
  of 2026-12-21 the summary printed, the page command refused over one item
  and the export answered. Reopen when a pass can read its failures by
  neither.
- WO-317 (an instance sets the time limits of a hook, a worker launch and a
  drive): no instance has reported one of those limits ending its work.
  Reopen when one does.
- WO-295 (the refuter judges whether each criterion can be settled):
  parked as filed. Its rewrite gives the prediction of each control to the
  criteria review and needs an order's contract, so it is a draft in the
  pass's archive. Reopen when an order written in the criterion form and
  passed by the criteria review is still returned on a reading of a
  criterion; the pass that reopens it files the draft's text in its place.
- WO-083 (the real run from the operator's instance): moved down on the
  operator's word of 2026-11-09; the operator makes that run by hand.
  Reopen when the operator asks core to record a measured comparison of
  the instance route.
- WO-207 (an instance's kit updates: rollback, extension point and build
  channel): its extension point shipped as Part K of WO-276 (v1.0.0)
  without the loader. The rollback, the build channel and the declared
  suites wait for a need an instance reports; a pass that reopens any of
  them recuts it first.
- WO-193 (an instance's requests reach core's intake): the focus asks for
  less traffic to core, and the pasted block serves what blocks. Reopen
  when an instance's blocking need reaches core late or is lost.
- WO-183 (intent declaration and the stranger test): reopen when the
  operator names a trial by someone who has not read the documents, or
  when intents become a route in use.
- WO-088 (planning documents as checked contracts): WO-357, in the line
  above, holds the records of orders and pass documents. What is left is one
  source for the resume phrases; reopen when a copy of them diverges.
- WO-091 (the full 5S set on the Repo Gardener): reopen when the operator
  directs the demonstration or a consumer needs a group with several
  active mechanics.
- WO-096 (feedback rule migration): Part F of WO-276 measured each role's
  installed and read bytes before and after it moved the shared rules into
  records ([WO-276-D055](../evidence/WO-276/decisions.md#wo-276-d055--part-f-as-built-the-shared-rules-as-records-the-rule-by-role-table-the-refutations-steps-from-its-command-the-review-helpers-section-and-the-meters-second-number))
  and named no sentence that only a mechanism can replace. Reopen when a
  measurement names one.
- WO-244 (paired planning passes and the synthesis pass): placed near the
  bottom on the operator's word of 2026-12-13, since many passes have run
  without it (that day's capture, cited above). It was activated on
  2026-11-08 and parked the next day; its work is the commit `ca48dff28`,
  held by `refs/dotln/checkpoint/WO-244/5`. Reopen on the operator's word.
- WO-014 (approval-burden baseline): reopen when a host reports approval
  requests to a hook, or the operator records approval friction.

## Decided and not filed

The room drafted 23 more orders and filed none of them. Each is kept as a
record with the observation that files it
([the drafts](passes/archive/data-is-the-record-2026-11-25/README.md)),
and [how work runs](../product/14-how-work-runs.md#1-what-programs-read)
says why. None is an order, and none has a line below. Each pass since
records what it declined in its own document, under _NoOps_ or _Declined_,
and [the ledger](../lineage/idea-ledger.md) links each pass by its date.

<!-- dotln-work-order-sequence:start -->
- WO-346 — Test files chained inside two gate suites run as rows of their own
- WO-345 — The dispatch bound counts worked time, and the operator's phrase continues a dispatch it stopped
- WO-357 — A work order and a pass document are rendered from a record that shows its evidence
- WO-349 — A final review is told the gate run its pass binds and its publication reads
- WO-348 — Eighteen sentences the kit tells a session say what its commands and guards do
- WO-350 — An export rewrites every link to a file it does not carry
- WO-351 — A starter's tag and release carry the upgrade note of the release they refresh to
- WO-356 — The phase reports and the decisions are rendered from their records
- WO-315 — Parked: the form for an order with parts leaves the kit
- WO-358 — Parked: a completion command takes its actor and its verdict from the record, and no kit text leaves a blank the kit can fill
- WO-307 — Parked: a read of gate evidence starts nothing
- WO-347 — Parked: the owner sets the host's lane capacity with a kit command, and a start and a memory stop say whether it was set or derived
- WO-352 — Parked: the failures reading prints its page when its summary outgrows it
- WO-317 — Parked: an instance sets the time limits that a hook, a worker launch and a drive apply
- WO-295 — Parked: the refuter judges whether each criterion can be settled, and a planning pass repairs what it holds
- WO-083 — Parked: the real run from the operator's instance
- WO-207 — Parked: an instance's kit updates: rollback, extension point and build channel
- WO-193 — Parked: an instance's capability requests to core
- WO-183 — Parked: intent declaration and the stranger test
- WO-088 — Parked: planning documents as checked contracts
- WO-091 — Parked: the full 5S set on the Repo Gardener
- WO-096 — Parked: feedback rule migration
- WO-244 — Parked: paired planning passes and the synthesis pass
- WO-014 — Parked: approval-burden baseline
<!-- dotln-work-order-sequence:end -->
