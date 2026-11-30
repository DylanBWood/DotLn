// S2: three failed final reviews (the third holds), the release, a fourth
// failure (a verification) holding again, and retries across them.
import * as F from "./fixture.mjs";
const out = {};
const brief = (r) => ({
  code: r.status,
  out: r.stdout.trim().split("\n")[0],
  err: r.stderr
    .trim()
    .split("\n")
    .filter(
      (l) => !/attestation recorded as supplied|Session authorship/.test(l),
    )
    .join(" | ")
    .slice(0, 400),
});
try {
  const f = F.checkout();
  for (const n of [1, 2, 3]) {
    const v = f.judge(`VER-00${n}`, "pass");
    if (v.status) throw new Error(v.stderr);
    out[`FINAL-00${n}`] = brief(
      f.judge(
        `FINAL-00${n}`,
        "fail",
        F.report({ lines: ["**Criterion 1:** unmet. Lost."] }),
      ),
    );
    out[`FINAL-00${n}.judgment`] = f.events().at(-1).judgment;
    if (n < 3) f.repair();
  }
  let s = f.status();
  out.held = {
    phase: s.phase,
    judgments: s.judgments,
    next: s.legalNextActions,
    offRamps: s.legalOffRamps,
    route: s.route.stop,
  };
  out.textHeld = f
    .call("status")
    .stdout.split("\n")
    .filter((l) => /Judgments|Release in/.test(l));
  out.retryFinal = brief(
    f.run(["final-review-result", "fail", ...F.actorFlags]),
  );
  out.retryFinalPass = brief(
    f.run(["final-review-result", "pass", ...F.actorFlags]),
  );
  out.verifyInHeld = brief(f.run(["verify"]));
  out.finalInHeld = brief(f.run(["final-review"]));
  out.accept = brief(f.accept(4));
  s = f.status();
  out.released = {
    phase: s.phase,
    judgments: s.judgments,
    next: s.legalNextActions,
    route: s.route.action ?? s.route.stop,
  };
  out.retryAfterRelease = brief(
    f.run(["final-review-result", "fail", ...F.actorFlags]),
  );
  f.repair();
  out.VER4 = brief(f.judge("VER-004", "fail"));
  out["VER4.judgment"] = f.events().at(-1).judgment;
  s = f.status();
  out.heldAgain = {
    phase: s.phase,
    judgments: s.judgments,
    route: s.route.stop,
  };
  // Two simultaneous releases of the same hold.
  const both = await Promise.all([
    f.runAsync(
      "accept-overrun",
      "failedJudgments",
      "--ceiling",
      "6",
      ...F.captureArgs("a"),
    ),
    f.runAsync(
      "accept-overrun",
      "failedJudgments",
      "--ceiling",
      "6",
      ...F.captureArgs("b"),
    ),
  ]);
  out.concurrentAccept = both.map((r) => ({
    code: r.code,
    out: r.stdout.trim().split("\n")[0].slice(0, 200),
    err: r.stderr
      .trim()
      .split("\n")
      .filter((l) => !/attestation recorded|Session authorship/.test(l))
      .join(" | ")
      .slice(0, 300),
  }));
  out.acceptances = f
    .events()
    .filter((e) => e.type === "DispatchBoundAccepted")
    .map((e) => ({ hold: e.hold, ceiling: e.ceiling, phase: e.phase }));
  s = f.status();
  out.final = {
    phase: s.phase,
    judgments: s.judgments,
    boundAcceptances: s.boundAcceptances,
  };
} catch (e) {
  out.error = String(e.stack || e).slice(0, 1500);
} finally {
  F.cleanup();
}
console.log(JSON.stringify(out, null, 1));
