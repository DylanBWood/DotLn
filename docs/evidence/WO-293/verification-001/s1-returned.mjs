// S1: a fail with three criteria, a waiver, a follow-up and three blocking
// entries (criterion basis, regression basis, no basis).
import * as F from "./fixture.mjs";
const out = {};
try {
  const f = F.checkout({
    criteria: ["First holds.", "Second holds.", "Third holds."],
  });
  out.textBefore = f
    .call("status")
    .stdout.split("\n")
    .filter((l) => l.startsWith("- Judgments"));
  f.call("verify");
  // The operator's words ask for criterion 3's waiver (fixture capture).
  const w = f.run([
    "waive",
    "3",
    ...F.captureArgs("Operator asked to waive 3"),
  ]);
  out.waive = { code: w.status, err: w.stderr.trim().slice(0, 300) };
  const waiverOrdinal = f.events().length;
  const findings = [
    {
      id: "F1",
      route: "blocking",
      class: "escape",
      summary: "Second fails.",
      basis: { criterion: "2" },
      reproduction: "docs/evidence/WO-999/repro.txt",
    },
    { id: "F2", route: "follow-up", class: "escape", summary: "A wish." },
    {
      id: "F3",
      route: "blocking",
      class: "escape",
      summary: "Main behavior broke.",
      basis: { regression: "main kept X" },
      reproduction: "docs/evidence/WO-999/repro.txt",
    },
    {
      id: "F4",
      route: "blocking",
      class: "escape",
      summary: "No basis given.",
    },
  ];
  const text = F.report({
    lines: [
      "**Criterion 1:** met. Holds.",
      "**Criterion 2:** unmet. Fails on input X.",
      `**Criterion 3:** unmet, waived by ${waiverOrdinal}`,
    ],
    findings,
  });
  f.write(F.reportPath("VER-001"), text);
  const r = f.run(["verification-result", "fail", ...F.actorFlags]);
  out.result = {
    code: r.status,
    stdout: r.stdout.trim(),
    stderr: r.stderr.trim().slice(0, 600),
  };
  const last = f.events().at(-1);
  out.judgment = last.judgment;
  out.returned = last.returned;
  const s = f.status();
  out.phase = s.phase;
  out.judgments = s.judgments;
} catch (e) {
  out.error = String(e.stack || e).slice(0, 1500);
} finally {
  F.cleanup();
}
console.log(JSON.stringify(out, null, 1));
