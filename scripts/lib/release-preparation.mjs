import { markdownComments } from "./markdown-links.mjs";
import { docRelative, loadConfig, validReleaseDisplayName } from "./config.mjs";
import { isKitRoot } from "../../packages/skeleton/src/runtime-inputs.mjs";
import {
  lstatSync,
  mkdirSync,
  readFileSync,
  realpathSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { dirname, join, sep } from "node:path";
import { runGit, runGitPathList } from "./git.mjs";
import { json } from "./helpers.mjs";
import { containedRegularFile, workOrderAuthorityPath } from "./paths.mjs";
import {
  compareVersions,
  semver,
  strictVersionsIn,
} from "./release-records.mjs";
import { readWorkOrder } from "./work-order-document.mjs";

// The heading an order carries until its target is assigned.
export const activationPlaceholder = "(version assigned at activation)";

// The only line the README release block holds: the version claim this
// command writes and the release surfaces compare with tag truth.
export const releaseClaimLine = (version, displayName = "DotLn") =>
  `This source prepares ${displayName} \`${version}\`.`;

const dispatches = {
  active: "next",
  "ready-to-verify": "verify",
  verifying: "verify",
  "needs-fix": "fix",
  repairing: "fix",
  verified: "final review",
  "final-review": "final review",
};

// Git reports the record unmerged, or an authored resolution kept a marker
// line: an opening, closing or diff3 base marker alone is a conflict too. A
// lone ======= line is a setext heading underline, never a marker here.
// `worktree integrate`'s decision stub applies the same test.
export const decisionsConflicted = (root, path, text) =>
  runGitPathList(root, [
    "diff",
    "--name-only",
    "--diff-filter=U",
    "-z",
    "--",
    path,
  ]).length > 0 ||
  (text !== undefined && /^(?:<{7}|>{7}|\|{7})(?: |$)/m.test(text));

// Once the integration's decision stub is written, or a saved release outcome
// waits for that stub, a hand-run `prepare --integration` would retime the
// order and record it nowhere; only `worktree integrate` passes the flag in
// the states it admits. Returns the reason to refuse, or null.
export function integrationPreparationRefusal(root, workOrderId, receipt) {
  if (typeof receipt?.checkpointRef !== "string" || !receipt.checkpointRef)
    return "its pending integration names no checkpoint";
  let stubbed = false;
  try {
    stubbed = markdownComments(
      readFileSync(
        join(
          root,
          docRelative(root, "evidence", `${workOrderId}/decisions.md`),
        ),
        "utf8",
      ),
    ).some(({ text }) => text === `integration ${receipt.checkpointRef}`);
  } catch {
    // An absent or unreadable record holds no stub; the plan judges the path.
  }
  if (stubbed) return "the integration decision stub is already written";
  if (typeof receipt.release === "string" && receipt.release.trim())
    return "a saved release outcome waits for its integration decision stub";
  return null;
}

// A dangling symlink is present too: nothing is written through one.
const present = (path) => {
  try {
    lstatSync(path);
    return true;
  } catch {
    return false;
  }
};

function appendDecision(before, workOrderId, title, row) {
  const used = [
    ...before.matchAll(new RegExp(`${workOrderId}-D(\\d{3})`, "g")),
  ].map((match) => Number(match[1]));
  const id = `${workOrderId}-D${String(Math.max(0, ...used) + 1).padStart(3, "0")}`;
  return {
    id,
    text: `${before.trimEnd()}\n\n## ${id} — ${title}\n\n\`\`\`json\n${json({ id, ...row })}\`\`\`\n`,
  };
}

// All inputs are checked before any edit. No lifecycle or publication writes.
// A missing target is assigned and a collision retimed in the heading and the
// README version claim only; the order's decisions record says why (WO-086).
// Under `integration`, `worktree integrate` records a collision in its own
// integration decision, so none is appended here.
export function planReleasePreparation(
  root,
  state,
  latest,
  date,
  {
    integration = false,
    observation = "ancestral local release tags, excluding annotated starter refresh tags",
    repairClaim = false,
  } = {},
) {
  if (
    realpathSync(runGit(root, ["rev-parse", "--show-toplevel"])) !==
    realpathSync(root)
  )
    throw new Error("release prepare requires the Git root");
  if (
    !/^WO-\d{3}$/.test(state.workOrderId ?? "") ||
    runGit(root, ["branch", "--show-current"]) !==
      state.workOrderId.toLowerCase()
  )
    throw new Error("release prepare requires the selected wo-NNN worktree");
  if (!Object.hasOwn(dispatches, state.phase))
    throw new Error("release prepare requires an unpublished, open work order");
  if (
    !/^\d{4}-\d{2}-\d{2}$/.test(date) ||
    new Date(date).toISOString().slice(0, 10) !== date
  )
    throw new Error("release prepare requires a valid UTC date");
  if (latest !== undefined && !semver(latest))
    throw new Error("release prepare requires a strict latest tag version");
  const authorityPath = workOrderAuthorityPath(
    root,
    state.workOrderId,
    state.workOrderPath,
  );
  const paths = [authorityPath, join(root, "README.md")];
  for (const path of paths)
    if (!containedRegularFile(path, root) || realpathSync(path) !== path)
      throw new Error(
        "release prepare requires contained regular source files",
      );
  const [authority, readme] = paths.map((path) => readFileSync(path, "utf8"));
  // The heading is the order's title. Its bytes are found by the reader's
  // offsets, shifted past a byte-order mark the reader does not count, so a
  // retime rewrites the version and leaves every other byte as written.
  const order = readWorkOrder(authority);
  const title = order.title?.title ?? "";
  const versions = strictVersionsIn(title);
  const unassigned =
    versions.length === 0 && title.endsWith(activationPlaceholder);
  if (
    !order.title ||
    (!unassigned && (versions.length !== 1 || !semver(versions[0])))
  )
    throw new Error(
      `release prepare requires exactly one strict version in the work-order heading, or the ${activationPlaceholder} placeholder`,
    );
  const mark = authority.length - order.source.length;
  const headingStart = mark + order.title.start;
  const headingEnd = mark + order.title.end;
  const heading = authority.slice(headingStart, headingEnd);
  const previous = unassigned ? undefined : versions[0];
  if (repairClaim && (unassigned || latest !== undefined))
    throw new Error(
      "release surface sync needs an already assigned target and never retimes it",
    );
  // The classification is the header's one Release classification field;
  // its own line opens with the class and a period.
  const declarations = order.headerFields("Release classification");
  const declared = /^\s*(patch|minor|major)\./u.exec(
    declarations[0]?.lineValue ?? "",
  );
  if (declarations.length !== 1 || !declared)
    throw new Error(
      "release prepare requires one explicit patch, minor, or major Release classification",
    );
  const classification = declared[1];
  const begin = "<!-- DOTLN-RELEASE-BEGIN -->";
  const end = "<!-- DOTLN-RELEASE-END -->";
  const lines = readme.split("\n");
  const markers = lines.filter((line) =>
    /DOTLN-RELEASE-(?:BEGIN|END)/.test(line),
  );
  const carriesClaim = markers.length > 0 || !isKitRoot(root);
  const start = lines.indexOf(begin) + 1;
  const finish = lines.indexOf(end);
  if (carriesClaim) {
    if (markers.length !== 2 || markers[0] !== begin || markers[1] !== end)
      throw new Error(
        "release prepare requires one exact ordered README release block",
      );
    const blockLines = lines.slice(start, finish).filter((line) => line.trim());
    const block = blockLines.join("\n");
    const claims = strictVersionsIn(block);
    if (
      claims.length !== 1 ||
      (!unassigned && !repairClaim && claims[0] !== previous)
    )
      throw new Error(
        unassigned
          ? "release prepare requires one README version claim to replace"
          : "release prepare requires one README version matching the work-order target",
      );
    // The block is this command's to write and holds nothing but the claim: a
    // second line, or words beside the claim on its line, is someone's prose,
    // which must move out before a retime rather than vanish under one. The two
    // older spellings of the claim are admitted so an unretimed page still
    // prepares; the write below always produces the current spelling.
    const claimForms = [
      releaseClaimLine(claims[0]),
      `This source prepares \`${claims[0]}\`.`,
      `This source is DotLn \`${claims[0]}\`.`,
    ];
    const priorName = /^This source prepares (.+) `v\d+\.\d+\.\d+`\.$/u.exec(
      blockLines[0]?.trim() ?? "",
    )?.[1];
    if (
      blockLines.length !== 1 ||
      (!claimForms.includes(blockLines[0].trim()) &&
        !validReleaseDisplayName(priorName))
    )
      throw new Error(
        "release prepare requires the README release block to hold only its version line; move other text out of the block",
      );
  }
  // The remedy follows the page: a kit root whose README carries no release
  // markers carries no claim, so only the heading is the owner's to assign.
  if (unassigned && !latest)
    throw new Error(
      carriesClaim
        ? "release prepare cannot assign a target without an observed release tag; assign the heading and README claim by hand"
        : "release prepare cannot assign a target without an observed release tag; assign the heading by hand (this kit root's README carries no release block, so it holds no claim to assign)",
    );
  // The order's decisions record holds any assignment or collision this
  // command records (WO-086). It is refused while conflicted in every mode,
  // since the meter reads it too, and a record created here must land
  // inside the repository.
  const decisionsPath = docRelative(
    root,
    "evidence",
    `${state.workOrderId}/decisions.md`,
  );
  const decisionsFile = join(root, decisionsPath);
  let ancestor = dirname(decisionsFile);
  while (!present(ancestor)) ancestor = dirname(ancestor);
  const contained = () => {
    try {
      const inside = realpathSync(ancestor);
      return inside.startsWith(`${realpathSync(root)}${sep}`);
    } catch {
      return false;
    }
  };
  if (
    present(decisionsFile)
      ? !containedRegularFile(decisionsFile, root)
      : !contained()
  )
    throw new Error(
      `release prepare requires ${decisionsPath} to be a contained regular file`,
    );
  // The heading's realpath rule holds for the record too: no component is a
  // symlink, so nothing is written behind a link inside the repository.
  const throughLink = () => {
    try {
      return present(decisionsFile)
        ? realpathSync(decisionsFile) !== decisionsFile
        : realpathSync(ancestor) !== ancestor;
    } catch {
      return true;
    }
  };
  if (throughLink())
    throw new Error(
      `release prepare requires ${decisionsPath} to be a contained regular file reached through no symlink`,
    );
  const recorded = present(decisionsFile)
    ? readFileSync(decisionsFile, "utf8")
    : undefined;
  if (decisionsConflicted(root, decisionsPath, recorded))
    throw new Error(
      `release prepare refuses while ${decisionsPath} has an authored conflict; resolve it, stage it with git add -- ${decisionsPath}, then rerun ${integration ? `npm run worktree -- integrate ${state.workOrderId} --continue` : "npm run release -- prepare"}. Nothing was written.`,
    );
  // A current target leaves the heading alone; the block is still rewritten
  // as the one generated line when a hand or an older spelling left anything
  // else there, so every admitted input ends in the same bytes.
  if (!unassigned && (!latest || compareVersions(previous, latest) > 0)) {
    const generated = carriesClaim
      ? lines.toSpliced(
          start,
          finish - start,
          releaseClaimLine(previous, loadConfig(root).release.displayName),
        )
      : lines;
    const after = generated.join("\n");
    return {
      previous,
      target: previous,
      classification,
      latest,
      assigned: false,
      decision: null,
      edits:
        after === readme ? [] : [{ path: paths[1], before: readme, after }],
    };
  }

  const parts = semver(latest);
  const axis = { major: 0, minor: 1, patch: 2 }[classification];
  parts[axis]++;
  for (let index = axis + 1; index < parts.length; index++) parts[index] = 0;
  const target = `v${parts.join(".")}`;
  if (!semver(target))
    throw new Error(
      "release prepare version exceeds the supported integer range",
    );
  const boundary = (version) =>
    new RegExp(
      `(?<![A-Za-z0-9._+\\-])${version.replaceAll(".", "\\.")}(?![A-Za-z0-9._+\\-])`,
      "u",
    );
  const placeholderAt = heading.lastIndexOf(activationPlaceholder);
  const newHeading = unassigned
    ? `${heading.slice(0, placeholderAt)}(${target})${heading.slice(placeholderAt + activationPlaceholder.length)}`
    : heading.replace(boundary(previous), target);
  // Whatever spacing or wording surrounded the claim, the block is rewritten
  // as the one generated line.
  if (carriesClaim)
    lines.splice(
      start,
      finish - start,
      releaseClaimLine(target, loadConfig(root).release.displayName),
    );
  const claimDestination = carriesClaim
    ? "the heading and the README version claim"
    : "the heading; README claim not carried";

  // The one record of an assignment or a collision: a decision in the
  // order's evidence, never a product-document or README paragraph.
  const reason = unassigned
    ? {
        decision: `Assign application target ${target}, the next ${classification} above the observed release baseline ${latest}, to ${claimDestination}.`,
        evidence: [
          `release baseline ${latest} (${observation})`,
          `${classification} classification declared in ${state.workOrderPath}`,
        ],
        rejected: [
          {
            option: "An activation-completion paragraph in the roadmap",
            reason:
              "The roadmap derives its release history from tags. This decision records the baseline and classification used to assign the target.",
          },
        ],
        reopenWhen:
          "The observed baseline or the classification changes before publication; a later collision is recorded as its own decision.",
      }
    : {
        decision: `Retime unpublished application target ${previous} to ${target}, the next ${classification} above the observed release baseline ${latest}, in ${claimDestination}. Scope, acceptance, component versions and published tags are unchanged.`,
        evidence: [
          `release baseline ${latest} (${observation})`,
          `superseded target ${previous}`,
          `new target ${target}`,
        ],
        rejected: [
          {
            option: "A dated roadmap or README paragraph",
            reason:
              "This decision records the collision. The order heading and any README release claim carry the new target.",
          },
        ],
        reopenWhen:
          "A collision changes scope, acceptance, component versions or a published tag, or needs a hand step beyond this record.",
      };
  const decision =
    integration && !unassigned
      ? null
      : appendDecision(
          recorded ?? `# ${state.workOrderId} decisions\n`,
          state.workOrderId,
          unassigned
            ? `Assign application target ${target}`
            : `Retime application target ${previous} to ${target}`,
          {
            date,
            dispatch: `resume: ${dispatches[state.phase]}; release prepare`,
            ...reason,
            releaseTarget: target,
            ...(!carriesClaim ? { readmeClaim: "not carried" } : {}),
          },
        );
  const edits = [
    {
      path: authorityPath,
      before: authority,
      after:
        authority.slice(0, headingStart) +
        newHeading +
        authority.slice(headingEnd),
    },
    ...(carriesClaim
      ? [{ path: paths[1], before: readme, after: lines.join("\n") }]
      : []),
  ];
  if (decision)
    edits.push({ path: decisionsFile, before: recorded, after: decision.text });
  return {
    previous,
    target,
    classification,
    latest,
    assigned: unassigned,
    decision: decision?.id ?? null,
    edits,
  };
}

// An edit whose `before` is undefined creates its file; it must still be absent.
export function applyReleasePreparation(plan, write = writeFileSync) {
  for (const edit of plan.edits)
    if (
      edit.before === undefined
        ? present(edit.path)
        : readFileSync(edit.path, "utf8") !== edit.before
    )
      throw new Error(
        "release preparation source changed before write; rerun preparation",
      );
  const written = [];
  try {
    for (const edit of plan.edits) {
      // Include the current file in recovery if a writer fails after truncation.
      written.push(edit);
      if (edit.before === undefined)
        mkdirSync(dirname(edit.path), { recursive: true });
      write(edit.path, edit.after);
    }
  } catch (error) {
    for (const edit of written.reverse())
      if (edit.before === undefined) rmSync(edit.path, { force: true });
      else writeFileSync(edit.path, edit.before);
    throw error;
  }
  return written.map((edit) => edit.path);
}
