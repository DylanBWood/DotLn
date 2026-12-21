# What the operator wants

This page is the planner's reading of what the operator is trying to
achieve, avoid, implement and experience. It is not confirmed until he
corrects it, and he corrects it by editing it. The planner keeps it, no
session loads it, and a planning pass reads it before it weighs a new
directive. Where two of his wishes pull against each other, both are
stated.

It was read on 2026-11-25 from his founding conversations, the
[idea ledger](../lineage/idea-ledger.md), every planning dispatch on
record and his captured messages of September to November 2026: 267 files
of ignored intake, bound by the manifest with SHA-256
`befbfc5ed4930873b83c39e9d4972e8eccf9656108ad8a506e26fd497e9b6e0b`
([how it was read](passes/data-is-the-record-2026-11-25.md#what-the-operator-wants)).
His nine messages of 2026-11-28, on finding that pass unfinished, were read
into it the same day, and so were his messages of 2026-12-03, written to a
planning session that did not answer him for a quarter of an hour (ignored
capture SHA-256
`2990c71dce54c3615dd23e07fe94cdbe2410061d36a21ef5fd01fa38441692f0`;
[that pass](passes/standard-pass-2026-12-03.md)). His message of 2026-12-06,
on an order that had failed four verifications on the same three criteria,
was read into it that day (ignored capture SHA-256
`bad9635fc6e42126a960cdebbef47e47c8715b6c3f077ea95828b05310a6c17b`;
[that pass](passes/orders-end-on-what-the-tree-shows-2026-12-06.md)). The
operator's messages of 2026-12-15, on work that shows which model did it,
were read into it that day (ignored captures SHA-256
`ccd117c875809982887e0c4bd0d8a89480aecd4abe54c20ed9df94bfc491ba4c` and
`0e8e53f8c678a07ca89420db31a8932cc8d09a656331322b3c0c40d55442b7a7`;
[that pass](passes/every-document-says-what-it-holds-2026-12-15.md)).

The messages of 2026-12-21 were read into it that day. They ask why
planning files useless orders and why its own evidence did not stop it, for
planning passes on Codex, whether a role cares for its result, that no step
is left to the operator's hands, that known gaps close, and for an outside
analysis of the planner and its list done (ignored captures SHA-256
`dffe953f5f8a69281d06a4d4d7f183c4ddcd5ca406f11a9ebe1c54e27990882a`,
`c87c9b96546bc016f5fc224af0a468bec293b532b267bb742eb3764914f36d7a`,
`57ca543dc2c12a71cc067cc3e1a07916bbefa22785e5ab5cdff017b917d56460`,
`49cf982df33617443ff59cd4817408ada08aba5bfef5fec468a2ccc16fe6abe9`,
`c01a634f44450a310c52ce34a45c6594119137626e7e3d964be1957d745d1317`,
`8e1a798d2d82f13bbe2a44118572236fa110fe0d5fcdf6571dc963a146410767`,
`dece4da3335cec4b191b6ce25d4d037d9b7276d36d6597c848ac6cdc63cf56e3` and
`be83b14aea9fcc290f4a4b11d155b4026913b2dc4a6f8351b70f888b21eead5f`;
[that pass](passes/the-line-serves-the-focus-2026-12-21.md)).

## In five sentences

He built DotLn because his earlier setup remembered his judgment as an
ever-growing pile of prose rules, which made him the babysitter of the
machinery instead of a thinker. He wants to state an intent, walk away,
and come back to verified work, interrupted only for decisions that are
really his; whether he supervises less is his own measure of the mission.

Nothing counts as done until someone other than the implementer has
proven it, and standards are not lowered to get there. Judgment belongs in
small, typed, inspectable mechanisms that make the wrong thing impossible,
and those mechanisms must never stop his own work or his teammates'. The
kit is a product other people fork: it has to leave them faster than plain
Claude, and it has to stay something he enjoys using in six months.

## Achieve

- **Flow.** He gives direction, steers when he wants to, merges, and
  otherwise is not needed. Work goes on while he is away.
- **Product on the critical path, ahead of machinery.** His time and the
  system's go to work an instance needs, and a mechanism that stalls
  product work is a defect however rigorous it is.
- **A kit that works for others.** It runs on a constrained work machine,
  for a small team, against a large legacy codebase; teammates point it at
  a task and get standard, proven work without learning its internals; an
  update never breaks an instance.
- **Real work planned for several users.** The kit serves him well alone,
  with local files, and planning real work across several users or tenants
  does not scale that way and feels wrong to him. He named this the gap of
  the moment, to be closed before January 2027, and its design starts from
  what those users experience and works back to the technology (operator
  direction, 2026-12-13, ignored capture SHA-256
  `28ebacc85af1b4354da67170c96a6a2a30cf316f9524fbe55eb083ec5751ed73`).
- **Proof over claims.** Claims are checked against evidence, by an actor
  other than the one who made them.
- **Judgment compiled, not remembered.** Hard-won ways of working become
  programs and typed records, with the least possible always-loaded
  context, and they survive a change of model.
- **One hand.** No one can tell from a document, a comment, a test or a
  command which model did the work, in core or in an instance. Neither
  model's habit is the measure: one writes too much and one too little. The
  operator counts this among the fundamentals and does not want to ask for it.
  Orders that add or remove comments in test files are useless work to the
  operator, and more so at the front of the line. The planner reads from
  this that one hand in comments is a convention, and not a check or a
  rewrite. Planning passes on Codex are wanted, with fixes for where a Codex
  planner fell short (2026-12-21).
- **A system that corrects itself.** A failure leaves something behind
  that prevents its class, and the repository gets easier to work in over
  time.

## Avoid

- Being the babysitter: sessions that idle, end a turn with a question,
  hand him commands or chores, wait on a decision that was theirs, or name
  a next step and stop before taking it.
- Not being answered: a session that works on past what he writes, an
  answer he cannot see, a prefix he has to type to get one, and a reply to
  each line of a burst as though that line answered what the session wrote
  after it.
- The swing between those two. A fix for sessions that stop made sessions
  that do not listen, and he asks why those are the only two.
- Orders, verifications and planning passes that do not end, and loops
  over counterexamples that someone can construct but nobody has met.
- Stops that have nothing to do with the work, gates that fail on what is
  not a defect, and the kit halting an instance's own work.
- The old failure again: rules kept as prose, documents that grow by
  appending, process kept for show, cruft added by every order.
- Interpretation where an instruction was possible: a document whose parts
  no one named, a command with blanks for the session to fill, an example
  that is copied and gains something each time, and an order that closed its
  subject and left the same failure standing.
- Being misread: a remark or a question taken as an order, a correction
  read too literally or too broadly, a reversal at the first pushback, a
  decision attributed to him that he never made, an unchecked fact.
- Deferral: work handed to "the next pass", known issues left open
  without a condition.
- Ad hoc parsing, leftover processes and fixtures, heavy memory, a full
  gate after a change to documents alone.
- A weaker model swapped in silently, and a recent idea erasing older
  ones.

## Implement: what he has asked for more than once

- An append-only event log as the truth, with Markdown as a view of it;
  typed records for authority, objectives and decisions; a pure step
  function, so the same inputs give the same decision.
- A work order as a compiled, bounded briefing, run in a fresh session for
  each phase, by separate actors for implementing, verifying and final
  review.
- A schema and a linter for anything code reads, in place of custom
  parsing (asked since early November).
- Instructions as a person would give them: which parts to write and what
  each says, in a template the kit fills and renders, and a command that a
  function returns whole.
- Graded stops: log or advise where a refusal is not needed, with every
  limit in configuration an owner can change.
- A recorded "do nothing" with its reversal condition for every
  intervention declined.
- Combined orders worked as one whole and gated once at the end, and
  parallel lanes where surfaces are disjoint.
- Reviewers that find problems early and never hold a gate, a conduct
  critic that reads the logs itself, and a critic of that critic.
- A planning session that carries its own work to a pull request, and
  questions that let work go on under a recommended default.

## Experience

- He types a phrase, leaves for hours and returns to progress. He can stop
  or steer anything at any moment, and a side question does not derail the
  work.
- When he writes to a working session it answers him first, in words he
  can see, once for everything he wrote together and against what he could
  see when he wrote it. Then it goes on without being told to, and it
  stops when he says stop.
- When he questions a choice, a session that is sure explains its reasons
  and one that is unsure treats the question as evidence. Neither stops,
  and neither flips.
- Decisions that are his arrive with their context and a recommendation.
  Decisions that are not his are made, with reasons.
- What he reads is plain and reads as one story. Reviewing a good Markdown
  diff is a pleasure he wants to keep.
- An order costs him a few phrases and a merge, and he does not have to
  wonder what the system did.
- It should be fun, and it should feel lighter each month, not heavier.
- A pass he commissioned and funded is finished when he returns. A default
  limit does not end it, and it is not left waiting on a question to him:
  it decides what it can decide for what he wants and for the platform,
  and says what it decided and how he reverses it (his return on
  2026-11-28, ignored captures SHA-256
  `3ed5123742ecbe104c3663efeef61ac4e109380adb37571839a78446d8db9112` and
  `cae55946a79d2bd2327ab968b76a6181f3df3e5d723eacb5574fec7758b16377`).

## How he reasons

- **Theory of constraints.** Pace work to the bottleneck, and he has said
  from the start that the bottleneck is himself. Activity is not
  throughput; do not build what will only queue in front of the
  constraint.
- **System traps.** He applies them to the process itself, most often rule
  beating, seeking the wrong goal and shifting the burden. They stand in the
  documents to be used on the operator's own requests too: the planner is a
  partner, who weighs a request, says where it disagrees and then acts
  (2026-12-21).
- **A judgment that holds.** Agreement that changes with the last message
  tells the operator nothing. On 2026-12-21 a planner gave four accounts of
  what it would file in 18 minutes, and the answer was a scene from
  Shakespeare in which one person calls the sun the moon because the other
  wants it so. A partner's position changes when the evidence does, and the
  partner says which it was.
- **Care for the work.** The operator asked why a session botches a job, and
  sent a page of _Zen and the Art of Motorcycle Maintenance_: the work was
  hurried by people who stood outside it, with no stake in how it came out.
  What is wanted is a session that identifies with the job and answers for
  whether the platform got better. The vision's
  [core bet](../product/00-vision.md#the-core-bet) rests on the same book:
  the work is choosing what is useless and leaving it out. A sentence that
  tells a role to care is the naive answer. A second page says that a
  machine takes on a personality of its own, which is what its keeper really
  tends (2026-12-21).
- **A proposal arrives whole.** What a session proposes reaches the operator
  already run, with its validation, its cost, the case for and against it,
  what it sets going and what becomes of it, and without being asked for
  those (2026-12-21).
- **Nothing by hand.** A session that inclines to leave a step to the
  operator's hands is wrong, whatever the step. What is the operator's alone
  is a decision, and a session or a plan carries it out. An act once done is
  not lost: WO-288's withdrawal, made on 2026-12-13, stood in one worktree's
  log while the list kept the order for eight more days (2026-12-21).
- **Closed, and in its place.** Known gaps recorded with no date were
  answered with a demand that they close. The same gaps put first in the
  line, an hour later, were answered with a demand to know why. A gap gets a
  place by its worth, and the place holds when it is questioned. A list of
  what was not done is no answer (2026-12-21).
- **Antifragility.** His absence and small disruptions should leave the
  system better. Chaos belongs in sandboxes.
- **Naive interventionism and doing nothing.** He asks whether an
  intervention, his own included, will backfire, and expects a planner to
  ask it of him.
- **Entropy and 5S.** Upkeep is continuous, and what is not used is
  removed.
- **Anti-oscillation.** Find the category a correction points at, and
  neither widen it nor shrink it. Decided means sourced, not frozen.

## His own tests of success

No order takes six hours. More than one order closes in a day. There are
no emergency sessions. A piece of process stays only if it has proven its
worth. Entropy stops growing. A teammate gets standard, proven work by
pointing the kit at a task. He would still enjoy using it in six months.

## Asked for repeatedly and still not true

| Wish | First asked | Latest |
| --- | --- | --- |
| He supervises less, and work goes on without him | September | 28 November |
| Orders and verifications end | late September | 6 December |
| Sessions do not idle or hand work back | late October | 21 December |
| A session answers him while the work goes on | 10 September | 21 December |
| The kit does not stop work that is not at risk | early November | 23 November |
| No custom parsing; contracts for what code reads | 8 November | 25 November |
| Documents and the register stop growing | September | November |
| He is read correctly: no oscillation, no invented decisions | September | 21 December |
| Product goes ahead of machinery, and he can see how the platform progresses | On this page since 25 November | 21 December |

## Tensions he has not resolved, and how he has leaned

- **One large order against orders that end.** He has asked several times
  for one order that carries everything, to avoid paying many cycles, and
  he will not accept an order that does not converge. He has said how a
  combined order must be worked: designed from its end state, not as its
  members in a row.
- **Mechanisms against stops.** He wants rules as mechanisms and rejects
  mechanisms that halt his work. His lean: stops are core's own
  discipline; an instance is advised and goes on; prefer logging to
  refusing.
- **Fix everything against finish.** He wants findings fixed and judged
  again, not waived, and he has overridden endless holds, recording them
  as known issues with a reopening condition.
- **Thorough against lean.** He wants everything recorded and many
  reviewers, and he wants short documents, fast gates and no machinery for
  its own sake.
- **Autonomy against control.** He wants sessions to decide and go on, and
  he keeps the merge and the settings in his own hands. Whether his
  absence widens what the system may do is, by his later word, a policy
  the owner chooses.
- **No questions handed back against a partner's judgment.** A session is
  not to bring the operator its criteria or its choices, and the role texts
  tell a phase not to. A role that sees an order is unsound is also to say
  so, and on 2026-12-21 an executor gave a judgment it already had only when
  asked. The lean, by this page: a judgment arrives as a statement with a
  recommendation, and the work goes on.
- **Rules given in anger.** He has corrected sessions both for treating a
  complaint as venting and for treating venting as a specification. The
  category is the direction; the literal form is to be weighed. A complaint
  is no rule: on 2026-12-21 a pass had made twelve of them out of one
  afternoon's messages, and ten were taken out again.

## The same complaint, again: what has been tried

Each of these has been raised across three or more planning passes. Nearly
every answer added a rule, a check or an order, and the complaint came
back. What has rarely been tried is removal, and making the wrong thing
impossible to write in the form of a record or a command.

| Complaint | What each answer was | Came back |
| --- | --- | --- |
| Orders that never pass, and criteria he is asked to waive | A rule that a criterion states its set; a rule on what may block; defect classes and a lint; the refuter to judge criteria. On 2026-12-03 planning itself filed three criteria that counted live runs of a model (WO-342), and four verifications returned them. On 2026-12-06 they were taken out, there and in WO-290, with one rule: a criterion's verdict is a function of the tree, and no count of live runs is one | Every time, last on 6 December |
| Code reading prose | A screening rule; one parser for all readers | Twice |
| Machinery stopping work | Two removals, a reset order, stops demoted to advisories in an instance | Yes |
| Gate time | A mechanism each time, over eight passes | Yes |
| Sessions stopping to ask, or working on past him | Role sentences, then hooks, each pushing one way: by 2026-12-03 a session told to go on left him unanswered for a quarter of an hour while an instance's sessions still asked for a go. That pass filed one rule that holds both sides, with a recorded session of the host as what passed it (WO-342) until 2026-12-06, since when the recorded sessions are reported, and placed the order that sends a session which stops with work owed back to it once (WO-290), whose trigger had been on record for two days | Yes, on 3 December, from both sides |
| Decisions handed back to him | A new rule each time, over eight passes; on 2026-11-25 a plan that left him a list of choices for his return | Yes, on 28 November |
| Findings nobody acts on | A triage mechanism each time | Yes |
| Documents that bloat | Size ceilings and checks | Yes |
| Steps left to his hands | A mechanism for each step | Yes |
| Releases that break an instance | A fixture and checks, none of which ran a session; on 2026-12-03 a recorded session that later orders on the same texts must name (WO-342), and since 2026-12-06 must record and report | Yes, on 3 December |
| Orders on the kit's own workings fill the line | A critical-path plan of 2026-09-08 that no pass renewed; lenses in product 07 that a pass answered order by order after it had decided to file; on 2026-12-13 seven lines named as the first to give way. On 2026-12-15 a pass answered a complaint with seven orders, one of them a check on comments. On 2026-12-21 three were withdrawn and eight parked, the line became seven orders led by the one that moves the focus, the planning for several users went ahead of them all, and two rules were removed: that the queue drains first, and that a direction is enough to file an order | Yes, on 21 December |
