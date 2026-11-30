// S3: off-ramps on a held order via the real commands; S4: acceptance
// variants; S5: a legacy log under core's refuse level.
import * as F from "./fixture.mjs";
import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
const out = {};
const brief = (r) => ({
  code: r.status,
  out: r.stdout.trim().split("\n")[0].slice(0, 300),
  err: r.stderr
    .trim()
    .split("\n")
    .filter(
      (l) => !/attestation recorded as supplied|Session authorship/.test(l),
    )
    .join(" | ")
    .slice(0, 400),
});
const heldVia = () => {
  const f = F.checkout();
  for (const n of [1, 2, 3]) {
    const r = f.judge(`VER-00${n}`, "fail");
    if (r.status) throw new Error(r.stderr);
    if (n < 3) f.repair();
  }
  return f;
};
try {
  // S3a: waive in held, then withdraw, then reactivate a changed revision.
  let f = heldVia();
  out.s3_waive = brief(
    f.run(["waive", "1", ...F.captureArgs("Operator asked to waive 1")]),
  );
  let s = f.status();
  out.s3_afterWaive = {
    phase: s.phase,
    next: s.legalNextActions,
    offRamps: s.legalOffRamps,
    waived: s.waivedCriteria?.map((w) => w.criterionId),
  };
  out.s3_withdraw = brief(
    f.run([
      "withdraw",
      "--disposition",
      "superseded",
      ...F.captureArgs("Operator withdrew it"),
    ]),
  );
  s = f.status();
  out.s3_withdrawn = {
    phase: s.phase,
    judgments: s.judgments,
    route: s.route.stop?.reason ?? s.route.action,
  };
  const path = join(f.root, F.orderPath);
  writeFileSync(
    path,
    readFileSync(path, "utf8").replace(
      "**Objective:**",
      "**Reactivation (2026-11-30):** changed after the hold.\n**Objective:**",
    ),
  );
  const act = f.run(["activate", F.order, F.orderPath]);
  out.s3_reactivate = brief(act);
  if (act.status === 0) {
    s = f.status();
    out.s3_reactivated = { phase: s.phase, judgments: s.judgments };
  }
  // S4: acceptance variants.
  f = F.checkout();
  f.call("verify");
  out.s4_belowCeiling = brief(f.accept(4));
  f = heldVia();
  out.s4_fraction = brief(f.accept("3.5"));
  out.s4_zero = brief(f.accept(0));
  out.s4_negative = brief(f.accept(-1));
  out.s4_wallClockInHeld = brief(f.accept(3600000, "wallClockMs"));
  out.s4_unlimited = brief(f.accept("unlimited"));
  s = f.status();
  out.s4_afterUnlimited = { phase: s.phase, judgments: s.judgments };
  out.s4_textUnlimited = f
    .call("status")
    .stdout.split("\n")
    .filter((l) => l.startsWith("- Judgments"));
  out.s4_againAfterUnlimited = brief(f.accept(9));
  // S5: three failures written before this order, root at core's refuse.
  f = F.checkout({ history: F.legacyHistory(3) });
  s = f.status();
  out.s5_legacy = {
    phase: s.phase,
    judgments: s.judgments,
    route: s.route.stop,
    next: s.legalNextActions,
  };
  out.s5_fix = brief(f.run(["fix"]));
  s = f.status();
  out.s5_repairing = {
    phase: s.phase,
    route: s.route.stop?.reason ?? s.route.action,
  };
  f.call("repair-complete", ...F.actorFlags);
  s = f.status();
  out.s5_ready = {
    phase: s.phase,
    route: s.route.stop?.reason ?? s.route.action,
  };
  out.s5_ver4 = brief(f.judge("VER-004", "fail"));
  s = f.status();
  out.s5_after = {
    phase: s.phase,
    judgments: s.judgments,
    judgment: f.events().at(-1).judgment,
  };
} catch (e) {
  out.error = String(e.stack || e).slice(0, 1500);
} finally {
  F.cleanup();
}
console.log(JSON.stringify(out, null, 1));
