#!/usr/bin/env node
import { readFileSync } from "node:fs";
import { docPath, findLaunchpad, loadConfig } from "./lib/config.mjs";
import { containedRegularFile, isMainModule } from "./lib/paths.mjs";
import { localTermFindings } from "./lib/terms.mjs";
import {
  lintOutwardArtifact,
  outwardArtifactKinds,
} from "./lib/outward-lint.mjs";

// The private list's matches in the artifact, redacted to a line range, a
// count and a mode. Matches of context-mode terms are the publication's
// review items; one refuse-mode match refuses. A list that cannot be read is
// an error, never a passing check, and no filesystem or configuration
// exception reaches outward output.
const observeLocalTerms = (root, text) => {
  let result;
  try {
    result = localTermFindings(root, [{ name: "artifact", text }]);
  } catch {
    return { status: "error" };
  }
  const { findings, ...status } = result;
  if (!findings?.length) return status;
  return {
    status: findings.some((row) => row.mode === "refuse")
      ? "refused"
      : "review",
    findings: findings.map(({ line, endLine, count, mode }) => ({
      line,
      endLine,
      count,
      mode,
    })),
  };
};

// Every occurrence of each exempt string as a span of the text: the lint
// drops the public review words it contains, so a registered display name is
// read as a name. The private list is never masked, because a private term
// that merely contains the name would slip through the blank.
const exemptSpans = (text, exemptText) => {
  const spans = [];
  for (const needle of exemptText) {
    if (!needle) continue;
    for (
      let at = text.indexOf(needle);
      at >= 0;
      at = text.indexOf(needle, at + needle.length)
    )
      spans.push({ start: at, end: at + needle.length });
  }
  return spans.sort((left, right) => left.start - right.start);
};

/** The launchpad's committed vocabulary file, as written. */
export function readOutwardVocabulary(root) {
  const path = docPath(root, "control", "outward-vocabulary.json");
  if (!containedRegularFile(path, root))
    throw new Error("outward vocabulary must be a contained regular file");
  return JSON.parse(readFileSync(path, "utf8"));
}

export function checkOutwardArtifact(
  root,
  {
    kind,
    text,
    target = false,
    repositoryId,
    baseBranch,
    planning,
    sections,
    exemptText = [],
    vocabulary = readOutwardVocabulary(root),
  },
) {
  const exempt = exemptSpans(text, exemptText);
  // Align line endings with the terms reader, which recognizes LF and CRLF.
  const localTerms = observeLocalTerms(root, text.replace(/\r\n?|\n/g, "\n"));
  return lintOutwardArtifact({
    kind,
    text,
    vocabulary,
    localTerms,
    target,
    repositoryId,
    baseBranch,
    planning,
    sections,
    exempt,
  });
}

if (isMainModule(import.meta.url)) {
  const [kind, ...extra] = process.argv.slice(2);
  const target = extra[0] === "--target";
  if (kind === "--plan-first") {
    try {
      const { selectedPlanState } = await import("./lib/plan-first.mjs");
      const { screenPlanFirst } = await import("./lib/plan-first-screen.mjs");
      if (extra.length !== 1)
        throw new Error("usage: outward-lint --plan-first WO-NNN");
      const root = findLaunchpad();
      const result = screenPlanFirst(
        root,
        selectedPlanState(root, extra[0]),
        process.stdin.isTTY ? undefined : readFileSync(0, "utf8"),
      );
      console.log(JSON.stringify(result));
      if (result.status === "refused") process.exitCode = 1;
    } catch {
      console.error("plan-first screen input unavailable");
      process.exitCode = 3;
    }
  } else if (
    !outwardArtifactKinds.includes(kind) ||
    extra.length > (target ? 2 : 0) ||
    (extra.length === 2 && !/^[A-Za-z0-9][A-Za-z0-9._-]{0,63}$/u.test(extra[1]))
  ) {
    console.error(
      `usage: node scripts/outward-lint.mjs <${outwardArtifactKinds.join("|")}> [--target [repository-id]] < artifact`,
    );
    process.exitCode = 3;
  } else {
    try {
      let text = readFileSync(0, "utf8");
      // A pipe's final line terminator is transport framing for one-line kinds.
      if (kind === "branch" || kind === "pr-title")
        text = text.replace(/(?:\r\n|\n|\r)$/, "");
      const root = findLaunchpad();
      const result = checkOutwardArtifact(root, {
        kind,
        text,
        target,
        repositoryId: extra[1],
        baseBranch:
          kind === "branch" && extra[1]
            ? loadConfig(root).repositories[extra[1]]?.baseBranch
            : undefined,
      });
      console.log(JSON.stringify(result));
      process.exitCode = { pass: 0, refused: 1, unavailable: 2, review: 4 }[
        result.status
      ];
    } catch {
      console.error(
        JSON.stringify({
          status: "error",
          rule: "outward.configuration-or-input",
        }),
      );
      process.exitCode = 3;
    }
  }
}
