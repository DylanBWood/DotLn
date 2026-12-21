// The checks an order owes at its closeout: one selection that the executor's
// briefing, the integrate helper's "owed by this order" list and the
// completion advisory all print, so that each reader names the same checks.
//
// Every order owes the launchpad document gate. A launchpad order also owes
// the complete launchpad run, its own repository's gate. A target order owes
// its registered target gate, and the complete launchpad run only where its
// launchpad changes reach what that run judges: machinery the order changed,
// a machinery conflict it resolved at integration, a criterion that names
// `npm test`, or anything the selection cannot classify or read. Paths that
// main's merge adopted unchanged are main's change, already gated on main.
//
// The selection runs no gate, supplies no passing row and refuses nothing:
// an input it cannot read keeps the complete run and says why. Where a
// passing complete review row already stands at the current code identity,
// under the time limits in force, it says the complete run is satisfied by
// that row and lists the document gate alone: a change to documents alone
// moves no code identity, so the row a session already holds is the one its
// completion consumes. A changed time limit is not such a change: a row
// recorded under other figures stands for neither the selection nor the
// completion.
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { EXTENSIONS_ROOT, extensionPath, loadConfig } from "./config.mjs";
import { eventsForOrder, readControl } from "./control-store.mjs";
import { runGit, runGitPathList } from "./git.mjs";
import {
  criterionGateClaims,
  declaredCriteria,
  standingReviewRow,
} from "./handoff-ledger.mjs";
import { formatDuration } from "./duration.mjs";
import { containedRegularFile, workOrderAuthorityPath } from "./paths.mjs";
import {
  launchpadInvocation,
  targetGateCommand,
  targetWorktreeForOrder,
} from "./target-worktrees.mjs";
import { parseRepositoryDeclaration } from "./work-order-repository.mjs";
import { isKitRoot } from "../../packages/skeleton/src/runtime-inputs.mjs";

/** The runner's suite declarations, which name the records a complete run
 * reads beyond code. A reader loads them before it selects, because a runner
 * with an unresolved conflict cannot be imported; that failure makes the
 * selection uncertain instead of failing the reader. */
export async function loadCloseoutRunner() {
  try {
    const { suites } = await import("../test-runner.mjs");
    return { suites };
  } catch (error) {
    return { error: error.message.split("\n")[0] };
  }
}

/** The runner's declarations when the selection will classify `order`'s
 * launchpad paths (`order` is an id or its control state): for a target
 * order, and for a launchpad order that changes a path under the reserved
 * root, since only such a change can spare it the complete run. Any other
 * launchpad order's selection reads none, so its readers never load the
 * runner module. */
export async function closeoutRunnerFor(root, order, roots) {
  let state = order;
  try {
    if (typeof order === "string")
      state = readControl(root, undefined, roots).orders.get(order)?.state;
  } catch {
    // An unreadable control record makes the selection uncertain by itself.
    return undefined;
  }
  if (state?.repositoryId) return loadCloseoutRunner();
  // A launchpad order's paths are classified only where one of them lies
  // under the reserved root, a deleted one among them: only such a change
  // can spare the order the complete run. A change that cannot be read
  // loads nothing, and the order then owes the run as any does.
  const workOrder = typeof order === "string" ? order : order?.workOrderId;
  return closeoutChanges(root, workOrder, { roots }).paths.some(extensionPath)
    ? loadCloseoutRunner()
    : undefined;
}

/** The passing complete review row that stands at `root`'s current code
 * identity under the time limits in force, as the final review's claim
 * would consume it: when it was recorded, how long it took and its evidence
 * reference. Undefined where none stands, where the review selection cannot
 * be listed or where the gate index cannot be read, so every reader then
 * lists the complete run as it did. A reader loads it before it selects, as
 * it loads the runner. */
export async function closeoutStandingFor(root) {
  try {
    const { row } = await standingReviewRow(root);
    return row
      ? {
          recordedAt: row.recordedAt,
          durationMs: row.durationMs,
          evidenceRef: row.evidenceRef,
        }
      : undefined;
  } catch {
    return undefined;
  }
}

// Files a record root holds as documents. Any other file under a record root
// is classified only inside the order's own record lanes.
const DOCUMENT_FILE =
  /\.(?:md|markdown|txt|json|jsonl|csv|tsv|svg|png|jpe?g|gif|webp|pdf|html?|ya?ml)$/iu;
// Launchpad source and configuration: what the complete run builds and tests.
const CODE_ROOT = /^(?:scripts|packages|corpus)\//u;
const HOST_ROOT = /^\.(?:claude|agents|codex)\//u;
const ROOT_CONFIGURATION =
  /^(?:package(?:-lock)?\.json|dotln\.config\.json|KIT-MANIFEST\.json|tsconfig(?:\.[^/]+)?\.json|\.gitignore|\.gitattributes|\.node-version|\.nvmrc|\.npmrc|\.prettierrc(?:\.[^/]+)?|\.prettierignore|CLAUDE\.md|AGENTS\.md)$/u;

const kitFiles = (root) => {
  if (!isKitRoot(root)) return null;
  const manifest = JSON.parse(
    readFileSync(join(root, "KIT-MANIFEST.json"), "utf8"),
  );
  return new Set(manifest.files.map((file) => file.path));
};

/** Classify one launchpad path an order changed. Known machinery and the
 * records gates read as inputs come first, so no configured record root can
 * turn source into a document. */
function classifier(root, workOrder, runner, roots = loadConfig(root).roots) {
  const { control, evidence } = roots;
  // The time limits are among them: a changed figure changes what a run's
  // pass would be, so a row recorded before it no longer stands.
  const gateInputs = new Set([
    `${control}/budgets.json`,
    `${control}/outward-vocabulary.json`,
    `${control}/document-forms.json`,
    `${control}/time-limits.json`,
    `${evidence}/current.json`,
  ]);
  // Minted evidence editions, which docs/evidence/current.json selects and
  // the evidence and product suites read.
  const edition = new RegExp(
    `^${RegExp.escape(evidence)}/WO-\\d{3}/(?:authority|artifact-identity|verification|feedback(?:-\\d{3})?)/`,
    "u",
  );
  const kit = kitFiles(root);
  // Records a suite of the complete run reads, as the runner declares them;
  // structural, document and generated suites run in the document gate too.
  const kitRoot = Boolean(kit);
  const declared = runner.suites
    .filter(
      (row) =>
        !row.structural &&
        !row.document &&
        !row.generated &&
        (row.product || row.machinery) &&
        !(kitRoot && row.kit?.startsWith("core-only: ")),
    )
    .flatMap((row) =>
      (row.sources ?? []).map((source) => ({ source, suite: row.name })),
    );
  const ownLanes = ["evidence", "verifications", "finalReviews"].map(
    (key) => `${roots[key]}/${workOrder}/`,
  );
  const recordRoots = [...new Set(Object.values(roots))].map(
    (path) => `${path}/`,
  );
  return (path) => {
    if (gateInputs.has(path) || edition.test(path))
      return { kind: "machinery", why: "a record the gates read as input" };
    // The reserved root is the instance's own: nothing the kit builds, tests
    // or reads as a record lives there (no document root may), so a change
    // there owes no kit suite.
    if (extensionPath(path))
      return { kind: "instance", why: "the instance's own root" };
    if (kit?.has(path)) return { kind: "machinery", why: "a kit file" };
    if (CODE_ROOT.test(path) || HOST_ROOT.test(path))
      return { kind: "machinery", why: "launchpad source" };
    if (ROOT_CONFIGURATION.test(path))
      return { kind: "machinery", why: "launchpad configuration" };
    const reader = declared.find(
      ({ source }) => path === source || path.startsWith(source),
    );
    if (reader)
      return {
        kind: "machinery",
        why: `an input of the ${reader.suite} suite`,
      };
    if (ownLanes.some((lane) => path.startsWith(lane)))
      return { kind: "document", why: "the order's own record" };
    if (
      (/^[^/]+\.md$/iu.test(path) ||
        recordRoots.some((prefix) => path.startsWith(prefix))) &&
      DOCUMENT_FILE.test(path)
    )
      return { kind: "document", why: "a document or record" };
    return { kind: "unknown", why: "outside the known launchpad locations" };
  };
}

const isAncestor = (root, older, newer) =>
  runGit(root, ["merge-base", "--is-ancestor", older, newer], {
    onFailure: (result) => {
      if (result.status === 1) return false;
      throw new Error(`git merge-base --is-ancestor ${older} ${newer} failed`);
    },
  }) !== false;

/** The ignored integration receipt `worktree integrate` writes and the
 * selection reads, relative to the launchpad. */
export const integrationReceiptPath = (root, roots = loadConfig(root).roots) =>
  `${roots.control}/local/integration.json`;

const readReceipt = (root, roots) => {
  const file = join(root, integrationReceiptPath(root, roots));
  if (!existsSync(file)) return null;
  if (!containedRegularFile(file, root))
    throw new Error("the integration receipt is not a regular file");
  return JSON.parse(readFileSync(file, "utf8"));
};

/** The paths this order changed in its launchpad worktree. The comparison
 * base is the activation base, the commit the activation checkpoint was
 * taken on, until an integration takes in main; from then on it is the main
 * commit that integration took in, so paths main's merge brought are not
 * counted as the order's. Conflicts resolved at any integration are the
 * order's, even where the resolution kept main's bytes. */
export function closeoutChanges(root, workOrder, { receipt, roots } = {}) {
  const changes = {
    activationBase: null,
    base: null,
    paths: [],
    conflicts: [],
    uncertain: [],
  };
  try {
    const activation = eventsForOrder(
      readControl(root, undefined, roots),
      workOrder,
    ).findLast((event) => event.type === "WorkOrderActivated");
    if (!activation?.checkpointSha)
      throw new Error("its activation recorded no checkpoint");
    changes.activationBase = runGit(
      root,
      [
        "rev-parse",
        "--verify",
        "--quiet",
        `${activation.checkpointSha}^1^{commit}`,
      ],
      {
        onFailure: () => {
          throw new Error(
            `its activation checkpoint ${activation.checkpointSha} is unreadable`,
          );
        },
      },
    );
    if (!isAncestor(root, changes.activationBase, "HEAD"))
      throw new Error("the branch no longer descends from it");
  } catch (error) {
    changes.uncertain.push(`the activation base is unknown: ${error.message}`);
    return changes;
  }
  changes.base = changes.activationBase;
  try {
    const saved = receipt ?? readReceipt(root, roots);
    if (saved && saved.workOrder !== workOrder)
      throw new Error(`it names ${saved.workOrder}`);
    if (saved && isAncestor(root, saved.upstream, changes.activationBase)) {
      // An integration from before this activation took in nothing since.
    } else if (saved) {
      if (!saved.complete) throw new Error("its integration is pending");
      if (
        !isAncestor(root, changes.activationBase, saved.upstream) ||
        !isAncestor(root, saved.upstream, "HEAD")
      )
        throw new Error("the main commit it took in is not on this branch");
      changes.base = saved.upstream;
      changes.conflicts = [
        ...new Set([...(saved.priorAuthored ?? []), ...(saved.authored ?? [])]),
      ];
    }
  } catch (error) {
    changes.uncertain.push(
      `the integration receipt cannot be read: ${error.message}`,
    );
    return changes;
  }
  try {
    changes.paths = [
      ...new Set([
        ...runGitPathList(root, [
          "diff",
          "--no-renames",
          "--name-only",
          "-z",
          changes.base,
          "--",
        ]),
        ...runGitPathList(root, [
          "ls-files",
          "--others",
          "--exclude-standard",
          "-z",
        ]),
      ]),
    ].sort();
  } catch (error) {
    changes.uncertain.push(
      `the changed paths cannot be read: ${error.message}`,
    );
  }
  return changes;
}

const summary = (label, items) =>
  `${label} (${items.slice(0, 3).join(", ")}${items.length > 3 ? ` and ${items.length - 3} more` : ""})`;

/**
 * The checks `order` (an order id or its control state) owes at closeout:
 * `{ workOrder, repositoryId, target, launchpad, reasons }`. `target` is null
 * for a launchpad order; for a target order it names the registered gate's
 * selection and its commands (null when the registration cannot be read).
 * `launchpad` is "complete" once any reason owes that run, "document"
 * otherwise. `runner` is loadCloseoutRunner's result; `receipt` is an
 * integration receipt to read instead of the saved one; `standing` is
 * closeoutStandingFor's result, and where the complete run is owed and that
 * row stands, `satisfied` holds it. It never throws: an unexpected failure
 * is one more uncertain reason, so every reader keeps the complete run on
 * the same terms.
 */
export function closeoutScope(root, order, options = {}) {
  return selectScope(root, order, options);
}

/** A selection with the row that satisfies its owed complete run, where
 * `standing` is one: a reader that has the selection in hand reads the gate
 * index only then, and computes the selection once. */
export const closeoutSatisfiedBy = (scope, standing) =>
  scope.launchpad === "complete" &&
  typeof standing?.recordedAt === "string" &&
  Number.isFinite(Date.parse(standing.recordedAt))
    ? { ...scope, satisfied: standing }
    : scope;

function selectScope(
  root,
  order,
  { runner, receipt, standing, roots, configRoot = root } = {},
) {
  const workOrder = typeof order === "string" ? order : order?.workOrderId;
  const scope = {
    workOrder,
    repositoryId: null,
    target: null,
    launchpad: "document",
    satisfied: null,
    reasons: [],
  };
  // Each reason recorded here owes the complete run; the document-only
  // reason is written last, and only when none did.
  const owe = (reason) => {
    scope.launchpad = "complete";
    scope.reasons.push(reason);
  };
  const uncertain = (cause) => owe(`the scope is uncertain (${cause})`);
  try {
    select(root, order, scope, {
      owe,
      uncertain,
      runner,
      receipt,
      roots,
      configRoot,
    });
  } catch (error) {
    uncertain(`the selection failed: ${error.message}`);
  }
  // The row that already satisfies an owed complete run, where one stands.
  scope.satisfied = closeoutSatisfiedBy(scope, standing).satisfied;
  // Written after the instance's own paths where the selection named any.
  if (scope.launchpad === "document")
    scope.reasons.push(
      `${scope.reasons.length ? "its other" : "the order's"} launchpad changes are documents and records, and the paths main's merge adopted are main's, gated there`,
    );
  return scope;
}

function select(
  root,
  order,
  scope,
  { owe, uncertain, runner, receipt, roots, configRoot },
) {
  const { workOrder } = scope;
  // A target order owes its target gate whatever else cannot be read; the
  // review selection stands until the criteria say plain.
  const target = (repositoryId, selection = "review") => {
    scope.repositoryId = repositoryId;
    scope.target = { repositoryId, selection, commands: null };
  };
  let state;
  try {
    state =
      typeof order === "string"
        ? readControl(root, undefined, roots).orders.get(order)?.state
        : order;
  } catch (error) {
    uncertain(`the order's control state cannot be read: ${error.message}`);
    return;
  }
  if (state?.repositoryId) target(state.repositoryId);
  let text;
  try {
    if (!state?.workOrderPath)
      throw new Error("its control state names no order");
    text = readFileSync(
      workOrderAuthorityPath(root, workOrder, state.workOrderPath, { roots }),
      "utf8",
    );
  } catch (error) {
    uncertain(`the order cannot be read: ${error.message}`);
    return;
  }
  let declaration,
    declared = true;
  try {
    declaration = parseRepositoryDeclaration(text, state.workOrderPath);
  } catch (error) {
    declared = false;
    uncertain(error.message);
  }
  const repositoryId = state.repositoryId ?? declaration?.id;
  const criteria = declaredCriteria(text);
  const ids = (criteria ?? []).map(({ id }) => id);
  // The order's launchpad changes by kind, or null where they cannot be
  // read or classified, each cause told to `unsure`.
  const classified = (unsure) => {
    const changes = closeoutChanges(root, workOrder, { receipt, roots });
    for (const cause of changes.uncertain) unsure(cause);
    // loadCloseoutRunner returns a suite table or an error. A runner that
    // imports with no table, or an empty one, declares no inputs to classify
    // against, so it is uncertain too.
    const hasSuites = Array.isArray(runner?.suites) && runner.suites.length > 0;
    if (!runner) unsure("the runner's suite declarations were not loaded");
    else if (!hasSuites)
      unsure(
        `the runner's suite declarations cannot be read: ${runner.error ?? "the runner exports no suite table"}`,
      );
    if (changes.uncertain.length || !hasSuites) return null;
    let classify;
    try {
      classify = classifier(root, workOrder, runner, roots);
    } catch (error) {
      unsure(`the launchpad paths cannot be classified: ${error.message}`);
      return null;
    }
    const kinds = (paths) => {
      const sorted = { machinery: [], unknown: [], instance: [] };
      for (const path of paths) sorted[classify(path).kind]?.push(path);
      return sorted;
    };
    return {
      changed: kinds(changes.paths),
      resolved: kinds(changes.conflicts),
    };
  };
  // Said, not owed: the reader of the selection sees why these paths bring
  // no suite, and that the order's own criteria name whatever tests them.
  const instanceReason = ({ changed, resolved }) =>
    `${summary(`paths under ${EXTENSIONS_ROOT}/ are the instance's own and owe no kit suite`, [...changed.instance, ...resolved.instance])}; the order's criteria name what tests them`;
  if (!repositoryId) {
    // A launchpad order owes the complete run, its own repository's gate,
    // save one whose every change is the instance's own: paths under the
    // reserved root with the documents and records that go with them, and
    // no criterion that names npm test. Anything unread keeps the run.
    const claims = criteria && criterionGateClaims(criteria, ids, {});
    const kinds =
      claims && !claims.review.length && !claims.plain.length
        ? classified(() => {})
        : null;
    if (
      kinds?.changed.instance.length &&
      ![kinds.changed, kinds.resolved].some(
        ({ machinery, unknown }) => machinery.length || unknown.length,
      )
    )
      scope.reasons.push(instanceReason(kinds));
    else
      owe(
        "this is a launchpad order, and the complete run is its own repository's gate",
      );
    return;
  }
  const claims = criterionGateClaims(criteria, ids, { repositoryId });
  target(repositoryId, !criteria || claims.review.length ? "review" : "plain");
  if (declared && declaration?.id !== state.repositoryId)
    uncertain("the order's Repository field differs from its activation");
  try {
    const repository = loadConfig(configRoot).repositories[repositoryId];
    if (!repository)
      throw new Error(`repositories.${repositoryId} is not registered`);
    if (!repository.gate)
      throw new Error(`repositories.${repositoryId} declares no gate`);
    const entry = targetWorktreeForOrder(root, workOrder);
    if (
      !entry ||
      entry.repositoryId !== repositoryId ||
      entry.baseCommit !== state.baseCommit
    )
      throw new Error(
        "the target worktree registration is missing or differs from the activation",
      );
    scope.target.commands = repository.gate[scope.target.selection].map(
      (name) => ({ name, ...repository.gate.commands[name] }),
    );
  } catch (error) {
    uncertain(`the registration cannot be read: ${error.message}`);
  }
  if (!criteria) uncertain("no numbered acceptance criteria can be read");
  // A criterion's own words take precedence over the changed paths: one that
  // names the launchpad's npm test claims what only the complete run shows.
  const launchpadClaims = criterionGateClaims(criteria, ids, {});
  const named = [
    ...new Set([...launchpadClaims.review, ...launchpadClaims.plain]),
  ];
  if (named.length)
    owe(
      `${named.length === 1 ? "criterion" : "criteria"} ${named.join(", ")} ${named.length === 1 ? "names" : "name"} npm test`,
    );
  const kinds = classified(uncertain);
  if (!kinds) return;
  const { changed, resolved } = kinds;
  if (changed.instance.length || resolved.instance.length)
    scope.reasons.push(instanceReason(kinds));
  if (changed.machinery.length)
    owe(summary("launchpad machinery changed", changed.machinery));
  if (resolved.machinery.length)
    owe(
      summary(
        "a machinery conflict was resolved at integration",
        resolved.machinery,
      ),
    );
  if (changed.unknown.length)
    uncertain(summary("unclassifiable launchpad paths", changed.unknown));
  if (resolved.unknown.length)
    uncertain(
      summary(
        "an unclassifiable conflict was resolved at integration",
        resolved.unknown,
      ),
    );
}

/** The commands for `scope`'s checks, target gate first and the document
 * gate last. `qualified` spells them for a session in the target worktree,
 * where npm would read the target's own package.json. */
export function closeoutCommands(root, scope, { qualified = false } = {}) {
  const runner = (flag) =>
    `${launchpadInvocation(root, "test-runner")} ${flag}`;
  const local = qualified && scope.repositoryId;
  return [
    ...(scope.target
      ? [
          local
            ? targetGateCommand(root, scope.workOrder, scope.target.selection)
            : `node scripts/target-gate.mjs ${scope.workOrder}${scope.target.selection === "review" ? " --review" : ""}`,
        ]
      : []),
    // A complete run that a standing row satisfies is not listed as owed.
    ...(scope.launchpad === "complete" && !scope.satisfied
      ? [local ? runner("--review") : "npm test -- --review"]
      : []),
    local ? runner("--document") : "npm run test:docs",
  ];
}

const because = (scope) =>
  scope.satisfied
    ? // A launchpad order's completion consumes the row. A target order's
      // claim rests on its target's gate, which stays listed above, so its
      // sentence says only what remains of the launchpad's own checks.
      `The complete launchpad run is satisfied: a passing complete review row stands at the current code identity, recorded ${scope.satisfied.recordedAt}${Number.isFinite(scope.satisfied.durationMs) ? ` (it took ${formatDuration(scope.satisfied.durationMs)})` : ""}${scope.target ? ". Of the launchpad's checks only the document gate is owed, beside the target's own gate" : ", and completion consumes it. Only the document gate is owed"}; an edit to documents alone owes no complete run. The run was owed because ${scope.reasons.join("; ")}.`
    : `${scope.launchpad === "complete" ? "The complete launchpad run is owed" : "No complete launchpad run is owed"} because ${scope.reasons.join("; ")}.`;

/** The headings the readers print the selection under. */
export const closeoutHeadings = Object.freeze({
  briefing:
    "Closeout checks owed as the order stands (its closeout selection, not run; npm run resume -- briefing prints it again after an edit or integration)",
  owed: "Owed by this order (its closeout selection; not run)",
});

/** The selection as a reader prints it: a heading, one command per line and
 * the reason. */
export const closeoutText = (root, scope, { heading, qualified } = {}) =>
  `${heading}:\n${closeoutCommands(root, scope, { qualified })
    .map((command) => `  ${command}`)
    .join("\n")}\n${because(scope)}`;

/** One line for a completion's recorded advisories: launchpad-relative
 * commands, so no machine path enters the committed control record. Its
 * callers pass a scope selected without a standing row, so the committed
 * record never holds this checkout's local gate observations. */
export const closeoutAdvisory = (root, scope) =>
  `Closeout selection for ${scope.workOrder}: ${closeoutCommands(root, scope).join("; ")}. ${because(scope)} Completion consumes only the rows its criteria name.`;
