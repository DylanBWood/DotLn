#!/usr/bin/env node
import { formatDuration } from "./lib/duration.mjs";
import {
  dispatchStanding,
  dispatchStandingLine,
} from "./lib/dispatch-bound.mjs";
import { existsSync, mkdirSync, readFileSync, realpathSync } from "node:fs";
import { join, relative, resolve } from "node:path";
import { dispatchJournalDirectory } from "../packages/skeleton/dist/src/dispatch-journal.mjs";
import {
  usageObservation,
  usageSessionKey,
} from "../packages/skeleton/dist/src/usage-observation.mjs";
import {
  subagentUsage,
  workersLine,
} from "../packages/skeleton/dist/src/subagent-budget.js";
import { readRetainedSession } from "./lib/retained-session.mjs";
import {
  emitHarness,
  checkHarness,
  emitTargetHarness,
  refreshTargetLevels,
  checkTargetHarness,
  targetLevelDriftLines,
  adviseUnitStopLines,
  instanceRoot,
  removeTargetHarness,
  readBuildOverlay,
  readSettingsFragment,
  harnessInstallation,
  rootStopLevels,
} from "./lib/harness.mjs";
import { docPath, findLaunchpad, loadConfig } from "./lib/config.mjs";
import { localTermContextLines } from "./lib/terms.mjs";
import { readFeatures } from "./lib/features.mjs";
import { judgeRunningGit, judgeRunningNode } from "./lib/node-engines.mjs";
import {
  activeGateRuns,
  beginGateRun,
  gateTreeHash,
  latestGateOutcome,
  readGateChecks,
  recordGateOutcome,
  requestGateStop,
} from "../packages/skeleton/dist/src/gate-evidence.mjs";
import {
  harnessRoot,
  harnessOutputReadArgs,
  harnessWriterView,
  HarnessWriterOccupied,
  readHarnessOutput,
  releaseHarnessWriterByOperator,
  runHarnessEvidence,
  beginHarnessSession,
  observeHarnessSession,
  observeHarnessDelivery,
  measureHarnessUsage,
} from "../packages/skeleton/dist/src/harness-host.js";

// Emit stays open on any Node and Git, because bootstrap runs it. Check and
// evidence can report a pass, so they refuse a Node or a Git below what these
// scripts declare (package.json engines.node and engines.git).
function requireDeclaredNode() {
  const runtime = judgeRunningNode();
  if (!runtime.admitted) throw new Error(runtime.message);
  const git = judgeRunningGit();
  if (!git.admitted) throw new Error(git.message);
}

async function optionalCurrentSession(root, sessionId) {
  try {
    const { currentHarnessSessionReport } =
      await import("./lib/harness-runtime.mjs");
    return (await currentHarnessSessionReport(root, { sessionId })).session;
  } catch {
    return {
      available: false,
      source: "unavailable",
      reason: "Current harness session reader could not be loaded",
    };
  }
}

const usage =
  "usage: harness bounded [--budget-bytes <reduced-byte-budget>] [--timeout-seconds <1..21600>] -- <command> [args...] | harness emit|check [--loadout contributor] [--profile id] [--out dir] [--root-kind instance] | harness emit|check|remove --target worktree [--runtime-root launchpad] [--profile target-worker-claude|target-worker-codex] | harness evidence [--stop|--fail|--wait [--timeout <seconds>]] | harness lanes | harness usage <session> | harness read-output <path> [--offset <byte>] [--length <bytes>] | harness prune [--apply] | harness writer --show | harness writer --release [--force]";
try {
  const root = harnessRoot(process.cwd());
  const [action, ...args] = process.argv.slice(2);
  if (action === "lanes") {
    if (args.length) throw new Error("usage: harness lanes");
    const { readHolders } = await import("./lib/host-lanes.mjs");
    console.log(
      JSON.stringify(readHolders(undefined, { worktree: root }), null, 2),
    );
  } else if (action === "bounded") {
    const { boundedCommand } = await import("./lib/bounded-command.mjs");
    const result = await boundedCommand(args, root);
    process.exitCode =
      result.failureKind === "memory-budget" ? 125 : result.exitCode;
  } else if (action === "prune") {
    if (args.length > 1 || (args.length === 1 && args[0] !== "--apply"))
      throw new Error("usage: harness prune [--apply]");
    const { pruneHarness } = await import("./lib/harness-prune.mjs");
    console.log(
      JSON.stringify(
        await pruneHarness(root, { apply: args[0] === "--apply" }),
        null,
        2,
      ),
    );
  } else if (action === "scratch") {
    if (args.length > 1) throw new Error("usage: harness scratch [session]");
    const session =
      args[0] ??
      (process.env.CODEX_THREAD_ID || process.env.COPILOT_AGENT_SESSION_ID);
    if (!session)
      throw new Error(
        "Use the scratch path printed at role dispatch, or pass the host session ID",
      );
    // Loaded here, not with the imports above: a runtime built before WO-168
    // lacks this entry point, and every other action must keep working on it.
    const { ensureHarnessSessionScratch } =
      await import("../packages/skeleton/dist/src/harness-host.js");
    if (typeof ensureHarnessSessionScratch !== "function")
      throw new Error(
        "Session scratch unavailable; the built harness runtime lacks ensureHarnessSessionScratch. Run node scripts/bootstrap.mjs",
      );
    const scratch = ensureHarnessSessionScratch(session);
    if (scratch.advisory) process.stderr.write(`${scratch.advisory}\n`);
    console.log(scratch.path);
  } else if (action === "begin") {
    const [session, role, flag, file] = args;
    const drivenOrder =
      role === "router" && /^WO-\d{3}$/.test(flag ?? "") ? flag : undefined;
    if (
      !session ||
      !role ||
      (flag &&
        !drivenOrder &&
        !["--adopt-current", "--adopt-file"].includes(flag)) ||
      args.length > (flag === "--adopt-file" ? 4 : 3) ||
      (flag === "--adopt-file" && !file)
    )
      throw new Error(
        "usage: harness begin <session> <role> [--adopt-current|--adopt-file <authored-paths.json>|WO-NNN for a router]",
      );
    const adopted =
      flag === "--adopt-file"
        ? JSON.parse(readFileSync(resolve(root, file), "utf8"))
        : flag === "--adopt-current";
    if (flag === "--adopt-file" && !Array.isArray(adopted))
      throw new Error("Authorship adoption must be an explicit path array");
    console.log(
      JSON.stringify({
        ...beginHarnessSession(root, session, role, adopted, drivenOrder),
        ...(process.env.CODEX_THREAD_ID || process.env.COPILOT_AGENT_SESSION_ID
          ? { currentSession: await optionalCurrentSession(root, session) }
          : {}),
      }),
    );
  } else if (action === "usage") {
    if (args.length !== 1) throw new Error("usage: harness usage <session>");
    let observation;
    // A closed order's session: release close moved its journal and state
    // into the order's retained lane. Without local state here the lane
    // answers, named as the source while the counters keep their own.
    const retained = existsSync(
      join(dispatchJournalDirectory(root), `${usageSessionKey(args[0])}.json`),
    )
      ? null
      : readRetainedSession(
          docPath(root, "control", "local/retained"),
          args[0],
        );
    if (retained) {
      const lane = relative(root, retained.directory);
      observation = {
        ...retained.observation,
        source: `retained-lane:${lane}`,
        counterSource: retained.observation.source,
        retained: {
          workOrder: retained.order,
          lane,
          role: retained.role,
          startedAt: retained.startedAt,
        },
        subagents: subagentUsage(
          root,
          retained.directory,
          usageSessionKey(args[0]),
          true,
        ),
      };
    } else
      try {
        observation = measureHarnessUsage(root, args[0]);
      } catch (error) {
        if (
          error.message !== "Begin the harness session before measuring usage"
        )
          throw error;
        process.stderr.write(
          "DotLn advisory: process cost unknown; cause no-session.\n",
        );
        observation = { ...usageObservation([]), cause: "no-session" };
      }
    let standing, standingLine;
    if (retained) {
      standing = { state: "closed", workOrder: retained.order };
      standingLine = `dispatch standing: closed (${retained.order}; read from its retained lane)`;
    } else
      try {
        standing = dispatchStanding(root, { session: args[0] });
        standingLine = dispatchStandingLine(standing);
      } catch (error) {
        // Consumption evidence can be unreadable while usage remains observable.
        // Keep the readback available without inventing a fresh or unset bound.
        const cause = error instanceof Error ? error.message : String(error);
        standing = { state: "unavailable", cause };
        standingLine = `dispatch standing: unavailable (${cause})`;
      }
    console.log(
      JSON.stringify({
        ...observation,
        ...(observation.subagents
          ? { workers: workersLine(observation.subagents) }
          : {}),
        dispatchStanding: standing,
        standing: standingLine,
        ...(process.env.CODEX_THREAD_ID || process.env.COPILOT_AGENT_SESSION_ID
          ? { currentSession: await optionalCurrentSession(root, args[0]) }
          : {}),
      }),
    );
  } else if (action === "observe") {
    if (args.length !== 1) throw new Error("usage: harness observe <session>");
    console.log(JSON.stringify(observeHarnessSession(root, args[0])));
  } else if (action === "delivered") {
    if (args.length !== 1)
      throw new Error(
        "usage: harness delivered <session> (actual reader stdout on stdin)",
      );
    observeHarnessDelivery(root, args[0], readFileSync(0, "utf8"));
    console.log("Recorded current-byte tool delivery");
  } else if (action === "read-output") {
    const request = harnessOutputReadArgs(args);
    console.log(
      JSON.stringify(
        readHarnessOutput(root, request.path, request.offset, request.length),
      ),
    );
  } else if (action === "writer") {
    // `--show` is a bounded metadata read; `--release` is an operator action
    // that a governed session's own writer guard still judges.
    const [mode, ...flags] = args;
    const force = flags.includes("--force");
    if (
      !["--show", "--release"].includes(mode) ||
      flags.some((flag) => flag !== "--force") ||
      (mode === "--show" && force)
    )
      throw new Error(usage);
    console.log(
      JSON.stringify(
        mode === "--show"
          ? harnessWriterView(root)
          : releaseHarnessWriterByOperator(root, force),
      ),
    );
  } else if (action === "evidence" && args[0] === "--wait") {
    if (args.length !== 1 && !(args.length === 3 && args[1] === "--timeout"))
      throw new Error("usage: harness evidence --wait [--timeout <seconds>]");
    const timeout = args.length === 3 ? Number(args[2]) : 1200;
    if (!Number.isFinite(timeout) || timeout < 0 || timeout > 3600)
      throw new Error(
        "wait timeout must be between 0 h 0 min and 1 h 0 min (the --timeout argument is in seconds)",
      );
    // A worker in a target worktree waits for its launchpad's gate.
    const gateRoot = process.env.DOTLN_LAUNCHPAD
      ? realpathSync(process.env.DOTLN_LAUNCHPAD)
      : root;
    const started = activeGateRuns(gateRoot);
    const runIds = started.map((run) => run.runId);
    const deadline = Date.now() + timeout * 1000;
    let active = started;
    while (active.length && Date.now() < deadline) {
      Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, 250);
      active = activeGateRuns(gateRoot);
    }
    if (active.length) {
      console.log(JSON.stringify({ run: null }));
      process.exitCode = 2;
    } else {
      const treeHash = gateTreeHash(gateRoot);
      // Every runner gate records a structural companion row after its own
      // row, at the same timestamp. The wait reports the run's own row; a
      // tree whose only rows are companions has no run row.
      const row = readGateChecks(gateRoot, treeHash).findLast(
        (entry) => entry.checkId !== "structural",
      );
      const outcome = latestGateOutcome(gateRoot, treeHash, runIds);
      const observedAfterStart =
        !runIds.length ||
        (row &&
          row.recordedAt >= started.map((run) => run.startedAt).sort()[0]);
      const outcomeIsLatest =
        outcome &&
        row &&
        (runIds.length || outcome.completedAt >= row.recordedAt);
      const status = !row
        ? "no-row"
        : outcomeIsLatest
          ? outcome.status
          : !observedAfterStart
            ? "no-row"
            : row.exitCode === 0 && row.executed
              ? "passed"
              : "failed";
      console.log(
        JSON.stringify(status === "no-row" || !row ? { run: null } : row),
      );
      process.exitCode = status === "passed" ? 0 : status === "failed" ? 1 : 2;
    }
  } else if (action === "evidence" && args[0] === "--stop") {
    // The session that started a gate ends it here, in Claude and Codex
    // alike, without an operator step: every live gate process in this
    // worktree reads the request at its next boundary, ends its running
    // suites, records completed tasks as a stopped row and releases its marker.
    if (args.length !== 1)
      throw new Error("harness evidence --stop accepts no other arguments");
    const outcome = requestGateStop(root);
    console.log(JSON.stringify(outcome));
    const label = (run) => `${run.command} (run ${run.runId}, pid ${run.pid})`;
    if (!outcome.requested.length)
      console.log("No active gate in this worktree; nothing to stop.");
    else if (outcome.active.length) {
      console.log(
        `Stop requested; still running: ${outcome.active.map(label).join("; ")}. Each stops at its next boundary and records completed tasks as stopped, supplying no pass; run this command again to keep waiting.`,
      );
      process.exitCode = 1;
    } else
      console.log(
        `Stopped ${outcome.stopped.map(label).join("; ")}; completed tasks, if any, were recorded as stopped; no pass is supplied.`,
      );
  } else {
    if (action === "evidence") {
      const failOnly = args.length === 1 && args[0] === "--fail";
      if (args.length && !failOnly)
        throw new Error(
          "harness evidence accepts no override other than --fail",
        );
      requireDeclaredNode();
      // Its records live under the root it judges. A target worktree is not a
      // launchpad, and a record left there would move the target's gate identity.
      const launchpad = process.env.DOTLN_LAUNCHPAD;
      if (launchpad && realpathSync(launchpad) !== root)
        throw new Error(
          "harness evidence judges the launchpad; run it from there, not from a target worktree",
        );
      const active = beginGateRun(root, "node scripts/harness.mjs evidence");
      let treeHash = gateTreeHash(root);
      let outcome = "no-row";
      try {
        const { prepareHarnessEvidence } =
          await import("./lib/evidence-preparation.mjs");
        const preparation = prepareHarnessEvidence(root);
        treeHash = gateTreeHash(root);
        console.log(
          `Prepared owned evidence projections in ${formatDuration(preparation.durationMs)}`,
        );
        if (active.stopRequested())
          throw new Error(
            "Gate stopped by request after preparation; no check recorded",
          );
        const checks = runHarnessEvidence(root, failOnly ? "fail" : undefined);
        console.log(JSON.stringify({ checks }));
        if (checks.some((check) => check.exitCode !== 0 || !check.executed)) {
          outcome = "failed";
          process.exitCode = 1;
        } else {
          outcome = "passed";
          console.log(
            "Final evidence passed. Keep tracked reports at their stated measurement cutoff; gate results remain in docs/control/local/harness/checks.json and usage in docs/control/local/process/usage.jsonl. Read current outputs, record the lifecycle result, refresh its index once and hand off. Report final timings and counters in the response; do not edit reports or rerun generation and the gate solely to copy these results.",
          );
        }
      } finally {
        try {
          recordGateOutcome(root, {
            runId: active.run.runId,
            treeHash,
            status: outcome,
          });
        } catch (error) {
          console.error(
            `Gate outcome observation unavailable: ${error.message}`,
          );
        } finally {
          active.release();
        }
      }
    } else {
      if (!["emit", "check", "remove"].includes(action)) throw new Error(usage);
      if (action === "check") requireDeclaredNode();
      const options = {};
      for (let index = 0; index < args.length; index += 2) {
        if (
          ![
            "--loadout",
            "--profile",
            "--out",
            "--target",
            "--runtime-root",
            "--root-kind",
          ].includes(args[index]) ||
          !args[index + 1] ||
          options[args[index].slice(2)]
        )
          throw new Error(usage);
        options[args[index].slice(2)] = args[index + 1];
      }
      // An export's own emit and check run in a destination that does not
      // hold the kit's manifest yet: the flag says it is an instance.
      const rootKind = options["root-kind"];
      delete options["root-kind"];
      if (rootKind !== undefined && rootKind !== "instance")
        throw new Error(usage);
      if (options.target) {
        if (options.out || options.loadout || rootKind)
          throw new Error(
            "target does not accept --out, --loadout or --root-kind",
          );
        const operation = {
          emit: emitTargetHarness,
          check: checkTargetHarness,
          remove: removeTargetHarness,
        }[action];
        const result = operation(resolve(root, options.target), {
          profile: options.profile,
          runtimeRoot: resolve(root, options["runtime-root"] ?? "."),
        });
        console.log(`harness ${action}: ${result.files} target surfaces`);
        if (result.levelsBehind !== undefined)
          console.log(
            `harness ${action}: this worktree's guards ${result.levelsBehind ? `answer at the levels of their last emit, which have since changed in the launchpad for ${result.levelsBehind.join(", ")}` : "have no recorded stop levels"}; node scripts/harness.mjs emit --target <this worktree>, run from the launchpad when the worktree is idle, brings them current`,
          );
      } else {
        if (action === "remove" || options["runtime-root"])
          throw new Error("remove and --runtime-root require --target");
        const out = resolve(root, options.out ?? ".");
        options.termsRoot = root;
        // One answer to what kind of root this is, for the overlay's ids,
        // the stops' levels and the block's own line.
        options.instance = instanceRoot(findLaunchpad(), rootKind);
        options.overlay = readBuildOverlay(findLaunchpad(), {
          instance: options.instance,
        });
        // A line of the stops section that names a stop whose unit the
        // overlay leaves out sets nothing, and is named once.
        adviseUnitStopLines(findLaunchpad(), options.overlay);
        options.features = readFeatures(findLaunchpad());
        options.stops = rootStopLevels(findLaunchpad(), {
          instance: options.instance,
        });
        options.workers = loadConfig(findLaunchpad()).workers;
        options.documentRoots = loadConfig(findLaunchpad()).roots;
        // The launchpad's fragment, or none: never the output root's own.
        options.settingsFragment =
          readSettingsFragment(findLaunchpad()) ?? null;
        options.instructionFloor = readFileSync(
          resolve(root, "CLAUDE.md"),
          "utf8",
        );
        const result =
          action === "emit"
            ? (() => {
                const installation = harnessInstallation(options);
                mkdirSync(out, { recursive: true });
                return emitHarness(realpathSync(out), options, installation);
              })()
            : checkHarness(realpathSync(out), options);
        console.log(
          `harness ${action}: ${result.files} generated surfaces; local-terms list: ${result.localTerms.status}`,
        );
        // A context-mode match refuses nothing: it is listed for the stage
        // to read beside the entry it matched.
        for (const line of localTermContextLines(result.localTerms))
          console.log(line);
        // An export and a bundle emitted to another directory do not own
        // the source launchpad's worktrees.
        if (!rootKind && realpathSync(out) === realpathSync(findLaunchpad())) {
          const { registeredTargetWorktrees } =
            await import("./lib/target-worktrees.mjs");
          let registered = [];
          try {
            registered = registeredTargetWorktrees(findLaunchpad());
          } catch {
            console.log(
              `harness ${action}: target worktree registry unreadable; skipped registered worktrees`,
            );
          }
          if (action === "check") {
            for (const line of targetLevelDriftLines(
              findLaunchpad(),
              registered,
              action,
            ))
              console.log(line);
          } else {
            for (const target of registered) {
              const label = `harness emit: target worktree ${JSON.stringify(target)}`;
              try {
                if (await refreshTargetLevels(findLaunchpad(), target))
                  console.log(`${label} written`);
              } catch (error) {
                const reason =
                  error instanceof HarnessWriterOccupied
                    ? "occupied"
                    : error.code === "ENOENT" && !existsSync(target)
                      ? "worktree is gone"
                      : `could not refresh guards (${error instanceof SyntaxError ? "unreadable installation data" : error.message.split(/\r?\n/u)[0]})`;
                console.log(`${label} skipped: ${reason}`);
              }
            }
          }
        }
        // The literal-rule fallback's sidecars live in the main checkout and
        // name an order's rules; one whose order no longer has a registered
        // target worktree is drift the operator sees here, with the remedy.
        // Loaded on demand so the export's emit closure stays what emit needs.
        if (action === "check") {
          const { staleOrderHostRules } =
            await import("./lib/target-worktrees.mjs");
          const { mainWorktree } = await import("./lib/git.mjs");
          let main;
          try {
            main = mainWorktree(realpathSync(out));
          } catch {
            /* A new export may not be a Git worktree yet. */
          }
          const stale = main ? staleOrderHostRules(main) : [];
          for (const entry of stale)
            console.log(
              `harness ${action}: stale host rules for ${entry.workOrderId}: ${entry.reason}; run ${entry.remedy}`,
            );
        }
      }
    }
  }
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
