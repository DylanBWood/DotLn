// Counts where the work of Claude Code and of Codex still differs.
import { execFileSync } from "node:child_process";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { homedir } from "node:os";
import { join, resolve } from "node:path";
import { parseArgs } from "node:util";
import {
  sourceNodes,
  sourceSyntax,
  sourceTrees,
  treeTokens,
} from "../../../../../packages/skeleton/src/source-reading.mjs";

const USAGE =
  "usage: node count-hosts.mjs <repository> [--since YYYY-MM-DD] | --commands [--from <folder>] [--since YYYY-MM-DD]";
const PUBLISH =
  /^(?:\w+=\S* )*(?:node (?:Q|(?:\S*\/)?scripts\/(?:worktree|refute-plan)\.mjs) publish|node (?:Q|(?:\S*\/)?scripts\/launchpad\.mjs) update --publish|npm run (?:worktree|plan) (?:--silent )?-- publish)\b/u;
const COMPLETION =
  /^(?:\w+=\S* )*(?:node (?:Q|(?:\S*\/)?scripts\/resume\.mjs)|npm run (?:--silent |-s )?resume (?:--silent |-s )?--) (?:implementation-ready|repair-complete|verification-result|final-review-result)\b/u;
const DENIAL = /denied by the Claude Code auto mode/u;
const ACTOR_REFUSAL =
  /actor header does not match|actor differs from the completion flags/u;
const HEREDOC = /<<-?\s*['"]?(\w+)['"]?[\s\S]*?\n\1\b/gu;
const NOUN_PHRASE =
  /^\W*(?:The|An?|Every|Each|One|All|No|What|Whether|How|Where|When|If|This|These|Its|Only|True|Null)\b/u;
const TEST_CALL = new Set(["test", "it"]);
const ARRAY_CALL =
  /^(?:map|filter|reduce|flatMap|some|every|find|forEach|sort)$/u;
const REFUSAL = /(?:Error|[Rr]efusal|[Rr]efuse|^fail)$/u;
const { SyntaxKind: KIND } = sourceSyntax();
const LOOPS = [KIND.ForOfStatement, KIND.ForStatement, KIND.WhileStatement];
const FUNCTIONS = [
  KIND.FunctionDeclaration,
  KIND.MethodDeclaration,
  KIND.ArrowFunction,
];
const NAMED = [
  KIND.VariableDeclaration,
  KIND.Parameter,
  KIND.FunctionDeclaration,
];
const STRINGS = [
  KIND.StringLiteral,
  KIND.NoSubstitutionTemplateLiteral,
  KIND.TemplateExpression,
];
const PER_100 = {
  "conditional expressions": (node) => node.kind === KIND.ConditionalExpression,
  "arrow functions": (node) => node.kind === KIND.ArrowFunction,
  "array calls": (node) =>
    node.kind === KIND.CallExpression &&
    ARRAY_CALL.test(node.expression.name?.text ?? ""),
  "try statements": (node) => node.kind === KIND.TryStatement,
  loops: (node) => LOOPS.includes(node.kind),
  "strings joined with +": (node) =>
    joins(node) && holdsString(node) && !joins(node.parent),
};
const PHASES = [
  ["resume: next", "ImplementationReady"],
  ["resume: fix", "RepairCompleted"],
  ["resume: verify", "VerificationCompleted"],
  ["resume: final review", "FinalReviewCompleted"],
];

function joins(node) {
  return (
    node?.kind === KIND.BinaryExpression &&
    node.operatorToken.kind === KIND.PlusToken
  );
}

function holdsString(node) {
  return joins(node)
    ? holdsString(node.left) || holdsString(node.right)
    : STRINGS.includes(node.kind);
}

function messageOf(node) {
  if (![KIND.NewExpression, KIND.CallExpression].includes(node.kind))
    return null;
  const name = node.expression.name?.text ?? node.expression.text ?? "";
  const first = node.arguments?.[0];
  if (!REFUSAL.test(name) || !first || !STRINGS.includes(first.kind))
    return null;
  const spans = first.templateSpans ?? [];
  return [first.head ?? first, ...spans.map(({ literal }) => literal)]
    .map(({ text }) => text)
    .join("value");
}

function median(values) {
  const sorted = [...values].sort((a, b) => a - b);
  const middle = sorted.length >> 1;
  if (!sorted.length) return null;
  return sorted.length % 2
    ? sorted[middle]
    : (sorted[middle - 1] + sorted[middle]) / 2;
}

function words(text) {
  return text
    .replace(/<!-- dotln-process-meter:start[\s\S]*?:end -->/gu, "")
    .split(/\s+/u)
    .filter(Boolean).length;
}

function hostOf(event) {
  const actor = event.actor ?? event.evidence?.actor;
  if (!actor?.harness) return null;
  return actor.harness.startsWith("codex") ? "codex" : "claude";
}

function ordersOf(root, since) {
  const directory = join(root, "docs/control/orders");
  return readdirSync(directory)
    .filter((name) => name.endsWith(".jsonl"))
    .map((name) => ({
      id: name.slice(0, -6),
      events: readFileSync(join(directory, name), "utf8")
        .split("\n")
        .filter(Boolean)
        .map((line) => JSON.parse(line)),
    }))
    .filter(({ events }) => (events.at(-1)?.recordedAt ?? "") >= since);
}

function documentRows(root, orders) {
  const rows = [];
  const add = (kind, event, path) => {
    const host = event && hostOf(event);
    if (host && existsSync(join(root, path)))
      rows.push([kind, host, words(readFileSync(join(root, path), "utf8"))]);
  };
  for (const { id, events } of orders) {
    const of = (type) => events.filter((event) => event.type === type);
    add(
      "handoff",
      of("ImplementationReady").at(-1),
      `docs/evidence/${id}/handoff.md`,
    );
    of("VerificationCompleted").forEach((event, index) =>
      add(
        `verification, ${event.verdict}`,
        event,
        `docs/verifications/${id}/VER-${String(index + 1).padStart(3, "0")}.md`,
      ),
    );
    const reviews = of("FinalReviewCompleted");
    const folder = `docs/final-reviews/${id}`;
    add(
      "final review",
      reviews.at(-1),
      `${folder}/FINAL-${String(reviews.length).padStart(3, "0")}.md`,
    );
    for (const name of ["PR.md", "TARGET-PR.md", "RELEASE-NOTES.md"])
      add(name, reviews.at(-1), `${folder}/${name}`);
    const host = reviews.length && hostOf(reviews.at(-1));
    const body = join(root, folder, "PR.md");
    if (!host || !existsSync(body)) continue;
    const title = /^# (.+)$/mu.exec(readFileSync(body, "utf8"))?.[1];
    if (title) rows.push(["PR.md title", host, words(title)]);
  }
  return rows;
}

function decisionRows(root, orders) {
  const rows = [];
  for (const { id, events } of orders) {
    const path = join(root, `docs/evidence/${id}/decisions.md`);
    if (!existsSync(path)) continue;
    const text = readFileSync(path, "utf8");
    for (const [, block] of text.matchAll(/```json\n([\s\S]*?)\n```/gu)) {
      const entry = parsed(block);
      const phase = PHASES.find(([phrase]) =>
        String(entry?.dispatch).startsWith(phrase),
      );
      if (!phase || typeof entry.decision !== "string") continue;
      const hosts = new Set(
        events.filter(({ type }) => type === phase[1]).map(hostOf),
      );
      if (hosts.size !== 1 || hosts.has(null)) continue;
      const [host] = hosts;
      rows.push(["decision entry", host, words(block)]);
      for (const field of ["decision", "evidence", "reopenWhen"])
        if (entry[field])
          rows.push([
            `decision entry's ${field}`,
            host,
            words([entry[field]].flat().join(" ")),
          ]);
    }
  }
  return rows;
}

function parsed(text) {
  try {
    return JSON.parse(text);
  } catch {
    return null;
  }
}

function git(root, ...args) {
  return execFileSync("git", ["-C", root, ...args], {
    encoding: "utf8",
    maxBuffer: 1 << 29,
  });
}

function mergesByOrder(root) {
  const merges = new Map();
  let commit = null;
  const log = git(
    root,
    ...["log", "--first-parent", "-m", "--name-only", "--format=commit %H"],
    ...["--diff-filter=A", "main", "--", "docs/final-reviews"],
  );
  for (const line of log.split("\n")) {
    if (line.startsWith("commit ")) commit = line.slice(7);
    const id = /^docs\/final-reviews\/(WO-\d{3})\/FINAL-/u.exec(line)?.[1];
    if (id && !merges.has(id)) merges.set(id, commit);
  }
  return merges;
}

function addedLines(root, commit) {
  const files = new Map();
  let lines = null;
  let next = 0;
  const diff = git(
    root,
    ...["diff", "-U0", "--no-color", "--no-ext-diff", `${commit}^1`, commit],
    ...["--", "scripts/*.mjs", "packages/*.ts", "packages/*.mjs"],
  );
  for (const line of diff.split("\n")) {
    if (line.startsWith("+++ ")) {
      const path = line.slice(6);
      lines = /^\+\+\+ \/dev\/null|\/(?:dist|fixtures?|vendor)\//u.test(line)
        ? null
        : new Set();
      if (lines) files.set(path, lines);
    } else if (line.startsWith("@@")) next = Number(/\+(\d+)/u.exec(line)[1]);
    else if (line.startsWith("+") && lines) lines.add(next++);
  }
  return files;
}

function codeRow(root, commit) {
  const row = {
    ...{ code: 0, comment: 0, blank: 0, titles: [], per100: {} },
    ...{ functionLines: [], parameters: [], names: [], errors: [] },
    ...{ messages: [], openings: [] },
  };
  const files = [...addedLines(root, commit)].filter(([, set]) => set.size);
  const inputs = files.map(([path]) => ({
    path,
    source: git(root, "show", `${commit}:${path}`),
  }));
  if (!inputs.length) return row;
  sourceTrees(inputs).forEach((tree, index) => {
    const [path, added] = files[index];
    const source = inputs[index].source;
    const lines = source.split("\n");
    const commented = new Set();
    for (const { start, end } of treeTokens(tree.file).comments) {
      const first = tree.line(start);
      const own = /^\s*(?:\/\/|\/\*)/u.test(lines[first - 1]);
      for (let at = first; own && at <= tree.line(end - 1); at++)
        commented.add(at);
      if (!own || !added.has(first)) continue;
      if (/^\s*export\b/u.test(lines[tree.line(end - 1)] ?? ""))
        row.openings.push(NOUN_PHRASE.test(source.slice(start, end)) ? 100 : 0);
    }
    for (const at of added) {
      if (commented.has(at)) row.comment++;
      else if (lines[at - 1]?.trim()) row.code++;
      else row.blank++;
    }
    for (const node of sourceNodes(tree.file)) {
      const first = tree.line(node.getStart(tree.file));
      if (!added.has(first)) continue;
      readNode(row, node, tree.line(node.end) - first + 1);
      const title = node.arguments?.[0]?.text;
      if (
        /test/iu.test(path) &&
        TEST_CALL.has(node.expression?.text) &&
        typeof title === "string"
      )
        row.titles.push(words(title));
    }
  });
  return row;
}

function readNode(row, node, length) {
  for (const [name, matches] of Object.entries(PER_100))
    if (matches(node)) row.per100[name] = (row.per100[name] ?? 0) + 1;
  if (FUNCTIONS.includes(node.kind) && length > 1) {
    row.functionLines.push(length);
    row.parameters.push(node.parameters.length);
  }
  if (NAMED.includes(node.kind) && node.name?.kind === KIND.Identifier)
    row.names.push(node.name.text.length);
  const error = node.arguments?.[0]?.text;
  if (node.kind === KIND.NewExpression && typeof error === "string")
    if (/Error$/u.test(node.expression.text ?? ""))
      row.errors.push(words(error));
  const message = messageOf(node);
  if (message !== null && !message.startsWith("usage:"))
    row.messages.push(words(message));
}

function mean(values) {
  return values.reduce((sum, value) => sum + value, 0) / values.length;
}

function codeRows(root, orders) {
  const merges = mergesByOrder(root);
  const rows = [];
  for (const { id, events } of orders) {
    const hosts = new Set(
      events
        .filter(({ type }) =>
          ["ImplementationReady", "RepairCompleted"].includes(type),
        )
        .map(hostOf),
    );
    const commit = merges.get(id);
    if (hosts.size !== 1 || hosts.has(null) || !commit) continue;
    const [host] = hosts;
    const row = codeRow(root, commit);
    if (row.code < 60) continue;
    const add = (kind, value) => rows.push([kind, host, value]);
    const per100 = (count) => (100 * (count ?? 0)) / row.code;
    add("comment lines per 100 of code", per100(row.comment));
    if (row.titles.length) add("words in a test title", median(row.titles));
    if (row.openings.length)
      add(
        "comments on exported declarations that open with a noun phrase, of 100",
        mean(row.openings),
      );
    add("other: blank lines per 100 of code", per100(row.blank));
    for (const name of Object.keys(PER_100))
      add(`other: ${name} per 100 of code`, per100(row.per100[name]));
    if (row.functionLines.length) {
      add("other: lines in a function", median(row.functionLines));
      add("other: parameters of a function", mean(row.parameters));
    }
    if (row.names.length) add("other: letters in a name", mean(row.names));
    if (row.errors.length)
      add("other: words in an error message", median(row.errors));
    if (row.messages.length)
      add("other: words in the longest refusal", Math.max(...row.messages));
  }
  return rows;
}

function bestCut(sorted) {
  const codex = sorted.filter(([, host]) => host === "codex").length;
  let right = sorted.length - codex;
  let best = { right, at: -Infinity, low: "codex" };
  if (codex > right) best = { right: codex, at: -Infinity, low: "claude" };
  sorted.forEach(([, host, value], index) => {
    right += host === "codex" ? 1 : -1;
    const next = sorted[index + 1]?.[2] ?? Infinity;
    if (next === value) return;
    const at = (value + next) / 2;
    if (right > best.right) best = { right, at, low: "codex" };
    const reversed = sorted.length - right;
    if (reversed > best.right) best = { right: reversed, at, low: "claude" };
  });
  return best;
}

function namedByOneCut(rows) {
  const sorted = [...rows].sort((a, b) => a[2] - b[2]);
  return sorted.filter(([, host, value], index) => {
    const { at, low } = bestCut(sorted.toSpliced(index, 1));
    return host === low ? value < at : value >= at;
  }).length;
}

function printRows(rows) {
  for (const kind of new Set(rows.map(([name]) => name))) {
    const measured = rows.filter(([name]) => name === kind);
    const counts = [];
    const cells = ["claude", "codex"].map((host) => {
      const values = measured
        .filter(([, by]) => by === host)
        .map(([, , value]) => value);
      counts.push(values.length);
      return `${host} ${median(values)?.toFixed(1) ?? "none"} (${values.length})`;
    });
    const guess = counts.every(Boolean)
      ? `; one cut names the host in ${namedByOneCut(measured)} of ${measured.length}, the commoner host alone in ${Math.max(...counts)}`
      : "";
    console.log(`${kind}: ${cells.join(", ")}${guess}`);
  }
}

function partsOf(row) {
  const content = row?.message?.content;
  return Array.isArray(content) ? content : [];
}

function commandOf(part) {
  if (part.name !== "Bash") return "";
  return (part.input?.command ?? "")
    .replace(HEREDOC, "")
    .replace(/'[^']*'|"[^"]*"/gu, "Q")
    .trim();
}

function stepsOf(part) {
  return commandOf(part)
    .split(/&&|\|\||[;|\n]/u)
    .map((step) => step.trim());
}

function publishForm(part) {
  const steps = stepsOf(part);
  if (!steps.some((step) => PUBLISH.test(step))) return null;
  return steps.length === 1 && !/[<>]|^\w+=/u.test(commandOf(part))
    ? "bare"
    : "altered";
}

function answerTo(rows, id) {
  const part = rows
    .flatMap(partsOf)
    .find(({ tool_use_id: answered }) => answered === id);
  return JSON.stringify(part ?? null);
}

function isMessage(row) {
  return (
    row.type === "user" &&
    !row.isMeta &&
    row.origin?.kind !== "task-notification" &&
    partsOf(row)[0]?.type !== "tool_result"
  );
}

function idleAfterDenial(rows, id) {
  if (!DENIAL.test(answerTo(rows, id))) return null;
  const at = rows.findIndex((row) =>
    partsOf(row).some((part) => part.tool_use_id === id),
  );
  const later = rows.slice(at + 1);
  const next = later.findIndex(isMessage);
  const turn = next === -1 ? later : later.slice(0, next);
  const end = turn.at(-1);
  if (end?.message?.stop_reason !== "end_turn") return 0;
  if (turn.flatMap(partsOf).some(publishForm)) return 0;
  if (next === -1) return Infinity;
  const wait = Date.parse(later[next].timestamp) - Date.parse(end.timestamp);
  return wait / 60_000;
}

function transcriptFolders() {
  const base = join(homedir(), ".claude/projects");
  return readdirSync(base)
    .filter((name) => /DotLn/u.test(name))
    .map((name) => join(base, name));
}

function printCommands(folders, since) {
  const runs = new Map();
  const completions = new Map();
  for (const folder of folders)
    for (const name of readdirSync(folder)) {
      if (!name.endsWith(".jsonl")) continue;
      const rows = readFileSync(join(folder, name), "utf8")
        .split("\n")
        .map(parsed)
        .filter((row) => ["assistant", "user"].includes(row?.type));
      for (const row of rows.filter(({ timestamp }) => timestamp >= since))
        for (const part of partsOf(row)) {
          const form = publishForm(part);
          if (form && !runs.has(part.id))
            runs.set(part.id, { form, idle: idleAfterDenial(rows, part.id) });
          if (stepsOf(part).some((step) => COMPLETION.test(step)))
            completions.set(part.id, answerTo(rows, part.id));
        }
    }
  const all = [...runs.values()];
  const denied = all.filter(({ idle }) => idle !== null);
  const waits = denied.map(({ idle }) => idle).filter((idle) => idle > 0);
  const answers = [...completions.values()];
  const count = (form, of) => of.filter((run) => run.form === form).length;
  const mismatched = answers.filter((row) => ACTOR_REFUSAL.test(row)).length;
  console.log(
    `publish commands: ${count("bare", all)} bare, ${count("altered", all)} altered`,
  );
  console.log(
    `denied by the host: ${count("bare", denied)} bare, ${count("altered", denied)} altered`,
  );
  console.log(
    `turns that ended on a denial: ${waits.length}, minutes until the next message: ${waits.map((wait) => wait.toFixed(0)).join(", ") || "none"}`,
  );
  console.log(
    `completion commands: ${answers.length}, refused over the actor: ${mismatched}`,
  );
}

const { values, positionals } = parseArgs({
  allowPositionals: true,
  options: {
    commands: { type: "boolean" },
    from: { type: "string" },
    since: { type: "string", default: "" },
  },
});
const since = values.since;
if (positionals.length !== (values.commands ? 0 : 1)) throw new Error(USAGE);
if (values.commands)
  printCommands(
    values.from ? [resolve(values.from)] : transcriptFolders(),
    since,
  );
else {
  const root = resolve(positionals[0]);
  const orders = ordersOf(root, since);
  printRows([
    ...documentRows(root, orders),
    ...decisionRows(root, orders),
    ...codeRows(root, orders),
  ]);
}
