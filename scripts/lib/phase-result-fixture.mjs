// A fixture's phase record: the PhaseResult a role writes before its
// completion command, valid for the dispatch pending in the order the
// completion would select. A case runs it with the completion's own
// arguments, from the directory and in the environment the completion runs
// in:
//
//   node scripts/lib/phase-result-fixture.mjs [--resume <script>] [--with <json>] -- <completion arguments>
//
// `--resume` names the lifecycle command the case runs, where that is a
// fixture's own copy; the default is the one beside this file. `--with`
// lays a case's own choices over the valid record: `criteria` maps a
// criterion to the fields of its entry, `findings`, `unread`, `cost` and
// `selfReview` replace those fields, and `fields` replaces any field of the
// record whole. `regression` stands for a failing judgment's one blocking
// finding, with its ground and a reproduction this writes under the order's
// evidence directory. A suite that prepares several dispatches keeps its
// choices by subject: `reports` maps a judgment's report path to that
// judgment's choices, and `orders` an order to its handoff's. With no
// dispatch of the command pending it writes nothing, so the completion's own
// refusal is what the case reads. A judgment's Markdown report is written
// too where the case wrote none: a person's page no program reads.
import { spawnSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { TOOL_ROOT, docRelative, findLaunchpad } from "./config.mjs";
import { attestedActor } from "./control-actor.mjs";
import { eventsForOrder, readControl } from "./control-store.mjs";
import { declaredCriteria } from "./handoff-ledger.mjs";
import { workOrderAuthorityPath } from "./paths.mjs";
import {
  PHASE_RESULT_KINDS,
  PHASE_RESULT_VERSION,
  PUBLICATION_VERSION,
  handoffRecordId,
  judgmentRecordPath,
  phaseSubject,
} from "./phase-result.mjs";

const PENDING = {
  "implementation-ready": "active",
  "repair-complete": "repairing",
  "verification-result": "verifying",
  "final-review-result": "final-review",
};
const FLAGS = {
  "--harness": "harness",
  "--harness-version": "harnessVersion",
  "--model": "model",
  "--effort": "effort",
  "--source": "source",
  "--account-label": "accountLabel",
};

/** The completion's arguments, read as the command reads them: its verdict
 * where it takes one, the values of its actor flags and the order it names. */
function completion(argv, env) {
  const [command, ...rest] = argv;
  const judgment = ["verification-result", "final-review-result"].includes(
    command,
  );
  const verdict = judgment ? rest.shift() : "ready";
  const values = {};
  let workOrder;
  for (let index = 0; index < rest.length; index += 2) {
    if (rest[index] === "--work-order") workOrder = rest[index + 1];
    else if (FLAGS[rest[index]]) values[FLAGS[rest[index]]] = rest[index + 1];
  }
  values.accountLabel ??= env.DOTLN_ACCOUNT_LABEL;
  return { command, verdict, values, workOrder };
}

/** The declared criteria of the order, or none where they cannot be read:
 * the completion says what it could not read. */
function criteriaOf(root, state) {
  try {
    return (
      declaredCriteria(
        readFileSync(
          workOrderAuthorityPath(root, state.workOrderId, state.workOrderPath),
          "utf8",
        ),
      ) ?? []
    );
  } catch {
    return [];
  }
}

/** Writes the record of the dispatch pending for `argv` and returns its path
 * from the root, or null when none is pending. */
export async function writePhaseRecord(
  argv,
  { resume, choices: given = {}, cwd = process.cwd(), env = process.env } = {},
) {
  const { command, verdict, values, workOrder } = completion(argv, env);
  const kind = PHASE_RESULT_KINDS[command];
  if (!kind) throw new Error(`${command} completes no phase`);
  const script = resolve(cwd, resume ?? join(TOOL_ROOT, "scripts/resume.mjs"));
  // The order is the one the completion selects, so the command says it.
  const status = spawnSync(
    process.execPath,
    [
      script,
      "status",
      "--json",
      ...(workOrder ? ["--work-order", workOrder] : []),
    ],
    { cwd, env, encoding: "utf8", maxBuffer: 16 * 1024 * 1024 },
  );
  if (status.status !== 0) return null;
  const selected = JSON.parse(status.stdout);
  if (!selected.workOrder || selected.phase !== PENDING[command]) return null;
  const root = findLaunchpad({
    toolRoot: resolve(dirname(script), ".."),
    cwd,
    env,
  });
  const control = readControl(root);
  const state = control.orders.get(selected.workOrder).state;
  const events = eventsForOrder(control, selected.workOrder);
  const judgment = ["verification", "final-review"].includes(kind);
  const report = judgment
    ? kind === "verification"
      ? state.latestVerificationPath
      : state.finalReviewPath
    : undefined;
  const id = judgment
    ? kind === "verification"
      ? state.latestVerificationId
      : state.finalReviewId
    : handoffRecordId(events);
  const path = judgment
    ? judgmentRecordPath(report)
    : docRelative(root, "evidence", `${state.workOrderId}/${id}.json`);
  const choices = {
    ...given,
    ...(judgment ? given.reports?.[report] : given.orders?.[state.workOrderId]),
  };
  if (choices.regression && !choices.findings)
    Object.assign(choices, fixtureRegression(root, state.workOrderId));
  const declared = criteriaOf(root, state).map((criterion) => criterion.id);
  const record = {
    schemaVersion:
      kind === "final-review"
        ? (state.finalReviewVersion ?? PHASE_RESULT_VERSION)
        : PHASE_RESULT_VERSION,
    ...(kind === "final-review" &&
    state.finalReviewVersion === PUBLICATION_VERSION &&
    verdict === "pass"
      ? { publication: publicationFixture() }
      : {}),
    kind,
    workOrderId: state.workOrderId,
    id,
    verdict,
    subject: await phaseSubject(root, state.workOrderId),
    actor: attestedActor({ effort: "unknown", ...values }),
    cost: choices.cost ?? { unknown: true, cause: "no-session" },
    // Each declared criterion, then any other a case judges.
    criteria: [
      ...declared,
      ...Object.keys(choices.criteria ?? {}).filter(
        (criterion) => !declared.includes(criterion),
      ),
    ].map((criterion) => ({
      id: criterion,
      judgment: "met",
      evidence: [`The fixture observed criterion ${criterion}.`],
      receipts: [],
      ...choices.criteria?.[criterion],
    })),
    ...(judgment
      ? {
          findings: choices.findings ?? [],
          unread: choices.unread ?? [],
          report,
        }
      : {
          selfReview: choices.selfReview ?? {
            found: 0,
            fixed: 0,
            recorded: 0,
            rounds: 0,
            unreviewedLines: 0,
            reason: "",
          },
        }),
    ...choices.fields,
  };
  const write = (file, text) => {
    mkdirSync(dirname(join(root, file)), { recursive: true });
    writeFileSync(join(root, file), text);
  };
  write(path, JSON.stringify(record, null, 2) + "\n");
  if (judgment && !existsSync(join(root, report)))
    write(report, `# ${id}\n\nA person reads this report.\n`);
  if (record.publication && given.render !== false)
    await (
      await import("./review-publication.mjs")
    ).writePublication(root, state.workOrderId);
  return path;
}

/** A failing judgment's choices for a fixture: one blocking finding with its
 * ground and its reproduction, a file this writes under the order's evidence
 * directory in `root`, the root the completion reads. */
export function fixtureRegression(root, workOrderId) {
  const reproduction = `${docRelative(root, "evidence", workOrderId)}/regression.md`;
  mkdirSync(dirname(join(root, reproduction)), { recursive: true });
  writeFileSync(
    join(root, reproduction),
    "The probe main passes and the change fails.\n",
  );
  return {
    findings: [
      {
        id: "F1",
        route: "blocking",
        class: "escape",
        summary: "A fixture regression.",
        ground: { regression: "the fixture behavior main had" },
        reproduction,
      },
    ],
  };
}

/** Runs this file as a fixture's role does, before the completion `argv`
 * names: in the directory and the environment that completion runs in.
 * Returns the record's path, or null when no dispatch was pending. */
export function phaseRecordFixture(
  argv,
  { resume, choices, cwd = process.cwd(), env = process.env } = {},
) {
  const result = spawnSync(
    process.execPath,
    [
      fileURLToPath(import.meta.url),
      ...(resume ? ["--resume", resume] : []),
      ...(choices ? ["--with", JSON.stringify(choices)] : []),
      "--",
      ...argv,
    ],
    { cwd, env, encoding: "utf8", maxBuffer: 16 * 1024 * 1024 },
  );
  if (result.status !== 0)
    throw new Error(`phase record fixture failed: ${result.stderr}`);
  return result.stdout.trim() || null;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const args = process.argv.slice(2);
  const options = {};
  while (args.length && args[0] !== "--") {
    const [flag, value] = args.splice(0, 2);
    if (flag === "--resume") options.resume = value;
    else if (flag === "--with") options.choices = JSON.parse(value);
    else throw new Error(`unknown option ${flag}`);
  }
  if (args.shift() !== "--")
    throw new Error(
      "usage: phase-result-fixture.mjs [--resume <script>] [--with <json>] -- <completion arguments>",
    );
  const path = await writePhaseRecord(args, options);
  if (path) console.log(path);
}

/** Supplies independent short texts for every publication field. */
export function publicationFixture(word = "Courses") {
  return {
    title: `:sparkles: ${word}`,
    before: word,
    now: word,
    example: word,
    maintainer: word,
    upgrade: [{ what: word, action: word }],
    check: [{ what: word, how: word }],
    changed: [],
    open: [],
    substantive: [{ area: word, change: word }],
    polish: [word],
  };
}
