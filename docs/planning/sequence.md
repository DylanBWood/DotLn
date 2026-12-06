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

- **Pairs where they pay.** The operator kept core to one order at a time
  for thirty orders from 2026-10-13 (operator direction, 2026-10-13); more
  than thirty have closed since, so that choice has run its course
  ([the 2026-11-14 pass](passes/v1-0-0-instance-returns-and-followups-2026-11-14.md#the-serial-rule-has-run-its-course)).
  Parallel orders stay the aim where they pay: two entries between blank
  lines are a lane pair (the delivery order first, a machinery or evidence
  order second, disjoint primary surfaces, no hard edge), one order at a
  time passes final review and release close, and the entries after the
  last pair run one at a time
  ([the map's tracks](work-order-map.md#tracks-and-dispatch-dimensions)).
  A pair runs side by side only when the operator says both are to run at
  once.
- **Every open order has a place in this list.** Closed and withdrawn
  entries leave the list at the next planning pass (WO-158); the history
  page is their record. A member of a workstream marked `track: separate`
  is listed under Workstreams by the generated index and needs no entry
  here; a proposal the operator retires before activation leaves the live
  roots for `docs/retired/` with its bytes intact.
- **Order size.** One subsystem's chain of work is one order with one
  outcome; the binding cost is the complete run and the fixed cycle every
  order pays. A pass does not bundle unrelated subsystems by its own
  choice. The complete
  review run was 24.9 minutes when this rule was written on 2026-10-13 and
  46.7 and 52.1 minutes in the committed rows of 2026-11-06 and
  2026-11-09, and 42.0 minutes on 2026-11-11 after Part D of WO-276
  (54.3 before it on the same host). Reopen when its
  median falls to half the figure of 2026-10-13, or when merged orders
  fail first verification more often than five of eight.
- **How work runs.** What programs read, what a criterion is, what ends an
  order, how the queue runs and how a planning pass ends are one page,
  [how work runs](../product/14-how-work-runs.md). It answers the
  operator's five directives of 2026-11-25 and his word of 2026-11-28,
  whose captures and journal rows are in
  [the pass's block](passes/data-is-the-record-2026-11-25.md#rules-recorded).
  In short: no new program reads prose for a fact; a criterion has a form
  and a control, its verdict is a function of the tree, so that no count of
  live runs is one, and the criteria review reads every order a pass files
  or changes before its refutation; five grounds return an order, and its
  third failed judgment holds it; an order is one design and never parts,
  and what the operator combines is planned from its end as one; a pass
  does not close with its own subject deferred. The operator is not asked
  to work a criterion out, and until WO-319 is released a change to a
  running order's criterion needs his one recorded authorization, of a
  text the session wrote. What an instance is stopped on is still filed by
  itself and placed ahead, never added to a running order
  ([the 2026-11-23 pass](passes/the-kit-keeps-working-2026-11-23.md#why-a-session-stops-and-asks)).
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
- **Reviews.** WO-276 declares `Review ladder: paired`, and so does every
  order filed after it: from WO-276's Part D on, a part's first round is
  read by the three kinds of reviewer and by one combined reviewer, each
  blind to the others, and the record holds which found what. The pass
  that reads fifteen such rounds sets the default size and retires the
  paired form
  ([WO-276](../work-orders/WO-276-the-queue-lands-as-one-order.md), Part C;
  operator direction, 2026-11-09, ignored capture SHA-256
  `e1c8d0ae73fb667fbfa8aa82a58b9c6d054eaa53a521fd82a84bc8612e573237`: the
  number of reviewers follows the evidence).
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
  operator's first, with no prefix, in its own words where he can see
  them; messages that reach it together are one message with one answer,
  read against what he could see as he wrote; then it goes on, and it
  stops when told, and until WO-342 is released no order is started ahead
  of it (operator direction, 2026-12-03, ignored capture SHA-256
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

## The orders, one at a time

The first nine orders of the room's list
([the pass](passes/data-is-the-record-2026-11-25.md#the-rooms-plan)) closed
between 2026-11-29 and 2026-12-02 as v1.4.1 to v1.9.1, and WO-341 closed
on 2026-12-03 as v1.9.2.
[How work runs](../product/14-how-work-runs.md#4-how-the-queue-runs) says
what each standing means.

The list's first nine lines run in that order, each to its release before
the next starts. The first two are already running, each in its own
worktree. WO-342 has a session answer him first and once
([the pass of 2026-12-03](passes/standard-pass-2026-12-03.md#first-page)).
It stands at a repair's handoff, and
[the amendment](passes/orders-end-on-what-the-tree-shows-2026-12-06-wo-342-amendment.md)
that ends it waits for his one authorization. WO-300 passed its
verification and is owed its final review. WO-319 follows WO-300, as its
own placement asks, so that a criterion which comes back twice is re-cut
before the next order with recorded sessions runs. Then come WO-290, which
sends a session that stops with work owed back to it once, WO-343, which
names the publish command the host admits, and WO-299, whose event is on
record. WO-301, WO-318 and WO-307 follow in the room's order.
[The map](work-order-map.md) has each order's reason.

## On a trigger

Each is filed in full, and takes the next slot once its event is on record.

- WO-317: WO-300 is released and WO-288 has no passing final review, or
  WO-288's attempt has ended with the order held.
- WO-315: WO-288 is closed or withdrawn.

## Held

WO-288 has left the line and keeps its worktree. Until WO-300 is released
the operator may give it one attempt, by pasting
[its direction](passes/data-is-the-record-2026-11-25-wo-288-direction.md)
into a session there. It runs beside another order only when he says both
are to run, and its final review and release take the next free slot.

## Not now

These orders are parked. Each keeps its file and the observation that
reopens it, and a pass that reopens one cuts it again before it runs. The
2026-11-09 pass read each of the first nine against the tree and the focus
([its document](passes/whole-plan-and-codebase-review-2026-11-09.md)).

- WO-295 (the refuter judges whether each criterion can be settled):
  parked as filed. Its rewrite gives the prediction of each control to the
  criteria review and needs an order's contract, so it is a draft in the
  pass's archive. Reopen when an order written in the criterion form and
  passed by the criteria review is still returned on a reading of a
  criterion; the pass that reopens it files the draft's text in its place.
- WO-244 (paired planning passes and the synthesis pass): moved down on
  the operator's word of 2026-11-09. It was activated on 2026-11-08 and
  parked the next day; its work is the commit `ca48dff28`, held by
  `refs/dotln/checkpoint/WO-244/5`. Reopen on the operator's word, or when
  a paired routine has been run by hand twice more. The room of
  2026-11-25 was one such run.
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
- WO-088 (planning documents as checked contracts): its first condition
  occurred on 2026-11-23, when WO-288's loop was traced to what two of
  its criteria claim and to its size. A check of a document's form reads
  neither. Reopen when a recorded failure is traced to a field a check
  could have read, or when a copy of the resume phrases diverges.
- WO-091 (the full 5S set on the Repo Gardener): reopen when the operator
  directs the demonstration or a consumer needs a group with several
  active mechanics.
- WO-096 (feedback rule migration): Part F of WO-276 measured each role's
  installed and read bytes before and after it moved the shared rules into
  records ([WO-276-D055](../evidence/WO-276/decisions.md#wo-276-d055--part-f-as-built-the-shared-rules-as-records-the-rule-by-role-table-the-refutations-steps-from-its-command-the-review-helpers-section-and-the-meters-second-number))
  and named no sentence that only a mechanism can replace. Reopen when a
  measurement names one.
- WO-014 (approval-burden baseline): reopen when a host reports approval
  requests to a hook, or the operator records approval friction.

## Decided and not filed

The room drafted 23 more orders and filed none of them. Each is kept as a
record with the observation that files it
([the drafts](passes/archive/data-is-the-record-2026-11-25/README.md)),
and [how work runs](../product/14-how-work-runs.md#1-what-programs-read)
says why. None is an order, and none has a line below. The pass of
2026-12-03 decided two more and filed neither
([its document](passes/standard-pass-2026-12-03.md#noops)).

<!-- dotln-work-order-sequence:start -->
- WO-342 — A session answers the operator's messages first and once, and a recorded session is what passes it
- WO-300 — A worker's result is one whole validated record
- WO-319 — At the second failed judgment a fresh planner and a fresh refuter re-cut what came back, and a judge says what returns an order and reads the repair
- WO-290 — A turn that leaves a dispatch unfinished goes on once
- WO-343 — A reviewer is told to publish in the spelling the host admits
- WO-299 — The status command reads a long gate record a tree at a time
- WO-301 — A handoff and a judgment are records the command validates: PhaseResult v1
- WO-318 — A planning dispatch keeps an accepted worker cap
- WO-307 — A read of gate evidence starts nothing
- WO-317 — An instance sets the time limits that a hook, a worker launch and a drive apply
- WO-315 — The form for an order with parts leaves the kit
- WO-288 — Core's own tooling lands as one order
- WO-295 — The refuter judges whether each criterion can be settled, and a planning pass repairs what it holds
- WO-244 — Paired planning passes and the synthesis pass
- WO-083 — The real run from the operator's instance
- WO-207 — An instance's kit updates: rollback, extension point and build channel
- WO-193 — An instance's capability requests to core
- WO-183 — Intent declaration and the stranger test
- WO-088 — Planning documents as checked contracts
- WO-091 — The full 5S set on the Repo Gardener
- WO-096 — Feedback rule migration
- WO-014 — Approval-burden baseline
<!-- dotln-work-order-sequence:end -->
