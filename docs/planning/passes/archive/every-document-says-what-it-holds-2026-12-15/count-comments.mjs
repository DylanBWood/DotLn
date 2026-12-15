// Counts how the comments that stand today meet the standard for code.
import { readFileSync } from "node:fs";
import { join, resolve } from "node:path";
import {
  sourceNodes,
  sourceSyntax,
  sourceTrees,
  treeTokens,
} from "../../../../../packages/skeleton/src/source-reading.mjs";
import { commentFiles } from "../../../../../scripts/lib/comment-labels.mjs";

const { SyntaxKind: KIND } = sourceSyntax();
const ROOT = resolve(import.meta.dirname, "../../../../..");
const BATCH = 60;
const TEST = /(?:^|\/)tests?\/|(?:^|\/)test-|\.(?:test|spec)\.|fixture/iu;
const DIRECTIVE = /^\/\/\s*(?:@ts-|eslint|prettier)|^#!/u;
const FUNCTIONS = [
  KIND.FunctionDeclaration,
  KIND.MethodDeclaration,
  KIND.ArrowFunction,
  KIND.FunctionExpression,
];
const DECLARATIONS = [
  KIND.FunctionDeclaration,
  KIND.ClassDeclaration,
  KIND.VariableStatement,
  KIND.InterfaceDeclaration,
  KIND.TypeAliasDeclaration,
  KIND.EnumDeclaration,
];
const counts = {
  "source files": 0,
  "source files with no comment at the top": 0,
  "comments at the top of more than one line": 0,
  "exported declarations": 0,
  "exported declarations with no comment": 0,
  "exported declarations with more than one line": 0,
  "exported declarations whose comment starts with a verb in s": 0,
  "other declarations with a comment": 0,
  "comments inside functions": 0,
  "comments inside functions of more than one line": 0,
  "functions with more than one comment": 0,
  "test files": 0,
  "comments in test files": 0,
};

function proseLines(text) {
  return text
    .replace(/^\/\*\*?|\*\/$/gu, "")
    .split("\n")
    .map((line) => line.replace(/^\s*(?:\*|\/\/)\s?/u, "").trim())
    .join("\n")
    .split(/(?:^|\n)@\w+/u)[0]
    .split("\n")
    .filter(Boolean).length;
}

function commentBlocks(tree, source) {
  const lines = source.split("\n");
  const blocks = [];
  for (const { start, end } of treeTokens(tree.file).comments) {
    const text = source.slice(start, end);
    if (DIRECTIVE.test(text) || !proseLines(text)) continue;
    const first = tree.line(start);
    const slashes = /^\s*\/\//u.test(lines[first - 1]);
    const above = blocks.at(-1);
    if (slashes && above?.slashes && above.last === first - 1) {
      above.text += `\n${text}`;
      above.last = first;
    } else blocks.push({ text, first, last: tree.line(end - 1), slashes });
  }
  return blocks;
}

function bodiesOf(tree) {
  return [...sourceNodes(tree.file)]
    .filter(
      ({ kind, body }) => FUNCTIONS.includes(kind) && body?.kind === KIND.Block,
    )
    .map(({ body }) => ({
      first: tree.line(body.getStart(tree.file)),
      last: tree.line(body.end),
      comments: 0,
    }));
}

function countSource(tree, source) {
  const blocks = commentBlocks(tree, source);
  const placed = new Set();
  const add = (name, amount = 1) => (counts[name] += amount);
  const starts = tree.file.statements.map((node) =>
    tree.line(node.getStart(tree.file)),
  );
  const imports = tree.file.statements[0]?.kind === KIND.ImportDeclaration;
  const top = blocks.find(
    ({ last }) => last < starts[0] && (imports || last < starts[0] - 1),
  );
  add("source files");
  if (!top) add("source files with no comment at the top");
  else {
    placed.add(top);
    if (proseLines(top.text) > 1)
      add("comments at the top of more than one line");
  }
  tree.file.statements.forEach((node, index) => {
    if (!DECLARATIONS.includes(node.kind)) return;
    const block = blocks.find(({ last }) => last === starts[index] - 1);
    const exported = node.modifiers?.some(
      ({ kind }) => kind === KIND.ExportKeyword,
    );
    if (exported) add("exported declarations");
    if (exported && !block) add("exported declarations with no comment");
    if (!block || placed.has(block)) return;
    placed.add(block);
    if (!exported) return add("other declarations with a comment");
    if (proseLines(block.text) > 1)
      add("exported declarations with more than one line");
    if (/^\W*(?!This|Its)[A-Z][a-z]+s\b/u.test(block.text))
      add("exported declarations whose comment starts with a verb in s");
  });
  const bodies = bodiesOf(tree);
  for (const block of blocks.filter((item) => !placed.has(item))) {
    const body = bodies.findLast(
      ({ first, last }) => block.first >= first && block.last <= last,
    );
    if (!body) continue;
    body.comments++;
    add("comments inside functions");
    if (proseLines(block.text) > 1)
      add("comments inside functions of more than one line");
  }
  add(
    "functions with more than one comment",
    bodies.filter(({ comments }) => comments > 1).length,
  );
}

const paths = commentFiles(ROOT)
  .map((file) => file.path ?? file)
  .filter((path) => !path.endsWith(".sh"));
for (let at = 0; at < paths.length; at += BATCH) {
  const inputs = paths.slice(at, at + BATCH).map((path) => ({
    path,
    source: readFileSync(join(ROOT, path), "utf8"),
  }));
  sourceTrees(inputs).forEach((tree, index) => {
    const { path, source } = inputs[index];
    if (!TEST.test(path)) return countSource(tree, source);
    counts["test files"]++;
    counts["comments in test files"] += commentBlocks(tree, source).length;
  });
}
for (const [name, count] of Object.entries(counts))
  console.log(`${name}: ${count}`);
