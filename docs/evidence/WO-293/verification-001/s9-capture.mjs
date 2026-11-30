// S9: the owner's release without a capture, with a wrong digest, with a
// capture file outside the ignored intake root, and without actor flags.
import * as F from "./fixture.mjs";
const out = {};
const err = (r) => ({
  code: r.status,
  err: r.stderr
    .trim()
    .split("\n")
    .filter((l) => !/attestation recorded|Session authorship/.test(l))
    .join(" | ")
    .slice(0, 260),
});
try {
  const f = F.checkout({
    history: F.legacyHistory(3, {
      judgments: { 3: { failed: 3, ceiling: 3, level: "refuse" } },
    }),
  });
  out.phase = f.status().phase;
  out.noCapture = err(
    f.run([
      "accept-overrun",
      "failedJudgments",
      "--ceiling",
      "4",
      "--reason",
      "x",
      ...F.actorFlags,
    ]),
  );
  out.wrongDigest = err(
    f.run([
      "accept-overrun",
      "failedJudgments",
      "--ceiling",
      "4",
      "--reason",
      "x",
      "--capture",
      F.capture,
      "--capture-hash",
      "sha256:" + "0".repeat(64),
      ...F.actorFlags,
    ]),
  );
  f.write("docs/work-orders/tracked-words.txt", F.words);
  out.nonIntake = err(
    f.run([
      "accept-overrun",
      "failedJudgments",
      "--ceiling",
      "4",
      "--reason",
      "x",
      "--capture",
      "docs/work-orders/tracked-words.txt",
      "--capture-hash",
      F.sha256Bytes(F.words),
      ...F.actorFlags,
    ]),
  );
  out.noActor = err(
    f.run([
      "accept-overrun",
      "failedJudgments",
      "--ceiling",
      "4",
      ...F.captureArgs("x").slice(0, 6),
    ]),
  );
  out.after = f.status().phase;
  out.acceptances = f
    .events()
    .filter((e) => e.type === "DispatchBoundAccepted").length;
} catch (e) {
  out.error = String(e.stack || e).slice(0, 1200);
} finally {
  F.cleanup();
}
console.log(JSON.stringify(out, null, 1));
