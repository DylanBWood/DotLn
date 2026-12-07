// A small judged planning repository shared by planning and lifecycle cases.
import assert from "node:assert/strict";
import { mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { runGit } from "./lib/git.mjs";
import { write, json as prettyJson } from "./lib/helpers.mjs";
import { excludeFixtureOwnership } from "./lib/temporary-roots.mjs";
import {
  buildPlanSubject,
  sha256,
  planningPasses,
  PLAN_LEDGER,
  PLAN_MAP,
  THESIS_HEADINGS,
} from "./lib/plan-subject.mjs";
import { writePlanReceipt } from "./lib/plan-receipts.mjs";
import { cannedPlanDrift } from "../packages/skeleton/dist/src/plan-refutation-fake.js";
import { validatePlanResult } from "../packages/skeleton/dist/src/plan-refutation-protocol.js";

export const fixtureDirectEpisode = (result, now = Date.now) => ({
  kind: "direct-session",
  harness: "codex",
  harnessVersion: "unknown",
  model: "unknown",
  effort: "unknown",
  settingsVerification: "unverified",
  profileId: "plan-refutation-v1",
  completedAt: new Date(now()).toISOString(),
  resultHash: sha256(prettyJson(result)),
  judgmentBasis: "canonical-subject-and-protocol",
  independence: "session-attested",
  contextIsolation: "not-enforced",
  modelTools: "available",
  statement: "Synthetic direct-session attestation for deterministic fixtures.",
  result,
});
const read = (repo, path) => readFileSync(join(repo, path), "utf8");
const commit = (repo, label, date = "2030-01-02T00:00:00Z") => {
  runGit(repo, ["add", "--all"]);
  runGit(
    repo,
    [
      "-c",
      "user.name=Plan Fixture",
      "-c",
      "user.email=fixture@example.invalid",
      "-c",
      "maintenance.auto=false",
      "commit",
      "-qm",
      label,
    ],
    {
      env: {
        ...process.env,
        GIT_AUTHOR_DATE: date,
        GIT_COMMITTER_DATE: date,
      },
    },
  );
};
const orderPath = (id) => `docs/work-orders/${id}-fixture.md`;
const order = (id) =>
  `# ${id} — Fixture\n\n**Model:** fixture\n**Effort:** executor any; verifier any; reviewer any.\n**Nomination provenance:** PLANNER_NARRATIVE_SENTINEL\n\n**Objective:** Move the shape.\n\n**Design:** PLANNER_NARRATIVE_SENTINEL\n\n**Acceptance criteria (all required)**\n\n1. Evidence confirms a useful shape.\n2. Keep a bounded result.\n\n**Evidence gate:** PLANNER_NARRATIVE_SENTINEL\n\n**Non-goals:** Other shapes.\n\n**Operator-review assumptions**\n\n1. PLANNER_NARRATIVE_SENTINEL\n`;
const makeRepo = (parent, name, oldDate = "2029-01-01") => {
  const repo = join(parent, name);
  mkdirSync(repo);
  runGit(repo, ["init", "-q"]);
  excludeFixtureOwnership(repo);
  assert.equal(runGit(repo, ["rev-parse", "--show-toplevel"]), repo);
  write(repo, ".gitignore", "docs/intake/**\ndocs/control/local/**\n");
  write(
    repo,
    PLAN_MAP,
    "# Fixture map\n\nPLANNER_NARRATIVE_SENTINEL\n\n<!-- dotln-work-order-sequence:start -->\n- WO-901 — First\n- WO-902 — Second\n<!-- dotln-work-order-sequence:end -->\n",
  );
  write(
    repo,
    PLAN_LEDGER,
    `# Ledger\n\n## ${oldDate} old planning pass\n\nPLANNER_NARRATIVE_SENTINEL\n`,
  );
  write(
    repo,
    "docs/product/00-vision.md",
    `# Vision\n\n${THESIS_HEADINGS.map(([, heading]) => `## ${heading}\n\nEvidence describes the shape.\n\n`).join("")}## What DotLn is not\n\n- Not a fixture-shaped dead end.\n- Not a compulsory doctrine.\n\n## Other narrative\n\nPLANNER_NARRATIVE_SENTINEL\n`,
  );
  write(
    repo,
    "docs/product/13-uifa-roles.md",
    `# Roles\n\n## The five roles\n\n| Role | Owns |\n| --- | --- |\n${["product lead", "showrunner", "engineer", "tester", "devops"].map((role) => `| **UIFA ${role}** | A useful shape. |`).join("\n")}\n\n### Extra\n\nPLANNER_NARRATIVE_SENTINEL\n`,
  );
  write(
    repo,
    "docs/planning/capability-table.md",
    "# Capabilities\n\n| Capability | Level | Narrative |\n| --- | --- | --- |\n| `fixture.first` | **0 — latent** | PLANNER_NARRATIVE_SENTINEL |\n",
  );
  // The WO-156 projection digest includes these fixture bytes through its
  // committed revision. Keep the original passage here for product tests.
  write(
    repo,
    "docs/product/07-execution-guide.md",
    "# Fixture guide\n\n## Goal-aligned decisions\n\nConsider all eight system traps and observed operator flow.\n\n## Platform-first\n\n" +
      "the point is to create a platform, not to prove every\n" +
      "constructible case before filing, and the refutation pass must be made worth\n" +
      "its cost before a later pass pays it again.\n",
  );
  write(
    repo,
    "docs/planning/critical-path-2026-09-08.md",
    "# Fixture critical path\n\n## The critical path\n\nGate R delivers an independently verified runtime loop.\n",
  );
  for (const id of ["WO-901", "WO-902"]) write(repo, orderPath(id), order(id));
  commit(repo, "before mechanism");
  write(repo, "scripts/refute-plan.mjs", "// fixture introduction marker\n");
  commit(repo, "introduce mechanism");
  write(
    repo,
    PLAN_LEDGER,
    `${read(repo, PLAN_LEDGER)}\n## 2030-01-02 fixture planning pass\n\nNew pass.\n`,
  );
  commit(repo, "planning pass");
  return repo;
};
const passFor = (repo) => {
  const pass = planningPasses(read(repo, PLAN_LEDGER)).at(-1);
  return { id: pass.id, kind: "planning", heading: pass.heading };
};

/** A judged horizon containing the order a lifecycle fixture will activate. */
export async function judgedRepairFixture(parent, id, path, contents) {
  const repo = makeRepo(parent, "repo");
  runGit(repo, ["branch", "-M", "main"]);
  write(repo, path, contents);
  write(
    repo,
    PLAN_MAP,
    read(repo, PLAN_MAP).replace(
      "<!-- dotln-work-order-sequence:end -->",
      `- ${id} — Repair fixture\n<!-- dotln-work-order-sequence:end -->`,
    ),
  );
  commit(repo, "file repair fixture");
  const subject = buildPlanSubject(repo);
  await writePlanReceipt(repo, {
    pass: passFor(repo),
    slug: "fixture",
    subject,
    episode: fixtureDirectEpisode(
      validatePlanResult(passResult(subject), subject),
    ),
  });
  return repo;
}
const passResult = (subject) => ({
  ...cannedPlanDrift(subject),
  orders: subject.orders.map((order) => ({
    workOrderId: order.workOrderId,
    verdict: "thesis-advancing",
    thesis: subject.standard.theses[0].id,
    capabilityRow: "fixture.first",
    rolesServed: [subject.standard.roles[0]],
    reason: "The first criterion advances the named thesis.",
  })),
  planVerdict: "pass",
  holdReasons: [],
});
export { commit, orderPath, order, makeRepo, passFor, passResult };
