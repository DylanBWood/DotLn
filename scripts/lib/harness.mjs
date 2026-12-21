import {
  createFixtureRoot,
  promoteTemporaryRoot,
  removeTemporaryPath as rmSync,
} from "./temporary-roots.mjs";
import {
  HARNESS_START,
  HARNESS_END,
  NO_COMPILED_HARNESS,
  migrateHarnessFloor,
  withoutCompiledHarnessFloor,
  harnessInstructionBlock,
  composeHarnessInstruction,
} from "./harness-instruction.mjs";
export {
  harnessInstructionBlock,
  composeHarnessInstruction,
} from "./harness-instruction.mjs";
import { spawnGit, runGit, nestedGitArgs } from "./git.mjs";
import {
  json as targetJson,
  json as prettyJson,
  sha256Hex as targetDigest,
} from "./helpers.mjs";
import {
  TOOL_ROOT,
  adviseOnce,
  defaultRoots,
  declaredElections,
  docRelative,
  findLaunchpad,
  loadConfig,
} from "./config.mjs";
import {
  HOST_FEATURES,
  RETIRED_OVERLAY_TINKERER,
  readFeatures,
} from "./features.mjs";
import {
  cpSync,
  existsSync,
  lstatSync,
  mkdirSync,
  readFileSync,
  readdirSync,
  readlinkSync,
  realpathSync,
  renameSync,
  rmdirSync,
  symlinkSync,
  unlinkSync,
  writeFileSync,
} from "node:fs";
import { dirname, join, relative, resolve, sep } from "node:path";
import { randomUUID } from "node:crypto";

import {
  canonicalStringify,
  COMPILER_PACKAGE_VERSION,
  fnv1a64,
  lowerToHarness,
  mergeHarnessFragments,
} from "../../packages/compiler/dist/src/index.js";
import {
  AUTHOR_LAYER,
  contributorConfiguredProgram,
  contributorFeedback,
  contributorRules,
  contributorRuleSelection,
  contributorSupportIds,
  contributorProfiles,
  targetWorkerProfiles,
  withoutRules,
} from "../../packages/skeleton/dist/src/loadouts/contributor.js";
import { checkLocalTerms } from "./terms.mjs";
import { renderInstanceSecrets } from "./features.mjs";
import { isKitRoot } from "../../packages/skeleton/src/runtime-inputs.mjs";
import { OVERLAY_IDS } from "./rule-inventory.mjs";
import {
  STOPS,
  loweredStops,
  resolveStopLevels,
} from "../../packages/skeleton/src/stops.mjs";
import { containedRegularFile, documentLinkPath } from "./paths.mjs";
import {
  decodeBuildOverlay as decodeOverlay,
  mergeSettingsFragment,
  readBuildOverlayFile,
  readSettingsFragment,
  overlayError,
} from "./build-overlay.mjs";
import {
  runtimeDirectoryNames,
  runtimeEntryName,
  runtimeInfo,
  runtimeModuleDirectory as packageModuleDirectory,
  runtimePackageNames,
  runtimeRead,
} from "../../packages/skeleton/src/runtime-inputs.mjs";

const manifestPath = ".claude/harness-manifest.json";
const settingsPath = ".claude/settings.json";
export { OVERLAY_KEYS } from "./build-overlay.mjs";
export {
  FRAGMENT_HOOK_EVENTS,
  SETTINGS_FRAGMENT,
  readSettingsFragment,
} from "./build-overlay.mjs";
// The compiler supplies the kit's default paths. Install an instance's paths
// in both prose and Read directives, before hashing the installed files.
// Match the most specific root first and substitute once, since an owner
// can place one folder under another folder's previous name.
function withDocumentRoots(files, roots) {
  if (!roots) return files;
  const defaults = defaultRoots();
  const paths = new Map(
    Object.entries(defaults).map(([key, from]) => [from, roots[key]]),
  );
  if ([...paths].every(([from, to]) => from === to)) return files;
  const names = [...paths.keys()].sort((a, b) => b.length - a.length);
  const prefix = new RegExp(`(?<![\\w./-])(?:${names.join("|")})(?=/)`, "gu");
  const relocate = (name) => documentLinkPath(paths.get(name));
  return files.map((file) =>
    file.path.endsWith("/SKILL.md")
      ? { ...file, contents: file.contents.replace(prefix, relocate) }
      : file,
  );
}

/** The fragment a caller names, or the root's own where it names none. A
 * caller that read another root's and found none says so with null, so
 * that emit and check, however each was reached, merge the same one. */
const fragmentFor = (options, root) =>
  options.settingsFragment === undefined
    ? readSettingsFragment(root)
    : options.settingsFragment;
const withSettingsFragment = (files, fragment) =>
  fragment
    ? files.map((file) =>
        file.path === settingsPath
          ? {
              ...file,
              contents: mergeSettingsFragment(
                file.contents,
                fragment.bytes.toString("utf8"),
              ),
            }
          : file,
      )
    : files;
/** Whether a root is an exported instance: it holds the kit's manifest, or
 * the caller says so of a destination that does not hold it yet. */
export const instanceRoot = (root, kind) =>
  kind === "instance" || isKitRoot(root);
/** The stops a root does not refuse, as its hooks carry them: the table's
 * levels for the root's kind (core or an exported instance) with the lines
 * of its own `stops` section. A hook has its levels from the emit, so this
 * is read where a bundle is written, checked or predicted. `instance` names
 * the kind where the root cannot yet show it: an export emits into its
 * destination before the kit's manifest, which marks an instance, is
 * written there. */
export const rootStopLevels = (root, { instance = isKitRoot(root) } = {}) => {
  const config = loadConfig(root);
  return loweredStops(
    resolveStopLevels({
      instance,
      stops: config.stops,
      elections: declaredElections(config),
    }),
  );
};
/** A program for a root that lowers some stops. Every hook's configuration
 * carries the lowered levels, and the settings leave out the host deny rules
 * of an effect whose stop is lowered, since a host rule denies before any
 * hook can answer. A root that lowers none gets its program back unchanged. */
const withStopLevels = (program, declared = {}) => {
  // A unit that also refuses takes its refusal with it: where the build
  // leaves the unit out, its stop reads off whatever the stops section asks,
  // since the hook that answered it is not installed.
  const lowered = {
    ...declared,
    ...Object.fromEntries(
      unequippedUnitStops(program.unequipped?.units).map((row) => [
        row.id,
        "off",
      ]),
    ),
  };
  if (!Object.keys(lowered).length) return program;
  const lifted = STOPS.flatMap((row) =>
    row.effect !== undefined && Object.hasOwn(lowered, row.id)
      ? [row.effect]
      : [],
  );
  return {
    ...program,
    stops: lowered,
    ...(lifted.length ? { liftedDenyEffects: lifted } : {}),
  };
};
/** The stops that go with a feedback unit the build leaves out: the unit's
 * sentence and its refusal are one choice. */
export const unequippedUnitStops = (units = []) =>
  STOPS.filter((row) => row.unit !== undefined && units.includes(row.unit));
export { OVERLAY_IDS };
export function decodeBuildOverlay(path, text, options) {
  return decodeOverlay(path, text, OVERLAY_IDS, options);
}
/** A launchpad's overlay as its emit reads it, with the root's kind: an
 * exported instance is told of an id it does not know and goes on, where
 * core refuses its own. `instance` names the kind where the root cannot yet
 * show it, as `rootStopLevels` does. */
export function readBuildOverlay(
  launchpad,
  { instance = isKitRoot(launchpad) } = {},
) {
  const result = readBuildOverlayFile(
    launchpad,
    loadConfig(launchpad).build.overlay,
    OVERLAY_IDS,
    { instance, advise: adviseOnce },
  );
  if (!result) return undefined;
  return { path: result.path, bytes: result.bytes, instance };
}
/** The author's units and rules an overlay leaves out, read from its bytes
 * as the emit reads them; none where no overlay is selected or it selects
 * no build. */
export function overlayRuleSelection(overlay) {
  const value =
    overlay &&
    decodeBuildOverlay(overlay.path, overlay.bytes.toString("utf8"), {
      instance: overlay.instance === true,
      advise: adviseOnce,
    });
  return value && value.build !== "none"
    ? contributorRuleSelection(value)
    : { units: [], rules: [] };
}
/** One advisory for each line of a root's stops section that asks a level
 * of a stop whose unit the build leaves out: the line has no effect. */
export function adviseUnitStopLines(launchpad, overlay) {
  const declared = loadConfig(launchpad).stops;
  for (const row of unequippedUnitStops(overlayRuleSelection(overlay).units))
    if (Object.hasOwn(declared, row.id))
      adviseOnce(
        `dotln.config.json stops: "${row.id}" has no effect while the build overlay leaves out the unit ${row.unit}, whose refusal it is; the stop reads off (npm run features -- list)`,
      );
}
const hash = (text) => `fnv1a64:${fnv1a64(text)}`;
const allowed = (path) =>
  path === "CLAUDE.md" ||
  path === settingsPath ||
  path === ".codex/config.toml" ||
  path === ".codex/hooks.json" ||
  path === manifestPath ||
  /^\.claude\/agents\/dotln-[a-z0-9-]+\.md$/.test(path) ||
  /^\.codex\/agents\/dotln-[a-z0-9-]+\.toml$/.test(path) ||
  /^\.(?:claude|agents)\/skills\/dotln-[a-z-]+\/SKILL\.md$/.test(path) ||
  /^\.(?:claude|codex)\/hooks\/[a-z0-9.-]+\.mjs$/.test(path);
const contained = (root, path) => {
  if (!allowed(path))
    throw new Error("harness output path is not a generated surface");
  const absolute = resolve(root, path);
  let parent = existsSync(absolute) ? absolute : dirname(absolute);
  while (!existsSync(parent)) parent = dirname(parent);
  const physical = realpathSync(parent);
  if (physical !== root && !physical.startsWith(`${root}${sep}`))
    throw new Error("harness output escapes through a symlink");
  if (existsSync(absolute) && !lstatSync(absolute).isFile())
    throw new Error("harness output must be a regular file");
  return absolute;
};
/** Whether a profile's host is in the bundle: Claude's always; another host's
 * when its feature row is on. A caller that passes no features (a test or a
 * tool reading the complete bundle) gets every profile, as before WO-258. */
const hostSelected = (profile, features) => {
  const id = Object.entries(HOST_FEATURES).find(
    ([, harness]) => harness === profile.harness,
  )?.[0];
  return !id || features === undefined || features[id] === true;
};
export function harnessInstallation(options = {}) {
  if (options.loadout && options.loadout !== "contributor")
    throw new Error("unknown harness loadout");
  const profiles = contributorProfiles.filter(
    (profile) =>
      (!options.profile || profile.profileId === options.profile) &&
      hostSelected(profile, options.features),
  );
  if (!profiles.length)
    throw new Error(
      options.profile &&
        contributorProfiles.some(
          (profile) => profile.profileId === options.profile,
        )
        ? `harness profile ${options.profile} is for a host this instance has not elected; elect its features.host-* row in dotln.config.json (npm run features -- list)`
        : "unknown harness profile",
    );
  const overlay = options.overlay;
  if (overlay && !Buffer.isBuffer(overlay.bytes))
    throw overlayError(overlay.path, "overlay bytes must be a Buffer");
  const value =
    overlay &&
    decodeBuildOverlay(overlay.path, overlay.bytes.toString("utf8"), {
      instance: overlay.instance === true,
      advise: adviseOnce,
    });
  const overlayManifest = overlay && {
    overlay: { path: overlay.path, sha256: targetDigest(overlay.bytes) },
  };
  if (overlay && options.program)
    throw overlayError(
      overlay.path,
      "cannot combine an overlay with a program override",
    );
  if (value?.build === "none")
    return {
      files: [],
      bundles: [],
      runtimeFiles: [],
      runtimeSnapshot: null,
      manifest: {
        contractVersion: "harness-v1",
        compilerPackageVersion: COMPILER_PACKAGE_VERSION,
        build: "none",
        profiles: [],
        installed: [],
        residue: [],
        ...overlayManifest,
      },
    };
  // The support switches among the overlay's ids; the author's units and
  // rules among them are read by the composer, from the lists as written.
  const switches = { ...options.supports };
  const support = (id) => contributorSupportIds.includes(id);
  for (const id of (value?.unequip ?? []).filter(support)) switches[id] = false;
  for (const id of (value?.equip ?? []).filter(support)) switches[id] = true;
  // The overlay's tinkerer-economy choice was accepted with an advisory
  // through kit release v0.118.0 and is refused since: the election lives in
  // features.tinkerer-economy, which the kit's own programmatic switches
  // (a caller's supports) still carry for the compiler's two settings.
  if (
    [...(value?.unequip ?? []), ...(value?.equip ?? [])].includes(
      "tinkerer-economy",
    )
  )
    throw new Error(RETIRED_OVERLAY_TINKERER);
  if (
    !Object.hasOwn(switches, "tinkerer-economy") &&
    options.features?.["tinkerer-economy"] !== undefined
  )
    switches["tinkerer-economy"] = options.features["tinkerer-economy"];
  let program;
  try {
    program =
      options.program ??
      contributorConfiguredProgram(switches, {
        ...value,
        desktopControl: options.features?.["desktop-control"] === true,
        planFirst: options.features?.["plan-first"] === true,
        // The kind of the root the build is for, as the caller resolved it.
        instance: options.instance === true,
        // The instance's workers section: the worker definitions carry
        // what it resolves to. A caller that passes none (a test, a tool
        // reading the bundle as the kit ships it) gets the compiled table.
        workers: options.workers,
      });
  } catch (error) {
    if (overlay) throw overlayError(overlay.path, error.message);
    throw error;
  }
  // The root's stops, as the caller resolved them. A caller that passes none
  // (a test, a tool reading the bundle as the kit ships it) gets a bundle
  // that refuses on every stop.
  program = withStopLevels(program, options.stops);
  // The feedback program is the units the build equips: every hook, line
  // and advisory of a unit comes from it.
  const feedback = options.feedback ?? contributorFeedback(program);
  const sourceRoot = options.runtimeRoot ?? TOOL_ROOT;
  const runtimeFiles = [
    // Admission compares this module's compiler version. A compiler-only
    // release must install a fresh snapshot even when hook handlers are equal.
    "packages/compiler/dist/src/artifact-identity.js",
    "packages/compiler/dist/src/harness.js",
    "packages/compiler/dist/src/codex-continuation.mjs",
    "packages/compiler/dist/src/feedback.js",
    "packages/compiler/dist/src/attribution.mjs",
    "packages/compiler/dist/src/publish-helpers.mjs",
    "packages/skeleton/dist/src/feedback-boundary.js",
    "packages/skeleton/dist/src/feedback-source-comments.js",
    "packages/skeleton/dist/src/harness-host.js",
    "packages/skeleton/dist/src/subagent-budget.js",
    "packages/skeleton/dist/src/observed-facts.js",
    "packages/skeleton/dist/src/correction-observation.mjs",
    "packages/skeleton/dist/src/source-change-command.js",
    "packages/skeleton/dist/src/source-change-state.js",
    "packages/skeleton/dist/src/version.js",
    "packages/skeleton/dist/src/harness-command.js",
    "packages/skeleton/dist/src/document-quality.js",
    "packages/skeleton/dist/src/gate-evidence.mjs",
    "packages/skeleton/dist/src/gate-deadlines.mjs",
    "packages/skeleton/dist/src/runtime-inputs.mjs",
    "packages/skeleton/dist/src/usage-observation.mjs",
    "packages/skeleton/dist/src/writer-teardown.mjs",
    "packages/skeleton/dist/src/reactor.js",
    "packages/skeleton/dist/src/repair.js",
    "packages/skeleton/dist/src/resident-state.js",
    "packages/skeleton/dist/src/presence-signals.js",
    "packages/skeleton/dist/src/presence-heartbeat.js",
    "packages/skeleton/dist/src/resident-store.js",
    "packages/skeleton/dist/src/worker-store.js",
    "packages/skeleton/dist/src/verification-protocol.js",
    "packages/skeleton/dist/src/plan-refutation-protocol.js",
    "packages/skeleton/dist/src/worker-protocol.js",
    "packages/skeleton/dist/src/presence-machine.js",
    "packages/skeleton/dist/src/actor-catalog.js",
    "packages/skeleton/dist/src/actor-contract.js",
    "packages/skeleton/dist/src/cli-actor-contract.js",
    "packages/skeleton/dist/src/handoff-contract.js",
    "packages/skeleton/dist/src/work-candidate.js",
    "packages/skeleton/dist/src/script-episode.js",
    "packages/skeleton/dist/src/discovery-sandbox.js",
    "packages/skeleton/dist/src/discovery-actor.js",
    "packages/skeleton/dist/src/discovery-cli.js",
    "packages/skeleton/dist/src/discovery.js",
  ].map((path) => ({
    path,
    hash: hash(readFileSync(join(sourceRoot, path), "utf8")),
  }));
  const runtimeInventory = options.runtimePackageFiles
    ? runtimePackageInventoryFromFiles(options.runtimePackageFiles)
    : runtimePackageInventory(sourceRoot);
  const runtimeSnapshot = runtimeSnapshotPath(runtimeFiles, runtimeInventory);
  // One settings file serves every selected host that reads it, so a
  // narrowed hook's matcher takes the form each of them was observed to
  // read: a host with no observation of the excluding form puts the list
  // form in the file for all, and each profile's record says which host.
  const unobserved = profiles.find(
    (profile) =>
      profile.settings.available &&
      profile.events.PreToolUse.available &&
      profile.matcherExclusion?.available !== true,
  );
  const sharedForm = (profile) =>
    unobserved && profile.matcherExclusion?.available === true
      ? {
          ...profile,
          matcherExclusion: {
            available: false,
            evidence: profile.matcherExclusion.evidence,
            reason: `${unobserved.profileId} reads the same settings file and was not observed to read a matcher that leaves names out`,
          },
        }
      : profile;
  const lower = (given, units) =>
    profiles.map(sharedForm).map((profile) =>
      lowerToHarness(given, units, given.loadout.authorityEnvelope, {
        ...profile,
        runtime: {
          ...profile.runtime,
          files: runtimeFiles,
          snapshot: runtimeSnapshot,
        },
      }),
    );
  const bundles = lower(program, feedback);
  const shared = new Map();
  for (const bundle of bundles)
    for (const file of bundle.files) {
      if (["CLAUDE.md", "AGENTS.md"].includes(file.path)) continue;
      const previous = shared.get(file.path);
      if (previous && previous.contents !== file.contents)
        throw new Error(
          `Harness profiles disagree on shared output: ${file.path}`,
        );
      if (!previous) shared.set(file.path, file);
    }
  const files = withSettingsFragment(
    withDocumentRoots([...shared.values()], options.documentRoots),
    options.settingsFragment,
  );
  const block = mergeHarnessFragments(bundles);
  const origin = {
    ids: [
      ...new Set(
        bundles.flatMap((bundle) =>
          bundle.residue.items.map((item) => item.originId),
        ),
      ),
    ].sort(),
    loadoutId: program.loadout.loadoutId,
    semanticHash: bundles[0].manifest.loadout.semanticHash,
  };
  files.push({ path: "CLAUDE.md", contents: block, origin, rung: 8 });
  files.sort((a, b) => a.path.localeCompare(b.path, "en"));
  // The paths the kit's whole bundle holds that this build leaves out: a
  // unit the overlay removes takes its hook file with it. The kit's own
  // manifest lists such a file for every instance, so this manifest names
  // each one, and the kit's verify and update tell a file this build left
  // out from one that went missing.
  let leftOut = [];
  if (!options.program && program.unequipped?.units.length) {
    const whole = withStopLevels(
      contributorConfiguredProgram(switches, {
        ...value,
        equip: (value?.equip ?? []).filter(support),
        unequip: (value?.unequip ?? []).filter(support),
        desktopControl: options.features?.["desktop-control"] === true,
        planFirst: options.features?.["plan-first"] === true,
        instance: options.instance === true,
        workers: options.workers,
      }),
      options.stops,
    );
    const kept = new Set(files.map((file) => file.path));
    leftOut = [
      ...new Set(
        lower(whole, contributorFeedback(whole)).flatMap((bundle) =>
          bundle.files.map((file) => file.path),
        ),
      ),
    ]
      .filter((path) => !kept.has(path))
      .sort();
  }
  const manifest = {
    contractVersion: "harness-v1",
    compilerPackageVersion: bundles[0].manifest.compilerPackageVersion,
    profiles: bundles.map((bundle) => bundle.manifest),
    installed: files.map(({ path, contents, origin, rung }) => ({
      path,
      hash: hash(contents),
      hashScope: path === "CLAUDE.md" ? "marked-block" : "whole-file",
      origin,
      rung,
    })),
    residue: bundles.map((bundle) => ({
      profileId: bundle.manifest.profile.profileId,
      items: bundle.residue.items,
    })),
    origin: {
      ...origin,
      ids: [
        ...new Set(bundles.flatMap((bundle) => bundle.manifest.origin.ids)),
      ].sort(),
    },
    ...(leftOut.length ? { leftOut } : {}),
    ...overlayManifest,
  };
  return {
    files,
    manifest,
    bundles,
    runtimeSnapshot,
    runtimeFiles,
    runtimeInventory,
    sourceRoot,
  };
}
const walkOwned = (root) => {
  const paths = [];
  const walk = (directory) => {
    if (!existsSync(directory)) return;
    if (
      !lstatSync(directory).isDirectory() ||
      lstatSync(directory).isSymbolicLink()
    )
      throw new Error("harness owned directory must not be a symlink");
    for (const name of readdirSync(directory)) {
      const path = join(directory, name);
      if (lstatSync(path).isDirectory()) walk(path);
      else paths.push(relative(root, path));
    }
  };
  walk(join(root, ".claude/hooks"));
  const manifest = join(root, manifestPath);
  const previous = existsSync(manifest)
    ? JSON.parse(readFileSync(manifest, "utf8"))
    : null;
  for (const file of previous?.installed ?? [])
    if (file.path !== "CLAUDE.md" && existsSync(join(root, file.path)))
      paths.push(file.path);
  for (const skills of [".claude/skills", ".agents/skills"])
    if (existsSync(join(root, skills)))
      for (const name of readdirSync(join(root, skills)))
        if (name.startsWith("dotln-")) walk(join(root, skills, name));
  return [...new Set(paths)];
};
export function emitHarness(
  root,
  options = {},
  installation = harnessInstallation({
    ...options,
    documentRoots: options.documentRoots ?? loadConfig(root).roots,
    features: options.features ?? readFeatures(root),
    declaredFeatures: loadConfig(root).features,
    workers: options.workers ?? loadConfig(root).workers,
    stops: options.stops ?? rootStopLevels(root),
    instance: options.instance ?? isKitRoot(root),
    settingsFragment: fragmentFor(options, root),
  }),
) {
  root = realpathSync(root);
  const writes = installation.files.map((file) => ({
    path: contained(root, file.path),
    contents: file.contents,
  }));
  let instruction = writes.find(
    (file) => file.path === join(root, "CLAUDE.md"),
  );
  if (!instruction) {
    instruction = { path: contained(root, "CLAUDE.md"), contents: "" };
    writes.push(instruction);
  }
  const originalFloor = existsSync(instruction.path)
    ? readFileSync(instruction.path, "utf8")
    : options.instructionFloor;
  // Only the known legacy lines outside the generated block are migrated.
  const priorBlock =
    typeof originalFloor === "string" &&
    (originalFloor.includes(HARNESS_START) ||
      originalFloor.includes(HARNESS_END))
      ? harnessInstructionBlock(originalFloor).trimEnd()
      : null;
  let floor =
    typeof originalFloor !== "string"
      ? originalFloor
      : priorBlock
        ? originalFloor
            .replace(priorBlock, "\u0000")
            .split("\u0000")
            .map(migrateHarnessFloor)
            .join(priorBlock)
        : migrateHarnessFloor(originalFloor);
  if (isKitRoot(root) && typeof floor === "string")
    floor = renderInstanceSecrets(
      floor,
      readFileSync(join(TOOL_ROOT, "scripts/kit/CLAUDE.template.md"), "utf8"),
      (options.features ?? readFeatures(root))["private-destination"],
    );
  if (installation.manifest.build === "none") {
    if (typeof floor !== "string" || !floor.trim())
      throw new Error(
        "harness emit requires the hand-written clean-room floor",
      );
    instruction.contents =
      withoutCompiledHarnessFloor(
        floor.includes(HARNESS_START) || floor.includes(HARNESS_END)
          ? floor.replace(harnessInstructionBlock(floor).trimEnd(), "")
          : floor,
      ).trimEnd() + "\n";
    if (!instruction.contents.trim())
      throw new Error(
        "harness emit requires the hand-written clean-room floor outside the generated block",
      );
    if (!instruction.contents.includes(NO_COMPILED_HARNESS))
      instruction.contents =
        instruction.contents.trimEnd() + "\n\n" + NO_COMPILED_HARNESS + "\n";
  } else
    instruction.contents = composeHarnessInstruction(
      floor?.replace(NO_COMPILED_HARNESS + "\n", ""),
      instruction.contents,
    );
  const expected = new Set(installation.files.map((file) => file.path));
  const obsolete = walkOwned(root).filter((path) => !expected.has(path));
  const previous = existsSync(join(root, manifestPath))
    ? JSON.parse(readFileSync(contained(root, manifestPath), "utf8"))
    : null;
  // A starter merge can replace the manifest without removing an elected
  // host's files. Main's recorded bytes establish ownership of those files,
  // but a path alone must never authorize replacing an operator's edits.
  let mainInstalled;
  const ownedOnMain = (file) => {
    if (mainInstalled === undefined) {
      try {
        const env = { ...process.env };
        for (const name of [
          "GIT_DIR",
          "GIT_WORK_TREE",
          "GIT_COMMON_DIR",
          "GIT_OBJECT_DIRECTORY",
          "GIT_ALTERNATE_OBJECT_DIRECTORIES",
          "GIT_NAMESPACE",
        ])
          delete env[name];
        const manifest = JSON.parse(
          runGit(
            root,
            [
              ...nestedGitArgs(root),
              "--no-replace-objects",
              "show",
              `main:${manifestPath}`,
            ],
            { env, onFailure: () => "null" },
          ),
        );
        mainInstalled = Array.isArray(manifest?.installed)
          ? manifest.installed
          : [];
      } catch {
        mainInstalled = [];
      }
    }
    return mainInstalled.some(
      (entry) =>
        entry.path === relative(root, file.path) &&
        entry.hash === hash(readFileSync(file.path, "utf8")),
    );
  };
  for (const file of writes)
    if (
      relative(root, file.path).startsWith(".codex/") &&
      existsSync(file.path) &&
      !previous?.installed?.some(
        (entry) => entry.path === relative(root, file.path),
      ) &&
      !ownedOnMain(file)
    )
      throw new Error(
        `unowned Codex output refuses replacement: ${relative(root, file.path)}`,
      );
  for (const path of obsolete)
    if (
      !previous?.installed?.some((file) => file.path === path) ||
      !allowed(path)
    )
      throw new Error(`unowned harness output refuses replacement: ${path}`);
  // Validate every destination before the first write. Never edit user scope.
  const manifestTarget = contained(root, manifestPath);
  const manifestText = prettyJson(installation.manifest);
  const localTerms = checkLocalTerms(options.termsRoot ?? root, [
    ...writes.map((file) => ({
      name: relative(root, file.path),
      text: file.contents,
    })),
    { name: manifestPath, text: manifestText },
  ]);
  if (installation.runtimeSnapshot) preserveHarnessRuntime(root, installation);
  for (const file of writes) {
    if (
      existsSync(file.path) &&
      readFileSync(file.path, "utf8") === file.contents
    )
      continue;
    mkdirSync(dirname(file.path), { recursive: true });
    writeFileSync(file.path, file.contents);
  }
  for (const path of obsolete) unlinkSync(contained(root, path));
  // A host turned off leaves its directories empty; remove each one emptied
  // here, up to the host's top directory, and never one holding other files
  // (an operator's own Codex rules or personal skills stay).
  for (const path of obsolete)
    for (
      let directory = dirname(path);
      /^\.(?:codex|agents)(?:\/|$)/u.test(directory);
      directory = dirname(directory)
    ) {
      const absolute = join(root, directory);
      const stat = lstatSync(absolute, { throwIfNoEntry: false });
      if (!stat?.isDirectory() || readdirSync(absolute).length) break;
      rmdirSync(absolute);
    }
  mkdirSync(dirname(manifestTarget), { recursive: true });
  if (
    !existsSync(manifestTarget) ||
    readFileSync(manifestTarget, "utf8") !== manifestText
  )
    writeFileSync(manifestTarget, manifestText);
  return { files: writes.length + 1, localTerms };
}

/** The module directory a package ships at runtime: built packages ship dist;
 * build-free workspaces (package.json, no tsconfig.json) ship src. */
export function runtimeModuleDirectory(packageRoot) {
  return packageModuleDirectory(packageRoot, ".");
}

const sortedRuntimeInventory = (entries) =>
  entries.sort((a, b) => a.path.localeCompare(b.path, "en"));
// One boolean for the executable bit: a restrictive umask leaves 700 where
// another host leaves 755, the same executable file. The build marks bin
// targets executable, so npm's bin links do not flip the bit either.
const runtimeFileEntry = (path, bytes, mode) => ({
  path,
  kind: "file",
  bytes: bytes.length,
  sha256: targetDigest(bytes),
  executable: (mode & 0o111) !== 0,
});

/** Every package byte copied into a snapshot, including build-free workspaces
 * and compiled tests. Aliases are refused before any traversal or file read. */
export function runtimePackageInventory(root) {
  const entries = [];
  const directory = (path) => {
    const info = runtimeInfo(root, path);
    if (!info?.isDirectory() || info.isSymbolicLink())
      throw new Error(
        `Runtime inventory requires a regular directory: ${path}`,
      );
    entries.push({ path, kind: "directory" });
  };
  const visit = (path) => {
    const info = runtimeInfo(root, path);
    if (!info)
      throw new Error(`Runtime inventory is missing an input: ${path}`);
    if (info.isDirectory()) {
      directory(path);
      for (const name of runtimeDirectoryNames(root, path))
        if (runtimeEntryName(name)) visit(`${path}/${name}`);
    } else if (info.isFile())
      entries.push(
        runtimeFileEntry(
          path,
          runtimeRead(path, () => readFileSync(join(root, path))),
          info.mode,
        ),
      );
    else
      throw new Error(`Runtime inventory refuses a non-regular entry: ${path}`);
  };
  directory("packages");
  // Use declared workspace roots, without consulting adjacent source or
  // documentation directory names. Snapshot copying uses this same inventory.
  for (const name of runtimePackageNames(root)) {
    const path = `packages/${name}`;
    const info = runtimeInfo(root, path);
    // The lockfile names the workspace; its absence is reported by that name,
    // never by the absolute path a system error would carry.
    if (!info)
      throw new Error(
        `Runtime package declared in package-lock.json is missing on disk: ${path}; restore the workspace or run npm install before building`,
      );
    if (!info.isDirectory() || info.isSymbolicLink())
      throw new Error(`Runtime package must be a regular directory: ${path}`);
    const modules = packageModuleDirectory(root, path);
    if (!modules) continue;
    directory(path);
    visit(`${path}/package.json`);
    visit(`${path}/${modules}`);
  }
  return sortedRuntimeInventory(entries);
}

/** Predict the same inventory from an export's planned writes. Exported
 * package selection and modes can differ from those of its source checkout. */
export function runtimePackageInventoryFromFiles(files) {
  const byPath = new Map(files.map((file) => [file.path, file]));
  const entries = new Map([
    ["packages", { path: "packages", kind: "directory" }],
  ]);
  const add = (file) => {
    entries.set(file.path, runtimeFileEntry(file.path, file.bytes, file.mode));
    for (let path = dirname(file.path); path !== "."; path = dirname(path))
      entries.set(path, { path, kind: "directory" });
  };
  for (const file of files) {
    const match = /^packages\/([^/]+)\/package\.json$/u.exec(file.path);
    if (!match) continue;
    const prefix = `packages/${match[1]}/`;
    const candidates = files.filter((candidate) =>
      candidate.path.startsWith(prefix),
    );
    const modules = candidates.some((candidate) =>
      candidate.path.startsWith(`${prefix}dist/`),
    )
      ? "dist"
      : !byPath.has(`${prefix}tsconfig.json`) &&
          candidates.some((candidate) =>
            candidate.path.startsWith(`${prefix}src/`),
          )
        ? "src"
        : null;
    if (!modules) continue;
    add(file);
    for (const candidate of candidates)
      if (
        candidate.path.startsWith(`${prefix}${modules}/`) &&
        candidate.path
          .slice(`${prefix}${modules}/`.length)
          .split("/")
          .every(runtimeEntryName)
      )
        add(candidate);
  }
  return sortedRuntimeInventory([...entries.values()]);
}

// A snapshot's name is the digest of its name input: the pinned runtime file
// list and the package inventory. The installer writes that input into each
// snapshot it creates, as this record, so a later runtime can still prove the
// snapshot's files by content once the serving runtime has moved on. Its
// leading dot keeps it out of the inventory, the snapshot check and the gate
// digest, which pass over host metadata; an existing snapshot is never
// rewritten to add one.
export const RUNTIME_SNAPSHOT_RECORD = ".dotln-snapshot.json";
// A record is about a hundred kilobytes; a larger file under its name is not
// read whole and proves nothing.
const RUNTIME_SNAPSHOT_RECORD_LIMIT = 8 * 1024 * 1024;
const runtimeSnapshotInput = (files, inventory) =>
  canonicalStringify({ files, inventory });
export const runtimeSnapshotPath = (files, inventory) =>
  `.runtime/harness/${fnv1a64(runtimeSnapshotInput(files, inventory))}`;

/** What the installer writes into the snapshot `files` and `inventory` name,
 * by path inside it: each package file's size and SHA-256, each package
 * link's target, and the record carrying that name input, marked `record`
 * and carrying its text, so a snapshot proven without one can be given it. */
export function runtimeSnapshotContent(files, inventory) {
  const text = runtimeSnapshotInput(files, inventory);
  const record = Buffer.from(text);
  const content = new Map([
    [
      RUNTIME_SNAPSHOT_RECORD,
      {
        kind: "file",
        bytes: record.length,
        sha256: targetDigest(record),
        record: true,
        text,
      },
    ],
  ]);
  for (const entry of inventory)
    if (entry.kind === "file")
      content.set(entry.path, {
        kind: "file",
        bytes: entry.bytes,
        sha256: entry.sha256,
      });
    else if (/^packages\/[^/]+$/u.test(entry.path)) {
      const name = entry.path.slice("packages/".length);
      content.set(`node_modules/@dotln/${name}`, {
        kind: "link",
        target: `../../packages/${name}`,
      });
    }
  return content;
}

// The pinned file lists, in order, of the releases that named a snapshot by
// its pinned list and package inventory but wrote no record into it:
// v0.103.0 to v0.111.1 pinned this list, and v0.83.0 to v0.102.0 the same
// list without packages/skeleton/dist/src/document-quality.js. A snapshot one
// of them installed is proven by its own files with its release's list,
// whichever list the serving runtime pins now. These lists are history, never
// the runtime's own pins, and they never grow: every later release writes the
// record. A release before v0.83.0 named a snapshot by its pinned files alone,
// a digest that covers none of its other package files, so no list proves one.
const PRE_RECORD_LIST = Object.freeze([
  "packages/compiler/dist/src/artifact-identity.js",
  "packages/compiler/dist/src/harness.js",
  "packages/compiler/dist/src/codex-continuation.mjs",
  "packages/compiler/dist/src/feedback.js",
  "packages/compiler/dist/src/attribution.mjs",
  "packages/skeleton/dist/src/feedback-boundary.js",
  "packages/skeleton/dist/src/feedback-source-comments.js",
  "packages/skeleton/dist/src/harness-host.js",
  "packages/skeleton/dist/src/subagent-budget.js",
  "packages/skeleton/dist/src/observed-facts.js",
  "packages/skeleton/dist/src/correction-observation.mjs",
  "packages/skeleton/dist/src/source-change-command.js",
  "packages/skeleton/dist/src/source-change-state.js",
  "packages/skeleton/dist/src/version.js",
  "packages/skeleton/dist/src/harness-command.js",
  "packages/skeleton/dist/src/document-quality.js",
  "packages/skeleton/dist/src/gate-evidence.mjs",
  "packages/skeleton/dist/src/gate-deadlines.mjs",
  "packages/skeleton/dist/src/runtime-inputs.mjs",
  "packages/skeleton/dist/src/usage-observation.mjs",
  "packages/skeleton/dist/src/writer-teardown.mjs",
  "packages/skeleton/dist/src/reactor.js",
  "packages/skeleton/dist/src/repair.js",
  "packages/skeleton/dist/src/resident-state.js",
  "packages/skeleton/dist/src/presence-signals.js",
  "packages/skeleton/dist/src/presence-heartbeat.js",
  "packages/skeleton/dist/src/resident-store.js",
  "packages/skeleton/dist/src/worker-store.js",
  "packages/skeleton/dist/src/verification-protocol.js",
  "packages/skeleton/dist/src/plan-refutation-protocol.js",
  "packages/skeleton/dist/src/worker-protocol.js",
  "packages/skeleton/dist/src/presence-machine.js",
  "packages/skeleton/dist/src/actor-catalog.js",
  "packages/skeleton/dist/src/actor-contract.js",
  "packages/skeleton/dist/src/cli-actor-contract.js",
  "packages/skeleton/dist/src/handoff-contract.js",
  "packages/skeleton/dist/src/work-candidate.js",
  "packages/skeleton/dist/src/script-episode.js",
  "packages/skeleton/dist/src/discovery-sandbox.js",
  "packages/skeleton/dist/src/discovery-actor.js",
  "packages/skeleton/dist/src/discovery-cli.js",
  "packages/skeleton/dist/src/discovery.js",
]);
export const PRE_RECORD_RUNTIME_FILE_LISTS = Object.freeze([
  Object.freeze(
    PRE_RECORD_LIST.filter(
      (path) => path !== "packages/skeleton/dist/src/document-quality.js",
    ),
  ),
  PRE_RECORD_LIST,
]);

/** The name input that proves the snapshot directory `snapshot` (a
 * `.runtime/harness/<name>` path) under `root` by content, whichever runtime
 * installed it, or null. The record its installer wrote proves it when the
 * record's bytes hash to the directory's name. A snapshot installed before the
 * installer wrote records proves itself when the inventory of its own package
 * files, with a pinned file list hashed from its own files, reproduces that
 * name: one of `runtimeFileLists` (those of the runtimes serving the root) or
 * one a release before records pinned (PRE_RECORD_RUNTIME_FILE_LISTS). A
 * directory's name alone proves nothing, and neither does one reached through
 * a link. Which files the input lists is a separate judgment: a file in the
 * directory that the input does not list, or lists with other bytes, is not
 * the kit's. */
export function provenRuntimeSnapshot(root, snapshot, runtimeFileLists = []) {
  const name = /^\.runtime\/harness\/([a-f0-9]{16})$/u.exec(snapshot)?.[1];
  if (!name) return null;
  let directory = root;
  for (const part of snapshot.split("/")) {
    directory = join(directory, part);
    const info = lstatSync(directory, { throwIfNoEntry: false });
    if (!info?.isDirectory() || info.isSymbolicLink()) return null;
  }
  const record = join(directory, RUNTIME_SNAPSHOT_RECORD);
  const info = lstatSync(record, { throwIfNoEntry: false });
  if (info?.isFile() && info.size <= RUNTIME_SNAPSHOT_RECORD_LIMIT)
    try {
      const text = readFileSync(record, "utf8");
      const input = fnv1a64(text) === name ? JSON.parse(text) : null;
      if (Array.isArray(input?.files) && Array.isArray(input?.inventory))
        return { files: input.files, inventory: input.inventory };
    } catch {
      // An unreadable or malformed record proves nothing; the content may.
    }
  let inventory;
  try {
    inventory = runtimePackageInventory(directory);
  } catch {
    return null;
  }
  const packageFiles = new Set(
    inventory
      .filter((entry) => entry.kind === "file")
      .map((entry) => entry.path),
  );
  // Each distinct list once, the serving runtimes' first; each pinned file's
  // digest is read from this snapshot once.
  const lists = new Map();
  for (const paths of [
    ...runtimeFileLists.map((list) => list.map((file) => file.path)),
    ...PRE_RECORD_RUNTIME_FILE_LISTS,
  ])
    if (!lists.has(JSON.stringify(paths)))
      lists.set(JSON.stringify(paths), paths);
  const digests = new Map();
  const pinnedHash = (path) => {
    if (!digests.has(path))
      digests.set(path, hash(readFileSync(join(directory, path), "utf8")));
    return digests.get(path);
  };
  for (const paths of lists.values()) {
    // A list naming a file this snapshot's packages lack did not install it.
    if (!paths.every((path) => packageFiles.has(path))) continue;
    let files;
    try {
      files = paths.map((path) => ({ path, hash: pinnedHash(path) }));
    } catch {
      return null;
    }
    if (runtimeSnapshotPath(files, inventory) === snapshot)
      return { files, inventory };
  }
  return null;
}

// A snapshot that no longer matches is replaced, never repaired in place; the
// refusal says so and names the directory, which is inside the worktree.
const snapshotRemedy = (snapshot) =>
  `; remove ${snapshot} and run node scripts/bootstrap.mjs to install it again`;
function checkRuntimeSnapshot(
  root,
  installation,
  inventory,
  remedyFor = installation.runtimeSnapshot,
) {
  const destination = join(root, installation.runtimeSnapshot);
  let parent = root;
  for (const part of installation.runtimeSnapshot.split("/")) {
    parent = join(parent, part);
    const info = runtimeInfo(root, relative(root, parent));
    if (!info?.isDirectory() || info.isSymbolicLink())
      throw new Error(
        "Harness runtime snapshot must remain inside its worktree",
      );
  }
  const expected = [
    ...inventory,
    { path: "node_modules", kind: "directory" },
    { path: "node_modules/@dotln", kind: "directory" },
  ];
  const links = new Map();
  for (const entry of inventory)
    if (/^packages\/[^/]+$/u.test(entry.path) && entry.kind === "directory") {
      const name = entry.path.slice("packages/".length);
      const path = `node_modules/@dotln/${name}`;
      const target = `../../packages/${name}`;
      links.set(path, target);
      expected.push({ path, kind: "link", target });
    }
  const actual = [];
  const visit = (path) => {
    const absolute = join(destination, path);
    const info = runtimeInfo(destination, path);
    if (!info)
      throw new Error(
        `Installed harness snapshot is missing ${path}${snapshotRemedy(remedyFor)}`,
      );
    if (info.isDirectory()) {
      actual.push({ path, kind: "directory" });
      for (const name of runtimeDirectoryNames(destination, path))
        if (runtimeEntryName(name)) visit(`${path}/${name}`);
    } else if (info.isFile())
      actual.push(
        runtimeFileEntry(
          path,
          runtimeRead(path, () => readFileSync(absolute)),
          info.mode,
        ),
      );
    else if (
      info.isSymbolicLink() &&
      links.get(path) === runtimeRead(path, () => readlinkSync(absolute))
    )
      actual.push({ path, kind: "link", target: links.get(path) });
    else
      throw new Error(
        `Installed harness snapshot contains an unexpected alias or entry${snapshotRemedy(remedyFor)}`,
      );
  };
  for (const name of runtimeDirectoryNames(root, installation.runtimeSnapshot))
    if (runtimeEntryName(name)) visit(name);
  if (
    JSON.stringify(sortedRuntimeInventory(actual)) !==
    JSON.stringify(sortedRuntimeInventory(expected))
  )
    throw new Error(
      `Installed harness snapshot differs from its complete runtime inventory${snapshotRemedy(remedyFor)}`,
    );
}

export function preserveHarnessRuntime(
  root,
  installation = harnessInstallation(),
) {
  const snapshot = installation.runtimeSnapshot;
  if (!/^\.runtime\/harness\/[a-f0-9]{16}$/u.test(snapshot))
    throw new Error("Harness runtime snapshot selection is invalid");
  const destination = join(root, snapshot);
  for (const path of [".runtime", ".runtime/harness", snapshot])
    if (
      existsSync(join(root, path)) &&
      lstatSync(join(root, path)).isSymbolicLink()
    )
      throw new Error(
        "Harness runtime snapshot must remain inside its worktree",
      );
  const source = installation.sourceRoot ?? TOOL_ROOT;
  const inventory =
    installation.runtimeInventory ?? runtimePackageInventory(source);
  if (snapshot !== runtimeSnapshotPath(installation.runtimeFiles, inventory))
    throw new Error(
      "Selected harness snapshot cannot be reproduced from the carried runtime; refresh the harness",
    );
  if (existsSync(destination)) {
    checkRuntimeSnapshot(root, installation, inventory);
    for (const file of installation.runtimeFiles)
      if (
        hash(readFileSync(join(destination, file.path), "utf8")) !== file.hash
      )
        throw new Error(
          `Installed harness snapshot differs from its pinned bytes${snapshotRemedy(snapshot)}`,
        );
    return;
  }
  mkdirSync(dirname(destination), { recursive: true });
  const staging = createFixtureRoot(`${destination}.preparing-`);
  try {
    mkdirSync(join(staging, "node_modules/@dotln"), { recursive: true });
    for (const entry of inventory) {
      const target = join(staging, entry.path);
      runtimeRead(entry.path, () => {
        if (entry.kind === "directory") mkdirSync(target, { recursive: true });
        else {
          const info = runtimeInfo(source, entry.path);
          if (!info?.isFile())
            throw new Error("Runtime input changed during copy");
          cpSync(join(source, entry.path), target, { dereference: false });
        }
      });
      if (entry.kind === "directory" && /^packages\/[^/]+$/u.test(entry.path)) {
        const name = entry.path.slice("packages/".length);
        symlinkSync(
          `../../packages/${name}`,
          join(staging, "node_modules/@dotln", name),
        );
      }
    }
    promoteTemporaryRoot(staging);
    // The snapshot's name input travels with it, so a later runtime can
    // prove its files once this runtime is replaced; checking passes over it.
    writeFileSync(
      join(staging, RUNTIME_SNAPSHOT_RECORD),
      runtimeSnapshotInput(installation.runtimeFiles, inventory),
    );
    // A staging tree that disagrees is removed below; the remedy names the
    // snapshot it was meant to become.
    checkRuntimeSnapshot(
      root,
      { ...installation, runtimeSnapshot: relative(root, staging) },
      inventory,
      snapshot,
    );
    renameSync(staging, destination);
  } finally {
    rmSync(staging, { recursive: true, force: true });
  }
}
export function checkHarness(root, options = {}) {
  root = realpathSync(root);
  const expected = harnessInstallation({
    ...options,
    documentRoots: options.documentRoots ?? loadConfig(root).roots,
    features: options.features ?? readFeatures(root),
    declaredFeatures: loadConfig(root).features,
    // Compared with what this root's own configuration resolves to, so a
    // definition emitted from it is no drift; its settings fragment
    // likewise, so the merged settings are none.
    workers: options.workers ?? loadConfig(root).workers,
    // And with the levels its own stops resolve to, so a hook that carries
    // a level the root set is none either.
    stops: options.stops ?? rootStopLevels(root),
    // And with the kind of root it is, which one line of the block states.
    instance: options.instance ?? isKitRoot(root),
    settingsFragment: fragmentFor(options, root),
  });
  if (isKitRoot(root)) {
    const instruction = readFileSync(contained(root, "CLAUDE.md"), "utf8");
    if (
      renderInstanceSecrets(
        instruction,
        readFileSync(join(TOOL_ROOT, "scripts/kit/CLAUDE.template.md"), "utf8"),
        (options.features ?? readFeatures(root))["private-destination"],
      ) !== instruction
    )
      throw new Error(
        "harness drift: private-destination Secrets paragraph; run node scripts/harness.mjs emit",
      );
  }
  if (expected.manifest.build === "none") {
    const floor = contained(root, "CLAUDE.md");
    const text = existsSync(floor) ? readFileSync(floor, "utf8") : "";
    if (
      !text.trim() ||
      text.includes(HARNESS_START) ||
      text.includes(HARNESS_END)
    )
      throw new Error(
        "harness drift: build none requires the hand-written floor alone; run node scripts/harness.mjs emit to remove the generated block",
      );
    if (!text.includes(NO_COMPILED_HARNESS))
      throw new Error(
        `harness drift: build none needs the disclosure: ${NO_COMPILED_HARNESS}; run node scripts/harness.mjs emit to add it`,
      );
    if (withoutCompiledHarnessFloor(text) !== text)
      throw new Error(
        "harness drift: build none retains navigation or runtime text for removed generated surfaces; run node scripts/harness.mjs emit",
      );
  }
  for (const file of expected.runtimeFiles) {
    const path = join(root, expected.runtimeSnapshot, file.path);
    if (
      !containedRegularFile(path, root) ||
      hash(readFileSync(path, "utf8")) !== file.hash
    )
      throw new Error(
        `harness drift: pinned snapshot missing or changed (${file.path}); run the build bootstrap`,
      );
  }
  if (expected.runtimeSnapshot)
    checkRuntimeSnapshot(root, expected, expected.runtimeInventory);
  for (const file of expected.files) {
    const path = contained(root, file.path);
    if (!existsSync(path))
      throw new Error(`harness drift: missing ${file.path}`);
    const actual = readFileSync(path, "utf8");
    if (
      (file.path === "CLAUDE.md" ? harnessInstructionBlock(actual) : actual) !==
      file.contents
    )
      throw new Error(`harness drift: ${file.path}`);
  }
  const expectedPaths = new Set(expected.files.map((file) => file.path));
  for (const path of walkOwned(root))
    if (!expectedPaths.has(path))
      throw new Error(`harness drift: unexpected ${path}`);
  const manifest = contained(root, manifestPath);
  if (
    !existsSync(manifest) ||
    readFileSync(manifest, "utf8") !== prettyJson(expected.manifest)
  )
    throw new Error("harness drift: manifest");
  return {
    files: expected.files.length + 1,
    localTerms: checkLocalTerms(options.termsRoot ?? root, [
      ...(expected.manifest.build === "none"
        ? [
            {
              name: "CLAUDE.md",
              text: readFileSync(contained(root, "CLAUDE.md"), "utf8"),
            },
          ]
        : []),
      ...expected.files.map((file) => ({
        name: file.path,
        text: readFileSync(contained(root, file.path), "utf8"),
      })),
      { name: manifestPath, text: readFileSync(manifest, "utf8") },
    ]),
  };
}

const targetManifest = ".claude/target-worker-manifest.json";
const targetGitOptions = {
  exec: true,
  stdio: ["ignore", "pipe", "pipe"],
  timeout: 10000,
};
const targetStat = (path) => lstatSync(path, { throwIfNoEntry: false });
function targetIgnore(context, path, installed = false) {
  const result = spawnGit(
    ["check-ignore", "--no-index", "-z", "-v", "--stdin"],
    {
      cwd: context.root,
      input: `${path}\0`,
      encoding: "utf8",
      timeout: 10000,
    },
  );
  if (![0, 1].includes(result.status))
    throw new Error("target ignore observation unavailable");
  const [source, , pattern] = result.stdout.split("\0");
  if (
    pattern?.startsWith("!") &&
    resolve(context.root, source) !== context.exclude
  )
    throw new Error(`target ignore rule exposes bundle: ${path}`);
  if (installed && (!pattern || pattern.startsWith("!")))
    throw new Error(`target bundle is Git-visible: ${path}`);
}
// No bundle installs the presence hook any longer (the permission hook carries
// the heartbeat), and its path stays admitted: a target installed while one
// did still names it in its manifest, and has to verify, be replaced and be
// removed through that manifest.
const targetPaths = new Set([
  "CLAUDE.local.md",
  targetManifest,
  ".claude/settings.json",
  ".claude/hooks/permissions.mjs",
  // The prompt hook that records the recovery controls for the guards.
  ".claude/hooks/operator-control.mjs",
  ".claude/hooks/presence-pretooluse.mjs",
  ".claude/hooks/concurrent-work-requires-worktrees.mjs",
  ".claude/hooks/no-attribution.mjs",
]);
function targetFile(root, path) {
  if (!targetPaths.has(path))
    throw new Error("target manifest contains an unsupported path");
  let candidate = root;
  for (const part of path.split("/")) {
    candidate = join(candidate, part);
    const info = targetStat(candidate);
    if (
      info &&
      (info.isSymbolicLink() ||
        (candidate === join(root, path) ? !info.isFile() : !info.isDirectory()))
    )
      throw new Error(
        `target output is not a regular contained surface: ${path}`,
      );
  }
  return candidate;
}
function safeLocalDirectory(root, path) {
  let candidate = root;
  for (const part of path.split("/")) {
    candidate = join(candidate, part);
    const info = targetStat(candidate);
    if (info && (!info.isDirectory() || info.isSymbolicLink()))
      throw new Error("target launchpad state is not a regular directory");
  }
  return candidate;
}
function targetContext(target, options = {}) {
  const root = realpathSync(target);
  if (
    realpathSync(
      runGit(root, ["rev-parse", "--show-toplevel"], targetGitOptions),
    ) !== root
  )
    throw new Error("target requires the physical Git worktree root");
  const launchpad = realpathSync(options.runtimeRoot ?? findLaunchpad());
  if (
    root === launchpad ||
    root.startsWith(`${launchpad}${sep}`) ||
    launchpad.startsWith(`${root}${sep}`)
  )
    throw new Error("target and launchpad must be separate worktrees");
  const id = targetDigest(root);
  const lane = safeLocalDirectory(
    launchpad,
    docRelative(launchpad, "control", `local/harness/targets/${id}`),
  );
  const receiptPath = join(lane, "installation.json");
  if (
    targetStat(receiptPath) &&
    (!targetStat(receiptPath).isFile() ||
      targetStat(receiptPath).isSymbolicLink())
  )
    throw new Error("target installation receipt is not a regular file");
  const exclude = resolve(
    root,
    runGit(root, ["rev-parse", "--git-path", "info/exclude"], targetGitOptions),
  );
  // Git may legitimately put info/exclude in a shared repository outside this worktree.
  // Check every existing ancestor without following user-created symlinks.
  let parent = exclude;
  while (parent !== dirname(parent)) {
    const info = targetStat(parent);
    if (info?.isSymbolicLink())
      throw new Error("target exclude must not follow symlinks");
    parent = dirname(parent);
  }
  if (targetStat(exclude) && !targetStat(exclude).isFile())
    throw new Error("target exclude is not a regular file");
  const excludeKey = targetDigest(exclude);
  const registryDir = safeLocalDirectory(
    launchpad,
    docRelative(launchpad, "control", "local/harness/excludes"),
  );
  const registryPath = join(registryDir, `${excludeKey}.json`);
  if (
    targetStat(registryPath) &&
    (!targetStat(registryPath).isFile() ||
      targetStat(registryPath).isSymbolicLink())
  )
    throw new Error("target exclude registry is not a regular file");
  return {
    root,
    launchpad,
    id,
    lane,
    receiptPath,
    exclude,
    excludeKey,
    registryDir,
    registryPath,
  };
}
const readTargetReceipt = (context) =>
  existsSync(context.receiptPath)
    ? JSON.parse(readFileSync(context.receiptPath, "utf8"))
    : null;
function manifestFiles(context, receipt) {
  if (
    !receipt ||
    receipt.contract !== "target-worker-v1" ||
    receipt.targetId !== context.id ||
    receipt.excludeKey !== context.excludeKey
  )
    throw new Error("target installation receipt missing or differs");
  const contents = readFileSync(
    targetFile(context.root, targetManifest),
    "utf8",
  );
  if (hash(contents) !== receipt.manifestHash)
    throw new Error("target manifest drift");
  const manifest = JSON.parse(contents);
  const files = manifest.installed;
  if (
    !Array.isArray(files) ||
    files.length < 2 ||
    files.some(
      (file) =>
        !file ||
        Object.keys(file).sort().join() !== "hash,path" ||
        !targetPaths.has(file.path) ||
        !/^fnv1a64:[a-f0-9]{16}$/.test(file.hash),
    ) ||
    new Set(files.map((file) => file.path)).size !== files.length ||
    files.filter((file) => file.path === targetManifest).length !== 1
  )
    throw new Error("target manifest shape differs");
  const payload = files.filter((file) => file.path !== targetManifest);
  // Its self entry binds the payload list; the receipt binds the full manifest bytes.
  if (
    files.find((file) => file.path === targetManifest).hash !==
    hash(targetJson({ installed: payload }))
  )
    throw new Error("target manifest self entry differs");
  return files;
}
// A launchpad's managed block in a target's git exclude file opens and
// closes with a comment line in git's own ignore syntax: this prefix, the
// exclude file's key, then begin or end. Every reader and writer of the block
// names it here.
const EXCLUDE_MARKER = "# target-worker ";
const excludeMarker = (context) => `${EXCLUDE_MARKER}${context.excludeKey}`;
function excludeRegistry(context) {
  const contents = existsSync(context.exclude)
    ? readFileSync(context.exclude, "utf8")
    : "";
  if (!existsSync(context.registryPath) && contents.includes(EXCLUDE_MARKER))
    throw new Error("target exclude is managed by another launchpad");
  let registry = existsSync(context.registryPath)
    ? JSON.parse(readFileSync(context.registryPath, "utf8"))
    : null;
  if (!registry || (!registry.block && !Object.keys(registry.members).length)) {
    if (contents.includes(EXCLUDE_MARKER))
      throw new Error("target exclude block drift");
    registry = {
      originalLines: contents
        .split(/\r?\n/)
        .filter(
          (line) =>
            [...targetPaths].some((path) => line === `/${path}`) ||
            line === "/.dotln/",
        ),
      needsNewline: Boolean(contents && !contents.endsWith("\n")),
      prefixHash: hash(contents),
      members: {},
      block: "",
    };
  }
  const marker = excludeMarker(context);
  const begins = [...contents.matchAll(new RegExp(`^${marker} begin$`, "gm"))];
  const ends = [...contents.matchAll(new RegExp(`^${marker} end$`, "gm"))];
  let blockStart = null;
  let blockEnd = null;
  if (registry.block) {
    blockStart = begins[0]?.index;
    blockEnd = (ends[0]?.index ?? -1) + `${marker} end\n`.length;
    // Older receipts included the optional separator in their owned block.
    const expected = registry.block.replace(/^\n/, "");
    if (
      begins.length !== 1 ||
      ends.length !== 1 ||
      (blockStart !== 0 && contents[blockStart - 1] !== "\n") ||
      contents.slice(blockStart, blockEnd) !== expected
    )
      throw new Error("target exclude block drift");
  } else if (begins.length || ends.length) {
    throw new Error("target exclude block drift");
  }
  return { registry, contents, blockStart, blockEnd };
}
function updateTargetExclude(context, files, remove = false) {
  const { registry, contents, blockStart, blockEnd } = excludeRegistry(context);
  if (remove) delete registry.members[context.id];
  else
    registry.members[context.id] = files
      .map((file) => `/${file.path}`)
      .concat("/.dotln/");
  const baseLines = new Set(registry.originalLines);
  const lines = [...new Set(Object.values(registry.members).flat())]
    .filter((line) => !baseLines.has(line))
    .sort();
  const marker = excludeMarker(context);
  const nextBlock = lines.length
    ? `${marker} begin\n${lines.join("\n")}\n${marker} end\n`
    : "";
  let next;
  if (registry.block) {
    let start = blockStart;
    // A suffix needs this separator. At EOF only reclaim it while the
    // original prefix is unchanged; older receipts lack that ownership proof.
    if (
      !nextBlock &&
      blockEnd === contents.length &&
      registry.needsNewline &&
      start > 0 &&
      contents[start - 1] === "\n" &&
      registry.prefixHash === hash(contents.slice(0, start - 1))
    )
      start -= 1;
    next = contents.slice(0, start) + nextBlock + contents.slice(blockEnd);
  } else {
    registry.needsNewline = Boolean(contents && !contents.endsWith("\n"));
    registry.prefixHash = hash(contents);
    next =
      contents + (nextBlock && registry.needsNewline ? "\n" : "") + nextBlock;
  }
  return { registry: { ...registry, block: nextBlock }, contents: next };
}
function writeTargetExclude(context, next) {
  mkdirSync(dirname(context.exclude), { recursive: true });
  writeFileSync(context.exclude, next.contents);
  mkdirSync(context.registryDir, { recursive: true, mode: 0o700 });
  writeFileSync(context.registryPath, targetJson(next.registry), {
    mode: 0o600,
  });
}
// An installation's receipt binds every guard. Restore the previous bundle
// on a failed refresh so its next emit can verify ownership and retry. The
// shared exclude and its registry are covered by the same mutation lock.
function withTargetRollback(paths, write) {
  const originals = paths.map((path) => {
    const info = targetStat(path);
    return { path, bytes: info && readFileSync(path), mode: info?.mode };
  });
  try {
    write();
  } catch (error) {
    const unrestored = [];
    for (const { path, bytes, mode } of originals.reverse()) {
      try {
        if (!bytes) {
          if (targetStat(path)) unlinkSync(path);
        } else if (!targetStat(path) || !readFileSync(path).equals(bytes)) {
          writeFileSync(path, bytes, { mode });
        }
      } catch {
        unrestored.push(path);
      }
    }
    if (unrestored.length)
      throw new Error(
        `target refresh failed; could not restore ${unrestored.map((path) => JSON.stringify(path)).join(", ")}`,
        { cause: error },
      );
    throw error;
  }
}

function emitTargetUnlocked(context, options) {
  const profile = targetWorkerProfiles.find(
    (entry) => entry.profileId === (options.profile ?? "target-worker-claude"),
  );
  if (!profile) throw new Error("unknown target worker profile");
  const runtime = harnessInstallation({ runtimeRoot: context.launchpad });
  if (
    canonicalStringify(runtime.runtimeFiles) !==
    canonicalStringify(harnessInstallation().runtimeFiles)
  )
    throw new Error(
      "target launchpad runtime differs from the emitting compiler; run its matching emitter",
    );
  // A target worktree's guards answer at the levels of the launchpad that
  // registered it: an owner who lowers a stop there is not met by its twin
  // in a sibling repository.
  // It carries the launchpad owner's selection too: a unit the build
  // overlay leaves out has no guard, sentence or setting in a sibling
  // repository. The overlay's other keys (its identity, its narrowing and
  // its grants) are the launchpad build's and do not reach a target's
  // guards, as before.
  const overlay =
    options.overlay === undefined
      ? readBuildOverlay(context.launchpad)
      : options.overlay;
  const program = withStopLevels(
    withoutRules(
      options.program ?? contributorConfiguredProgram(options.supports),
      overlayRuleSelection(overlay),
    ),
    options.stops ?? rootStopLevels(context.launchpad),
  );
  const feedback = options.feedback ?? contributorFeedback(program);
  const bundle = lowerToHarness(
    program,
    feedback,
    program.loadout.authorityEnvelope,
    {
      ...profile,
      runtime: {
        ...profile.runtime,
        snapshot: runtime.runtimeSnapshot,
        files: runtime.runtimeFiles,
        importRoot: context.launchpad,
        targetId: context.id,
        installationState: relative(
          context.launchpad,
          realpathSync.native(dirname(context.registryDir)),
        ),
      },
    },
  );
  // The launchpad's fragment joins a target worktree's settings as it joins
  // the launchpad's own: most of an instance's tool calls run here.
  const files = withSettingsFragment(
    bundle.files,
    fragmentFor(options, context.launchpad),
  );
  const payload = files.map(({ path, contents }) => ({
    path,
    hash: hash(contents),
  }));
  const installed = [
    ...payload,
    { path: targetManifest, hash: hash(targetJson({ installed: payload })) },
  ];
  const manifestText = targetJson({ installed });
  const previous = readTargetReceipt(context);
  let owned = [];
  if (previous) {
    checkTargetHarness(context.root, options);
    owned = manifestFiles(context, previous).map((file) => file.path);
  }
  for (const file of installed) {
    const path = targetFile(context.root, file.path);
    if (runGit(context.root, ["ls-files", "--", file.path], targetGitOptions))
      throw new Error(`target output is tracked: ${file.path}`);
    if (targetStat(path) && !owned.includes(file.path))
      throw new Error(
        `unowned target output refuses replacement: ${file.path}`,
      );
    targetIgnore(context, file.path);
  }
  const nextExclude = updateTargetExclude(context, installed);
  const receipt = {
    contract: "target-worker-v1",
    targetId: context.id,
    profileId: profile.profileId,
    manifestHash: hash(manifestText),
    excludeKey: context.excludeKey,
    importRoot: "<launchpad>",
    runtimeSnapshot: runtime.runtimeSnapshot,
    runtimeFiles: runtime.runtimeFiles,
    compilerPackageVersion: bundle.manifest.compilerPackageVersion,
    grants: bundle.manifest.grants,
    outsideWriteGrants: bundle.manifest.outsideWriteGrants,
    authorityGrantRegistryHash: bundle.manifest.authorityGrantRegistryHash,
    envelope: program.loadout.authorityEnvelope,
    // The levels the guards were written with, so that a later check can
    // say which have changed in the launchpad since.
    stops: program.stops ?? {},
  };
  // Validate all paths/ownership before first mutation. Preserve immutable runtime first.
  preserveHarnessRuntime(context.launchpad, runtime);
  const paths = [
    ...new Set([...owned, ...installed.map((file) => file.path)]),
  ].map((path) => targetFile(context.root, path));
  withTargetRollback(
    [...paths, context.exclude, context.registryPath, context.receiptPath],
    () => {
      writeTargetExclude(context, nextExclude);
      for (const file of files) {
        const path = targetFile(context.root, file.path);
        mkdirSync(dirname(path), { recursive: true });
        writeFileSync(path, file.contents);
      }
      for (const path of owned.filter(
        (path) => !installed.some((file) => file.path === path),
      ))
        unlinkSync(targetFile(context.root, path));
      mkdirSync(dirname(targetFile(context.root, targetManifest)), {
        recursive: true,
      });
      writeFileSync(targetFile(context.root, targetManifest), manifestText);
      mkdirSync(context.lane, { recursive: true, mode: 0o700 });
      const temporary = join(context.lane, `installation-${randomUUID()}.tmp`);
      try {
        writeFileSync(temporary, targetJson(receipt), {
          mode: 0o600,
          flag: "wx",
        });
        renameSync(temporary, context.receiptPath);
      } finally {
        if (targetStat(temporary)) unlinkSync(temporary);
      }
    },
  );
  return { files: installed.length, localTerms: { status: "not-applicable" } };
}
/** An empty list means the installed levels agree. An older receipt cannot
 * identify the changed stops, but its guards still need a refresh. */
function targetLevelsBehind(context, receipt) {
  if (!receipt) throw new Error("target installation receipt missing");
  if (!Object.hasOwn(receipt, "stops")) return null;
  if (
    !receipt.stops ||
    typeof receipt.stops !== "object" ||
    Array.isArray(receipt.stops)
  )
    throw new Error("target installation receipt has invalid stop levels");
  const now =
    withStopLevels(
      withoutRules(
        contributorConfiguredProgram(),
        overlayRuleSelection(readBuildOverlay(context.launchpad)),
      ),
      rootStopLevels(context.launchpad),
    ).stops ?? {};
  return [...new Set([...Object.keys(now), ...Object.keys(receipt.stops)])]
    .filter((id) => (now[id] ?? "refuse") !== (receipt.stops[id] ?? "refuse"))
    .sort();
}
/** Of the given target worktrees, each whose guards answer at earlier
 * levels than its launchpad's, with the stops that differ. A worktree that
 * is gone or holds no bundle has no guard to bring current and is left out.
 */
export function targetLevelDrift(launchpad, targets) {
  return targets.flatMap((target) => {
    try {
      const context = targetContext(target, { runtimeRoot: launchpad });
      const stops = targetLevelsBehind(context, readTargetReceipt(context));
      return stops?.length === 0 ? [] : [{ target: context.root, stops }];
    } catch {
      return [];
    }
  });
}
/** Each behind worktree, the levels its receipt can identify and the remedy. */
export const targetLevelDriftLines = (launchpad, targets, action) =>
  targetLevelDrift(launchpad, targets).map(
    (entry) =>
      `harness ${action}: target worktree ${entry.target} ${entry.stops ? `still answers at the levels of its last emit, which differ here for ${entry.stops.join(", ")}` : "has no recorded stop levels"}; run node scripts/harness.mjs emit in the launchpad`,
  );

/** Refresh an existing installation under the reservation its own hooks
 * acquire. Another emit can finish between selection and admission. */
export async function refreshTargetLevels(launchpad, target) {
  const options = { runtimeRoot: launchpad };
  const context = targetContext(target, options);
  if (context.root !== target)
    throw new Error("registered path resolves to another worktree");
  const { HarnessWriterOccupied, phaseWriterView, withHarnessCommandWriter } =
    await import("../../packages/skeleton/dist/src/harness-host.js");
  if (targetLevelsBehind(context, readTargetReceipt(context))?.length === 0) {
    const holder = phaseWriterView(context.root, context.launchpad);
    if (holder.reserved && holder.alive !== false)
      throw new HarnessWriterOccupied("target worktree is occupied");
    return false;
  }
  return withHarnessCommandWriter(
    context.root,
    randomUUID(),
    () =>
      targetMutation(target, options, (locked) => {
        if (locked.root !== context.root)
          throw new Error("registered path resolves to another worktree");
        const receipt = readTargetReceipt(locked);
        if (targetLevelsBehind(locked, receipt)?.length === 0) return false;
        emitTargetUnlocked(locked, { ...options, profile: receipt.profileId });
        return true;
      }),
    context.launchpad,
  );
}
export function checkTargetHarness(target, options = {}) {
  const context = targetContext(target, options);
  const receipt = readTargetReceipt(context);
  const files = manifestFiles(context, receipt);
  const { registry, contents } = excludeRegistry(context);
  if (!registry.members[context.id])
    throw new Error("target exclude ownership missing");
  const lines = contents.split(/\r?\n/);
  for (const file of files) {
    const path = targetFile(context.root, file.path);
    if (!targetStat(path))
      throw new Error(`target drift: missing ${file.path}`);
    if (
      file.path !== targetManifest &&
      hash(readFileSync(path, "utf8")) !== file.hash
    )
      throw new Error(`target drift: ${file.path}`);
    if (!lines.includes(`/${file.path}`))
      throw new Error(`target exclude missing: ${file.path}`);
    if (runGit(context.root, ["ls-files", "--", file.path], targetGitOptions))
      throw new Error(`target output is tracked: ${file.path}`);
    targetIgnore(context, file.path, true);
  }
  if (!lines.includes("/.dotln/"))
    throw new Error("target scratch exclude missing");
  for (const file of receipt.runtimeFiles) {
    const path = join(context.launchpad, receipt.runtimeSnapshot, file.path);
    if (
      !containedRegularFile(path, context.launchpad) ||
      hash(readFileSync(path, "utf8")) !== file.hash
    )
      throw new Error("target pinned runtime drift");
  }
  // Levels that changed in the launchpad since the emit fail nothing here:
  // the bundle is intact. They are named for the caller to report.
  const levelsBehind = targetLevelsBehind(context, receipt);
  return {
    files: files.length,
    localTerms: { status: "not-applicable" },
    ...(levelsBehind?.length === 0 ? {} : { levelsBehind }),
  };
}
function removeTargetUnlocked(context) {
  // Runtime availability is irrelevant to removal; owned file bytes must still match.
  const receipt = readTargetReceipt(context);
  const files = manifestFiles(context, receipt);
  for (const file of files) {
    const path = targetFile(context.root, file.path);
    if (
      file.path !== targetManifest &&
      hash(readFileSync(path, "utf8")) !== file.hash
    )
      throw new Error(`target drift: ${file.path}`);
    if (runGit(context.root, ["ls-files", "--", file.path], targetGitOptions))
      throw new Error(`target output is tracked: ${file.path}`);
  }
  const nextExclude = updateTargetExclude(context, files, true);
  for (const file of files) unlinkSync(targetFile(context.root, file.path));
  writeTargetExclude(context, nextExclude);
  unlinkSync(context.receiptPath);
  return { files: files.length, localTerms: { status: "not-applicable" } };
}

function targetMutation(target, options, operation) {
  const context = targetContext(target, options);
  mkdirSync(context.registryDir, { recursive: true, mode: 0o700 });
  const lock = join(context.registryDir, `${context.excludeKey}.lock`);
  try {
    mkdirSync(lock, { mode: 0o700 });
  } catch {
    throw new Error("target exclude mutation is active or requires recovery");
  }
  try {
    return operation(context, options);
  } finally {
    rmdirSync(lock);
  }
}
export const emitTargetHarness = (target, options = {}) =>
  targetMutation(target, options, emitTargetUnlocked);
export const removeTargetHarness = (target, options = {}) =>
  targetMutation(target, options, removeTargetUnlocked);
