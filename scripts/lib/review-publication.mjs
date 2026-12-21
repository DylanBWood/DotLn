// Builds a publication from the order's accepted records.
import { existsSync, lstatSync, realpathSync, writeFileSync } from "node:fs";
import { join, posix } from "node:path";
import {
  CONFIG_FILENAME,
  configuredRoots,
  docRelative,
  loadConfig,
  recordsStayInInstance,
} from "./config.mjs";
import { readControl, eventsForOrder } from "./control-store.mjs";
import {
  formsFile,
  notesForm,
  requestForm,
  readForms,
  renderPublication,
  publicationProblems,
} from "./document-forms.mjs";
import { gitTreeEntry, mainWorktree, runGit } from "./git.mjs";
import {
  absoluteBodyLinks,
  processMetered,
  criterionRecordLines,
  assertGitHubBodyProfile,
  assertPullRequestBodyShape,
} from "./github-body.mjs";
import { markdownMarkerBlocks } from "./markdown-links.mjs";
import { sha256Bytes } from "./off-ramps.mjs";
import { containedRegularFile, readDocumentInput } from "./paths.mjs";
import { PUBLICATION_VERSION, judgmentRecordPath } from "./phase-result.mjs";
import {
  parseReleaseNotes,
  targetReleaseNotesSource,
} from "./release-notes.mjs";
import { targetReleasePolicy } from "./release-close-handoff.mjs";
import { hasAiAttribution } from "../../packages/compiler/src/attribution.mjs";
import { strictVersionsIn } from "./release-tags.mjs";
import {
  targetRecordReference,
  readTargetRecord,
} from "./target-record-reader.mjs";
import { readWorkOrderTitle } from "./work-order-document.mjs";
import { correctedReportPath } from "./target-worktrees.mjs";
import { renderMetaTable, readDecisions } from "./meta.mjs";
import { openDecisionIds } from "./planning-followups.mjs";

/** Lists the decision ids that Still open must cover. */
export const followupIds = (root, workOrder, revision, roots) =>
  openDecisionIds(
    root,
    readDecisions(root, { workOrder, revision, roots }),
    revision,
    roots,
  );

const command = (id) => `npm run release -- render ${id}`;
const stored = (root, revision, file) => {
  if (!revision) return readDocumentInput(root, file);
  const entry = gitTreeEntry(root, revision, file, ["--no-replace-objects"]);
  if (!["100644", "100755"].includes(entry?.mode))
    throw new Error(`${file} is absent or not a regular file`);
  return runGit(
    root,
    ["--no-replace-objects", "cat-file", "blob", entry.object],
    { trim: false },
  );
};

function rootsAt(root, revision) {
  if (!revision) return loadConfig(root).roots;
  const config = gitTreeEntry(root, revision, CONFIG_FILENAME, [
    "--no-replace-objects",
  ]);
  return configuredRoots(
    config ? stored(root, revision, CONFIG_FILENAME) : null,
  );
}
const formsAt = (root, revision, roots = rootsAt(root, revision)) => {
  return readForms(
    stored(root, revision, posix.join(roots.control, formsFile)),
  );
};

const noteHeadings = (forms) => forms[notesForm].map((part) => part.heading);

function completedReview(events, state) {
  return events.findLast(
    (event) =>
      event.type === "FinalReviewCompleted" &&
      event.finalReviewId === state.finalReviewId,
  );
}

/** Only a pass freezes the edition. Draft notes follow their own revision. */
export function notePartsAt(root, id, revision) {
  const roots = rootsAt(root, revision);
  const control = readControl(root, revision, roots);
  const state = control.orders.get(id)?.state;
  if (state?.finalReviewVersion !== PUBLICATION_VERSION) return;
  const final = completedReview(eventsForOrder(control, id), state);
  const forms =
    final?.verdict === "pass"
      ? final.publicationForms
      : formsAt(root, revision, roots);
  return forms[notesForm];
}

function publication(
  root,
  id,
  { revision, releaseTarget, optional = false } = {},
) {
  const roots = rootsAt(root, revision);
  const control = readControl(root, revision, roots);
  const state = control.orders.get(id)?.state;
  if (
    state?.finalReviewVersion !== PUBLICATION_VERSION ||
    !["final-review", "closed"].includes(state.phase)
  )
    return;
  const events = eventsForOrder(control, id);
  const final = completedReview(events, state);
  const verified = events.findLast((e) => e.type === "VerificationCompleted");
  const dir = posix.join(roots.finalReviews, id);
  const read = (file) => stored(root, revision, file);
  const result = (event, file) => {
    const moved = targetRecordReference(root, state, file, events, roots);
    const text = moved ? readTargetRecord(root, state, moved) : read(file);
    if (event && event.resultHash !== sha256Bytes(text))
      throw new Error(`${file} differs from the accepted record`);
    return JSON.parse(text);
  };
  const file = final?.resultPath ?? judgmentRecordPath(state.finalReviewPath);
  if (optional && !final && !existsSync(join(root, file))) return;
  const record = result(final, file);
  if (optional && record.verdict === "fail") return;
  if (
    record.schemaVersion !== PUBLICATION_VERSION ||
    record.kind !== "final-review" ||
    record.workOrderId !== id ||
    record.id !== state.finalReviewId ||
    record.verdict !== "pass"
  )
    throw new Error(`${file} needs this final review's passing record`);
  const forms = final ? final.publicationForms : formsAt(root, revision, roots);
  if (!final) {
    const problems = publicationProblems(
      forms,
      record,
      followupIds(root, id, revision, roots),
    );
    if (problems.length) throw new Error(`${file}: ${problems.join("; ")}`);
  }
  const link = (label, path) => {
    const href = posix
      .relative(dir, path)
      .split("/")
      .map((s) =>
        encodeURIComponent(s).replaceAll("(", "%28").replaceAll(")", "%29"),
      )
      .join("/");
    return `[${label}](${href})`;
  };
  const failures = events
    .filter((e) => e.verdict === "fail" && e.reportPath)
    .map(
      (e) =>
        `${state.repositoryId ? link(e.verificationId ? "Verification" : "Final review", control.locations.get(id)) : link(e.verificationId ?? e.finalReviewId, correctedReportPath(state, e))} failed.`,
    );
  const versions = releaseTarget
    ? [releaseTarget]
    : strictVersionsIn(
        readWorkOrderTitle(read(state.workOrderPath))?.title ?? "",
      );
  const gate =
    verified?.evidence?.targetGate ??
    verified?.evidence?.productGate ??
    verified?.evidence?.documentGate;
  const run = gate
    ? gate.rows
      ? `Verification used ${gate.rows.length} checks in the ${link("control log", control.locations.get(id))}.`
      : `Verification ran ${gate.checkId ?? gate.names.join(", ")} at ${gate.recordedAt}.`
    : "No verification gate was recorded.";
  const evidence = `${link(state.repositoryId ? "Work order" : id, state.workOrderPath)}${versions.length ? ` (${versions.join(", ")})` : ""}. ${run}`;
  const reviewInInstance =
    !state.repositoryId ||
    (final
      ? final.publicationReviewInInstance
      : recordsStayInInstance(
          loadConfig(mainWorktree(root)).repositories[state.repositoryId],
          state,
        ));
  const facts = {
    target: Boolean(state.repositoryId),
    unreadLink: reviewInInstance
      ? link("All unchecked items in the final review", file)
      : link(
          "Find the filed review's path and commit in the control log",
          control.locations.get(id),
        ),
    failures,
    evidence,
    verified: verified?.resultPath
      ? result(verified, verified.resultPath).criteria
      : [],
    retractions: criterionRecordLines(state),
    after: `Run \`npm run release -- close ${id} --publish\` from the main checkout.`,
  };
  return {
    dir,
    forms,
    render: (meter) => renderPublication(forms, record, { ...facts, meter }),
    reviewInInstance,
    title: record.publication.title,
    noteHeadings: noteHeadings(forms),
    metered:
      forms[requestForm].some((p) => p.id === "meter") &&
      (revision
        ? Boolean(
            gitTreeEntry(
              root,
              revision,
              posix.join(roots.control, "budgets.json"),
              ["--no-replace-objects"],
            ),
          )
        : processMetered(root)),
    targetParts: forms[requestForm]
      .filter((p) => p.source === "publish" && p.target)
      .map((p) => p.id),
    headings: Object.fromEntries(
      forms[requestForm]
        .filter((p) => p.source === "publish")
        .map((p) => [p.id, p.heading]),
    ),
  };
}

function withoutMeter(body) {
  const blocks = markdownMarkerBlocks(
    body,
    "dotln-process-meter:start",
    "dotln-process-meter:end",
  );
  const [block] = blocks;
  if (
    blocks.length !== 1 ||
    blocks.unbalanced ||
    body.slice(block.start - 2, block.start) !== "\n\n" ||
    body.slice(block.end) !== "\n" ||
    !block.inner.trim()
  )
    throw new Error("the closing meter block is missing or malformed");
  return body.slice(0, block.start - 1);
}

/** Compares stored files before any link rewriting or forge additions. */
export function checkPublication(
  root,
  id,
  { revision, body, title, target = false, optional = false } = {},
) {
  const expected = publication(root, id, { revision, optional });
  if (!expected) return;
  const { dir } = expected,
    files = expected.render();
  const check = (name, actual) => {
    const path = posix.join(dir, name);
    try {
      let text = actual ?? stored(root, revision, path);
      if (name === "PR.md" && expected.metered) text = withoutMeter(text);
      if (text === files[name]) return;
    } catch (error) {
      throw new Error(`${path}: ${error.message}. Run ${command(id)}`);
    }
    throw new Error(`${path} differs from the record. Run ${command(id)}`);
  };
  for (const name of Object.keys(files)) check(name);
  if (body !== undefined) check(target ? "TARGET-PR.md" : "PR.md", body);
  if (title !== undefined && title !== expected.title)
    throw new Error(`the title differs from the record. Run ${command(id)}`);
  return expected;
}

/** Checks the files and target text while the reviewer can still edit the record. */
export async function acceptPublication(root, state) {
  const edition = checkPublication(root, state.workOrderId);
  const { forms, title } = edition;
  const files = edition.render();
  if (hasAiAttribution(title) || hasAiAttribution(files["PR.md"]))
    throw new Error(
      "PR title or body contains AI attribution or a session trailer/URL",
    );
  if (state.repositoryId) {
    const main = mainWorktree(root);
    const body = files["TARGET-PR.md"];
    assertGitHubBodyProfile(body, "TARGET-PR.md");
    if (hasAiAttribution(body))
      throw new Error("target publication contains AI attribution");
    const artifacts = [
      { kind: "pr-title", text: title },
      { kind: "pr-body", text: body },
    ];
    if (
      targetReleasePolicy(main, state.repositoryId) === "declared" &&
      targetReleaseNotesSource(
        readDocumentInput(root, state.workOrderPath),
        state.workOrderPath,
      ) === "reviewed"
    ) {
      const from = posix.join(edition.dir, "RELEASE-NOTES.md");
      artifacts.push({
        kind: "release-body",
        text: absoluteBodyLinks(files["RELEASE-NOTES.md"], { from }),
      });
    }
    const { lintArtifacts } = await import("./target-publish.mjs");
    lintArtifacts(main, artifacts, {
      preview: true,
      repositoryId: state.repositoryId,
      prefix: "final review refused: ",
    });
  }
  // Both routes publish a launchpad branch, even when no criterion requires
  // the document gate. It carries more than the target's outward request.
  const { screenOrderBranch, screenOrderTitle } =
    await import("./branch-terms.mjs");
  screenOrderBranch(root);
  screenOrderTitle(root, title);
  return {
    publicationForms: {
      [requestForm]: forms[requestForm],
      [notesForm]: forms[notesForm],
    },
    ...(state.repositoryId && {
      publicationReviewInInstance: edition.reviewInInstance,
    }),
  };
}

/** Returns the complete rendered edition, including the process meter where installed. */
export async function reviewFiles(
  root,
  id,
  { optional = false, meta, releaseTarget } = {},
) {
  const rendered = publication(root, id, { optional, releaseTarget });
  if (!rendered) return;
  // Preparation and close supply their live observations. Rendering the
  // filed record uses the last saved cutoff, independent of the clock.
  let meter;
  if (rendered.metered) {
    const file = docRelative(root, "evidence", id, "meta.json");
    const snapshot =
      meta ??
      (existsSync(join(root, file))
        ? JSON.parse(readDocumentInput(root, file))
        : null);
    meter = snapshot
      ? renderMetaTable(snapshot, { workOrderId: id })
      : "\nNo process meter snapshot was recorded.\n";
  }
  return {
    dir: rendered.dir,
    files: rendered.render(meter),
    noteHeadings: rendered.noteHeadings,
  };
}

/** Writes only the current order's contained publication files. */
export async function writePublication(root, id, options) {
  const result = await reviewFiles(root, id, options);
  if (!result) {
    if (options?.optional) return;
    throw new Error(`${id} has no version 2 final review to render`);
  }
  const { files, dir } = result;
  const directory = join(root, dir);
  if (
    realpathSync(directory) !== join(realpathSync(root), dir) ||
    !lstatSync(directory).isDirectory()
  )
    throw new Error(`${dir} is not a contained directory`);
  const changes = [];
  for (const [name, body] of Object.entries(files)) {
    const file = posix.join(dir, name),
      path = join(root, file);
    if (lstatSync(path, { throwIfNoEntry: false })) {
      if (
        !containedRegularFile(path, join(root, dir)) ||
        lstatSync(path).nlink !== 1
      )
        throw new Error(`${file} is not a contained regular file`);
      if (readDocumentInput(root, file) === body) continue;
    }
    if (name === "RELEASE-NOTES.md")
      parseReleaseNotes(body, file, result.noteHeadings);
    else assertPullRequestBodyShape(body, file);
    assertGitHubBodyProfile(body, file);
    changes.push({ path, body });
  }
  for (const { path, body } of changes) writeFileSync(path, body);
  return changes.map((c) => c.path);
}
