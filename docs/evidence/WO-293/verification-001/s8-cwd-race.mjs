// S8: a retry from a subdirectory; a third result racing the owner's
// release; an unknown level word in the root's configuration.
import * as F from "./fixture.mjs";
import { join } from "node:path";
const out = {};
const brief = (r) => ({
  code: r.status ?? r.code,
  out: (r.stdout ?? "").trim().split("\n")[0].slice(0, 220),
  err: (r.stderr ?? "")
    .trim()
    .split("\n")
    .filter(
      (l) => !/attestation recorded as supplied|Session authorship/.test(l),
    )
    .join(" | ")
    .slice(0, 400),
});
try {
  // Retry from docs/ after the first result recorded from the root.
  let f = F.checkout();
  out.first = brief(f.judge("VER-001", "fail"));
  out.retryFromDocs = brief(
    f.run(["verification-result", "fail", ...F.actorFlags], {
      cwd: join(f.root, "docs"),
    }),
  );
  out.countAfterRetry = f
    .events()
    .filter((e) => e.type === "VerificationCompleted").length;
  // Race: the third result and an acceptance started together, six times.
  const outcomes = {};
  for (let i = 0; i < 6; i++) {
    f = F.checkout({
      history: [
        ...F.legacyHistory(2),
        {
          schemaVersion: 1,
          type: "RepairRequested",
          workOrderId: F.order,
          recordedAt: "2026-11-29T00:00:00.000Z",
          sourceFindingId: "VER-002",
          sourceReportPath: F.reportPath("VER-002"),
        },
        {
          schemaVersion: 1,
          type: "RepairCompleted",
          workOrderId: F.order,
          recordedAt: "2026-11-29T00:00:00.000Z",
          actor: F.actor,
          unmetCriteria: [],
        },
      ],
    });
    f.call("verify");
    f.write(F.reportPath("VER-003"), F.simple("fail"));
    const [r, a] = await Promise.all([
      f.runAsync("verification-result", "fail", ...F.actorFlags),
      f.runAsync(
        "accept-overrun",
        "failedJudgments",
        "--ceiling",
        "4",
        ...F.captureArgs("race"),
      ),
    ]);
    const s = f.status();
    const key = `result:${r.code} accept:${a.code} phase:${s.phase} ceiling:${s.judgments.ceiling} acceptances:${f.events().filter((e) => e.type === "DispatchBoundAccepted").length}`;
    outcomes[key] = (outcomes[key] ?? 0) + 1;
    if (a.code)
      outcomes[`acceptErr:${a.stderr.trim().split("\n").pop().slice(0, 120)}`] =
        (outcomes[
          `acceptErr:${a.stderr.trim().split("\n").pop().slice(0, 120)}`
        ] ?? 0) + 1;
  }
  out.race = outcomes;
  // An unknown level word in dotln.config.json.
  f = F.checkout({ level: "maybe" });
  out.badLevelStatus = brief(f.run(["status", "--json"]));
  out.badLevelResult = brief(f.judge("VER-001", "fail"));
  out.badLevelJudgment = f.events().at(-1).judgment ?? null;
} catch (e) {
  out.error = String(e.stack || e).slice(0, 1500);
} finally {
  F.cleanup();
}
console.log(JSON.stringify(out, null, 1));
