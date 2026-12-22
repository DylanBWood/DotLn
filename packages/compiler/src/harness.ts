import { PUBLISH_HELPERS } from "./publish-helpers.mjs";
export { PUBLISH_HELPERS, orderPublish } from "./publish-helpers.mjs";
import { COMPILER_PACKAGE_VERSION } from "./artifact-identity.js";
import { operatorControl } from "./operator-control.mjs";
import { codexContinuation } from "./codex-continuation.mjs";
import {
  assertCompiledFeedback,
  compileFeedbackUnits,
  type CompiledFeedback,
  type FeedbackHandler,
} from "./feedback.js";
import { canonicalStringify, fnv1a64, semanticHash } from "./normalize.js";
import type {
  AuthorityEnvelope,
  AuthorityGrant,
  CompiledProgram,
} from "./types.js";
import { repositoryPath, verificationLine } from "./verification.js";

/** Pure output policy; the host supplies its atomic marker operation.
 * Observation failures show the message; they never alter a permission decision.
 */
export function showHarnessAdvisory(
  sessionId: string | undefined,
  event: string,
  cause: string,
  claimMarker: (key: string) => boolean,
): boolean {
  if (event === "PostToolUse" || event === "PostToolUseFailure") return false;
  if (!sessionId) return true;
  try {
    return claimMarker(JSON.stringify([sessionId, cause]));
  } catch {
    return true;
  }
}

/** Says whether a session starts anew; the session hook embeds its source. */
export function startsSession(
  input: { hook_event_name?: unknown; source?: unknown } | null | undefined,
): boolean {
  return (
    input?.hook_event_name === "SessionStart" &&
    ["startup", "resume", "clear"].includes(input.source as string)
  );
}

/** Read only the first content line, allowing blanks, the host's own elements
 * before the operator's text and one opening paste fence. Claude Code hands a
 * pasted message wrapped in a `pasted_content` element, whose opening tag is
 * skipped so the paste's own first line is read, and can write a slash
 * command's output block (`local-command-caveat`, `command-name`,
 * `command-message`, `command-args` and `local-command-stdout`) before the
 * operator's text, each skipped as a whole element. Nothing else about the
 * line changes: a later quoted dispatch never becomes the operator's
 * instruction, and a first content line that opens any other element, or a
 * known element whose closing tag never comes, is reported by that element's
 * name, so a changed host shape is read at the next pass instead of failing
 * silently; text after a closing tag on its own line is read. The function
 * is self-contained so the generated Codex hook embeds it. */
export function harnessPromptLine(prompt: string | undefined): {
  text: string;
  index: number;
  element: string | null;
} {
  const lines = (prompt ?? "").split(/\r?\n/u);
  const blocks = [
    "local-command-caveat",
    "command-name",
    "command-message",
    "command-args",
    "local-command-stdout",
  ];
  const wrappers = ["pasted_content"];
  let index = 0;
  const skipBlanks = () => {
    while (index < lines.length && !lines[index]!.trim()) index++;
  };
  skipBlanks();
  for (;;) {
    const opening = /^\s*<([A-Za-z][\w-]*)(?:\s[^<>]*)?>/u.exec(
      lines[index] ?? "",
    );
    if (!opening) break;
    const name = opening[1]!;
    if (blocks.includes(name)) {
      const closing = `</${name}>`;
      const opened = index;
      while (index < lines.length && !lines[index]!.includes(closing)) index++;
      if (index >= lines.length) {
        index = opened;
        break;
      }
      const line = lines[index]!;
      const after = line.slice(line.indexOf(closing) + closing.length);
      if (after.trim()) {
        lines[index] = after;
        break;
      }
      index++;
    } else if (wrappers.includes(name)) {
      const rest = lines[index]!.slice(opening[0].length);
      if (rest.trim()) {
        lines[index] = rest;
        break;
      }
      index++;
    } else break;
    skipBlanks();
  }
  if (/^\s*```[^`]*$/u.test(lines[index] ?? "")) {
    index++;
    skipBlanks();
  }
  const text = (lines[index] ?? "").trim();
  const element = /^<([A-Za-z][\w-]*)(?:[\s/>]|$)/u.exec(text)?.[1] ?? null;
  return { text, index, element };
}

/**
 * The control-language class of one operator message, read from its form and
 * never its meaning: a recognized prefix on the first content line decides
 * it; otherwise a message that ends in a question mark is a `question`, and
 * any other is `unclassified`. An interrogative opening alone ("Do not ...",
 * "Can you ...") makes no question, and a question may still ask for an
 * action. A line that dispatches a lifecycle phrase is also named by it, as
 * the dispatch reads that line with the same `names`. The generated Codex
 * hook embeds the function beside the two readers it calls.
 */
export function operatorMessageClass(
  prompt: string | undefined,
  names: readonly string[] = [],
): {
  prefix: string | null;
  prefixLine: number | null;
  class: string;
  phrase?: string;
  leadingElement?: string;
} {
  const prefixes: Record<string, string> = {
    "resume:": "direction",
    "planning:": "direction",
    "ideation:": "ideation",
    "analysis:": "question",
    "operator override:": "override",
    "scope expand:": "scope expansion",
    "conversation only:": "other step",
    "quality pass:": "direction",
  };
  const line = harnessPromptLine(prompt);
  const prefix =
    Object.keys(prefixes).find((candidate) =>
      line.text.startsWith(candidate),
    ) ?? null;
  if (prefix) {
    // The dispatch reader alone says where a phrase ends, so a journal names
    // every phrase that a dispatch takes and no other line.
    const phrase =
      /^resume: (?:next|fix|verify|final review|release close)$/u.exec(
        harnessPromptIntent(prompt, names),
      )?.[0];
    return {
      prefix,
      prefixLine: line.index,
      class: prefixes[prefix]!,
      ...(phrase ? { phrase } : {}),
    };
  }
  const unprefixed: {
    prefix: null;
    prefixLine: null;
    class: string;
    leadingElement?: string;
  } = {
    prefix: null,
    prefixLine: null,
    class: /\?\s*$/u.test(prompt ?? "") ? "question" : "unclassified",
  };
  // A first content line that opens an element the reader does not skip is
  // journaled by the element's name, so the next pass can read which block
  // the host wrote before the operator's text.
  if (line.element) unprefixed.leadingElement = line.element;
  return unprefixed;
}

/**
 * The journal's phase for a dispatched session: a repair dispatch is the
 * repair phase, and otherwise each role names its own. Claude's hook and the
 * generated Codex hook both use it, the latter by embedding this
 * self-contained function, so their journal rows name a phase alike.
 */
export function harnessSessionPhase(session: {
  readonly intent?: string | null;
  readonly role?: string | null;
}): string {
  if (session.intent === "resume: fix") return "repair";
  const phases: Record<string, string> = {
    executor: "implementation",
    verifier: "verification",
    reviewer: "finalReview",
  };
  return phases[session.role ?? ""] ?? session.role ?? "unknown";
}

/** The equipped answer rule's reminder when an operator's message arrives
 * with a preceding prompt still open. */
export const OPERATOR_ANSWER_CONTEXT =
  "DotLn: answer everything that reached you together once, in one sentence under 200 characters before your next tool call. Then go on unless asked to stop or wait. Save anything longer for your last message of the turn.";

/** A dispatch may lead following direction after a semicolon or newline.
 * Between the lifecycle phrase and that direction the operator may name the
 * workers the session is to launch: a closing run of words that opens with
 * one of `names`, the instance's workers and models, and holds nothing but
 * such names, a version number after one and a joining "and". The run marks
 * where the phrase ends and selects nothing: which worker a launch takes is
 * the session's judgment over the same words. With no names given, or any
 * other word after the phrase, the line is prose. The function is
 * self-contained, since the generated hooks embed it. */
export function harnessPromptIntent(
  prompt: string | undefined,
  names: readonly string[] = [],
): string {
  const text = harnessPromptLine(prompt).text;
  const phrase =
    /^(?:resume: (?:next|fix|verify|final review|release close|status|times)|planning: refute(?: full)?)(?=$|[ \t;])/u.exec(
      text,
    )?.[0];
  if (phrase === undefined) return text;
  const end = text.indexOf(";", phrase.length);
  const words = text
    .slice(phrase.length, end < 0 ? text.length : end)
    .trim()
    .split(/[ \t]+/u)
    .filter(Boolean)
    .map((word) => word.toLowerCase());
  if (!words.length) return phrase;
  const named = (word: string | undefined) =>
    word !== undefined && names.includes(word);
  return named(words[0]) &&
    words.at(-1) !== "and" &&
    words.every(
      (word) =>
        named(word) || word === "and" || /^[0-9]+(?:\.[0-9]+)*$/u.test(word),
    )
    ? phrase
    : text;
}

/** The names that may close a dispatch line, as the last argument of a prompt
 * reader's call in emitted text; a program with none emits no argument. */
const emittedNames = (names: readonly string[] = []): string =>
  names.length ? `, ${JSON.stringify(names)}` : "";

/** Source for the emitted stale-main recovery hook. Generated hook text is
 * data; the compiler never loads Node built-ins or executes this recovery.
 * It reads the dispatch phrase with the names a line may close with, as the
 * session path does, so that a release-close line that names a worker is
 * recovered too; a program with no names emits the text it always did. */
const releaseCloseRecovery = (
  names: readonly string[],
) => `async function recoverReleaseClose(root, hook, input, event) {
    const harnessPromptLine = (${harnessPromptLine.toString()});
    if (event !== "UserPromptSubmit" ||
        (${harnessPromptIntent.toString()})(input?.prompt${emittedNames(names)}) !== "resume: release close" ||
        process.env.COPILOT_PROJECT_DIR ||
        process.env.COPILOT_AGENT_SESSION_ID)
        return null;
    try {
        const { realpathSync } = await import("node:fs");
        const { join } = await import("node:path");
        const { pathToFileURL } = await import("node:url");
        const { spawnSync } = await import("node:child_process");
        if (!input.session_id)
            throw new Error("recorded session identity missing");
        if (!input.cwd || realpathSync(input.cwd) !== realpathSync(root))
            throw new Error("cwd is not the main checkout root");
        if (process.env.DOTLN_RELEASE_CLOSE_PREPARED_ROOT === root)
            throw new Error("pinned runtime remains unavailable after one preparation");
        const run = (command, args) => spawnSync(command, args, {
            cwd: root,
            encoding: "utf8",
            timeout: 120_000,
            maxBuffer: 4 * 1024 * 1024,
        });
        const worktrees = run("git", ["worktree", "list", "--porcelain"]);
        const main = worktrees.stdout
            ?.split("\\n\\n")
            .find((row) => row.split("\\n").includes("branch refs/heads/main"))
            ?.split("\\n")[0]
            ?.replace(/^worktree /, "");
        if (worktrees.status !== 0 ||
            !main ||
            realpathSync(main) !== realpathSync(root))
            throw new Error("main checkout fact unavailable");
        const observed = run(process.execPath, [
            join(root, "scripts/resume.mjs"),
            "status",
            "--json",
        ]);
        if (observed.status !== 0)
            throw new Error("canonical release-close status unavailable");
        let status;
        try {
            status = JSON.parse(observed.stdout);
        }
        catch {
            throw new Error("canonical release-close status unreadable");
        }
        if (!/^WO-\\d{3}$/.test(status.workOrder ?? "") ||
            !status.legalNextActions?.includes("release-close"))
            throw new Error("canonical release-close is not legal for the selected order");
        const { withWriterReservationLock, writerTeardownBlocker } = await import(pathToFileURL(join(root, "packages/skeleton/src/writer-teardown.mjs"))
            .href);
        const { activeGateRuns } = await import(pathToFileURL(join(root, "packages/skeleton/src/gate-evidence.mjs")).href);
        const { isKitRoot } = await import(pathToFileURL(join(root, "packages/skeleton/src/runtime-inputs.mjs")).href);
        const preparation = isKitRoot(root)
            ? [process.execPath, [join(root, "scripts/lib/release-kit-runtime.mjs"), root]]
            : ["npm", ["run", "build", "--silent"]];
        withWriterReservationLock(root, () => {
            const writer = writerTeardownBlocker(root);
            if (writer)
                throw new Error(writer);
            if (activeGateRuns(root).length)
                throw new Error("active gate; runtime preparation withheld");
            for (const [command, args] of [
                preparation,
                [process.execPath, [join(root, "scripts/harness.mjs"), "emit"]],
            ]) {
                const prepared = run(command, [...args]);
                if (prepared.status !== 0)
                    throw new Error(\`runtime preparation failed at \${command} \${args.join(" ")}: \${String(prepared.stderr ||
                        prepared.stdout ||
                        prepared.error?.message ||
                        "unknown")
                        .trim()
                        .slice(0, 600)}\`);
            }
        });
        const replay = spawnSync(process.execPath, [hook], {
            cwd: root,
            encoding: "utf8",
            input: JSON.stringify(input),
            timeout: 30_000,
            maxBuffer: 4 * 1024 * 1024,
            env: { ...process.env, DOTLN_RELEASE_CLOSE_PREPARED_ROOT: root },
        });
        if (replay.status !== 0 || !replay.stdout?.trim())
            throw new Error("prepared normal dispatch hook unavailable");
        JSON.parse(replay.stdout);
        return { response: replay.stdout };
    }
    catch (error) {
        return {
            advisory: \`Release-close preparation withheld: \${error instanceof Error ? error.message : String(error)}; no fallback dispatch or admission invented.\`,
        };
    }
}`;

export type HarnessEvent =
  "PreToolUse" | "PostToolUse" | "Stop" | "UserPromptSubmit";
export interface HarnessObservation {
  readonly available: boolean;
  readonly evidence: string;
  readonly reason?: string;
}
export interface HarnessProfile {
  readonly kind?: "contributor-v1" | "target-worker-v1";
  readonly profileId: string;
  readonly harness: "claude-code" | "codex-cli" | "copilot-cli";
  readonly observedVersion: string;
  /** The kinds of tool each feedback unit's facts read, by unit: a unit
   * named here is registered for the tools of those kinds and for any name
   * the table below does not hold; a unit not named is registered for every
   * tool. */
  readonly unitToolKinds?: Readonly<Record<string, readonly string[]>>;
  /** Whether this host was observed to read a matcher that leaves names out.
   * Where it was, a narrowed hook's matcher is that exclusion, and a name the
   * tool table does not hold still starts the hook; where it was not, or no
   * observation is given, the matcher lists the names of the kinds the unit
   * judges, the form every host documents. */
  readonly matcherExclusion?: HarnessObservation;
  readonly tools?: Readonly<
    Record<
      string,
      | "read"
      | "write"
      | "shell"
      | "spawn"
      | "retask"
      | "stop"
      | "interaction"
      | "desktop"
    >
  >;
  readonly events: Readonly<Record<HarnessEvent, HarnessObservation>>;
  /** Separately witnessed native compaction hooks; never enables Claude hooks. */
  readonly codexContinuation?: HarnessObservation & {
    readonly observedVersion: string;
  };
  readonly skills: HarnessObservation & {
    readonly root: string;
    readonly format: "agent-skills";
  };
  readonly settings: HarnessObservation & {
    readonly path: string;
    readonly deny: boolean;
    /** Whether the settings file carries the publish helpers' allow rules. */
    readonly allow: boolean;
    /** Where the host's contract for those rules was read. */
    readonly allowEvidence?: string;
  };
  readonly instruction: HarnessObservation & { readonly path: string };
  readonly refusal: "claude-command-json-v1" | "unavailable";
  readonly runtime: {
    readonly skeletonVersion: string;
    readonly boundaryContract: "feedback-v1";
    readonly snapshot?: string;
    /** Emit-time launchpad path; never serialized into a manifest or config. */
    readonly importRoot?: string;
    readonly targetId?: string;
    readonly files?: readonly {
      readonly path: string;
      readonly hash: string;
    }[];
  };
}
/** Harness target authority; deliberately outside the loadout-v1/kernel IR. */
export type OutsideWriteGrant = {
  readonly source: string;
} & (
  | {
      readonly kind:
        | "system-temp"
        | "session-scratch"
        | "host-scratchpad"
        | "main-intake"
        | "target-worktree"
        | "order-worktree";
    }
  | { readonly kind: "operator-root"; readonly root: string }
);
export interface RoleOutsideWriteGrants {
  readonly role: string;
  readonly grants: readonly (OutsideWriteGrant & {
    readonly originId: string;
    readonly authorityGrantId: string;
  })[];
}
export interface HarnessRole {
  readonly facetId: string;
  readonly name: string;
  readonly description: string;
  readonly intents: readonly string[];
  readonly procedure: readonly string[];
  readonly feedbackHandlers: readonly FeedbackHandler[];
  readonly outsideWriteGrants?: readonly OutsideWriteGrant[];
}
export type HarnessFacet =
  | {
      readonly facetId: string;
      readonly kind: "permission-guard";
      readonly matchers: readonly {
        readonly effect: string;
        readonly deny: string;
      }[];
    }
  | {
      readonly facetId: string;
      readonly kind: "prompt-fragment";
      readonly text: string;
    }
  | ({
      readonly facetId: string;
      readonly kind: "role-procedure";
      readonly text: string;
      readonly outsideWriteGrants?: readonly OutsideWriteGrant[];
    } & (
      | { readonly roleName: string; readonly roleNames?: never }
      | { readonly roleNames: readonly string[]; readonly roleName?: never }
    ));

const procedureRoles = (
  facet: Extract<HarnessFacet, { kind: "role-procedure" }>,
): readonly string[] =>
  Array.isArray(facet.roleNames)
    ? facet.roleNames
    : typeof facet.roleName === "string"
      ? [facet.roleName]
      : [];
export interface HarnessWorker {
  readonly name: string;
  /** The host that launches it: a Claude agent type (the default) or a Codex
   * custom agent. */
  readonly host?: "claude" | "codex";
  readonly model: string;
  readonly effort: "low" | "medium" | "high" | "xhigh" | "max";
  readonly description?: string;
  readonly skills?: readonly string[];
  readonly body?: string;
}
/** No operator message is saved verbatim in committed text (the operator's
 * rule of 2026-11-07). Every role and every worker carries this sentence, and
 * the document gate compares the files a branch changes with the ignored
 * captures. */
export const operatorWordsRule =
  "Committed text (a document, record or source file) paraphrases the operator and cites the ignored intake capture by its SHA-256; the operator's words stay in ignored intake. A quotation is written only when the operator asks in the session to save that message, as an `operatorQuote` with `captureSha256` and `requestedIn` (the request's capture), or where the instance elects `features.verbatim-operator-words`.";
/** What a worker never reads or prints: the ignored local lane holds session
 * journals, ledgers and the private terms list, and a commit header carries an
 * author's name and address. Every role and every worker carries both. */
export const workerNoPrintRules =
  "A worker never reads or prints the contents of `docs/control/local/` (journals, ledgers, the terms list, the reviews lane beyond the report it was given) and never prints a commit header or an author line: `git log` takes a format naming only the hash and subject (`--format='%h %s'`), and `git show` takes `--format=` so it prints no header.";
/** The generated Markdown and print-session transport consume one worker
 * contract. `unequippedRules` names the author's shared rules the root's
 * build leaves out: a worker is told the paraphrase rule only where the
 * roles are. */
export function workerSpecification(
  worker: HarnessWorker,
  options: { readonly unequippedRules?: readonly string[] | undefined } = {},
) {
  const paraphrase = options.unequippedRules?.includes("operator-words")
    ? ""
    : ` ${operatorWordsRule} What a worker returns may be filed in a committed record, so it paraphrases the operator too.`;
  return {
    name: worker.name,
    description:
      worker.description ??
      "Performs the assigned DotLn adversarial review, refutation or research with the operator's pinned model and effort.",
    model: worker.model,
    effort: worker.effort,
    skills: worker.skills ?? [],
    prompt:
      worker.body ??
      `Perform only the parent's assigned review, refutation or research. The parent owns repository writes; return findings with evidence and improvements, never edit the subject or spawn descendants unless explicitly assigned. Read only the assigned inputs. ${workerNoPrintRules}${paraphrase} Preserve the Clean Room floor. Report model and effort only from host readback; a configured pin is not effective-session evidence. Probe with single tests under the bounded wrapper, node scripts/harness.mjs bounded -- node --test --test-name-pattern <name> <suite file>; never start a test-runner gate in any form (npm test with or without --only, test-runner.mjs, target-gate.mjs, test:docs): a gate run holds the worktree's live-gate refusal against the parent's writes for its whole duration, and the parent owns the gate. Await a background task you start through the host's completion signal, never through a loop over the process table, and stop what you started before you hand back: your stop is refused once while a task of your own is live.`,
  };
}
/** Separate target input. It never extends or changes the loadout-v1 preimage. */
export interface HarnessProgram {
  readonly contractVersion: "harness-v1";
  readonly loadout: CompiledProgram;
  readonly roles: readonly HarnessRole[];
  readonly facets: readonly HarnessFacet[];
  readonly correctionToken: string | null;
  /** Instance election, supplied by the emitter; the compiler reads no files. */
  readonly desktopControl?: boolean;
  /** The stops this root does not refuse, by id, supplied by the emitter.
   * Every hook's configuration carries the map, and a stop it leaves out
   * refuses. A root that refuses on every stop supplies none. */
  readonly stops?: HarnessStopLevels;
  /** The denied effects whose host deny rules the settings leave out,
   * because the stop that answers for each is lowered: a host rule denies
   * before any hook can answer. */
  readonly liftedDenyEffects?: readonly string[];
  /** The author-layer feedback units and shared rules this build leaves
   * out, by id, supplied by the composer where an instance's overlay names
   * any. The bundle's manifest records them, and the session hook gives no
   * context of a rule the roots do not carry. A build that keeps every rule
   * supplies none. */
  readonly unequipped?: {
    readonly units: readonly string[];
    readonly rules: readonly string[];
  };
  /** Compatibility for programs declaring one default worker. */
  readonly worker?: HarnessWorker;
  readonly workers?: readonly HarnessWorker[];
  /** The names an operator may close a dispatch line with: the instance's
   * workers and models, supplied by the emitter. Every prompt hook reads
   * them to tell where the lifecycle phrase ends. */
  readonly workerNames?: readonly string[];
}

/** The levels below refuse that a root gives its stops, by stop id. */
export type HarnessStopLevels = Readonly<Record<string, "advise" | "off">>;
const loweredStops = (
  program: HarnessProgram,
): { stops?: HarnessStopLevels } =>
  program.stops && Object.keys(program.stops).length
    ? { stops: program.stops }
    : {};
/** A permission facet's deny rules for the effects the envelope denies,
 * without those a lowered stop lifts. */
const hostDenyRules = (
  program: HarnessProgram,
  envelope: AuthorityEnvelope,
  permissions: readonly Extract<HarnessFacet, { kind: "permission-guard" }>[],
): string[] =>
  permissions.flatMap((facet) =>
    facet.matchers
      .filter(
        (matcher) =>
          envelope.deniedEffects.includes(matcher.effect) &&
          !program.liftedDenyEffects?.includes(matcher.effect),
      )
      .map((matcher) => matcher.deny),
  );

/** Host tool namespaces that act in the operator's desktop or signed-in browser.
 * The hook and host settings share this inventory; unrelated MCP tools keep
 * their existing classification. */
export const desktopControlToolPrefixes = [
  "mcp__computer-use__",
  "mcp__remote-devices__computer_",
  "enable__mcp__remote-devices__computer",
  "mcp__claude-in-chrome__",
  "mcp__Claude_Browser__",
  "mcp__remote-devices__Claude_Browser__",
  "enable__mcp__claude-in-chrome",
  "enable__mcp__remote-devices__Claude_Browser",
] as const;
export const desktopControlSkills = [
  "anthropic-skills:computer-use",
  "anthropic-skills:chrome-browser",
  "anthropic-skills:built-in-browser",
  "claude-in-chrome",
] as const;
/** Each listed skill under every name the host documents for it: a skill
 * synced from claude.ai as `anthropic-skills:<name>` also answers to its short
 * `<name>` and to the `<name>:<name>` plugin form Claude Desktop delivers it
 * as. The hook classifies all of them; the host's parameter rule below covers
 * any alias or display name besides. */
export function desktopControlSkillNames(skill: string): readonly string[] {
  const synced = /^anthropic-skills:(.+)$/u.exec(skill)?.[1];
  return synced ? [skill, synced, `${synced}:${synced}`] : [skill];
}
export const desktopControlDenyRules = [
  ...desktopControlToolPrefixes.map((prefix) => `${prefix}*`),
  // The exact and argument forms name the skill as written; the parameter
  // form denies it whichever of its names Claude calls it by.
  ...desktopControlSkills.flatMap((skill) => [
    `Skill(${skill})`,
    `Skill(${skill} *)`,
    `Skill(skill:${skill})`,
  ]),
];
export interface HarnessOrigin {
  readonly ids: readonly string[];
  readonly loadoutId: string;
  readonly semanticHash: string;
}
export interface HarnessFile {
  readonly path: string;
  readonly contents: string;
  readonly origin: HarnessOrigin;
  readonly rung: number;
}
export interface HarnessResidue {
  readonly originId: string;
  readonly reason: string;
  readonly missingCapabilities: readonly string[];
  readonly text?: string;
}
export interface HarnessBundle {
  readonly contractVersion: "harness-v1";
  readonly files: readonly HarnessFile[];
  readonly manifest: {
    readonly contractVersion: "harness-v1";
    readonly compilerPackageVersion: string;
    readonly feedbackPolicyHash: string;
    /** What the build leaves out of the author's layer, where it leaves
     * anything out: the units are those `feedbackPolicyHash` was compiled
     * without. */
    readonly unequipped?: NonNullable<HarnessProgram["unequipped"]>;
    readonly grants: readonly AuthorityGrant[];
    readonly outsideWriteGrants?: readonly RoleOutsideWriteGrants[];
    readonly authorityGrantRegistryHash: string | null;
    readonly profile: HarnessProfile;
    readonly loadout: {
      readonly id: string;
      readonly semanticHash: string;
      readonly targetHash: string;
    };
    readonly files: readonly {
      readonly path: string;
      readonly hash: string;
      readonly origin: HarnessOrigin;
      readonly rung: number;
    }[];
    readonly origin: HarnessOrigin;
  };
  readonly residue: {
    readonly items: readonly HarnessResidue[];
    readonly bytes: number;
    readonly fragment: string;
  };
}
const ensure: (ok: unknown, reason: string) => asserts ok = (ok, reason) => {
  if (!ok) throw new Error(`harness contract: ${reason}`);
};

export function assertOutsideWriteGrants(
  value: unknown,
): asserts value is readonly OutsideWriteGrant[] {
  ensure(Array.isArray(value), "outside-write grants must be an array");
  for (const grant of value) {
    ensure(
      grant &&
        typeof grant === "object" &&
        typeof grant.source === "string" &&
        verificationLine(grant.source) &&
        [
          "system-temp",
          "session-scratch",
          "host-scratchpad",
          "main-intake",
          "order-worktree",
          "operator-root",
          "target-worktree",
        ].includes(grant.kind) &&
        (grant.kind === "operator-root"
          ? typeof grant.root === "string" &&
            /^\//.test(grant.root) &&
            !/[\u0000-\u001f\u007f]/.test(grant.root)
          : !Object.hasOwn(grant, "root")),
      "outside-write grant needs a closed kind, source and operator absolute root",
    );
  }
}

/** Exact effects keep the existing envelope's GRANTS projection authoritative. */
export const outsideWriteEffect = (grant: OutsideWriteGrant): string =>
  `outside.write:${grant.kind}${grant.kind === "operator-root" ? `:${encodeURIComponent(grant.root).replaceAll("*", "%2A")}` : ""}`;

// A role with no grant has nothing further to explain.
function outsideWriteLine(
  role: string,
  grants: readonly { readonly kind: string; readonly root?: string }[],
): string {
  const names = grants
    .map((grant) =>
      grant.kind === "operator-root"
        ? `${grant.kind} ${grant.root}`
        : grant.kind,
    )
    .join(", ");
  return names
    ? `Outside-write grants for ${role}: ${names}; system-temp is os.tmpdir(); host-scratchpad is only the scratchpad Claude Code prints for this session; use the DotLn scratch path printed at role dispatch (Codex: node scripts/harness.mjs scratch). Native scratch and /tmp need a separate grant when outside system-temp. Sources are in the manifest. Literal /dev/null redirects discard output; other device mutations need grants.`
    : `Outside-write grants for ${role}: none.`;
}

function outsideWriteGrantsFor(
  program: HarnessProgram,
): RoleOutsideWriteGrants[] {
  return program.roles.map((role) => ({
    role: role.name,
    grants: [
      ...(role.outsideWriteGrants ?? []).map((grant) => ({
        ...grant,
        originId: role.facetId,
      })),
      ...program.facets.flatMap((facet) =>
        facet.kind === "role-procedure" &&
        procedureRoles(facet).includes(role.name)
          ? (facet.outsideWriteGrants ?? []).map((grant) => ({
              ...grant,
              originId: facet.facetId,
            }))
          : [],
      ),
    ].map((grant) => {
      const effect = outsideWriteEffect(grant);
      const authority = program.loadout.grants?.find((candidate) =>
        candidate.effects.includes(effect),
      );
      const envelope = program.loadout.authorityEnvelope;
      ensure(
        authority &&
          program.loadout.trace.authorityGrants?.registryHash &&
          program.loadout.trace.authorityGrants.applied.some(
            (entry) =>
              canonicalStringify(entry) === canonicalStringify(authority),
          ) &&
          envelope.allowedEffects.includes(effect) &&
          !envelope.deniedEffects.some(
            (denied) =>
              denied === effect ||
              (denied.endsWith("*") && effect.startsWith(denied.slice(0, -1))),
          ),
        "outside-write root requires an admitted provenance-bearing grant in the effective envelope",
      );
      return { ...grant, authorityGrantId: authority.grantId };
    }),
  }));
}
/** The matcher every tool matches. */
export const EVERY_TOOL = ".*";
/** The rest of a name, whatever characters it holds. */
const ANY_REST = "[\\s\\S]*";
/** The matcher of a unit's hook. A unit that states no kinds is registered
 * for every tool, and so is one whose kinds cover every name of the table.
 *
 * With `exclusion`, for a host observed to read one, a unit that states its
 * kinds is registered for every name but those the profile's table maps to
 * another kind, as one anchored pattern: a name the table does not hold
 * still starts the hook and is judged as before, and a table name that ends
 * in `*` leaves out every name with that prefix. The anchors are what make
 * the exclusion hold on a host that reads a pattern as a search, and "any
 * character" is written `[\s\S]`, which a line break in a name does not
 * stop as it stops a dot.
 *
 * Without it the matcher lists the names the table maps to the unit's kinds,
 * joined by `|`: the form the hosts document, which needs no lookahead and
 * so compiles wherever a pattern does. A name the table does not hold then
 * starts no narrowed hook. Each name is written as it is, which a host that
 * compares names and a host that reads a pattern both take, so a listed name
 * holds only letters, digits, `_`, `.` and `-`; a dot read as a pattern
 * admits more names and loses none. */
export function unitMatcher(
  tools: HarnessProfile["tools"],
  kinds: readonly string[] | undefined,
  exclusion = false,
): string {
  if (!kinds) return EVERY_TOOL;
  const entries = Object.entries(tools ?? {});
  const others = entries.filter(([, kind]) => !kinds.includes(kind));
  if (!others.length) return EVERY_TOOL;
  if (!exclusion) {
    const listed = entries
      .filter(([, kind]) => kinds.includes(kind))
      .map(([name]) => {
        ensure(/^[A-Za-z0-9_.-]+\*?$/u.test(name), "listed tool name");
        return name.endsWith("*") ? `${name.slice(0, -1)}.*` : name;
      })
      .sort();
    // An empty matcher is no list: a host reads it as every tool or as none.
    ensure(listed.length > 0, "unit tool kinds");
    return listed.join("|");
  }
  const literal = (name: string) => name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const left = others
    .map(([name]) =>
      name.endsWith("*")
        ? `${literal(name.slice(0, -1))}${ANY_REST}`
        : literal(name),
    )
    .sort();
  return `^(?!(?:${left.join("|")})$)${ANY_REST}$`;
}
/** The kinds a profile states for a unit: the declaration's own member, never
 * one every object inherits. */
const unitKinds = (
  profile: HarnessProfile,
  unitId: string,
): readonly string[] | undefined =>
  profile.unitToolKinds && Object.hasOwn(profile.unitToolKinds, unitId)
    ? profile.unitToolKinds[unitId]
    : undefined;
/** An event's hook paths as the groups a settings file holds: one group for
 * each matcher, in the order the matchers first appear, each with its hooks
 * in the order they were registered. */
function matcherGroups<T>(
  paths: readonly string[],
  matchers: ReadonlyMap<string, string>,
  entry: (path: string) => T,
): { matcher: string; hooks: T[] }[] {
  const groups = new Map<string, T[]>();
  for (const path of paths) {
    const matcher = matchers.get(path) ?? EVERY_TOOL;
    groups.set(matcher, [...(groups.get(matcher) ?? []), entry(path)]);
  }
  return [...groups].map(([matcher, hooks]) => ({ matcher, hooks }));
}
const id = (value: string) => /^[a-z][a-z0-9.-]{0,99}$/.test(value);
const hash = (text: string) => `fnv1a64:${fnv1a64(text)}`;
const json = (value: unknown) => JSON.stringify(value, null, 2) + "\n";
const events: readonly HarnessEvent[] = [
  "PreToolUse",
  "PostToolUse",
  "Stop",
  "UserPromptSubmit",
];
const hookFor: Partial<Record<FeedbackHandler, HarnessEvent>> = {
  attribution: "PreToolUse",
  "writer-isolation": "PreToolUse",
  "suppression-diff": "PostToolUse",
  "application-evidence": "Stop",
  "complete-scope": "Stop",
  "output-review": "Stop",
  "semantic-correction": "UserPromptSubmit",
};
export const HARNESS_START = "<!-- dotln-harness:start -->";
export const HARNESS_END = "<!-- dotln-harness:end -->";

export function assertHarnessProfile(profile: HarnessProfile): void {
  ensure(profile && id(profile.profileId), "profile identity");
  ensure(
    profile.unitToolKinds === undefined ||
      (profile.unitToolKinds !== null &&
        typeof profile.unitToolKinds === "object" &&
        !Array.isArray(profile.unitToolKinds) &&
        Object.entries(profile.unitToolKinds).every(
          ([unit, kinds]) =>
            id(unit) &&
            Array.isArray(kinds) &&
            kinds.length > 0 &&
            // A kind no tool of the table has would register the unit's hook
            // for none of the table's tools.
            kinds.every(
              (kind) =>
                typeof kind === "string" &&
                kind.length > 0 &&
                (profile.tools === undefined ||
                  Object.values(profile.tools).includes(kind as never)),
            ),
        )),
    "unit tool kinds",
  );
  ensure(
    ["claude-code", "codex-cli", "copilot-cli"].includes(profile.harness) &&
      verificationLine(profile.observedVersion),
    "observed harness version",
  );
  for (const capability of [
    ...events.map((event) => profile.events[event]),
    profile.skills,
    profile.settings,
    profile.instruction,
    ...(profile.codexContinuation ? [profile.codexContinuation] : []),
    ...(profile.matcherExclusion ? [profile.matcherExclusion] : []),
  ]) {
    ensure(
      capability &&
        typeof capability.available === "boolean" &&
        verificationLine(capability.evidence),
      "capability observation",
    );
    ensure(
      repositoryPath(capability.evidence.split("#")[0]) &&
        !capability.evidence.startsWith("docs/intake/"),
      "public observation reference",
    );
    ensure(
      capability.available || verificationLine(capability.reason ?? ""),
      "unavailable capability must explain why",
    );
  }
  ensure(
    profile.skills.format === "agent-skills",
    "declared Agent Skills format",
  );
  ensure(
    repositoryPath(profile.skills.root) &&
      repositoryPath(profile.settings.path) &&
      repositoryPath(profile.instruction.path),
    "contained profile paths",
  );
  ensure(
    profile.skills.root ===
      (profile.harness === "claude-code" ? ".claude/skills" : ".agents/skills"),
    "observed skills root",
  );
  ensure(
    profile.settings.path === ".claude/settings.json" &&
      profile.instruction.path ===
        (profile.kind === "target-worker-v1"
          ? "CLAUDE.local.md"
          : profile.harness === "claude-code"
            ? "CLAUDE.md"
            : "AGENTS.md"),
    "project-only profile surfaces",
  );
  ensure(
    !profile.settings.allow ||
      (["claude-code", "copilot-cli"].includes(profile.harness) &&
        profile.kind !== "target-worker-v1" &&
        verificationLine(profile.settings.allowEvidence ?? "")),
    "allow entries need a host contract read at allowEvidence, and only the contributor profiles that share Claude's settings file carry them",
  );
  if (profile.codexContinuation)
    ensure(
      profile.harness === "codex-cli" &&
        profile.kind !== "target-worker-v1" &&
        verificationLine(profile.codexContinuation.observedVersion),
      "Codex contributor continuation observation",
    );
  ensure(
    profile.kind === undefined ||
      ["contributor-v1", "target-worker-v1"].includes(profile.kind),
    "profile kind",
  );
  ensure(
    profile.runtime.importRoot === undefined ||
      (profile.kind === "target-worker-v1" &&
        profile.runtime.importRoot.startsWith("/") &&
        !profile.runtime.importRoot.includes("\\") &&
        !profile.runtime.importRoot
          .split("/")
          .some((part) => part === ".." || part === ".") &&
        !/[\u0000-\u001f\u007f]/.test(profile.runtime.importRoot)),
    "absolute target import root",
  );
  if (profile.kind === "target-worker-v1") {
    ensure(
      profile.harness !== "copilot-cli",
      "Copilot is operator-launched only",
    );
    ensure(
      Boolean(profile.runtime.importRoot && profile.runtime.snapshot) &&
        /^[a-f0-9]{64}$/.test(profile.runtime.targetId ?? ""),
      "target runtime binding",
    );
    // Its guards are PreToolUse hooks. The one other hook it may hold is
    // the prompt hook that records the operator's recovery controls for
    // those guards, where the host was observed to fire the prompt event.
    ensure(
      !profile.skills.available &&
        !profile.events.PostToolUse.available &&
        !profile.events.Stop.available &&
        (!profile.events.UserPromptSubmit.available ||
          profile.harness === "claude-code"),
      "target profile guards on PreToolUse only and has no skills",
    );
  }
  ensure(
    !events.some((event) => profile.events[event].available) ||
      (["claude-code", "copilot-cli"].includes(profile.harness) &&
        profile.refusal === "claude-command-json-v1" &&
        profile.settings.available),
    "observed refusal protocol required",
  );
  ensure(
    profile.runtime.boundaryContract === "feedback-v1" &&
      /^\d+\.\d+\.\d+$/.test(profile.runtime.skeletonVersion),
    "pinned runtime",
  );
  ensure(
    profile.runtime.snapshot === undefined ||
      /^\.runtime\/harness\/[a-f0-9]{16}$/.test(profile.runtime.snapshot),
    "contained immutable runtime snapshot",
  );
  ensure(
    (profile.runtime.files ?? []).every(
      (file) =>
        /^packages\/(?:compiler|skeleton)\/dist\/src\/[a-z-]+\.(?:js|mjs)$/.test(
          file.path,
        ) && /^fnv1a64:[a-f0-9]{16}$/.test(file.hash),
    ),
    "runtime artifact bindings",
  );
  if (events.some((event) => profile.events[event].available))
    ensure(
      [
        "packages/compiler/dist/src/feedback.js",
        "packages/skeleton/dist/src/feedback-boundary.js",
        "packages/skeleton/dist/src/feedback-source-comments.js",
        "packages/skeleton/dist/src/harness-host.js",
        "packages/skeleton/dist/src/reactor.js",
      ].every((path) =>
        profile.runtime.files?.some((file) => file.path === path),
      ),
      "observed hooks require all pinned runtime artifacts",
    );
}

/** Pure, deterministic target lowering. Hook predicates stay in feedbackBoundary. */
export function lowerToHarness(
  program: HarnessProgram,
  feedback: CompiledFeedback,
  envelope: AuthorityEnvelope,
  profile: HarnessProfile,
): HarnessBundle {
  assertHarnessProfile(profile);
  assertCompiledFeedback(feedback);
  // Copilot loads the AGENTS.md symlink; shared hooks observe its canonical file.
  const instructionFile =
    profile.harness === "copilot-cli" ? "CLAUDE.md" : profile.instruction.path;
  ensure(program.contractVersion === "harness-v1", "target version");
  ensure(
    canonicalStringify(envelope) ===
      canonicalStringify(program.loadout.authorityEnvelope),
    "envelope must be the compiled build envelope",
  );
  ensure(
    program.correctionToken === null ||
      /^[a-z][a-z-]*:$/.test(program.correctionToken),
    "exact correction token",
  );
  const ids = [
    ...program.roles.map((role) => role.facetId),
    ...program.facets.map((facet) => facet.facetId),
    ...feedback.units.map((unit) => unit.unitId),
  ];
  ensure(
    ids.every(id) && new Set(ids).size === ids.length,
    "unique safe origin identifiers",
  );
  const seenIntents = new Set<string>();
  for (const facet of program.facets) {
    ensure(
      ["permission-guard", "prompt-fragment", "role-procedure"].includes(
        facet.kind,
      ),
      "supported facet adapter",
    );
    if (facet.kind === "permission-guard")
      ensure(
        // The envelope hook still applies when no static Bash denial remains.
        facet.matchers.every(
          (matcher) =>
            envelope.deniedEffects.includes(matcher.effect) &&
            /^Bash\([a-zA-Z0-9 ._/*:-]+\)$/.test(matcher.deny),
        ),
        "deny matchers must name a denied build effect and the observed Bash shape",
      );
    if (facet.kind === "role-procedure") {
      assertOutsideWriteGrants(facet.outsideWriteGrants ?? []);
      const targets = procedureRoles(facet);
      const component = program.loadout.componentManifest.find(
        (entry) => entry.componentId === facet.facetId,
      );
      ensure(
        component?.componentKind === "support-facet" &&
          component.mechanismTypes.length === 1 &&
          component.mechanismTypes[0] === "prompt-fragment" &&
          verificationLine(facet.text) &&
          program.loadout.promptFragments.includes(facet.text) &&
          Object.hasOwn(facet, "roleName") !==
            Object.hasOwn(facet, "roleNames") &&
          targets.length > 0 &&
          new Set(targets).size === targets.length &&
          targets.every((name) =>
            program.roles.some(
              (role) =>
                role.name === name && role.procedure.includes(facet.text),
            ),
          ),
        "role procedure must carry an equipped prompt support's compiled fragment",
      );
    }
  }
  for (const role of program.roles) {
    assertOutsideWriteGrants(role.outsideWriteGrants ?? []);
    ensure(
      id(role.name) &&
        verificationLine(role.description) &&
        role.procedure.length > 0 &&
        role.intents.length > 0,
      "role contract",
    );
    if (profile.skills.available)
      ensure(
        /^dotln-[a-z0-9]+(?:-[a-z0-9]+)*$/.test(`dotln-${role.name}`) &&
          `dotln-${role.name}`.length <= 64 &&
          role.description.trim().length > 0 &&
          [...role.description].length <= 1024,
        "native Agent Skills frontmatter",
      );
    for (const intent of role.intents) {
      ensure(
        verificationLine(intent) && !seenIntents.has(intent),
        "unique exact intent binding",
      );
      seenIntents.add(intent);
    }
    ensure(role.procedure.every(verificationLine), "role procedure lines");
  }
  const semantic = semanticHash(program.loadout);
  const origin = (names: readonly string[]): HarnessOrigin => ({
    ids: [...new Set(names)].sort(),
    loadoutId: program.loadout.loadoutId,
    semanticHash: semantic,
  });
  const targetHash = hash(canonicalStringify(program));
  const outsideWriteGrants = outsideWriteGrantsFor(program);
  if (profile.kind === "target-worker-v1")
    return lowerTargetWorker(
      program,
      feedback,
      envelope,
      profile,
      semantic,
      targetHash,
      outsideWriteGrants,
    );
  const files: HarnessFile[] = [];
  const residue: HarnessResidue[] = [];
  for (const component of program.loadout.componentManifest) {
    if (
      !program.facets.some((facet) => facet.facetId === component.componentId)
    )
      residue.push({
        originId: component.componentId,
        reason: "The compiled component has no declared harness facet adapter.",
        missingCapabilities: component.mechanismTypes.map(
          (mechanism) => `lowering.${mechanism}`,
        ),
      });
  }
  const hookPaths = new Map<
    | HarnessEvent
    | "SessionStart"
    | "PermissionDenied"
    | "PostToolUseFailure"
    | "SubagentStop",
    string[]
  >();
  // A hook registered for fewer than every tool, by its path.
  const hookMatchers = new Map<string, string>();
  const hookRoot = ".claude/hooks";
  const emit = (
    path: string,
    contents: string,
    names: readonly string[],
    rung: number,
  ) => {
    ensure(
      repositoryPath(path) && !files.some((file) => file.path === path),
      "unique contained output path",
    );
    files.push({ path, contents, origin: origin(names), rung });
  };
  const hook = (
    name: string,
    event:
      HarnessEvent | "PermissionDenied" | "PostToolUseFailure" | "SubagentStop",
    config: unknown,
    names: readonly string[],
    rung: number,
    matcher?: string,
  ) => {
    const path = `${hookRoot}/${name}.mjs`;
    if (matcher) hookMatchers.set(path, matcher);
    const origins = [
      ...names,
      ...outsideWriteGrants.flatMap((row) =>
        row.grants.map((grant) => grant.originId),
      ),
    ];
    const header = `// Origin: ${canonicalStringify(origin(origins))}\n`;
    // The same session file handles startup diagnostics and prompt dispatch.
    const eventExpression =
      name === "session"
        ? `(input?.hook_event_name === "SessionStart" ? "SessionStart" : "UserPromptSubmit")`
        : JSON.stringify(event);
    const { kind = "", unequippedRules = [] } = config as {
      kind?: string;
      unequippedRules?: readonly string[];
    };
    const journalsCalls = ["observe", "finish"].includes(kind);
    // Both paths without the runtime write in the hook's own project. The
    // caller's working directory can be inside a different repository.
    const fallbackImports = `const fs = await import("node:fs");
const { join } = await import("node:path");
const { createHash } = await import("node:crypto");
const { fileURLToPath } = await import("node:url");
const root = fileURLToPath(new URL("../../", import.meta.url));`;
    const appendFallbackRow = (
      fields: string,
    ) => `  const directory = join(root, "docs/control/local/harness");
  const key = createHash("sha256").update(String(input?.session_id ?? "unknown")).digest("hex");
  const path = join(directory, key + ".jsonl");
  fs.mkdirSync(directory, { recursive: true, mode: 0o700 });
  if (!fs.existsSync(path) || fs.lstatSync(path).isFile())
    fs.appendFileSync(path, JSON.stringify({ recordedAt: new Date().toISOString(), event: ${eventExpression}, ${fields} }) + "\\n", { mode: 0o600 });`;
    // Recovery already has its answer. If the runtime cannot record the
    // boundary, keep the reset without issuing or consuming an advisory.
    const newSession =
      name === "session" ? `(${startsSession.toString()})(input)` : "";
    const controlledFallback = newSession
      ? ` if (${newSession}) {
try {
${fallbackImports}
${appendFallbackRow("turnReset: true")}
} catch {}
} `
      : "";
    const controlledStep =
      name === "session"
        ? `host.recordControlledSession(root, input${emittedNames(program.workerNames)});`
        : journalsCalls
          ? `control = host.controlledHookAnswer(control, root, input, { kind: ${JSON.stringify(kind)}, compilerPackageVersion: ${JSON.stringify(COMPILER_PACKAGE_VERSION)}, runtime: pinnedRuntime, unequippedRules: ${JSON.stringify(unequippedRules)} });`
          : "";
    const controlledHook = controlledStep
      ? `try { const host = await import("../../${profile.runtime.snapshot ? `${profile.runtime.snapshot}/` : ""}packages/skeleton/dist/src/harness-host.js"); const root = (await import("node:url")).fileURLToPath(new URL("../../", import.meta.url)); ${controlledStep} } catch {${controlledFallback}} `
      : "";
    const turnReset = newSession
      ? `...(${newSession} ? { turnReset: true } : {}), `
      : "";
    // The presence heartbeat has no hook of its own: the file of a hook that
    // already runs for one of its four events records it, after the hook has
    // answered on every path (operator control, the runtime, the unavailable
    // adapter), so a heartbeat that fails or is slow changes no answer.
    // Without a resident's store named it loads nothing.
    const heartbeatEvent =
      name === "session"
        ? ` && ${eventExpression} === "UserPromptSubmit"`
        : journalsCalls && ["PreToolUse", "PostToolUse", "Stop"].includes(event)
          ? ""
          : null;
    const heartbeat =
      heartbeatEvent === null
        ? ""
        : `if (process.env.DOTLN_RESIDENT_STORE${heartbeatEvent}) {
try {
await new Promise((resolve) => process.stdout.write("", resolve));
const { recordHarnessHeartbeat } = await import("../../${profile.runtime.snapshot ? `${profile.runtime.snapshot}/` : ""}packages/skeleton/dist/src/presence-heartbeat.js");
await recordHarnessHeartbeat(${eventExpression}, input);
} catch { process.stderr.write("DotLn advisory: presence heartbeat unavailable\\n"); }
}
`;
    const fallback = `const recovered = await (${releaseCloseRecovery(program.workerNames ?? [])})((await import("node:url")).fileURLToPath(new URL("../../", import.meta.url)), (await import("node:url")).fileURLToPath(import.meta.url), input, ${eventExpression});
if (recovered?.response) { process.stdout.write(recovered.response); } else {
${fallbackImports}
const { snapshot, files = [] } = pinnedRuntime;
let cause = snapshot && !fs.existsSync(join(root, snapshot)) ? "snapshot-missing" : "runtime-unavailable";
try {
  const hash = ${fnv1a64.toString()};
  for (const file of files) {
    if (fs.existsSync(join(root, file.path)) && "fnv1a64:" + hash(fs.readFileSync(join(root, file.path), "utf8")) !== file.hash) {
      cause = "pins-differ";
      break;
    }
    if (snapshot) {
      const saved = join(root, snapshot, file.path);
      if (!fs.existsSync(saved)) cause = "snapshot-missing";
      else if ("fnv1a64:" + hash(fs.readFileSync(saved, "utf8")) !== file.hash) {
        cause = "pins-differ";
        break;
      }
    }
  }
} catch {}
const advisory = "DotLn advisory: " + cause + ": built adapter unavailable; run node scripts/bootstrap.mjs to prepare this worktree; host permissions decide." + (recovered?.advisory ? " " + recovered.advisory : "");
const response = (${showHarnessAdvisory.toString()})(input?.session_id, ${eventExpression}, cause, (key) => {
  const directory = join(root, "docs/control/local/harness");
  fs.mkdirSync(directory, { recursive: true, mode: 0o700 });
  const marker = join(directory, createHash("sha256").update(key).digest("hex") + ".advisory");
  try { fs.writeFileSync(marker, JSON.stringify({ sessionKey: createHash("sha256").update(String(input?.session_id)).digest("hex") }) + "\\n", { flag: "wx", mode: 0o600 }); }
  catch (error) {
    if (error?.code === "EEXIST") return !fs.lstatSync(marker).isFile();
    throw error;
  }
  return true;
}) ? { systemMessage: advisory } : {};
try {
${appendFallbackRow(`${turnReset}advisory, delegated: true`)}
} catch {}
process.stdout.write(JSON.stringify(response)); }`;

    emit(
      path,
      `${header}const pinnedRuntime = ${JSON.stringify(profile.runtime)};\nlet input, control;\ntry {\nconst { text } = await import("node:stream/consumers");\nconst rawInput = await text(process.stdin);\ntry { input = JSON.parse(rawInput); } catch {}\nconst event = ${eventExpression};\nconst recoveryInput = input !== null && typeof input === "object" && !Array.isArray(input) && (input.prompt === undefined || typeof input.prompt === "string") && (typeof input.session_id === "string" || (event === "UserPromptSubmit" && /^(analysis|operator override):(?:\\s|$)/i.test((input.prompt ?? "").trim())));\ncontrol = recoveryInput ? await (${operatorControl.toString()})({ ...input, session_id: typeof input.session_id === "string" ? input.session_id : undefined }, event) : null;\nif (control && !control.overrideExit) { ${controlledHook}process.stdout.write(JSON.stringify(control)); } else {\nconst { feedbackBoundary } = await import("../../${profile.runtime.snapshot ? `${profile.runtime.snapshot}/` : ""}packages/skeleton/dist/src/feedback-boundary.js");\nconst { runHarnessHook } = await import("../../${profile.runtime.snapshot ? `${profile.runtime.snapshot}/` : ""}packages/skeleton/dist/src/harness-host.js");\nawait runHarnessHook(${json({ compilerPackageVersion: COMPILER_PACKAGE_VERSION, runtime: profile.runtime, event, tools: profile.tools, envelope, grants: program.loadout.grants ?? [], outsideWriteGrants, ...loweredStops(program), ...(config as object) }).trim()}, feedbackBoundary, input, rawInput, control);\n}\n} catch { if (control?.overrideExit) { const { overrideExit, ...exited } = control; const advisory = "DotLn advisory: the pinned runtime is unavailable, so OperatorOverrideRecorded was not appended. " + overrideExit.advisory; process.stdout.write(JSON.stringify({ systemMessage: exited.systemMessage + " " + advisory, hookSpecificOutput: { hookEventName: "UserPromptSubmit", additionalContext: advisory } })); } else { ${fallback} } }\n${heartbeat}`,
      origins,
      rung,
    );
    hookPaths.set(event, [...(hookPaths.get(event) ?? []), path]);
  };
  for (const unit of feedback.units) {
    if (unit.mechanism.kind === "prose") continue;
    const event = hookFor[unit.trigger];
    // The finalizer carries every Stop unit. Do not install unused per-unit
    // files that would still be hashed, pinned and counted as live hooks.
    if (event === "Stop" && profile.events.Stop.available) continue;
    if (
      event &&
      profile.events[event].available &&
      (unit.trigger !== "semantic-correction" ||
        program.correctionToken !== null)
    ) {
      hook(
        unit.unitId,
        event,
        {
          kind: "feedback",
          policy: compileFeedbackUnits([unit]),
          correctionToken: program.correctionToken,
          ...(unit.trigger === "semantic-correction" ? { envelope } : {}),
        },
        [unit.unitId],
        event === "Stop"
          ? 6
          : event === "PostToolUse"
            ? 1
            : event === "UserPromptSubmit"
              ? 3
              : 2,
        // A unit's hook starts for the tools it judges.
        event === "PreToolUse" || event === "PostToolUse"
          ? unitMatcher(
              profile.tools,
              unitKinds(profile, unit.unitId),
              profile.matcherExclusion?.available === true,
            )
          : undefined,
      );
      if (unit.trigger === "attribution") {
        emit(
          `${hookRoot}/commit-msg.mjs`,
          `// Origin: ${canonicalStringify(origin([unit.unitId]))}\nconst { runCommitMessageHook } = await import("../../${profile.runtime.snapshot ? `${profile.runtime.snapshot}/` : ""}packages/skeleton/dist/src/harness-host.js");\nconst { feedbackBoundary } = await import("../../${profile.runtime.snapshot ? `${profile.runtime.snapshot}/` : ""}packages/skeleton/dist/src/feedback-boundary.js");\nawait runCommitMessageHook(${json({ compilerPackageVersion: COMPILER_PACKAGE_VERSION, runtime: profile.runtime, ...loweredStops(program), policy: compileFeedbackUnits([unit]) }).trim()}, feedbackBoundary);\n`,
          [unit.unitId],
          1,
        );
      }
    } else if (event) {
      const missing =
        unit.trigger === "semantic-correction" &&
        program.correctionToken === null
          ? "operator.correction-token.confirmed"
          : `hooks.${event}`;
      residue.push({
        originId: unit.unitId,
        reason:
          missing === "operator.correction-token.confirmed"
            ? "Exact operator token is unconfirmed; typed correction procedure is carried by the role skill."
            : `${profile.events[event].reason}; the role skill carries the remaining duty.`,
        missingCapabilities: [missing],
      });
    }
    if (
      !event &&
      program.roles.some((role) => role.feedbackHandlers.includes(unit.trigger))
    ) {
      residue.push({
        originId: unit.unitId,
        reason:
          "The harness exposes no admitted semantic judgment facts; the role skill carries procedure, and the equipped feedback host retains the hard boundary.",
        missingCapabilities: [`facts.${unit.trigger}`],
      });
    } else if (
      !program.roles.some((role) =>
        role.feedbackHandlers.includes(unit.trigger),
      ) &&
      !event
    ) {
      residue.push({
        originId: unit.unitId,
        reason: "No role facet carries this unit.",
        missingCapabilities: ["role.feedback-handler"],
        text: unit.proseEquivalent,
      });
    }
  }
  const permissions = program.facets.filter(
    (facet): facet is Extract<HarnessFacet, { kind: "permission-guard" }> =>
      facet.kind === "permission-guard",
  );
  if (permissions.length) {
    if (profile.events.PreToolUse.available)
      hook(
        "permissions",
        "PreToolUse",
        { kind: "permission", envelope, facets: permissions },
        permissions.map((facet) => facet.facetId),
        2,
      );
    else
      for (const facet of permissions)
        residue.push({
          originId: facet.facetId,
          reason:
            "Pre-effect envelope checks unavailable in this harness; host permission settings decide.",
          missingCapabilities: ["hooks.PreToolUse", "settings.permissions"],
        });
  }
  // Copilot reuses Claude's settings verbatim. Registration claims no observed
  // Copilot event; the handler records only events the host actually emits.
  if (profile.events.PreToolUse.available)
    hook(
      "permission-denied",
      "PermissionDenied",
      { kind: "denial" },
      permissions.map((facet) => facet.facetId),
      1,
    );
  // The host reports a spawned agent's end only here, and a lifecycle worker's
  // writer reservation has no other release.
  if (profile.events.PreToolUse.available)
    hook(
      "agent-finished",
      "SubagentStop",
      { kind: "agent-finished" },
      permissions.map((facet) => facet.facetId),
      1,
    );
  if (profile.events.PreToolUse.available)
    hook(
      "write-observer",
      "PreToolUse",
      { kind: "observe" },
      // Named for the unit whose receipts it records, where the build
      // equips that unit; for the roles otherwise, whose journal rows it
      // writes whatever the units are.
      feedback.units.some((unit) => unit.trigger === "output-review")
        ? feedback.units
            .filter((unit) => unit.trigger === "output-review")
            .map((unit) => unit.unitId)
        : program.roles.map((role) => role.facetId),
      1,
    );
  // Both tool outcomes and the prompt hook can carry the answer reminder.
  const answerRules = program.unequipped?.rules.length
    ? { unequippedRules: program.unequipped.rules }
    : {};
  if (profile.events.PostToolUse.available)
    hook(
      "read-observer",
      "PostToolUse",
      {
        kind: "observe",
        ...answerRules,
        roles: program.roles.map(({ facetId, name, intents }) => ({
          facetId,
          name,
          intents,
        })),
        instructionFile,
      },
      [
        ...program.roles.map((role) => role.facetId),
        ...feedback.units
          .filter((unit) =>
            ["output-review", "application-evidence"].includes(unit.trigger),
          )
          .map((unit) => unit.unitId),
      ],
      1,
    );
  // The host's failed-command event answers a failed Bash call at the call
  // itself. Copilot CLI 1.0.89 loaded this shared file with the event named
  // and fired the other hooks (docs/discovery/copilot-cli-2026-10-08.md); the
  // handler records only what the host actually sends.
  if (profile.events.PostToolUse.available)
    hook(
      "failure-observer",
      "PostToolUseFailure",
      { kind: "observe", ...answerRules },
      program.roles.map((role) => role.facetId),
      1,
    );
  if (profile.events.UserPromptSubmit.available)
    hook(
      "session",
      "UserPromptSubmit",
      {
        kind: "session",
        roles: program.roles.map(({ facetId, name, intents }) => ({
          facetId,
          name,
          intents,
        })),
        instructionFile,
        // The names that may close a dispatch line, where the program has
        // any; a program without them emits the bytes it always did.
        ...(program.workerNames?.length
          ? { workerNames: program.workerNames }
          : {}),
        ...answerRules,
      },
      program.roles.map((role) => role.facetId),
      1,
    );
  if (profile.events.UserPromptSubmit.available)
    hookPaths.set("SessionStart", [`${hookRoot}/session.mjs`]);
  if (profile.events.Stop.available)
    hook(
      "finish",
      "Stop",
      { kind: "finish", policy: feedback },
      [
        ...program.roles.map((role) => role.facetId),
        ...feedback.units.map((unit) => unit.unitId),
      ],
      6,
    );
  // No presence hook is emitted: the files of the two observers, the session
  // hook and the finish hook record the heartbeat (see `hook` above).
  const workers = program.workers ?? (program.worker ? [program.worker] : []);
  ensure(
    (program.workerNames ?? []).every(
      (name) =>
        typeof name === "string" && /^[a-z][a-z0-9-]{0,39}$/u.test(name),
    ),
    "worker names",
  );
  ensure(
    new Set(workers.map((worker) => worker.name)).size === workers.length,
    "unique worker names",
  );
  for (const worker of workers) {
    ensure(/^[a-z][a-z0-9-]*$/.test(worker.name), "worker name");
    ensure(
      worker.host === undefined || ["claude", "codex"].includes(worker.host),
      "worker host",
    );
    ensure(/^[a-z][a-z0-9.-]*$/.test(worker.model), "worker model");
    ensure(
      ["low", "medium", "high", "xhigh", "max"].includes(worker.effort),
      "worker effort",
    );
    ensure(
      worker.description === undefined || verificationLine(worker.description),
      "worker description",
    );
    ensure(
      worker.body === undefined || verificationLine(worker.body),
      "worker body",
    );
    ensure(
      (worker.skills ?? []).every((skill) =>
        program.roles.some((role) => skill === `dotln-${role.name}`),
      ),
      "worker skills name generated roles",
    );
  }
  const workerOrigin = program.roles.map((role) => role.facetId);
  // Each host reads its own definition format: a Claude agent type is
  // Markdown with front matter, and a Codex custom agent is a TOML file whose
  // model and effort take precedence over the spawn call's.
  for (const worker of profile.harness === "claude-code"
    ? workers.filter((worker) => (worker.host ?? "claude") === "claude")
    : []) {
    const specification = workerSpecification(worker, {
      unequippedRules: program.unequipped?.rules,
    });
    emit(
      `.claude/agents/${worker.name}.md`,
      [
        "---",
        `name: ${worker.name}`,
        `description: ${specification.description}`,
        `model: ${worker.model}`,
        `effort: ${worker.effort}`,
        ...(worker.skills?.length
          ? [`skills: ${JSON.stringify(worker.skills)}`]
          : []),
        "---",
        "",
        `<!-- Origin: ${canonicalStringify(origin(workerOrigin))} -->`,
        "",
        specification.prompt,
        "",
      ].join("\n"),
      workerOrigin,
      7,
    );
  }
  for (const worker of profile.harness === "codex-cli"
    ? workers.filter((worker) => worker.host === "codex")
    : []) {
    const specification = workerSpecification(worker, {
      unequippedRules: program.unequipped?.rules,
    });
    // JSON string syntax is valid TOML basic-string syntax for every value
    // these fields carry, so no instruction text can end its string early.
    emit(
      `.codex/agents/${worker.name}.toml`,
      [
        `# Origin: ${canonicalStringify(origin(workerOrigin))}`,
        `name = ${JSON.stringify(worker.name)}`,
        `description = ${JSON.stringify(specification.description)}`,
        `model = ${JSON.stringify(worker.model)}`,
        `model_reasoning_effort = ${JSON.stringify(worker.effort)}`,
        `developer_instructions = ${JSON.stringify(specification.prompt)}`,
        "",
      ].join("\n"),
      workerOrigin,
      7,
    );
  }
  for (const role of program.roles) {
    const supportIds = program.facets.flatMap((facet) =>
      facet.kind === "role-procedure" &&
      procedureRoles(facet).includes(role.name)
        ? [facet.facetId]
        : [],
    );
    // Both harnesses receive the same duties. Hooks are a host capability,
    // not a reason to hide a rule or its commands from either role.
    const units = feedback.units.filter((unit) =>
      role.feedbackHandlers.includes(unit.trigger),
    );
    const name = `dotln-${role.name}`;
    if (!profile.skills.available) {
      residue.push({
        originId: role.facetId,
        reason: profile.skills.reason!,
        missingCapabilities: ["skills.project-root"],
        text: role.procedure.join(" "),
      });
      continue;
    }
    const body = [
      "---",
      `name: ${name}`,
      `description: ${JSON.stringify(role.description)}`,
      "---",
      "",
      `<!-- Origin: ${canonicalStringify(origin([role.facetId, ...supportIds, ...units.map((unit) => unit.unitId)]))} -->`,
      "",
      ...role.procedure.flatMap((line) =>
        line === "Rules:" ? ["", line, ""] : [line],
      ),
      "",
      outsideWriteLine(
        role.name,
        outsideWriteGrants.find((row) => row.role === role.name)!.grants,
      ),
      "",
      "",
      ...units.map((unit) => `${unit.unitId}: ${unit.desiredBehavior}`),
      "",
    ].join("\n");
    emit(
      `${profile.skills.root}/${name}/SKILL.md`,
      body,
      [role.facetId, ...supportIds, ...units.map((unit) => unit.unitId)],
      7,
    );
  }
  for (const facet of program.facets)
    if (facet.kind === "prompt-fragment") {
      ensure(verificationLine(facet.text), "one-line residue");
      ensure(
        !program.roles.some((role) =>
          role.procedure.some(
            (line) =>
              line === facet.text ||
              line.includes(facet.text) ||
              facet.text.includes(line),
          ),
        ),
        "residue duplicates role procedure",
      );
      residue.push({
        originId: facet.facetId,
        reason: "No lower declared mechanism carries this fragment.",
        missingCapabilities: ["facet.lower-mechanism"],
        text: facet.text,
      });
    }
  if (profile.settings.available) {
    const deny = hostDenyRules(program, envelope, permissions);
    if (program.desktopControl !== true) deny.push(...desktopControlDenyRules);
    const settings = {
      $schema: "https://json.schemastore.org/claude-code-settings.json",
      autoMemoryEnabled: false,
      ...(feedback.units.some((unit) => unit.trigger === "attribution")
        ? { attribution: { commit: "", pr: "", sessionUrl: false } }
        : {}),
      permissions: {
        ...(profile.settings.allow
          ? { allow: [...PUBLISH_HELPER_ALLOW_RULES] }
          : {}),
        deny: [...new Set(deny)].sort(),
      },
      hooks: Object.fromEntries(
        [...hookPaths].map(([event, paths]) => {
          const entry = (path: string) => ({
            type: "command",
            command: `node \"$CLAUDE_PROJECT_DIR/${path}\"`,
            // Stale-main recovery has four 120 s child bounds and one
            // 30 s replay. Leave room for guards and normal dispatch.
            timeout:
              event === "UserPromptSubmit" &&
              path === ".claude/hooks/session.mjs"
                ? 600
                : 15,
          });
          // A tool event's hooks stand in one group for each matcher; any
          // other event's stand in one group, as before.
          return [
            event,
            event.includes("Tool") || event === "PermissionDenied"
              ? matcherGroups(paths, hookMatchers, entry)
              : [{ hooks: paths.map(entry) }],
          ];
        }),
      ),
    };
    emit(profile.settings.path, json(settings), ids, 2);
  }
  if (profile.codexContinuation?.available) {
    const path = ".codex/hooks/continuation.mjs";
    const names = program.roles.map((role) => role.facetId);
    emit(
      path,
      `// Origin: ${canonicalStringify(origin(names))}\n` +
        `const { text } = await import("node:stream/consumers");\n` +
        `try {\nconst source = await text(process.stdin);\n` +
        `if (Buffer.byteLength(source) > 1048576) throw new Error("oversized hook input");\n` +
        `const harnessPromptLine = (${harnessPromptLine.toString()});\n` +
        `const harnessPromptIntent = (${harnessPromptIntent.toString()});\n` +
        `const output = await (${codexContinuation.toString()})(JSON.parse(source), ${operatorControl.toString()}, (prompt) => (${operatorMessageClass.toString()})(prompt${emittedNames(program.workerNames)}), undefined, ${harnessSessionPhase.toString()});\n` +
        `process.stdout.write(JSON.stringify(output));\n` +
        `} catch { process.stdout.write(JSON.stringify({systemMessage:"DotLn Codex continuation input unavailable; native stopping remains available."})); }\n`,
      names,
      1,
    );
    emit(
      ".codex/config.toml",
      "# DotLn project layer. Continuation hooks are in hooks.json; review them with /hooks.\n",
      names,
      1,
    );
    emit(
      ".codex/hooks.json",
      json({
        description:
          "DotLn: restore an owned unfinished task after compaction; one premature-stop continuation per compacted turn.",
        hooks: Object.fromEntries(
          ["PostCompact", "SessionStart", "Stop", "UserPromptSubmit"].map(
            (event) => [
              event,
              [
                {
                  ...(event === "SessionStart" ? { matcher: "^compact$" } : {}),
                  hooks: [
                    {
                      type: "command",
                      command: `node \"$(git rev-parse --show-toplevel)/${path}\"`,
                      timeout: 30,
                    },
                  ],
                },
              ],
            ],
          ),
        ),
      }),
      names,
      1,
    );
  }
  const lines = residue.map(
    (item) =>
      `${item.originId}: ${item.text ?? `unavailable ${item.missingCapabilities.join(", ")}.`}`,
  );
  const residueText = lines.join("\n");
  const bytes = new TextEncoder().encode(residueText).length;
  const fragment = `${HARNESS_START}\n<!-- Origin: ${canonicalStringify(origin(residue.map((item) => item.originId)))} -->\nResidue: ${bytes} UTF-8 bytes.\n${residueText}${lines.length ? "\n" : ""}${HARNESS_END}\n`;
  emit(
    profile.instruction.path,
    fragment,
    residue.map((item) => item.originId),
    8,
  );
  files.sort((a, b) => (a.path < b.path ? -1 : 1));
  const manifest = {
    contractVersion: "harness-v1" as const,
    compilerPackageVersion: COMPILER_PACKAGE_VERSION,
    feedbackPolicyHash: feedback.policyHash,
    ...(program.unequipped ? { unequipped: program.unequipped } : {}),
    grants: program.loadout.grants ?? [],
    outsideWriteGrants,
    authorityGrantRegistryHash:
      program.loadout.trace.authorityGrants?.registryHash ?? null,
    profile: JSON.parse(canonicalStringify(profile)) as HarnessProfile,
    loadout: {
      id: program.loadout.loadoutId,
      semanticHash: semantic,
      targetHash,
    },
    files: files.map(({ path, contents, origin, rung }) => ({
      path,
      hash: hash(contents),
      origin,
      rung,
    })),
    origin: origin(ids),
  };
  return {
    contractVersion: "harness-v1",
    files,
    manifest,
    residue: { items: residue, bytes, fragment },
  };
}

export function verifyHarnessBundle(bundle: HarnessBundle): boolean {
  return (
    bundle.files.length === bundle.manifest.files.length &&
    bundle.files.every((file, index) => {
      const entry = bundle.manifest.files[index];
      return (
        entry?.path === file.path &&
        entry.hash === hash(file.contents) &&
        canonicalStringify(entry.origin) === canonicalStringify(file.origin) &&
        entry.rung === file.rung
      );
    })
  );
}

/** The launchpad's own publish helpers by their node spelling: the update
 * and planning publishes and both the order and target branches. Claude
 * Code's auto-mode page says a narrow Bash allow rule is resolved before its
 * classifier and a wildcarded interpreter is suspended; that a rule naming one
 * script after node counts as narrow is an inference, never probed live. No
 * rule names `git push` or `gh`, because one for either would admit every push
 * or gh call unjudged. Copilot's shared settings file carries the same bytes,
 * and a release that changes them says a new session reads the emitted
 * settings. */
export const PUBLISH_HELPER_ALLOW_RULES = [
  `Bash(${PUBLISH_HELPERS.update} *)`,
  `Bash(${PUBLISH_HELPERS.planning} *)`,
  `Bash(${PUBLISH_HELPERS.order} *)`,
] as const;

/** Each enforced class owns one row, so the count and provenance follow it.
 * `stop` is the row's id in the table of stops, where its class and the level
 * a root gives it are kept. */
export const HARNESS_REFUSALS = [
  {
    id: "writer",
    stop: "writer-reservation",
    source: "WO-135",
    clause: "reserves one writer per worktree on any branch, including main",
  },
  {
    id: "gate",
    stop: "live-gate",
    source: "WO-135",
    clause:
      "refuses writes to gate inputs or the success record during a live gate, admitting only the active order's own evidence, verification and final-review directories at the default document roots during a product gate",
  },
  {
    id: "planning",
    stop: "planning-branch",
    source: "WO-135",
    clause:
      "on planning/ branches refuses repository writes outside docs/ and root Markdown",
  },
  {
    id: "subagents",
    stop: "worker-cap",
    source: "WO-139",
    clause:
      "refuses observable subagent admissions beyond docs/control/budgets.json subagentCap (default 20; null disables) or the cap the operator's accept-overrun records for the dispatch",
  },
  {
    id: "outside-write",
    stop: "outside-write",
    source: "WO-144",
    clause:
      "refuses known outside-project write destinations without a containing root granted by the active role or equipped support",
  },
  {
    id: "dispatch-bound",
    stop: "dispatch-bound",
    source: "WO-234",
    clause:
      "refuses a complete gate, bounded probe or worker launch past the dispatch bound, naming how the operator continues it: by saying so, recorded with accept-overrun, or, in a phase of an order, by sending its lifecycle phrase again",
  },
  {
    id: "desktop-control",
    stop: "desktop-control",
    source: "WO-251",
    clause:
      "refuses desktop control and the operator's own browser sessions unless dotln.config.json elects features.desktop-control; an election still requires the operator's explicit request in the session, and browser verification uses the Playwright MCP in a browser the session launches or the project's browser tests",
  },
  // Every role root carries this sentence, and the router's root sits at its
  // byte ceiling, so the row names the refusal and the role text and product
  // 07 carry its forms: a gate a dotln-worker or dotln-worker-fable agent
  // starts, refused naming the bounded single-test probe.
  {
    id: "worker-gate",
    stop: "worker-gate",
    source: "WO-250",
    clause: "refuses a review worker's test-runner gate",
  },
  {
    id: "gh-repository",
    stop: "gh-repository",
    source: "WO-246",
    clause:
      "refuses a gh pr or gh issue command naming no repository in a clone whose origin and upstream differ and whose gh default is unset",
  },
] as const;
const HARNESS_BOUNDARIES = `DotLn has ${HARNESS_REFUSALS.length} refusals (${[...new Set(HARNESS_REFUSALS.map((row) => row.source))].join(", ")}): it ${HARNESS_REFUSALS.map((row) => row.clause).join("; ")}. Each is a stop of the table npm run features -- list prints, answered at the level its root sets in the stops section of dotln.config.json (refuse, advise or off): core refuses on each, and an exported instance advises on those that guard the kit's own records, a host property or a bound; desktop control alone keeps its own election and has no level there. Product tasks fail on observed reads of the admitted record paths; document and mixed review gates retain the full refusal. Literal redirects are judged on any program; expansions such as $PWD and a program's own effects remain unobserved under host permissions; grant failures admit with one advisory and preserve the other refusals, except an unresolvable order-worktree root, which withholds that grant alone. Descendants count at their first attributable tool call; unresolved direct/child overlap is a reported minimum, and unobserved agents remain unknown. Inspect the writer with node scripts/harness.mjs writer --show; stop this session's gate with node scripts/harness.mjs evidence --stop. A stop's level is its owner's to change, and a session changes one only when its owner asks for it in that session; operator override: is the operator's last resort and no stop's route. Claude hooks enforce these ${HARNESS_REFUSALS.length} refusals at observed boundaries; under Codex a lifecycle dispatch reserves the writer and refuses a foreign holder, the gate, bounded wrapper and lifecycle enforce dispatch bounds in process; the other duties and grants are role text because Codex tool calls are unhooked. Copilot reuses the Claude registration: scripted denials hold with allow-all; missing tool-call and child identity leave subagent accounting advisory; WO-146 evidence records interactive qualification. Other tool and completion judgments are advisory and host permissions decide. The separate Codex compaction adapter restores an owned unfinished task with the operator's messages since its dispatch and permits one continuation after premature stopping; it never dispatches a role, and it moves only this session's own reservation: a turn that stops releases it and the next prompt of an outstanding dispatch reserves it again.`;

const WRITER_UNIT = "concurrent-work-requires-worktrees";
/** What the block adds where a root's build leaves that unit out. */
const WRITER_UNIT_LEFT_OUT = `This root's build leaves out the unit ${WRITER_UNIT}: no hook here reserves a writer, and that stop reads off (npm run features -- list).`;
/** The shared instruction symlink carries every profile's residue on one line
 * per profile. Rule ids that share a reason are named together before it, so
 * a reason several rules share is printed once; the manifest keeps each item. */
export function mergeHarnessFragments(
  bundles: readonly HarnessBundle[],
): string {
  ensure(bundles.length > 0, "profile manifest required");
  // The block's account of the refusals follows the build: where it leaves
  // out the writer reservation's unit, no hook reserves a writer here.
  const writerLeftOut = bundles.some((bundle) =>
    bundle.manifest.unequipped?.units.includes(WRITER_UNIT),
  );
  const profiles = new Map<string, Map<string, string[]>>();
  for (const bundle of bundles) {
    const profileId = bundle.manifest.profile.profileId;
    const reasons = profiles.get(profileId) ?? new Map<string, string[]>();
    profiles.set(profileId, reasons);
    for (const item of bundle.residue.items) {
      const reason = item.text ?? item.reason;
      const ids = reasons.get(reason) ?? [];
      if (!ids.includes(item.originId)) ids.push(item.originId);
      reasons.set(reason, ids);
    }
  }
  const lines = [...profiles]
    .filter(([, reasons]) => reasons.size > 0)
    .map(
      ([profileId, reasons]) =>
        `${profileId}: ${[...reasons]
          .map(([reason, ids]) => `${ids.join(", ")}: ${reason}`)
          .join(" ")}`,
    );
  return `${HARNESS_START}\nRead[executor]: \`@skills/dotln-executor/SKILL.md\` — next, fix, status, times.\nRead[verifier]: \`@skills/dotln-verifier/SKILL.md\` — verify.\nRead[reviewer]: \`@skills/dotln-reviewer/SKILL.md\` — final review.\nRead[release-close]: \`@skills/dotln-release-close/SKILL.md\` — release close.\nRead[planner]: \`@skills/dotln-planner/SKILL.md\` — planning or ideation.\nCapabilities and residue: .claude/harness-manifest.json; planning: refute[ full] selects dotln-refuter; drive: WO-NNN selects dotln-router.\n${HARNESS_BOUNDARIES}${writerLeftOut ? ` ${WRITER_UNIT_LEFT_OUT}` : ""}\n${lines.join("\n")}${lines.length ? "\n" : ""}${HARNESS_END}\n`;
}

/** Reduced worker projection. Contributor generation above remains independent. */
function lowerTargetWorker(
  program: HarnessProgram,
  feedback: CompiledFeedback,
  envelope: AuthorityEnvelope,
  profile: HarnessProfile,
  semantic: string,
  targetHash: string,
  outsideWriteGrants: readonly RoleOutsideWriteGrants[],
): HarnessBundle {
  const { importRoot, ...runtime } = profile.runtime;
  const publicProfile = { ...profile, runtime };
  const units = feedback.units.filter(
    (unit) =>
      ["writer-isolation", "attribution"].includes(unit.trigger) &&
      unit.mechanism.kind !== "prose",
  );
  const permissions = program.facets.filter(
    (facet): facet is Extract<HarnessFacet, { kind: "permission-guard" }> =>
      facet.kind === "permission-guard",
  );
  // The permission guard is the bundle. The writer and attribution guards
  // are the two units a target worktree carries, each where the build
  // equips it: a unit an owner leaves out of the launchpad's bundle is not
  // met in a sibling repository either.
  ensure(permissions.length > 0, "target guards required");
  const writerGuard = units.some((unit) => unit.trigger === "writer-isolation");
  const attributionGuard = units.some((unit) => unit.trigger === "attribution");
  const guardNames = [
    "permission",
    ...(writerGuard ? ["writer"] : []),
    ...(attributionGuard ? ["attribution"] : []),
  ];
  const guards =
    guardNames.length === 1
      ? "a PreToolUse permission guard, which answers a stop at the level the launchpad gives it; analysis: and operator override: reach it"
      : `PreToolUse ${guardNames.slice(0, -1).join(", ")} and ${guardNames.at(-1)} guards, each answering a stop at the level the launchpad gives it; analysis: and operator override: reach them`;
  const names = [
    ...permissions.map((facet) => facet.facetId),
    ...units.map((unit) => unit.unitId),
  ].sort();
  const origin: HarnessOrigin = {
    ids: names,
    loadoutId: program.loadout.loadoutId,
    semanticHash: semantic,
  };
  const files: HarnessFile[] = [];
  const emit = (path: string, contents: string, rung: number) =>
    files.push({ path, contents, origin, rung });
  const importURL = (file: string) =>
    "file://" +
    `${importRoot!.replace(/\/$/, "")}/${runtime.snapshot}/${file}`
      .split("/")
      .map(encodeURIComponent)
      .join("/");
  const hooks: string[] = [];
  // A hook registered for fewer than every tool, by its path.
  const matchers = new Map<string, string>();
  if (profile.events.PreToolUse.available) {
    // No presence hook: the permission hook carries the heartbeat here.
    const configs = [
      { name: "permissions", kind: "permission", envelope, outsideWriteGrants },
      ...units.map((unit) => ({
        name: unit.unitId,
        kind: "feedback",
        policy: compileFeedbackUnits([unit]),
      })),
    ];
    // A unit's hook starts for the tools it judges, here as in the launchpad.
    for (const unit of units)
      matchers.set(
        `.claude/hooks/${unit.unitId}.mjs`,
        unitMatcher(
          profile.tools,
          unitKinds(profile, unit.unitId),
          profile.matcherExclusion?.available === true,
        ),
      );
    // A guard that cannot load the launchpad's runtime judges nothing. It
    // answers at the level of its own stop, which the emit knows: a denial
    // of every call, or the call allowed with word that nothing here is
    // being judged and the command that restores the guard.
    const runtimeLevel = program.stops?.["target-runtime"] ?? "refuse";
    const restore =
      "node scripts/harness.mjs emit --target <this worktree>, run from its launchpad, installs the guard again";
    // Written as source, so the hook file reads as the answer it gives.
    const unreachable =
      runtimeLevel === "refuse"
        ? `{ hookSpecificOutput: { hookEventName: "PreToolUse", permissionDecision: "deny", permissionDecisionReason: ${JSON.stringify(`DOTLN_TARGET_RUNTIME_REFUSED: pinned launchpad runtime unavailable; ${restore}. This is stop target-runtime; its level is the launchpad owner's to set: "stops": { "target-runtime": "advise" } in the launchpad's dotln.config.json, then that emit.`)} } }`
        : runtimeLevel === "advise"
          ? `{ systemMessage: ${JSON.stringify(`DotLn advisory: this worktree's guard cannot reach its launchpad's runtime, so nothing here is being judged; ${restore}. Stop target-runtime advises in this root; host permissions decide.`)} }`
          : "{}";
    for (const { name, ...guard } of configs) {
      const path = `.claude/hooks/${name}.mjs`;
      hooks.push(path);
      const config = {
        compilerPackageVersion: COMPILER_PACKAGE_VERSION,
        runtime,
        event: "PreToolUse",
        tools: profile.tools,
        ...loweredStops(program),
        ...guard,
      };
      // The recovery controls are read ahead of every runtime import, as in
      // the launchpad's hooks: while analysis: or operator override: is on
      // for the session, the guard says so and judges nothing.
      emit(
        path,
        `// Origin: ${canonicalStringify(origin)}
let input, control = null;
const { text } = await import("node:stream/consumers");
const rawInput = await text(process.stdin);
try { input = JSON.parse(rawInput); } catch {}
try {
if (input !== null && typeof input === "object" && !Array.isArray(input) && typeof input.session_id === "string")
control = await (${operatorControl.toString()})({ session_id: input.session_id }, "PreToolUse");
} catch {}
if (control) { process.stdout.write(JSON.stringify(control)); } else {
try {
const { feedbackBoundary } = await import(new URL(${JSON.stringify(importURL("packages/skeleton/dist/src/feedback-boundary.js"))}));
const { runTargetHarnessHook } = await import(new URL(${JSON.stringify(importURL("packages/skeleton/dist/src/harness-host.js"))}));
await runTargetHarnessHook(${json(config).trim()}, feedbackBoundary, rawInput);
} catch {
process.stdout.write(JSON.stringify(${unreachable}));
}
}
`,
        2,
      );
    }
  }
  // The prompt hook that records the operator's analysis: and operator
  // override: for the session, so that the guards above can read them. It
  // imports nothing of the runtime and dispatches nothing.
  const controlHook = profile.events.UserPromptSubmit.available
    ? ".claude/hooks/operator-control.mjs"
    : null;
  if (controlHook)
    emit(
      controlHook,
      `// Origin: ${canonicalStringify(origin)}
let output = {};
try {
const { text } = await import("node:stream/consumers");
const input = JSON.parse(await text(process.stdin));
if (input !== null && typeof input === "object" && !Array.isArray(input) && (input.prompt === undefined || typeof input.prompt === "string") && (typeof input.session_id === "string" || /^(analysis|operator override):(?:\\s|$)/i.test((input.prompt ?? "").trim()))) {
const control = await (${operatorControl.toString()})({ ...input, session_id: typeof input.session_id === "string" ? input.session_id : undefined }, "UserPromptSubmit");
if (control) {
const { overrideExit, ...shown } = control;
output = overrideExit ? { systemMessage: shown.systemMessage + " " + overrideExit.advisory, hookSpecificOutput: { hookEventName: "UserPromptSubmit", additionalContext: overrideExit.advisory } } : shown;
}
}
} catch {}
process.stdout.write(JSON.stringify(output));
`,
      2,
    );
  if (profile.settings.available)
    emit(
      profile.settings.path,
      json({
        autoMemoryEnabled: false,
        // The host's own attribution is turned off where the attribution
        // unit is equipped, as in the launchpad's settings.
        ...(attributionGuard
          ? { attribution: { commit: "", pr: "", sessionUrl: false } }
          : {}),
        permissions: {
          deny: [
            ...new Set(hostDenyRules(program, envelope, permissions)),
          ].sort(),
        },
        hooks: {
          PreToolUse: matcherGroups(hooks, matchers, (path) => ({
            type: "command",
            command: `node "$CLAUDE_PROJECT_DIR/${path}"`,
            timeout: 15,
          })),
          ...(controlHook
            ? {
                UserPromptSubmit: [
                  {
                    hooks: [
                      {
                        type: "command",
                        command: `node "$CLAUDE_PROJECT_DIR/${controlHook}"`,
                        timeout: 15,
                      },
                    ],
                  },
                ],
              }
            : {}),
        },
      }),
      2,
    );
  const instruction = `${HARNESS_START}
Target worker: perform only the assigned work in this Git worktree.${writerGuard ? " Keep one writer per worktree." : ""} Never commit generated local harness files or expose credentials, private identifiers or employer material. Never guess: check evidence before claims and identify unknowns.${attributionGuard ? " Do not add AI attribution to commits or pull requests." : ""}
Allowed effects: ${envelope.allowedEffects.join(", ")}.
Denied effects: ${envelope.deniedEffects.join(", ")}.
Applied explicit grants: ${(program.loadout.grants ?? []).length}; provenance remains in the launchpad receipt.
Claude Code uses ${guards}. Codex has no observed hook event; its launch profile and host diff checks supply governance. Read this local block explicitly when the harness does not load it automatically. Preserve the local bundle and its exclude entries.
${HARNESS_END}
`;
  emit(profile.instruction.path, instruction, 8);
  files.sort((a, b) => a.path.localeCompare(b.path, "en"));
  return {
    contractVersion: "harness-v1",
    files,
    manifest: {
      contractVersion: "harness-v1",
      compilerPackageVersion: COMPILER_PACKAGE_VERSION,
      feedbackPolicyHash: feedback.policyHash,
      ...(program.unequipped ? { unequipped: program.unequipped } : {}),
      grants: program.loadout.grants ?? [],
      outsideWriteGrants,
      authorityGrantRegistryHash:
        program.loadout.trace.authorityGrants?.registryHash ?? null,
      profile: publicProfile,
      loadout: {
        id: program.loadout.loadoutId,
        semanticHash: semantic,
        targetHash,
      },
      files: files.map(({ path, contents, origin, rung }) => ({
        path,
        hash: hash(contents),
        origin,
        rung,
      })),
      origin,
    },
    residue: { items: [], bytes: 0, fragment: instruction },
  };
}
