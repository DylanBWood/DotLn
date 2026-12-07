import { HARNESS_END, HARNESS_START } from "./harness-instruction.mjs";
import { markdownComments, replaceMarkerBlocks } from "./markdown-links.mjs";
import {
  createScratchRoot,
  removeTemporaryPath as rmSync,
} from "./temporary-roots.mjs";
import { json } from "./helpers.mjs";
import { checkoutDocRelative, checkoutRoots, TOOL_ROOT } from "./config.mjs";
import { spawnSync } from "node:child_process";
import { randomUUID } from "node:crypto";
import {
  existsSync,
  lstatSync,
  mkdirSync,
  readFileSync,
  readlinkSync,
  realpathSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve, sep } from "node:path";
import { createCheckpoint } from "./checkpoint.mjs";
import {
  failureOf,
  runGit,
  runGitPathList,
  shellQuote,
  spawnGit,
  parseWorktrees,
  primaryWorktree,
} from "./git.mjs";
import { checkoutRelation, readHolders } from "./host-lanes.mjs";
import { hostStateRoot } from "./host-resources.mjs";
import {
  containedRegularFile,
  documentEntry,
  readDocumentInput,
  readDocumentDirectory,
} from "./paths.mjs";
import { hasPackageSources } from "../../packages/skeleton/src/runtime-inputs.mjs";
import { readControl } from "./control-store.mjs";
import { followupsPath, unionFollowups } from "./planning-followups.mjs";
import { headingVersion } from "./release-tags.mjs";
import { readWorkOrder } from "./work-order-document.mjs";
import { strictVersionsIn } from "./release-records.mjs";
import { decisionsConflicted } from "./release-preparation.mjs";
import { refreshControlProjection } from "../resume.mjs";
import { dropInventoriedStash } from "./stash-drop.mjs";
import {
  closeoutHeadings,
  closeoutRunnerFor,
  closeoutSatisfiedBy,
  closeoutScope,
  closeoutStandingFor,
  closeoutText,
  integrationReceiptPath,
} from "./closeout-scope.mjs";

const manifest = ".claude/harness-manifest.json";
const editionPages = (root) =>
  ["everyday-ai-user-toc.md", "software-engineer-toc.md"].map((name) =>
    checkoutDocRelative(root, "publication", name),
  );
const conflicts = (root) =>
  runGitPathList(root, ["diff", "--name-only", "--diff-filter=U", "-z"]);
// `git add -N` entries: an include-untracked stash cannot save or re-apply
// them (WO-100 D017). Porcelain v2 reports only intent-to-add as a
// worktree-side `A`; no optional lock lets the refusal path rewrite the index.
const intentToAdd = (root) =>
  runGit(root, [
    "--no-optional-locks",
    "status",
    "--porcelain=v2",
    "-z",
    "--no-renames",
    "--untracked-files=no",
  ])
    .split("\0")
    .filter((row) => row.startsWith("1 ") && row[3] === "A")
    .map((row) => row.split(" ").slice(8).join(" "));
const gitResult = (root, args) =>
  spawnGit(["-C", root, ...args], {
    encoding: "utf8",
    maxBuffer: 32 * 1024 * 1024,
  });
const blob = (root, revision, path) => {
  const result = gitResult(root, ["show", `${revision}:${path}`]);
  return result.status === 0 ? result.stdout : null;
};
const put = (root, path, text) => {
  let parent = join(root, path);
  while (!existsSync(parent)) parent = dirname(parent);
  if (
    lstatSync(parent).isSymbolicLink() ||
    !(
      realpathSync(parent) === root ||
      realpathSync(parent).startsWith(root + sep)
    )
  )
    throw new Error(`integration destination escapes its worktree: ${path}`);
  if (
    existsSync(join(root, path)) &&
    !containedRegularFile(join(root, path), root)
  )
    throw new Error(`integration destination is not a regular file: ${path}`);
  mkdirSync(dirname(join(root, path)), { recursive: true });
  writeFileSync(join(root, path), text);
};

function unrestoredUntracked(root, stash) {
  if (gitResult(root, ["rev-parse", "--verify", `${stash}^3`]).status !== 0)
    return [];
  return runGitPathList(root, [
    "ls-tree",
    "-r",
    "--name-only",
    "-z",
    `${stash}^3`,
  ]).filter((path) => {
    const original = spawnGit(["-C", root, "show", `${stash}^3:${path}`], {
      maxBuffer: 32 * 1024 * 1024,
    });
    try {
      const file = join(root, path);
      const actual = lstatSync(file).isSymbolicLink()
        ? Buffer.from(readlinkSync(file))
        : readFileSync(file);
      return original.status !== 0 || !actual.equals(original.stdout);
    } catch {
      return true;
    }
  });
}
function unrestoredTracked(root, stash) {
  return runGitPathList(root, [
    "diff",
    "--name-only",
    "--no-renames",
    "-z",
    `${stash}^1`,
    stash,
    "--",
  ]).filter((path) => {
    if (pureProjection(root, path)) return false;
    const mask = mixedProjectionMask(root, path);
    if (mask) {
      const before = blob(root, `${stash}^1`, path);
      const saved = blob(root, stash, path);
      if (before !== null && saved !== null && mask(before) === mask(saved))
        return false;
    }
    // A resolution may differ from the stash, but an unchanged HEAD path
    // that differs from the stashed value carries no trace of authored work.
    return (
      gitResult(root, ["diff", "--quiet", stash, "--", path]).status !== 0 &&
      gitResult(root, ["diff", "--quiet", "HEAD", "--", path]).status === 0
    );
  });
}
const pureProjection = (root, path) =>
  [
    manifest,
    checkoutDocRelative(root, "control", "current.md"),
    checkoutDocRelative(root, "workOrders", "README.md"),
    checkoutDocRelative(root, "workOrders", "HISTORY.md"),
    checkoutDocRelative(root, "control", "release-history.json"),
    checkoutDocRelative(root, "control", "workstream-observations.json"),
    checkoutDocRelative(root, "lineage", "decisions-index.md"),
    checkoutDocRelative(root, "siblings", "README.md"),
    checkoutDocRelative(root, "siblings", "tag-observations.json"),
    // Core's operator commands page: regenerated below from the merged kit
    // guide and the version release preparation assigns.
    checkoutDocRelative(root, "docs", "OPERATOR.md"),
    ".claude/settings.json",
    ".codex/config.toml",
    ".codex/hooks.json",
  ].includes(path) ||
  /^\.(?:claude|codex)\/hooks\/[a-z0-9.-]+\.mjs$/.test(path) ||
  /^\.(?:claude|agents)\/skills\/dotln-[a-z-]+\/SKILL\.md$/.test(path) ||
  /^packages\/console\/fixtures\/expected\//.test(path);

// Mask only the known generated fragment in a mixed document. Authored
// differences remain subject to preservation checks and three-way merging.
const mixedProjectionMask = (root, path) =>
  path === "CLAUDE.md"
    ? (s) =>
        replaceMarkerBlocks(
          s,
          "dotln-harness:start",
          "dotln-harness:end",
          () => `${HARNESS_START}\n${HARNESS_END}`,
        )
    : editionPages(root).includes(path)
      ? (s) =>
          s.replace(
            /^Source lock:.*$/gm,
            "Source lock: `sha256:" + "0".repeat(64) + "`",
          )
      : path === "README.md"
        ? (s) =>
            replaceMarkerBlocks(
              s,
              "DOTLN-RELEASE-BEGIN",
              "DOTLN-RELEASE-END",
              (block) => {
                const versions = strictVersionsIn(block);
                return versions.length === 1
                  ? block.replace(versions[0], "v0.0.0")
                  : block;
              },
            )
        : null;
// The front page's release block after a masked merge, with the version the
// mask set aside written back in place of the placeholder.
const restoreReleaseVersion = (contents, version) =>
  replaceMarkerBlocks(
    contents,
    "DOTLN-RELEASE-BEGIN",
    "DOTLN-RELEASE-END",
    (block) => block.replace("v0.0.0", version),
  );
function mixedProjection(root, path, recordedPath) {
  const mask = mixedProjectionMask(root, path);
  if (!mask) return false;
  const sources = [":2", ":1", ":3"].map((stage) => blob(root, stage, path));
  if (sources.some((s) => s === null)) return false;
  const temporary = createScratchRoot(join(tmpdir(), "dotln-integrate-merge-"));
  try {
    const files = sources.map((s, i) => {
      const file = join(temporary, String(i));
      writeFileSync(file, mask(s));
      return file;
    });
    const merged = spawnGit(
      [
        "merge-file",
        "-p",
        "-L",
        "local",
        "-L",
        "base",
        "-L",
        "upstream",
        ...files,
      ],
      { encoding: "utf8" },
    );
    if (merged.status !== 0) return false;
    let contents = merged.stdout;
    if (path === "README.md") {
      const id = runGit(root, ["branch", "--show-current"]).toUpperCase();
      const authority =
        readControl(root, undefined, checkoutRoots(root)).orders.get(id)?.state
          .workOrderPath ?? recordedPath;
      if (!authority) return false;
      const versions = strictVersionsIn(
        readFileSync(join(root, authority), "utf8").split("\n")[0],
      );
      if (versions.length !== 1) return false;
      contents = restoreReleaseVersion(contents, versions[0]);
    }
    put(root, path, contents);
    return true;
  } finally {
    rmSync(temporary, { recursive: true, force: true });
  }
}

function resolveProjections(root, receipt) {
  for (const path of conflicts(root)) {
    let resolved = false;
    if (path === followupsPath(root, checkoutDocRelative)) {
      try {
        put(
          root,
          path,
          json(
            unionFollowups(
              JSON.parse(blob(root, ":2", path)),
              JSON.parse(blob(root, ":3", path)),
              root,
            ),
          ),
        );
        resolved = true;
      } catch (error) {
        console.log(`Authored register conflict: ${error.message}`);
      }
    } else if (pureProjection(root, path)) {
      const seed = blob(root, ":2", path) ?? blob(root, ":3", path);
      if (seed !== null) {
        put(root, path, seed);
        resolved = true;
      }
    } else resolved = mixedProjection(root, path, receipt.workOrderPath);
    if (resolved) {
      // This clears Git's unmerged stages so stash apply can run; generation
      // below is still mandatory, and its failure leaves a pending receipt.
      runGit(root, ["add", "--", path]);
      receipt.resolved = [...new Set([...receipt.resolved, path])];
    }
  }
}

function verifyIntake(root, backup) {
  const intake = runGitPathList(root, [
    "ls-files",
    "-z",
    "--others",
    "--ignored",
    "--exclude-standard",
    "--",
    `${checkoutDocRelative(root, "intake")}/`,
  ]).filter((path) => !path.endsWith("/.DS_Store"));
  if (!intake.length) return;
  if (!backup || !existsSync(backup) || !lstatSync(backup).isFile())
    throw new Error(
      "ignored intake requires --intake-backup <named archive.zip>; use npm run backup:intake first",
    );
  const archive = realpathSync(backup);
  if (archive.startsWith(root + sep))
    throw new Error("intake backup must be outside the worktree");
  const checked = spawnSync("unzip", ["-tq", archive], { encoding: "utf8" });
  if (checked.status !== 0)
    throw new Error("intake backup archive is unreadable");
  for (const path of intake) {
    if (!containedRegularFile(join(root, path), root))
      throw new Error("intake contains a non-regular source");
    const saved = spawnSync("unzip", ["-p", archive, path], {
      maxBuffer: 64 * 1024 * 1024,
    });
    if (
      saved.status !== 0 ||
      !saved.stdout.equals(readFileSync(join(root, path)))
    )
      throw new Error(
        "intake backup does not preserve all current intake bytes",
      );
  }
}

function command(root, program, args) {
  const result = spawnSync(program, args, {
    cwd: root,
    encoding: "utf8",
    maxBuffer: 32 * 1024 * 1024,
  });
  // A command that wrote nothing still says how it ended: its exit status,
  // or the signal that ended it.
  if (result.status !== 0)
    throw new Error(
      `${program} ${args.join(" ")}: ${(
        result.stderr ||
        result.stdout ||
        result.error?.message ||
        (result.signal
          ? `ended by ${result.signal} with no output`
          : `exit ${result.status} with no output`)
      ).trim()}`,
    );
  return result.stdout;
}

// `release prepare` prints sentences and an indented file list on separate
// lines; the record holds them as one line closed by one full stop. A listed
// path keeps its own bytes; only a sentence gives up its full stop.
export function releaseLine(message) {
  const sentences = [];
  for (const line of message
    .split(/\r\n?|[\n\u2028\u2029]/)
    .filter((line) => line.trim())) {
    const last = sentences.at(-1);
    if (/^\s/.test(line) && last) last.items.push(line.trim());
    else sentences.push({ text: line.trim(), items: [] });
  }
  return `${sentences
    .map(({ text, items }) =>
      items.length
        ? `${text} ${items.join(", ")}`
        : text.replace(/[.\s]+$/, ""),
    )
    .join(". ")}.`;
}

function decisionStub(root, receipt) {
  const path = checkoutDocRelative(
    root,
    "evidence",
    `${receipt.workOrder}/decisions.md`,
  );
  const recorded = existsSync(join(root, path))
    ? readFileSync(join(root, path), "utf8")
    : undefined;
  if (decisionsConflicted(root, path, recorded))
    throw new Error(
      `${path} has an authored conflict; resolve it, stage it with git add -- ${path}, then run npm run worktree -- integrate ${receipt.workOrder} --continue`,
    );
  const before = recorded ?? `# ${receipt.workOrder} decisions\n`;
  const marker = `<!-- integration ${receipt.checkpointRef} -->`;
  if (before.includes(marker)) {
    if (receipt.stashDropped)
      put(
        root,
        path,
        before.replace(
          `Named stash retained until completed application: \`${receipt.stash}\``,
          `Named stash dropped after completed application: \`${receipt.stash}\``,
        ),
      );
    return;
  }
  const used = [
    ...before.matchAll(new RegExp(`${receipt.workOrder}-D(\\d{3})`, "g")),
  ].map((match) => Number(match[1]));
  const id = `${receipt.workOrder}-D${String(Math.max(0, ...used) + 1).padStart(3, "0")}`;
  const row = {
    id,
    date: receipt.date,
    ...(Object.hasOwn(receipt, "releaseTarget")
      ? { releaseTarget: receipt.releaseTarget }
      : {}),
    dispatch: `resume: ${receipt.phase === "active" ? "next" : receipt.phase === "repairing" ? "fix" : "final review"}; worktree integrate ${receipt.workOrder}`,
    decision:
      "Draft integration record: preserve both bases and recovery material; reviewer must assess carried-forward claims and complete this record.",
    evidence: [
      receipt.checkpointRef,
      `base ${receipt.before}`,
      `upstream ${receipt.upstream}`,
      ...(receipt.release
        ? [`release preparation: ${releaseLine(receipt.release)}`]
        : []),
    ],
    rejected: [
      {
        option:
          "Rewrite reviewed commits or drop a stash before application completes",
        reason:
          "Both histories and unfinished recovery material must remain available.",
      },
    ],
    reopenWhen:
      "An authored resolution changes behavior, contracts, authority or acceptance; return that finding through repair and fresh independent verification.",
  };
  put(
    root,
    path,
    `${before.trimEnd()}\n\n## ${id}\n\n${marker}\n\n\`\`\`json\n${json(row)}\`\`\`\n\nIntegration date: ${receipt.date}. Original base: \`${receipt.before}\`.
Fetched main: \`${receipt.upstream}\`. Checkpoint: \`${receipt.checkpointRef}\`.
Named stash ${receipt.stashDropped ? "dropped after completed application" : "retained until completed application"}: ${receipt.stash ? `\`${receipt.stash}\` (${receipt.stashName})` : "none needed (clean tree)"}.
Resolved projections: ${receipt.resolved.join(", ") || "none"}.
Release preparation: ${releaseLine(receipt.release || "pending")}
Carried-forward claims: **reviewer to complete; no acceptance judgment recorded**.
Authored conflicts observed: ${receipt.authored.join(", ") || "none"}.
The command prints what main's merge touched apart from the checks this order owes; results remain untested until executed.\n`,
  );
}

function regenerate(root, receipt, settingsRoot) {
  const pending = [];
  const run = (label, fn, selected = () => true) => {
    try {
      if (!selected()) return;
      fn();
      console.log(`Regenerated: ${label}`);
    } catch (error) {
      pending.push(`${label}: ${error.message}`);
    }
  };
  const node = (script, ...args) =>
    command(root, process.execPath, [script, ...args]);
  const kit =
    existsSync(join(root, "KIT-MANIFEST.json")) && !hasPackageSources(root);
  run("runtime", () =>
    kit
      ? node("scripts/launchpad.mjs", "verify")
      : command(root, "npm", ["run", "build", "--silent"]),
  );
  if (!pending.length && existsSync(join(root, manifest)))
    run("harness bundle and manifest", () =>
      node("scripts/harness.mjs", "emit"),
    );
  run("current control projection", () =>
    refreshControlProjection(root, checkoutRoots(root), settingsRoot),
  );
  // A collision is recorded once (WO-086): in the integration decision below
  // while it is still to be written, and by release prepare itself once an
  // earlier pass wrote it. The stub waits for a preparation that failed, so a
  // retime that lands on a later pass is never left unrecorded. If the stub
  // failed after preparation succeeded, file that saved outcome before any
  // new preparation can overwrite it; while the stub is blocked, prepare waits.
  const decisions = join(
    root,
    checkoutDocRelative(root, "evidence", `${receipt.workOrder}/decisions.md`),
  );
  let stubbed = false;
  try {
    stubbed =
      existsSync(decisions) &&
      markdownComments(readFileSync(decisions, "utf8")).some(
        ({ text }) => text === `integration ${receipt.checkpointRef}`,
      );
  } catch {
    // A record that is not a file holds no stub; release preparation refuses
    // it by name and the refusal lands as a pending line.
  }
  const savedRelease = !stubbed && receipt.release;
  if (savedRelease)
    run("integration decision stub", () => {
      decisionStub(root, receipt);
      stubbed = true;
    });
  if (savedRelease && !stubbed)
    pending.push("release preparation: awaits integration decision stub");
  else {
    run("release preparation", () => {
      const state = readControl(
        root,
        undefined,
        checkoutRoots(root),
      ).orders.get(receipt.workOrder)?.state;
      const label = () => {
        if (!state?.workOrderPath || state.repositoryId) return null;
        const authority = readWorkOrder(
          readDocumentInput(root, state.workOrderPath),
        );
        return headingVersion(authority.title?.title ?? "");
      };
      const before = label();
      receipt.release = node(
        "scripts/release.mjs",
        "prepare",
        "--local",
        ...(stubbed ? [] : ["--integration"]),
      ).trim();
      const after = label();
      receipt.releaseTarget = before === after ? null : after;
    });
    if (pending.some((item) => item.startsWith("release preparation: "))) {
      if (!stubbed)
        pending.push("integration decision stub: awaits release preparation");
    } else if (!savedRelease)
      run("integration decision stub", () => decisionStub(root, receipt));
  }
  // The operator commands page names the version release preparation just
  // assigned; a core checkout that holds the page writes it again from the
  // merged kit guide, and a kit carries core's copy and never regenerates it.
  run(
    "operator commands page",
    () => node("scripts/lib/operator-commands.mjs"),
    () =>
      !kit &&
      documentEntry(root, checkoutDocRelative(root, "docs", "OPERATOR.md")),
  );
  run("decisions index, follow-up register and meta", () =>
    node("scripts/meta.mjs"),
  );
  run("work-order index", () => node("scripts/work-orders.mjs", "index"));
  // The sibling registry is generated from receipts both branches may have
  // added; a launchpad that declares no siblings has no page to regenerate.
  run(
    "sibling registry",
    () => {
      readDocumentInput(
        root,
        checkoutDocRelative(root, "siblings", "siblings.json"),
        "record",
      );
      node("scripts/siblings.mjs", "index");
    },
    () =>
      documentEntry(
        root,
        checkoutDocRelative(root, "siblings", "siblings.json"),
      ),
  );
  run(
    "publication locks",
    () => {
      const output = node("scripts/check-publication.mjs", "--print-locks");
      for (const path of editionPages(root)) {
        const name = path.split("/").at(-1);
        const hash = output
          .split("\n")
          .find((line) => line.startsWith(`LOCK ${name}: sha256:`))
          ?.split("sha256:")[1];
        if (!/^[a-f0-9]{64}$/.test(hash ?? ""))
          throw new Error(`missing lock for ${path}`);
        const before = readDocumentInput(root, path);
        if (!/^Source lock:.*$/m.test(before))
          throw new Error(`missing lock line in ${path}`);
        put(
          root,
          path,
          before.replace(
            /^Source lock:.*$/m,
            `Source lock: \`sha256:${hash}\``,
          ),
        );
      }
    },
    () => editionPages(root).some((path) => documentEntry(root, path)),
  );
  // The fixture manifest is authored selection. Regenerate only its selected
  // expected cases; never repoint it to a different evidence edition.
  run(
    "selected console fixtures",
    () => {
      readDocumentDirectory(root, "packages/console/fixtures");
      node("scripts/console-fixtures.mjs", "--write");
    },
    () =>
      receipt.consoleSelected &&
      !pending.some((row) => row.startsWith("runtime:")) &&
      (!kit || documentEntry(root, "packages/console/fixtures")),
  );
  return pending;
}

/** The launchpad machinery suites whose declared sources main's merge
 * changed, from the old head to the main commit taken in: what that merge
 * touched, which main's own gates judged. Null when the runner cannot be
 * read, as when its own source holds an authored conflict. */
export async function mergedMachinery(root, before, upstream) {
  try {
    const { changedMachinery } = await import("../test-runner.mjs");
    return changedMachinery(root, undefined, before, { head: upstream }).map(
      (row) => row.name,
    );
  } catch {
    return null;
  }
}

// The checks this order owes at its closeout, from the selection its briefing
// and completion also print, spelled for the target worktree of a target
// order. The selection never throws; what it cannot read keeps the run.
const owedChecks = async (root, workOrder, configRoot, receipt) => {
  const roots = checkoutRoots(root);
  const runner = await closeoutRunnerFor(root, workOrder, roots);
  const owed = closeoutScope(root, workOrder, {
    runner,
    receipt,
    roots,
    configRoot,
  });
  return closeoutText(
    root,
    // A selection that owes the complete run reads the gate index for the
    // row at the identity the integration left, where one stands.
    owed.launchpad === "complete"
      ? closeoutSatisfiedBy(owed, await closeoutStandingFor(root))
      : owed,
    { heading: closeoutHeadings.owed, qualified: true },
  );
};

export async function integrateWorktree(root, workOrder, args = []) {
  root = realpathSync(root);
  if (
    !/^WO-\d{3}$/.test(workOrder ?? "") ||
    realpathSync(runGit(root, ["rev-parse", "--show-toplevel"])) !== root
  )
    throw new Error("integrate requires the matching wo-NNN worktree root");
  if (runGit(root, ["branch", "--show-current"]) !== workOrder.toLowerCase()) {
    const matching = parseWorktrees(root).filter(
      (tree) => tree.branch === `refs/heads/${workOrder.toLowerCase()}`,
    );
    if (matching.length !== 1 || !existsSync(matching[0].worktree))
      throw new Error(
        "integrate requires the matching wo-NNN worktree root in Git's worktree registry",
      );
    root = realpathSync(matching[0].worktree);
  }
  const { withHarnessCommandWriter } =
    await import("../../packages/skeleton/dist/src/harness-host.js");
  const session =
    process.env.CODEX_THREAD_ID ||
    process.env.CLAUDE_CODE_SESSION_ID ||
    process.env.CLAUDE_SESSION_ID ||
    process.env.COPILOT_AGENT_SESSION_ID ||
    `integration-${randomUUID()}`;
  return withHarnessCommandWriter(root, session, () =>
    integrateOwnedWorktree(root, workOrder, args),
  );
}

async function integrateOwnedWorktree(root, workOrder, args) {
  let backup,
    continuation = false,
    stashApplied = false;
  for (let i = 0; i < args.length; i++) {
    if (args[i] === "--continue" && !continuation) continuation = true;
    else if (args[i] === "--stash-applied" && !stashApplied)
      stashApplied = true;
    else if (args[i] === "--intake-backup" && !backup && args[i + 1])
      backup = resolve(root, args[++i]);
    else
      throw new Error(
        "usage: worktree integrate WO-NNN [--intake-backup <archive.zip>] [--continue [--stash-applied]]",
      );
  }
  if (stashApplied && !continuation)
    throw new Error(
      "--stash-applied requires --continue after inspecting the retained stash and resolving its application",
    );
  root = realpathSync(root);
  if (
    !/^WO-\d{3}$/.test(workOrder ?? "") ||
    realpathSync(runGit(root, ["rev-parse", "--show-toplevel"])) !== root ||
    runGit(root, ["branch", "--show-current"]) !== workOrder.toLowerCase()
  )
    throw new Error("integrate requires the matching wo-NNN worktree root");
  const receiptPath = integrationReceiptPath(root, checkoutRoots(root));
  const file = join(root, receiptPath);
  const previousBytes = existsSync(file) ? readFileSync(file) : null;
  const previous = previousBytes
    ? JSON.parse(previousBytes.toString("utf8"))
    : null;
  if (previous && !previous.complete && !continuation)
    throw new Error(
      `integration is pending; resolve its authored conflicts, git add those paths, then run npm run worktree -- integrate ${workOrder} --continue`,
    );
  if (
    continuation &&
    (!previous || previous.complete || previous.workOrder !== workOrder)
  )
    throw new Error("no pending integration for this worktree");
  if (stashApplied && previous.stage !== "applying")
    throw new Error(
      "--stash-applied requires an interrupted stash application",
    );
  const { activeGateRuns } = await import("./gate-evidence.mjs");
  // A gate in this worktree or in main's checkout must finish first. While a
  // planning pass has switched the primary checkout off main, that primary
  // checkout is still the control plane the gate runs in.
  const main =
    parseWorktrees(root).find((item) => item.branch === "refs/heads/main")
      ?.worktree ?? primaryWorktree(root);
  const holders = readHolders(hostStateRoot(), {
    worktree: root,
    includeWorktrees: true,
  }).holders.filter((row) =>
    [root, main].some(
      (checkout) =>
        checkoutRelation(row.worktree, checkout) === "this-checkout",
    ),
  );
  if (holders.length)
    throw new Error(
      `Integration refused: ${holders.map((row) => `${row.task} (${row.worktree})`).join(", ")} holds host lanes; retry npm run worktree -- integrate ${workOrder}${continuation ? " --continue" : ""} after the lanes are released`,
    );
  if (activeGateRuns(root).length)
    throw new Error("integration refuses during a live test gate");
  // An uncommitted control log travels in this integration's stash, so until
  // the stash is applied a continuation judges what its receipt recorded.
  const state =
    readControl(root, undefined, checkoutRoots(root)).orders.get(workOrder)
      ?.state ?? (continuation ? previous : undefined);
  const { phase, workOrderPath } = state ?? {};
  if (!["active", "repairing", "final-review"].includes(phase))
    throw new Error(
      "integrate requires the selected order in active, repairing or final-review",
    );
  // Active execution takes in the local main it was started from. Repair and
  // final review fetch origin/main first, so a stale local main cannot hide a
  // newer upstream; both are resolved before the no-op check below.
  let upstream =
    phase === "active"
      ? runGit(root, ["rev-parse", "refs/heads/main^{commit}"])
      : null;
  if (!continuation && !upstream) {
    runGit(root, ["ls-remote", "--exit-code", "origin", "refs/heads/main"]);
    runGit(root, [
      "fetch",
      "--no-auto-maintenance",
      "--tags",
      "origin",
      "+refs/heads/main:refs/remotes/origin/main",
    ]);
    upstream = runGit(root, ["rev-parse", "refs/remotes/origin/main^{commit}"]);
  }
  if (
    !continuation &&
    gitResult(root, ["merge-base", "--is-ancestor", upstream, "HEAD"])
      .status === 0
  ) {
    console.log(
      "Integration took in nothing: the worktree is not behind main.",
    );
    console.log(await owedChecks(root, workOrder, TOOL_ROOT));
    return { complete: true, noop: true, workOrder };
  }
  verifyIntake(root, backup ?? previous?.backup);
  if (gitResult(root, ["check-ignore", "-q", receiptPath]).status !== 0)
    throw new Error("integration receipt must be ignored by Git");
  let receipt;
  const save = () => put(root, receiptPath, json(receipt));
  const refuseIntentToAdd = () => {
    const marked = intentToAdd(root);
    if (marked.length)
      throw new Error(
        `integration refuses intent-to-add entries, which its include-untracked stash cannot preserve: ${marked.map(shellQuote).join(", ")}; stage them fully with git add -- ${marked.map(shellQuote).join(" ")}, then run npm run worktree -- integrate ${workOrder}${continuation ? " --continue" : ""} again`,
      );
  };
  // The stash stack is shared by every worktree and session, so only a new
  // entry carrying this integration's name and first parent is its own.
  const stashEntries = () =>
    gitResult(root, ["log", "-g", "--format=%H%x00%gs", "refs/stash", "--"])
      .stdout.split("\n")
      .filter(Boolean)
      .map((line) => line.split("\0"));
  const ownStash = (seen) => {
    const matches = stashEntries().filter(
      ([sha, subject]) =>
        !seen.has(sha) &&
        subject.endsWith(`: ${receipt.stashName}`) &&
        gitResult(root, [
          "rev-parse",
          "--verify",
          "--quiet",
          `${sha}^1`,
        ]).stdout.trim() === receipt.before,
    );
    if (matches.length > 1)
      throw new Error(
        "ambiguous integration stash; recovery retained for explicit inspection",
      );
    return matches[0]?.[0] ?? null;
  };
  const recovery = () =>
    `npm run worktree -- integrate ${workOrder} --continue once the tree is clean (the stash holds its content), or git stash apply ${receipt.stash} and remove ${receiptPath} to start again`;
  // Stash the work (unless a retained stash already holds it), then merge.
  // A fresh run and a --continue from stage `preserved` share this step.
  const preserveAndMerge = () => {
    const dirty = runGit(root, [
      "status",
      "--porcelain",
      "--untracked-files=all",
    ]);
    if (!dirty && !receipt.stash) {
      receipt.stash = ownStash(new Set(receipt.stashesBefore ?? []));
      if (receipt.stash) save();
    }
    if (dirty && receipt.stash)
      throw new Error(
        `the retained stash ${receipt.stash} holds this integration's work but the tree is not clean; run ${recovery()}`,
      );
    if (dirty) {
      const seen = new Set(stashEntries().map(([sha]) => sha));
      receipt.stashesBefore = [...seen];
      save();
      const stashed = gitResult(root, [
        "stash",
        "push",
        "--include-untracked",
        "-m",
        receipt.stashName,
      ]);
      const created = ownStash(seen);
      if (stashed.status !== 0) {
        if (!created) {
          // Nothing moved: a fresh run drops its pending receipt (restoring a
          // completed predecessor) so the next run proceeds; a continuation
          // keeps its receipt at `preserved`, which --continue resumes.
          if (!continuation)
            if (previousBytes) writeFileSync(file, previousBytes);
            else rmSync(file);
          throw new Error(
            `stash push failed; nothing was stashed and ${continuation ? "the pending receipt still resumes with --continue" : "no pending receipt remains"}; checkpoint ${receipt.checkpointRef} retained: ${failureOf(stashed, "git stash push failed")}`,
          );
        }
        // Git stored the stash and then failed (for example cleaning a file
        // it could not remove); nothing was merged.
        receipt.stash = created;
        save();
        throw new Error(
          `stash push stored ${created} and then failed; nothing was merged; checkpoint ${receipt.checkpointRef} retained: ${failureOf(stashed, "git stash push failed")}; run ${recovery()}`,
        );
      }
      if (!created)
        throw new Error(
          `stash push succeeded but no stash entry named ${receipt.stashName} on ${receipt.before} was found; inspect git stash list before continuing`,
        );
      receipt.stash = created;
      console.log(`Retained stash: ${receipt.stashName} (${receipt.stash})`);
    }
    receipt.stage = "merging";
    save();
    const fastForward =
      gitResult(root, [
        "merge-base",
        "--is-ancestor",
        receipt.before,
        receipt.upstream,
      ]).status === 0;
    const merged = gitResult(root, [
      "-c",
      "core.hooksPath=/dev/null",
      "merge",
      ...(fastForward ? ["--ff-only"] : ["--no-commit", "--no-ff"]),
      receipt.upstream,
    ]);
    if (merged.status !== 0 && !conflicts(root).length)
      throw new Error(
        `merge failed; checkpoint and stash retained: ${merged.stderr || merged.stdout}`,
      );
  };
  if (continuation) {
    // Stash application meets the same entry the push cannot save.
    refuseIntentToAdd();
    receipt = previous;
    if (stashApplied) {
      const missingTracked = receipt.stash
        ? unrestoredTracked(root, receipt.stash)
        : [];
      receipt.unrestoredTrackedPaths = missingTracked;
      if (missingTracked.length) {
        save();
        const paths = missingTracked.map(shellQuote).join(" ");
        throw new Error(
          `retained stash paths have no trace in the tree: ${missingTracked.map(shellQuote).join(", ")}; inspect git diff ${receipt.stash}^1 ${receipt.stash} -- ${paths}; restore the retained work with git restore --source=${receipt.stash} --worktree -- ${paths}, stage it with git add -- ${paths}, then run npm run worktree -- integrate ${workOrder} --continue --stash-applied; checkpoint and stash retained`,
        );
      }
      const collisions = receipt.stash
        ? unrestoredUntracked(root, receipt.stash)
        : [];
      const unseen = collisions.filter(
        (path) => !receipt.untrackedConflicts?.includes(path),
      );
      if (unseen.length) {
        receipt.untrackedConflicts = [
          ...new Set([...(receipt.untrackedConflicts ?? []), ...unseen]),
        ];
        save();
        throw new Error(
          `untracked stash collisions need explicit acknowledgement: ${unseen.map(shellQuote).join(", ")}; inspect git stash show --patch ${receipt.stash} and, for its untracked files, git show --patch ${receipt.stash}^3; choose the retained, upstream or combined content, stage it with git add -- ${unseen.map(shellQuote).join(" ")}, then run npm run worktree -- integrate ${workOrder} --continue --stash-applied to acknowledge these recorded paths; checkpoint and stash retained`,
        );
      }
      const unresolved = receipt.stash
        ? unrestoredUntracked(root, receipt.stash).filter(
            (path) =>
              gitResult(root, ["diff", "--exit-code", "--", path]).status !==
                0 ||
              gitResult(root, ["ls-files", "--error-unmatch", "--", path])
                .status !== 0,
          )
        : [];
      if (conflicts(root).length || unresolved.length)
        throw new Error(
          `resolve and stage the retained stash's conflicts and restore its untracked files before --stash-applied; inspect git stash show --patch ${receipt.stash} and, for its untracked files, git show --patch ${receipt.stash}^3, run git status --short, stage the listed resolutions with git add -- ${[...new Set([...conflicts(root), ...unresolved])].map(shellQuote).join(" ")}, then run npm run worktree -- integrate ${workOrder} --continue --stash-applied; checkpoint and stash retained`,
        );
      if (
        gitResult(root, [
          "merge-base",
          "--is-ancestor",
          receipt.upstream,
          "HEAD",
        ]).status !== 0
      )
        throw new Error(
          "recorded upstream is not integrated; recovery retained",
        );
      receipt.stage = "applied";
      receipt.stashApplication = "actor-attested after interrupted application";
      save();
    }
    // --continue is the actor's explicit resolution boundary for a collision
    // that Git cannot express as unmerged stages (untracked stash content).
    if (receipt.untrackedConflicts?.length) {
      for (const path of receipt.untrackedConflicts) {
        if (
          gitResult(root, ["diff", "--exit-code", "--", path]).status !== 0 ||
          gitResult(root, ["ls-files", "--error-unmatch", "--", path])
            .status !== 0
        )
          throw new Error(
            `stage the explicit untracked-file resolution before continuing: ${shellQuote(path)}; inspect git show ${shellQuote(`${receipt.stash}^3:${path}`)}, choose the content, run git add -- ${shellQuote(path)}, then npm run worktree -- integrate ${workOrder} --continue${stashApplied ? " --stash-applied" : ""}`,
          );
      }
      receipt.untrackedCollisionAcknowledgements = [
        ...new Set([
          ...(receipt.untrackedCollisionAcknowledgements ?? []),
          ...receipt.untrackedConflicts,
        ]),
      ];
      receipt.untrackedConflicts = [];
    }
    // A receipt left at `preserved` resumes at the stash and merge step.
    if (receipt.stage === "preserved") preserveAndMerge();
  } else {
    if (
      conflicts(root).length ||
      existsSync(
        resolve(root, runGit(root, ["rev-parse", "--git-path", "MERGE_HEAD"])),
      )
    )
      throw new Error("finish the existing merge before starting integration");
    refuseIntentToAdd();
    const before = runGit(root, ["rev-parse", "HEAD"]);
    runGit(root, ["merge-base", before, upstream]);
    const date = new Date().toISOString().slice(0, 10);
    const changed = runGitPathList(root, [
      "diff",
      "--name-only",
      "-z",
      before,
      upstream,
    ]);
    const checkpoint = createCheckpoint(root, "integrate", workOrder, {
      hookless: true,
    });
    const local = runGitPathList(root, [
      "diff",
      "--name-only",
      "-z",
      before,
      checkpoint.checkpointSha,
    ]);
    receipt = {
      workOrder,
      phase,
      workOrderPath,
      preservationCommit: checkpoint.checkpointSha,
      mergeCommit: null,
      stashesBefore: stashEntries().map(([sha]) => sha),
      date,
      before,
      upstream,
      backup,
      resolved: [],
      authored: [],
      // Conflicts an earlier integration of this order resolved stay the
      // order's own change; this receipt replaces that one.
      priorAuthored:
        previous?.complete && previous.workOrder === workOrder
          ? [
              ...new Set([
                ...(previous.priorAuthored ?? []),
                ...(previous.authored ?? []),
              ]),
            ]
          : [],
      ...checkpoint,
      complete: false,
      consoleSelected: [...changed, ...local].some(
        (path) =>
          path.startsWith("packages/console/") ||
          path === "scripts/console-fixtures.mjs",
      ),
      stashName: `${workOrder} integrate ${date}`,
      stash: null,
      stage: "preserved",
    };
    console.log(`Checkpoint: ${receipt.checkpointRef}`);
    save();
    preserveAndMerge();
  }
  resolveProjections(root, receipt);
  if (receipt.stage === "merging" && conflicts(root).length === 0) {
    const mergedHead = gitResult(root, ["rev-parse", "--verify", "MERGE_HEAD"]);
    if (
      gitResult(root, ["merge-base", "--is-ancestor", receipt.upstream, "HEAD"])
        .status !== 0 &&
      mergedHead.stdout.trim() !== receipt.upstream
    )
      throw new Error(
        `recorded upstream is not integrated; complete the merge of ${receipt.upstream} before continuing; recovery is retained`,
      );
    if (mergedHead.status === 0) {
      if (
        mergedHead.stdout.trim() !== receipt.upstream ||
        runGit(root, ["rev-parse", "HEAD"]) !== receipt.before
      )
        throw new Error(
          "pending merge does not match this integration's recorded parents; recovery retained",
        );
      runGit(root, [
        "-c",
        "core.hooksPath=/dev/null",
        "-c",
        "commit.gpgsign=false",
        "commit",
        "--no-verify",
        "-m",
        `Merge main for ${workOrder} integration`,
      ]);
      receipt.mergeCommit = runGit(root, ["rev-parse", "HEAD"]);
      save();
    } else if (!receipt.mergeCommit) {
      const parents = runGit(root, ["show", "-s", "--format=%P", "HEAD"]).split(
        " ",
      );
      if (
        parents.length === 2 &&
        parents[0] === receipt.before &&
        parents[1] === receipt.upstream
      ) {
        receipt.mergeCommit = runGit(root, ["rev-parse", "HEAD"]);
        save();
      }
    }
    receipt.stage = "applying";
    save();
    if (receipt.stash) {
      const applied = gitResult(root, ["stash", "apply", receipt.stash]);
      receipt.untrackedConflicts = unrestoredUntracked(root, receipt.stash);
      if (
        applied.status !== 0 &&
        !conflicts(root).length &&
        !receipt.untrackedConflicts.length
      )
        throw new Error(
          `stash apply failed; retained ${receipt.stash}; inspect git stash show --patch ${receipt.stash} and, for its untracked files, git show --patch ${receipt.stash}^3; run git stash apply ${receipt.stash} if its application is incomplete, resolve the paths named by git status --short and stage tracked resolutions with git add -u, then run npm run worktree -- integrate ${workOrder} --continue --stash-applied: ${applied.stderr || applied.stdout}`,
        );
    }
    receipt.stage = "applied";
    save();
    resolveProjections(root, receipt);
  }
  if (receipt.stage === "applying")
    throw new Error(
      `interrupted stash application; inspect git stash show --patch ${receipt.stash} and, for its untracked files, git show --patch ${receipt.stash}^3; run git stash apply ${receipt.stash} if its application is incomplete, resolve the paths named by git status --short and stage tracked resolutions with git add -u, then run npm run worktree -- integrate ${workOrder} --continue --stash-applied; the checkpoint and stash stay retained`,
    );
  receipt.authored = [
    ...new Set([
      ...receipt.authored,
      ...conflicts(root),
      ...(receipt.untrackedConflicts ?? []),
    ]),
  ];
  // Generation over conflict markers is provisional and its `Regenerated:`
  // lines mislead (WO-138 D011), so it waits until none remains.
  const unresolved = [
    ...new Set([...conflicts(root), ...(receipt.untrackedConflicts ?? [])]),
  ];
  const pending =
    receipt.stage !== "applied"
      ? ["stash apply and generation await authored merge resolution"]
      : unresolved.length
        ? ["generation awaits authored conflict resolution and --continue"]
        : regenerate(root, receipt, TOOL_ROOT);
  if (!pending.length && receipt.resolved.length)
    runGit(root, ["add", "--", ...receipt.resolved]);
  const remaining = [
    ...new Set([...conflicts(root), ...(receipt.untrackedConflicts ?? [])]),
  ];
  const completed =
    receipt.stage === "applied" && !pending.length && !remaining.length;
  receipt.pending = pending;
  if (completed && receipt.stash && !receipt.stashDropped) {
    const recoveryPath = join(
      root,
      checkoutDocRelative(
        root,
        "control",
        `local/integration-stash-drops/${receipt.stash}.json`,
      ),
    );
    const entries = stashEntries().filter(([sha]) => sha === receipt.stash);
    // Persist the intent before the drop. If the process stops after Git's
    // atomic mutation, a continuation recognizes only its own saved recovery.
    const wasPending = receipt.stashDropPending === receipt.stash;
    receipt.stashDropPending = receipt.stash;
    save();
    if (entries.length === 1) {
      dropInventoriedStash(root, receipt.stash, entries[0][1], recoveryPath);
    } else if (
      entries.length ||
      !wasPending ||
      !existsSync(recoveryPath) ||
      JSON.parse(readFileSync(recoveryPath, "utf8")).stash !== receipt.stash
    ) {
      throw new Error(
        "Completed integration stash identity is unavailable; recovery retained",
      );
    }
    receipt.stashDropped = receipt.stash;
    delete receipt.stashDropPending;
  }
  if (receipt.stashDropped) {
    try {
      decisionStub(root, receipt);
    } catch (error) {
      pending.push(`integration stash-drop record: ${error.message}`);
    }
  }
  receipt.complete = completed && !pending.length;
  save();
  console.log(`Bases: ${receipt.before} -> ${receipt.upstream}`);
  console.log(
    `Authored conflicts: ${remaining.length ? remaining.map(shellQuote).join(", ") : "none"}`,
  );
  for (const item of pending) console.log(`Pending: ${item}`);
  if (receipt.untrackedConflicts?.length)
    console.log(
      `Untracked stash collisions require explicit resolution; original bytes remain at ${receipt.stash}^3. Stage the chosen content and use --continue to acknowledge the resolution.`,
    );
  // The two lists and the draft decision describe the generated tree,
  // so a pass that held generation leaves them to the one that runs it.
  if (receipt.stage !== "applied" || unresolved.length) {
    console.log(
      `Resolve authored conflicts explicitly, git add resolved paths, then run npm run worktree -- integrate ${workOrder} --continue; the completing pass prints what main's merge affected apart from the checks this order owes, and writes the draft decision. No lifecycle event or acceptance result was appended.`,
    );
    return receipt;
  }
  // What main's merge touched is main's change, gated there: the line
  // reports it and names nothing to run. The order owes its own selection,
  // whose document gate also runs the integration's harness, publication and
  // release-surface checks in its structural phase.
  const touched = await mergedMachinery(root, receipt.before, receipt.upstream);
  console.log(
    `Affected by main's merge (what it touched; gated on main, owed by no order here): ${touched === null ? "unknown, because the runner's suite declarations cannot be read" : touched.length ? `the launchpad machinery suites ${touched.join(", ")}` : "no launchpad machinery suite"}.`,
  );
  console.log(await owedChecks(root, workOrder, TOOL_ROOT, receipt));
  console.log(
    "Reviewer: complete the integration decision's carried-forward claims; assess component-version collisions and changed evidence inputs. No lifecycle event or acceptance result was appended.",
  );
  console.log(
    receipt.complete
      ? "Integration mechanics complete. Preservation and merge identities are in the receipt; recovery refs retained and the completed integration's stash dropped."
      : `Generation ran and left the pending steps above; repair their cause, then run npm run worktree -- integrate ${workOrder} --continue`,
  );
  return receipt;
}
