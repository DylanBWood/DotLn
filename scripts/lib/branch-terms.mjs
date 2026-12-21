// The local-terms screen over what a branch changes. The document gate's
// `terms` task and the launchpad's publish helpers read the same change: a
// refuse-mode term in a line the branch adds refuses by file, line and mode,
// a context-mode term is listed by file and line for the stage to read, and
// the term never leaves this process. A term already in a line the branch
// left alone was screened when its own branch was, so it is not this one's.
import { lstatSync } from "node:fs";
import { join } from "node:path";
import {
  addsLine,
  branchChanges,
  readChangedText,
  readCommittedText,
} from "./branch-changes.mjs";
import { localTermFindings, localTermLine } from "./terms.mjs";
import { provenVendoredBytes } from "./vendored-parser.mjs";

/**
 * The branch's changed text files screened against the private list:
 * `{status, terms, refuse, context, files, findings}` with the list's status
 * (`present` or `unavailable`), its entries in all and in each class, the
 * count of files read and each finding's file, line range, count and mode.
 * Without a merge base the status says so and nothing is read. A change
 * computed over commits (a publish's) is read from HEAD, the bytes the
 * publish carries; a change that counts uncommitted work is read from the
 * working tree.
 */
export function branchTermFindings(
  root,
  { changes = branchChanges(root, { lastMergeOnMain: true }) } = {},
) {
  if (!changes.base)
    return {
      status: "no merge base",
      reason: changes.reason,
      files: 0,
      findings: [],
    };
  const surfaces = [];
  for (const path of changes.files.keys()) {
    if (
      !changes.committed &&
      !lstatSync(join(root, path), { throwIfNoEntry: false })?.isFile()
    )
      continue;
    // Binary bytes carry no words to screen; a read failure is an error.
    const text = changes.committed
      ? readCommittedText(root, path)
      : readChangedText(root, path);
    // The proven copy of the pinned parser is left out by its bytes, as the
    // subject holds them; a copy changed by a byte is screened as any file.
    if (
      text !== null &&
      !provenVendoredBytes(root, path, Buffer.from(text, "utf8"))
    )
      surfaces.push({ name: path, text });
  }
  const result = localTermFindings(root, surfaces);
  return {
    ...result,
    files: surfaces.length,
    findings: (result.findings ?? []).filter((finding) =>
      addsLine(changes, finding.file, finding.line, finding.endLine),
    ),
  };
}

/** Each finding as a screen names it: the file, the line or line range and
 * the mode, never the term. */
export const branchTermLines = (findings) => findings.map(localTermLine);

/** A branch screen's findings by class: what refuses, and what a stage reads. */
export const branchTermClasses = (findings) => ({
  refused: findings.filter((finding) => finding.mode === "refuse"),
  context: findings.filter((finding) => finding.mode === "context"),
});

function screen(findings, subject) {
  const { refused, context } = branchTermClasses(findings);
  if (refused.length)
    throw new Error(
      `the local-terms list refuses ${subject}: ${branchTermLines(refused).join("; ")}`,
    );
  for (const line of branchTermLines(context))
    process.stdout.write(`CONTEXT ${line}\n`);
}

// A passing review binds the publication's bytes. Check the candidate while
// they can still change, then check the actual commit again before a push.
export function screenOrderBranch(
  root,
  { branch = "the order branch", committed = false } = {},
) {
  const changed = branchTermFindings(root, {
    changes: branchChanges(root, { committed }),
  });
  if (changed.status === "unavailable")
    process.stdout.write(
      `local-terms list: unavailable; the ${changed.files} files ${branch} changes were not screened\n`,
    );
  screen(changed.findings, `lines ${branch} adds`);
}

// The title is also published on its own, without the Markdown heading.
export function screenOrderTitle(root, title) {
  screen(
    localTermFindings(root, [{ name: "pr-title", text: title }]).findings ?? [],
    "the pull request's title",
  );
}

// The pass copies the owner's forms into a new line even if those forms
// predate the branch. Judge only matches touching that prospective line.
export function screenOrderRecord(root, name, text) {
  const last = text.trimEnd().split("\n").length;
  const { findings = [] } = localTermFindings(root, [{ name, text }]);
  screen(
    findings.filter((finding) => finding.endLine === last),
    "the final review's new control record, including its publication forms",
  );
}
