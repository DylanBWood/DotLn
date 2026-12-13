# WO-301 VER-002 probes, 2026-12-12. Run from the worktree root with
# node scripts/harness.mjs bounded -- zsh docs/evidence/WO-301/VER-002-probes.zsh
# Uses the setup of scripts/test-phase-result.mjs up to its row registrar.
# Each case runs the real lifecycle commands in its own disposable checkout.
# P1-P3: a non-string cost cause through the other three completions, with
# a string-cause positive control. P4: other non-string causes, one of them
# an object whose toString is a string. P5: the retry and refusal behavior
# product 07 and docs/KIT.md now describe. P6: the counter form. P7: the
# actor text the repair rewrote in the briefing, followed literally.
set -eo pipefail
cd scripts
grep -q "^const row = (criterion" test-phase-result.mjs
{
  sed '/^const row = (criterion/,$d' test-phase-result.mjs
  cat <<'JS'
const unboundedConfig = { version: 1, stops: { "judgment-bound": "off" } };
const say = (label, result, extra = {}) =>
  console.log(JSON.stringify({ label, exit: result.status,
    namesCost: /\bcost\b/u.test(result.stderr),
    printsFields: (result.stderr + result.stdout).includes("schemaVersion"),
    ...extra }));
const typed = (f, type) => f.events().filter((row) => row.type === type);

test("P1 implementation-ready refuses a singleton array cause", (t) => {
  const f = checkout(t, { config: unboundedConfig });
  const bad = f.handoff(1, { cost: { unknown: true, cause: ["no-session"] } });
  say("P1 refused", bad, { events: typed(f, "ImplementationReady").length });
  refused(bad, /\bcost\b.*without one cause code/u);
  assert.equal(typed(f, "ImplementationReady").length, 0);
  const good = f.handoff(1);
  say("P1 control", good, { events: typed(f, "ImplementationReady").length });
  ok(good);
});

test("P2 repair-complete refuses a nested array cause", (t) => {
  const f = checkout(t, { config: unboundedConfig });
  ok(f.handoff(1));
  ok(f.judge("VER-001", "fail", { report: proseReport,
    fields: { criteria: [judged("1", "unmet"), judged("2")] } }));
  f.call("fix");
  const bad = f.handoff(2, { cost: { unknown: true, cause: [["hooks-fallback"]] } });
  say("P2 refused", bad, { events: typed(f, "RepairCompleted").length });
  refused(bad, /\bcost\b.*without one cause code/u);
  assert.equal(typed(f, "RepairCompleted").length, 0);
  const good = f.handoff(2);
  say("P2 control", good, { events: typed(f, "RepairCompleted").length });
  ok(good);
});

test("P3 final-review-result refuses a singleton array cause", (t) => {
  const f = verifying(t);
  ok(f.judge("VER-001", "pass"));
  const bad = f.judge("FINAL-001", "pass", { report: proseReport,
    fields: { cost: { unknown: true, cause: ["harness-no-readback"] } } });
  say("P3 refused", bad, { events: typed(f, "FinalReviewCompleted").length });
  refused(bad, /\bcost\b.*without one cause code/u);
  assert.equal(typed(f, "FinalReviewCompleted").length, 0);
  const good = f.judge("FINAL-001", "pass", { report: proseReport, dispatch: false });
  say("P3 control", good, { events: typed(f, "FinalReviewCompleted").length });
  ok(good);
});

for (const [label, cause] of [
  ["object with string toString", { toString: "no-session" }],
  ["number", 1],
  ["boolean", true],
  ["null", null],
  ["inherited key", "toString"],
  ["proto key", "__proto__"],
  ["padded code", " no-session"],
]) {
  test(`P4 verification-result refuses a cause that is ${label}`, (t) => {
    const f = verifying(t);
    const result = f.judge("VER-001", "pass", { report: proseReport,
      fields: { cost: { unknown: true, cause } } });
    say(`P4 ${label}`, result, { events: completed(f).length,
      stack: /\n\s+at /u.test(result.stderr) });
    refused(result, /\bcost\b.*without one cause code/u);
    assert.equal(completed(f).length, 0);
    assert.doesNotMatch(result.stderr, /\n\s+at /u);
  });
}

test("P5a an unparseable record is refused with its path and the fields", (t) => {
  const f = verifying(t);
  f.call("verify");
  f.write(reportPath("VER-001"), proseReport);
  f.write(recordPath("VER-001"), "{\n");
  const result = f.run("verification-result", "pass", ...actorFlags);
  say("P5a", result, { events: completed(f).length });
  refused(result, recordPath("VER-001"), "schemaVersion");
  assert.equal(completed(f).length, 0);
});

test("P5b a parsed record that is not an object names that and no field list", (t) => {
  const f = verifying(t);
  f.call("verify");
  f.write(reportPath("VER-001"), proseReport);
  f.write(recordPath("VER-001"), "[]\n");
  const result = f.run("verification-result", "pass", ...actorFlags);
  say("P5b", result, { events: completed(f).length });
  refused(result, "not a JSON object");
  assert.ok(!(result.stderr + result.stdout).includes("schemaVersion"));
  assert.equal(completed(f).length, 0);
});

test("P5c a retry keys on the record's digest and never the report's", (t) => {
  const f = verifying(t);
  ok(f.judge("VER-001", "pass", { report: proseReport }));
  const before = f.events();
  const accepted = before.at(-1).resultHash;
  f.write(reportPath("VER-001"), proseReport + "\nA later line only a person reads.\n");
  const reportOnly = f.run("verification-result", "pass", ...actorFlags);
  say("P5c report changed", reportOnly, { appended: f.events().length - before.length });
  ok(reportOnly);
  assert.deepEqual(f.events(), before);
  const bytes = f.read(recordPath("VER-001"));
  f.write(recordPath("VER-001"), Buffer.concat([bytes, Buffer.from(" ")]));
  const spaced = f.run("verification-result", "pass", ...actorFlags);
  say("P5c record space", spaced, { appended: f.events().length - before.length,
    namesAccepted: spaced.stderr.includes(accepted) });
  refused(spaced, accepted);
  assert.deepEqual(f.events(), before);
});

test("P6 counters with their source still record", (t) => {
  const f = verifying(t);
  const result = f.judge("VER-001", "pass", { report: proseReport,
    fields: { cost: { entry: 1, handoff: 2, source: "fixture counter readback" } } });
  say("P6", result, { events: completed(f).length });
  ok(result);
});

test("P7 the briefing's actor text, followed literally, records", (t) => {
  const f = verifying(t);
  f.call("verify");
  const briefing = f.call("briefing").stdout;
  const states = briefing.includes('Record --source operator-selected-model-effective-effort-unavailable as "operator-attested"')
    && briefing.includes('Record ultra, "ultra code" or ultracode as "xhigh" with "mode": "subagents" and the original spelling in "raw"');
  f.write(reportPath("VER-001"), proseReport);
  const flags = ["--harness", "human", "--harness-version", "not-applicable",
    "--model", "human", "--effort", "ultra code",
    "--source", "operator-selected-model-effective-effort-unavailable"];
  f.writeRecord("VER-001", f.record("verification", "VER-001", {
    actor: { harness: "human", harnessVersion: "not-applicable", model: "human",
      effort: "xhigh", mode: "subagents", raw: "ultra code", source: "operator-attested" },
  }));
  const result = f.run("verification-result", "pass", ...flags);
  const event = completed(f).at(-1);
  say("P7", result, { briefingStates: states, actor: event?.actor ?? null });
  assert.ok(states, "the briefing does not state the actor normalization");
  ok(result);
});
JS
} | node --input-type=module
