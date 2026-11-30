import { runGit } from "./git.mjs";
import { loadConfig, stopLevel } from "./config.mjs";
import {
  stopAdvisory,
  stopRefusal,
} from "../../packages/skeleton/src/stops.mjs";

const signoffStop = "contribution-signoff";
const missingAuthor = "This root names no author of its own";

function hasDeclaredAuthor(root) {
  const { operatorAuthor, authors = [] } = loadConfig(root).contributions ?? {};
  return Boolean(operatorAuthor || authors.length);
}

export function advisePublicationAtStart(root) {
  const level = stopLevel(root, signoffStop);
  if (level === "off" || hasDeclaredAuthor(root)) return;
  const advice =
    level === "advise"
      ? `${stopAdvisory(signoffStop, missingAuthor)}.`
      : "every commit on this branch needs a Signed-off-by trailer matching its author (DCO 1.1), or declare that identity as contributions.operatorAuthor in dotln.config.json through a reviewed change.";
  process.stdout.write(`Advisory: ${advice}\n`);
}

// An instance declares its exemption in repository data. Missing data grants
// no exemption; the publishing user's mutable Git identity never decides it.

export const contributionSignoffRules = (root) => {
  const { operatorAuthor, authors = [] } = loadConfig(root).contributions ?? {};
  const base = runGit(root, [
    "rev-parse",
    "--verify",
    "refs/remotes/origin/main^{commit}",
  ]);
  const commits = runGit(root, ["rev-list", "--reverse", `${base}..HEAD`])
    .split("\n")
    .filter(Boolean);
  return commits.map((commit) => {
    const [name, email, message] = runGit(
      root,
      ["show", "-s", "--format=%an%x00%ae%x00%B", commit],
      { trim: false },
    ).split("\0");
    const author = `${name} <${email}>`;
    // The operator's identity and each identity the instance lists are its
    // own: a commit by one of them needs no trailer.
    const listed = authors.includes(author);
    const exempt = author === operatorAuthor || listed;
    const trailers = runGit(root, ["interpret-trailers", "--parse"], {
      input: message,
    });
    const signed = trailers
      .split("\n")
      .some(
        (line) =>
          /^Signed-off-by:[ \t]+/i.test(line) &&
          line
            .replace(/^[^:]+:[ \t]+/, "")
            .replace(
              /<([^<>]+)>$/,
              (_match, address) => `<${address.toLowerCase()}>`,
            ) === `${name} <${email.toLowerCase()}>`,
      );
    const pass = exempt || signed;
    const remedy =
      operatorAuthor || authors.length
        ? "the declared contributions.operatorAuthor and contributions.authors already exempt their identities; other authors need the matching trailer"
        : "or declare that identity as contributions.operatorAuthor in dotln.config.json through a reviewed change";
    // Commit IDs identify findings without repeating contributors' identities.
    return {
      pass,
      line: `${pass ? "PASS" : "FAIL"} contribution-signoff ${commit.slice(0, 12)}: observed ${listed && author !== operatorAuthor ? "listed author" : exempt ? "operator author" : signed ? "matching author sign-off" : "outside author without matching sign-off"}; expected ${listed && author !== operatorAuthor ? "listed author exemption (no sign-off required)" : exempt ? "operator exemption (no sign-off required)" : `Signed-off-by trailer matching the commit author (DCO 1.1); add it with git commit --amend --signoff after reviewing the DCO; ${remedy}`}`,
    };
  });
};

export function checkPublicationSignoff(root) {
  const level = stopLevel(root, signoffStop);
  if (level === "off") return;

  const advise = (reason) =>
    process.stderr.write(
      `DotLn advisory: ${stopAdvisory(signoffStop, reason)}.\n`,
    );
  if (level === "advise" && !hasDeclaredAuthor(root)) {
    advise(missingAuthor);
    return;
  }

  const rules = contributionSignoffRules(root);
  for (const { line } of rules) process.stdout.write(`${line}\n`);
  if (rules.every(({ pass }) => pass)) return;

  const reason = "A contributor commit lacks a matching author sign-off";
  if (level === "refuse") throw new Error(stopRefusal(signoffStop, reason));
  advise(reason);
}
