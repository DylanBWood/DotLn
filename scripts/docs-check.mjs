#!/usr/bin/env node
import { sha256Hex as hash } from "./lib/helpers.mjs";

import {
  existsSync,
  lstatSync,
  realpathSync,
  statSync,
  writeFileSync,
} from "node:fs";
import { dirname, join, relative, resolve, sep } from "node:path";
import {
  HOME_DIRECTORY,
  isMarkdownName,
  isRecordName,
  privatePathLines,
  PRIVATE_PATH,
} from "./lib/private-paths.mjs";
import {
  CONFIG_FILENAME,
  configuredRoots,
  docPath,
  docRelative,
  EXTENSIONS_ROOT,
  extensionPath,
  findLaunchpad,
  loadConfig,
  stopLevel,
} from "./lib/config.mjs";
import {
  ADVISED_STOPS_LINE,
  failuresByLevel,
  stopAdvisory,
} from "../packages/skeleton/src/stops.mjs";
import { runGit, runGitPathList } from "./lib/git.mjs";
import {
  amendedFrontPageScope,
  branchFrontPage,
} from "./lib/front-page-scope.mjs";
import {
  isMainModule,
  documentEntry,
  readDocumentInput,
  readDocumentDirectory,
  readDocumentJson,
} from "./lib/paths.mjs";
import { formFindings } from "./lib/form-tables.mjs";
import { readDecisions } from "./lib/meta.mjs";
import {
  addsLine,
  branchChanges,
  readChangedText,
} from "./lib/branch-changes.mjs";
import { PARAGRAPH_WORDS, paragraphWordsKey } from "./lib/process-budget.mjs";
import { readFeatures } from "./lib/features.mjs";
import { verbatimScreen } from "./lib/verbatim-screen.mjs";
import {
  RELEASE_HISTORY,
  checkReleaseHistory,
  historyCommand,
  historyEnd,
  historyStart,
  markerLine,
} from "./lib/release-history.mjs";
import {
  decodeCharacterReferences as decodeReferences,
  inlineSource,
  isCommentLine,
  keepParsedDocuments,
  markdownCodeBlocks,
  markdownHeadings,
  markdownLinks,
  markdownNodes as nodes,
  markdownText as renderedText,
  nodeSource,
  parseMarkdown,
  parseMarkdownWithExtensions,
  withoutHtmlComments,
} from "./lib/markdown-links.mjs";
import { documentReport } from "./lib/document-kinds.mjs";
import { markdownScreen } from "./lib/markdown-screen.mjs";
import { roundFindingFailures } from "./lib/round-findings.mjs";
import { areaNoteFailures } from "./lib/area-notes.mjs";
import {
  moveIndex,
  referencePath,
  reusedPaths,
} from "./lib/document-moves.mjs";

export { markdownLinks };

const normalized = (value) => value.replace(/\s+/g, " ").trim();
const inside = (root, path) =>
  path === root || path.startsWith(`${root}${sep}`);

const start = (node) => node.position.start.offset;
const end = (node) => node.position.end.offset;
function headingRecords(ast) {
  const seen = new Set();
  return [...nodes(ast)]
    .filter((node) => node.type === "heading")
    .map((node) => {
      // The text is trimmed before its punctuation is removed, as GitHub
      // does: a character removed beside a space at either end leaves a
      // hyphen there, as the decisions index writes its fragments too.
      const base = renderedText(node)
        .replace(/\r?\n/g, " ")
        .trim()
        .toLowerCase()
        .replace(/[^\p{L}\p{N}\p{M}\p{Pc} -]/gu, "")
        .replace(/ /g, "-");
      let anchor = base,
        suffix = 1;
      while (seen.has(anchor)) anchor = `${base}-${suffix++}`;
      seen.add(anchor);
      return { node, anchor, level: node.depth, start: start(node) };
    });
}
// `file` is relative to the configured product root, never just its basename.
export function productContent(file, source) {
  const totalBytes = Buffer.byteLength(source);
  // The parser discards leading BOMs before assigning offsets. Slice the
  // same text, but keep every BOM's three bytes in the document's total.
  source = source.replace(/^\uFEFF+/, "");
  const ast = parseMarkdown(source),
    failures = [],
    ranges = [];
  const titles = headingRecords(ast);
  // One generated block is registered, by product path and marker name: the
  // roadmap's release history (WO-086), whose rows the check below compares
  // with their recorded tags. Any other marker pair, and this one anywhere
  // else or malformed, exempts nothing; no heading exempts anything.
  if (file === RELEASE_HISTORY.product) {
    const mentions = source.split("\n").filter(markerLine).length;
    const markers = ast.children.filter(
      (node) =>
        node.type === "html" &&
        [historyStart, historyEnd].includes(node.value.trim()),
    );
    if (
      mentions === 2 &&
      markers.length === 2 &&
      markers[0].value.trim() === historyStart &&
      markers[1].value.trim() === historyEnd
    )
      ranges.push([start(markers[0]), end(markers[1])]);
    else if (mentions)
      failures.push(
        `the registered ${RELEASE_HISTORY.marker} block needs exactly one ordered pair of top-level marker lines; until then it exempts nothing`,
      );
  }
  ranges.sort((a, b) => a[0] - b[0]);
  const merged = [];
  for (const range of ranges) {
    const last = merged.at(-1);
    if (last && range[0] <= last[1]) last[1] = Math.max(last[1], range[1]);
    else merged.push([...range]);
  }
  const exempt = (node) =>
    merged.some(([left, right]) => start(node) >= left && start(node) < right);
  const shapes = [];
  for (const title of titles) {
    const text = inlineSource(source, title.node).trim();
    if (
      !exempt(title.node) &&
      [2, 3].includes(title.node.depth) &&
      /^Candidate —(?:\s|$)/u.test(text)
    )
      shapes.push({
        kind: "candidate",
        heading: title.anchor,
        label: normalized(text),
      });
  }
  for (const node of nodes(ast)) {
    if (node.type !== "paragraph" || exempt(node)) continue;
    const strong = node.children[0];
    if (strong?.type !== "strong") continue;
    const label = normalized(inlineSource(source, strong));
    if (
      /\([^)]*\d{4}-\d{2}-\d{2}[^)]*\)\s*:/.test(label) ||
      /operator direction/i.test(label)
    )
      shapes.push({
        kind: "receipt",
        heading:
          titles.findLast((row) => row.start < start(node))?.anchor ?? "",
        label,
      });
  }
  const exemptBytes = merged.reduce(
    (sum, [left, right]) => sum + Buffer.byteLength(source.slice(left, right)),
    0,
  );
  return {
    bytes: totalBytes - exemptBytes,
    exemptBytes,
    shapes,
    failures,
  };
}

function anchors(source) {
  const ast = parseMarkdown(source);
  const result = new Set(headingRecords(ast).map((row) => row.anchor));
  for (const node of nodes(ast)) {
    if (node.type !== "html") continue;
    const html = withoutHtmlComments(node.value, "", false);
    for (const match of html.matchAll(
      /<[a-z][\w:-]*\b[^>]*?\s(?:id|name)\s*=\s*(?:"([^"]+)"|'([^']+)'|([^\s"'=<>`]+))[^>]*>/gi,
    ))
      result.add(match[1] ?? match[2] ?? match[3]);
  }
  return result;
}

function documentFiles(root, accepts, includeRoot = false) {
  const roots = Object.values(loadConfig(root).roots).map((path) =>
    resolve(root, path),
  );
  const privateRoots = [
    docPath(root, "intake"),
    docPath(root, "control", "local"),
  ];
  return [
    ...new Set(
      runGitPathList(root, [
        "ls-files",
        "-z",
        "--cached",
        "--others",
        "--exclude-standard",
      ]),
    ),
  ]
    .filter(
      (file) =>
        accepts(file) &&
        ((includeRoot && dirname(file) === ".") ||
          roots.some((path) => inside(path, resolve(root, file)))) &&
        !privateRoots.some((path) => inside(path, resolve(root, file))) &&
        documentEntry(root, file),
    )
    .sort();
}

export function markdownFiles(root) {
  return documentFiles(root, isMarkdownName, true);
}

export function recordFiles(root) {
  return documentFiles(root, isRecordName);
}

/** Every regular file under the reserved root that is committed or would
 * be. The document checks leave that root to the instance, save the screens
 * for what must not leave a repository: the private-path screen reads each
 * file there, whatever its kind, Markdown by the rule for a document and
 * anything else by the rule for a record. */
export function extensionFiles(root) {
  return [
    ...new Set(
      runGitPathList(root, [
        "ls-files",
        "-z",
        "--cached",
        "--others",
        "--exclude-standard",
        "--",
        EXTENSIONS_ROOT,
      ]),
    ),
  ]
    .filter(
      (file) =>
        extensionPath(file) &&
        lstatSync(join(root, file), { throwIfNoEntry: false })?.isFile(),
    )
    .sort();
}

// A listed entry may be a link to a directory or unreadable; every reader of
// the listing refuses it by its repository-relative path, never by the
// absolute one the system error carries.
function readListed(root, file) {
  return readDocumentInput(
    root,
    file,
    isMarkdownName(file) ? "document" : "record",
  );
}

function privateLinkText(href) {
  let decoded = href;
  try {
    decoded = decodeURIComponent(href);
  } catch {
    /* Keep the original invalid URL for classification. */
  }
  return PRIVATE_PATH.test(href) || PRIVATE_PATH.test(decoded)
    ? "<private path>"
    : href;
}

/** `parsed` may hold links already read from a file, so the document kinds
 * and this check parse each page once. */
export function linkFailures(root, files = markdownFiles(root), parsed) {
  const failures = [],
    cache = new Map();
  const physicalRoot = realpathSync(root);
  // A moved document keeps its bytes: the shared reference resolution reads
  // its relative links from the directory it was written in, and a link to a
  // moved document's old path reaches it through the map, as the kinds,
  // reader bindings and entry points read the same link.
  const moved = moveIndex(root);
  for (const file of files) {
    const found = parsed?.get(file) ?? markdownLinks(readListed(root, file));
    for (const { href, line } of found) {
      if (/^[a-z][a-z0-9+.-]*:|^\/\//i.test(href)) continue;
      let pathname, fragment;
      try {
        const [pathQuery, ...parts] = href.split("#");
        pathname = decodeURIComponent(pathQuery.split("?")[0]);
        fragment = decodeURIComponent(parts.join("#"));
      } catch {
        failures.push({ file, href, line, reason: "invalid URL encoding" });
        continue;
      }
      // Relative navigation is judged in the repository file's context,
      // including PR body sources. Publishing does not rewrite their links.
      const target = join(
        root,
        pathname ? referencePath(moved, file, pathname) : file,
      );
      const fail = (reason) => failures.push({ file, href, line, reason });
      if (!inside(root, target)) {
        fail("destination escapes the repository");
        continue;
      }
      let targetInfo;
      try {
        targetInfo = statSync(target, { throwIfNoEntry: false });
        if (!targetInfo) {
          fail("missing file");
          continue;
        }
        if (!inside(physicalRoot, realpathSync(target))) {
          fail("destination escapes the repository through a symlink");
          continue;
        }
      } catch (error) {
        fail(`destination is unreadable (${error.code ?? "unreadable"})`);
        continue;
      }
      if (!fragment || !/\.md$/i.test(target)) continue;
      if (!targetInfo.isFile()) {
        fail("anchor target is not a file");
        continue;
      }
      if (
        [docPath(root, "intake"), docPath(root, "control", "local")].some(
          (path) => inside(path, target),
        )
      ) {
        fail("anchor target is private");
        continue;
      }
      if (!cache.has(target)) {
        const content = readListed(root, relative(root, target));
        cache.set(target, {
          lines: content.trimEnd().split("\n").length,
          anchors: anchors(content),
        });
      }
      const anchorInfo = cache.get(target);
      const lineAnchor = /^L(\d+)(?:-L(\d+))?$/.exec(fragment);
      if (
        lineAnchor &&
        Number(lineAnchor[1]) > 0 &&
        Number(lineAnchor[2] ?? lineAnchor[1]) >= Number(lineAnchor[1]) &&
        Number(lineAnchor[2] ?? lineAnchor[1]) <= anchorInfo.lines
      )
        continue;
      if (!anchorInfo.anchors.has(fragment)) fail("missing anchor");
    }
  }
  return failures;
}

const shapeKey = (shape) => JSON.stringify(shape);
const dispatchKey = (row) => `${row.path}#${row.id}`;
export const dispatchFingerprint = (row) => hash(row.dispatch);
export const validDispatch = (value) => {
  if (typeof value !== "string") return false;
  const match =
    /^(?:planning|ideation|resume|scope expand|conversation only|quality pass|analysis|operator override):([^\r\n\u2028\u2029]*)$/.exec(
      value,
    );
  return Boolean(
    match && [...match[1].trim()].length <= 240 && match[1].trim().length,
  );
};

// A prospective advisory with content fingerprints for historical records.
// The output names records and never repeats the attributed words. A field an
// operator-named key attributes needs no quotation to count; a paraphrase
// marked as one does not count.
const PARAPHRASED = /^Paraphrase:/u;
const OPERATOR_FIELD = /^operator[A-Z]/u;
const CAPTURE_DIGEST = /^sha256:[0-9a-f]{64}$/u;
const attributedWords = (text) =>
  /\boperator\b[^.!?]*(?:["“]|(?:\s|:)['‘])/iu.test(normalized(text));
const quotedDispatch = (text) => /["“]|(?:^|[\s:])['‘]/u.test(text);
const OPERATOR_WORD_CLASSES = [
  "attributed-speech",
  "incidental-json",
  "incidental-code",
  "document-term",
];
/** Classification changes the advisory, never a historical record's key or
 * fingerprint. Uncertain prose stays attributed speech rather than being
 * hidden by a narrower lexical heuristic. */
const operatorWordClass = (text, dispatch = "", syntax = text) => {
  let code = false;
  let json = false;
  const ast = parseMarkdown(`${syntax}\n${dispatch}`);
  const prose = [...nodes(ast)]
    .filter((node) => node.type === "paragraph")
    .map((node) =>
      renderedText(node, " ", {
        code: (value) => {
          code = true;
          // A whole quoted response keeps its attribution even when formatted
          // as inline code. Assignments and other embedded code stay incidental.
          return /^(?:"[\s\S]*"|“[\s\S]*”|'[\s\S]*'|‘[\s\S]*’)$/.test(
            value.trim(),
          )
            ? value
            : " ";
        },
      }),
    )
    .join(" ");
  for (const node of nodes(ast))
    if (node.type === "code") {
      if (node.lang?.toLowerCase() === "json") json = true;
      else code = true;
    }
  const withoutJson = prose.replace(/\{[^{}]*\}/gu, (value) => {
    try {
      JSON.parse(value);
      json = true;
      return " ";
    } catch {
      return value;
    }
  });
  const speechCue =
    /\boperator\b[^.!?]*\b(?:said|says|replied|responded|answered|wrote|message|words|told|stated)\b/iu;
  if (speechCue.test(withoutJson) && quotedDispatch(`${text} ${dispatch}`))
    return "attributed-speech";
  if (!attributedWords(withoutJson) && !quotedDispatch(withoutJson)) {
    if (json) return "incidental-json";
    if (code) return "incidental-code";
  }
  // Named document tokens account only for their own quote characters.
  // Any remaining quote keeps mixed or uncertain prose attributed, including
  // speech verbs that the positive cue list does not happen to enumerate.
  const documentTerm =
    /\b(?:term|label|field|heading|section|command|flag|key|property|column|path|category)\s*(?:named|called|is|was|:)?\s*["“‘'][^"”‘’']+["”‘’']|["“‘'][^"”‘’']+["”‘’']\s+(?:term|label|field|heading|section|command|flag|key|property|column|path)\b/giu;
  const withoutTerms = withoutJson.replace(documentTerm, " ");
  if (withoutTerms !== withoutJson && !quotedDispatch(withoutTerms))
    return "document-term";
  // Operator-named fields attribute even an unquoted value by their key.
  return "attributed-speech";
};
const captureCitation = (text) =>
  /(?:SHA-256[\s:()=-]*(?:sha256:)?|--capture-hash[\s=]+(?:sha256:)?)[a-f0-9]{64}\b/iu.test(
    text,
  );
function* provenanceRecords(paragraph, source) {
  // Several header fields can share a paragraph. Only a bold label at a
  // line boundary starts a field; inline bold prose stays in its record.
  const fields = paragraph.children
    .map((child, index) => ({ child, index, label: renderedText(child) }))
    .filter(
      ({ child, label }) =>
        child.type === "strong" &&
        /^[^:\r\n]+:$/u.test(label) &&
        /(?:^|\n)[\t ]*$/u.test(source.slice(start(paragraph), start(child))),
    );
  const textBetween = (from, to) =>
    paragraph.children
      .slice(from, to)
      .map((child) => renderedText(child))
      .join("")
      .trimEnd();
  const syntaxBetween = (from, to) =>
    paragraph.children
      .slice(from, to)
      .map((child) => source.slice(start(child), end(child)))
      .join("");
  // A field's own lines, so an edit to another field of the same header
  // leaves this one's record unchanged; a line break that ends the field
  // belongs to the next field's line.
  const linesBetween = (from, to) => {
    const children = paragraph.children.slice(from, to);
    const first = children[0]?.position;
    const last = children.at(-1)?.position;
    if (!first || !last) return undefined;
    const trailing = /\n[\t ]*$/u.test(
      source.slice(start(children.at(-1)), end(children.at(-1))),
    );
    return {
      line: first.start.line,
      endLine: Math.max(first.start.line, last.end.line - (trailing ? 1 : 0)),
    };
  };
  // Preserve the original plain-label standalone paragraph form too.
  const leading = textBetween(0, fields[0]?.index);
  if (/^(?:Nomination )?Provenance:/iu.test(leading))
    yield {
      text: leading,
      syntax: syntaxBetween(0, fields[0]?.index),
      lines: linesBetween(0, fields[0]?.index),
    };
  for (let index = 0; index < fields.length; index++)
    if (/^(?:Nomination )?Provenance:$/iu.test(fields[index].label))
      yield {
        text: textBetween(fields[index].index, fields[index + 1]?.index),
        syntax: syntaxBetween(fields[index].index, fields[index + 1]?.index),
        lines: linesBetween(fields[index].index, fields[index + 1]?.index),
      };
}
/** Each decisions file split at its second-level headings, each part with
 * the line it starts on. Moved rows carry the text readDecisions verified
 * against their immutable binding; their former local path need not exist. */
function decisionSections(root, rows) {
  const sections = new Map();
  for (const row of rows) {
    if (sections.has(row.path)) continue;
    const source = row.targetRecord
      ? row.recordSource
      : readListed(root, row.path);
    const headings = markdownHeadings(source).filter(
      (heading) => heading.depth === 2,
    );
    const starts = [0, ...headings.map((heading) => heading.start)];
    sections.set(
      row.path,
      starts.map((from, index) => ({
        text: source.slice(from, starts[index + 1] ?? source.length),
        line: index ? headings[index - 1].line : 1,
        title: index ? headings[index - 1].title : null,
      })),
    );
  }
  return sections;
}

/** One decision's section and the local lines it spans; a moved record is
 * not in this checkout, so it spans none. */
function decisionSection(sections, row) {
  const part = sections
    .get(row.path)
    ?.find(
      ({ title }) =>
        title !== null && new RegExp(`^${row.id}\\b`, "u").test(title),
    );
  return {
    section: part?.text ?? "",
    lines:
      part && !row.targetRecord
        ? {
            line: part.line,
            endLine: part.line + Math.max(0, part.text.split("\n").length - 2),
          }
        : undefined,
  };
}

export function operatorWordFindings(root, files) {
  const findings = [];
  // Each record names the lines it spans, so the gate can tell a record a
  // branch adds or changes from one it only carries.
  const push = (
    file,
    record,
    text,
    dispatch = "",
    lines,
    syntax = text,
    wordClass,
  ) =>
    findings.push({
      file,
      record,
      fingerprint: hash(normalized(JSON.stringify([text, dispatch]))),
      wordClass: wordClass ?? operatorWordClass(text, dispatch, syntax),
      ...(lines ? { line: lines.line, endLine: lines.endLine } : {}),
    });
  const check = (
    file,
    record,
    text,
    dispatch = "",
    captureText = text,
    syntax = text,
    lines,
  ) => {
    if (
      (!attributedWords(text) && !quotedDispatch(dispatch)) ||
      captureCitation(captureText)
    )
      return;
    push(file, record, text, dispatch, lines, syntax);
  };
  const spanOf = (node) =>
    node.position
      ? { line: node.position.start.line, endLine: node.position.end.line }
      : undefined;
  if (documentEntry(root, docRelative(root, "workOrders")))
    for (const name of readDocumentDirectory(
      root,
      docRelative(root, "workOrders"),
    )
      .filter((name) => /^WO-\d{3}.*\.md$/u.test(name))
      .sort()) {
      const file = docRelative(root, "workOrders", name),
        source = readListed(root, file);
      // Every provenance field counts in document order, whether or not it
      // attributes words, so a record's key never depends on an earlier one.
      let ordinal = 0;
      for (const node of nodes(parseMarkdown(source))) {
        if (node.type !== "paragraph") continue;
        for (const { text, syntax, lines } of provenanceRecords(node, source))
          check(
            file,
            ++ordinal === 1 ? "provenance" : `provenance-${ordinal}`,
            text,
            "",
            text,
            syntax,
            lines ?? spanOf(node),
          );
      }
    }
  // A decisions file is read and split once for all of its records.
  const decisionRows = readDecisions(root);
  const sections = decisionSections(root, decisionRows);
  for (const row of decisionRows) {
    const { section, lines } = decisionSection(sections, row);
    // Every fenced block, the JSON record among them, is removed whole as the
    // parser bounds it, so a backquote run inside a string opens nothing.
    let prose = section;
    for (const block of markdownCodeBlocks(section).reverse())
      prose = prose.slice(0, block.start) + prose.slice(block.end);
    const captureText = JSON.stringify(row) + prose;
    check(
      row.path,
      row.id,
      `${row.decision}\n${prose}`,
      row.dispatch,
      captureText,
      undefined,
      lines,
    );
    // The fields that quote words are read too, each under its own record.
    const fields = [
      ...(Array.isArray(row.evidence) ? row.evidence : []).map(
        (text, index) => [`evidence-${index + 1}`, text],
      ),
      ...(Array.isArray(row.rejected) ? row.rejected : []).map(
        (entry, index) => [`rejected-${index + 1}.reason`, entry?.reason],
      ),
      ...["reason", "misread", "meant"].map((key) => [key, row[key]]),
    ];
    for (const [key, text] of fields)
      if (typeof text === "string")
        check(
          row.path,
          `${row.id}/${key}`,
          text,
          "",
          captureText,
          undefined,
          lines,
        );
    // An operator-named field attributes its value by its key alone.
    for (const key of Object.keys(row)) {
      if (!OPERATOR_FIELD.test(key) || key === "operatorQuote") continue;
      const values = [row[key]].flat();
      values.forEach((value, index) => {
        if (
          typeof value !== "string" ||
          PARAPHRASED.test(value) ||
          captureCitation(captureText)
        )
          return;
        push(
          row.path,
          `${row.id}/${key}${values.length > 1 ? `-${index + 1}` : ""}`,
          value,
          "",
          lines,
          value,
          "attributed-speech",
        );
      });
    }
  }
  // Reports and planning documents: each paragraph that attributes words is a
  // record keyed by its own content, so an insertion above it keeps its key.
  const documentRoots = ["verifications", "finalReviews", "planning"].map(
    (key) => docPath(root, key),
  );
  for (const file of files ?? markdownFiles(root)) {
    const absolute = resolve(root, file);
    if (!documentRoots.some((path) => inside(path, absolute))) continue;
    const source = readListed(root, file);
    if (!/operator/iu.test(source)) continue;
    const seen = new Map();
    for (const node of nodes(parseMarkdown(source))) {
      if (node.type !== "paragraph") continue;
      const text = renderedText(node);
      if (!attributedWords(text) || captureCitation(text)) continue;
      const base = `paragraph-${hash(normalized(text)).slice(0, 12)}`;
      const count = (seen.get(base) ?? 0) + 1;
      seen.set(base, count);
      push(
        file,
        count === 1 ? base : `${base}-${count}`,
        text,
        "",
        spanOf(node),
        source.slice(start(node), end(node)),
      );
    }
  }
  return findings;
}

/** The verbatim screen's findings as one line for each file, in the order
 * the files first appear: `line(file, runs)` writes a file's line from its
 * runs, lowest line first. */
export function foldVerbatimRuns(findings, line) {
  const byFile = new Map();
  for (const finding of findings) {
    if (!byFile.has(finding.file)) byFile.set(finding.file, []);
    byFile.get(finding.file).push(finding);
  }
  return [...byFile].map(([file, runs]) =>
    line(
      file,
      [...runs].sort((a, b) => a.line - b.line),
    ),
  );
}
const plural = (count, noun) => `${count} ${noun}${count === 1 ? "" : "s"}`;

/** A typed operator quotation must carry the capture digest of the words it
 * quotes; one that lacks it is a failure, never an advisory. A quotation a
 * branch adds is written only because the operator asked to save that
 * message, so it also names the capture of that request in `requestedIn`
 * (`changed` says which records the branch adds or changes; a record written
 * before keeps the shape it was written in). */
export function operatorQuoteFailures(rows, changed = () => false) {
  const failures = [];
  for (const row of rows) {
    if (row.operatorQuote === undefined) continue;
    const requested = changed(row);
    [row.operatorQuote].flat().forEach((quote, index) => {
      if (!(
        quote &&
        typeof quote === "object" &&
        typeof quote.text === "string" &&
        quote.text.trim() &&
        CAPTURE_DIGEST.test(quote.captureSha256 ?? "")
      ))
        failures.push(
          `${row.path}#${row.id}: operatorQuote ${index + 1} needs text and captureSha256 (sha256:<digest> of the captured words in ignored intake); paraphrase instead of quoting`,
        );
      else if (requested && !CAPTURE_DIGEST.test(quote.requestedIn ?? ""))
        failures.push(
          `${row.path}#${row.id}: operatorQuote ${index + 1} needs requestedIn (sha256:<digest> of the ignored capture holding the operator's request to save that message); paraphrase instead of quoting`,
        );
    });
  }
  return failures;
}

/** The typed quotations each record file carries that the operator asked to
 * save, each located at the source span of its own text value (a line and the
 * columns of its JSON string there): the verbatim screen's one exception,
 * which holds over those characters alone, so the same words copied anywhere
 * else, its own decision's prose included, are screened. A quotation whose
 * text value is not found as written is no exception. */
export function requestedQuotes(rows, sections) {
  const quotes = new Map();
  for (const row of rows) {
    if (row.targetRecord || row.operatorQuote === undefined) continue;
    const { section, lines } = decisionSection(sections, row);
    if (!lines) continue;
    // The record's text values after its operatorQuote key, in source order,
    // each read through its own JSON escapes; the quotations claim them in
    // array order, so two equal quotations claim two values.
    const block = markdownCodeBlocks(section).find(
      (candidate) => candidate.lang === "json",
    );
    if (!block) continue;
    const contentStart =
      block.start + section.slice(block.start).indexOf("\n") + 1;
    // The text values under operatorQuote, in source order, each with the
    // source JSON.parse read it from (its escapes as written).
    const sources = [];
    try {
      JSON.parse(block.value, function (key, value, context) {
        if (key === "text" && context?.source !== undefined)
          sources.push({ value, source: context.source });
        return value;
      });
    } catch {
      continue;
    }
    const quoteFrom = section.indexOf("operatorQuote", contentStart);
    if (quoteFrom < 0) continue;
    const values = [];
    let cursor = quoteFrom;
    for (const { value, source } of sources) {
      const at = section.indexOf(source, cursor);
      if (at < 0) continue;
      cursor = at + source.length;
      values.push({
        value,
        offset: at,
        length: source.length,
      });
    }
    let next = 0;
    for (const quote of [row.operatorQuote].flat()) {
      if (typeof quote?.text !== "string") continue;
      const at = values.findIndex(
        (value, index) => index >= next && value.value === quote.text,
      );
      if (at < 0) continue;
      next = at + 1;
      if (
        !CAPTURE_DIGEST.test(quote.captureSha256 ?? "") ||
        !CAPTURE_DIGEST.test(quote.requestedIn ?? "")
      )
        continue;
      const { offset, length } = values[at];
      const before = section.slice(0, offset).split("\n");
      if (!quotes.has(row.path)) quotes.set(row.path, []);
      quotes.get(row.path).push({
        captureSha256: quote.captureSha256,
        line: lines.line + before.length - 1,
        start: before.at(-1).length,
        end: before.at(-1).length + length,
      });
    }
  }
  return quotes;
}

const homePathBaseline = (baseline) => {
  const homePaths = baseline.homePaths ?? {};
  if (
    homePaths === null ||
    typeof homePaths !== "object" ||
    Array.isArray(homePaths) ||
    Object.values(homePaths).some(
      (list) =>
        !Array.isArray(list) ||
        list.some((fingerprint) => !/^[0-9a-f]{64}$/u.test(fingerprint)),
    )
  )
    throw new Error(
      "Historical home-path exceptions require a file and SHA-256 line fingerprints",
    );
  return homePaths;
};

export function homePathFindings(root, files = markdownFiles(root)) {
  const findings = [];
  for (const file of files) {
    const source = readListed(root, file);
    // A file under the reserved root is read whatever its name: Markdown
    // by its own rule, anything else by the rule for a record.
    const matches =
      extensionPath(file) && !isMarkdownName(file)
        ? privatePathLines(file, source, HOME_DIRECTORY)
        : privatePathLines(file, source);
    if (!matches.length) continue;
    const lines = source.split("\n");
    for (const line of matches)
      findings.push({
        file,
        line,
        fingerprint: hash(normalized(lines[line - 1])),
      });
  }
  return findings;
}

// Rewriting can consume only existing fingerprints. A new private-path line
// is corrected at its source, never admitted by the maintenance command.
export function shrinkHomePathBaseline(root) {
  const path = docRelative(root, "control", "doc-baseline.json");
  const baseline = readDocumentJson(root, path);
  if (baseline.schemaVersion !== 1)
    throw new Error("Unsupported document control schema");
  const admitted = homePathBaseline(baseline);
  const remaining = new Map(
    Object.entries(admitted).map(([file, list]) => [file, [...list]]),
  );
  const lines = {};
  for (const row of homePathFindings(root, [
    ...markdownFiles(root),
    ...recordFiles(root),
    ...extensionFiles(root),
  ])) {
    const available = remaining.get(row.file) ?? [];
    const at = available.indexOf(row.fingerprint);
    if (at < 0)
      throw new Error(
        `${row.file}:${row.line}: a new private-path line is fixed, never baselined; replace it with a repository-relative path or placeholder`,
      );
    available.splice(at, 1);
    (lines[row.file] ??= []).push(row.fingerprint);
  }
  const written = Object.fromEntries(
    Object.entries(lines).sort(([a], [b]) => a.localeCompare(b)),
  );
  writeFileSync(
    join(root, path),
    JSON.stringify({ ...baseline, homePaths: written }, null, 2) + "\n",
  );
  const count = (rows) =>
    Object.values(rows).reduce((total, list) => total + list.length, 0);
  return {
    path,
    files: Object.keys(written).length,
    lines: count(written),
    removed: count(admitted) - count(written),
  };
}

export function operatorWordAdvisories(root, baseline = {}, files) {
  const findings = operatorWordFindings(root, files);
  const current = findings.filter(
    (row) => baseline[`${row.file}#${row.record}`] !== row.fingerprint,
  );
  return {
    current: current.length,
    historical: findings.length - current.length,
    currentByClass: Object.fromEntries(
      OPERATOR_WORD_CLASSES.map((wordClass) => [
        wordClass,
        current.filter((row) => row.wordClass === wordClass).length,
      ]),
    ),
    rows: current,
  };
}

// The front page is owned, not appended to. The control record names the
// page, the marker pairs of its generated blocks (written by commands, never
// by hand) and the "What runs today" section with its line budget, one
// sentence per physical line. The record that governs is the one at the merge
// base with main, so a branch cannot switch the guard off by editing the
// record; the working-tree record is read only when the base has none, which
// is the one branch that installs the guard. A change to the page outside the
// generated blocks, or to the record itself, is admitted only when the
// branch's order declares the page in its leading header. Without any record
// there is no judgment; without a resolvable base only the shape, the budget
// and the identifier screen are judged.
export const FRONT_PAGE_CONTROL = "front-page.json";
const FRONT_PAGE_BASE = "main";
const exactMarker = (text) =>
  isCommentLine(text) && !text.includes("\n") && text === text.trim();
function parseFrontPageControl(text, label) {
  let control;
  try {
    control = JSON.parse(text);
  } catch {
    return {
      failure: `${label}: invalid front-page control record: invalid JSON`,
    };
  }
  const section = control?.whatRunsToday;
  const problem =
    control?.schemaVersion !== 1
      ? "schemaVersion must be 1"
      : typeof control.page !== "string" || !control.page.endsWith(".md")
        ? "page must name a Markdown file"
        : !Array.isArray(control.generatedBlocks) ||
            control.generatedBlocks.some(
              (block) => !exactMarker(block?.start) || !exactMarker(block?.end),
            )
          ? "generatedBlocks must list objects whose start and end are exact HTML comment lines"
          : !exactMarker(section?.start) || !exactMarker(section?.end)
            ? "whatRunsToday.start and whatRunsToday.end must be exact HTML comment lines"
            : control.generatedBlocks.some(
                  (block) =>
                    [block.start, block.end].includes(section.start) ||
                    [block.start, block.end].includes(section.end),
                )
              ? "whatRunsToday markers cannot also bound a generated block"
              : !Number.isSafeInteger(section.lineBudget) ||
                  section.lineBudget < 1
                ? "whatRunsToday.lineBudget must be a positive integer"
                : null;
  return problem
    ? { failure: `${label}: invalid front-page control record: ${problem}` }
    : { control };
}
// The page's lines with every generated block's interior removed, each with
// its line number, so two versions differ only where hands, not commands,
// wrote, and a finding can name its line.
function outsideGeneratedBlocks(text, blocks) {
  const lines = text.split("\n").map((line) => line.replace(/\r$/, ""));
  const kept = [];
  let skipping = null;
  lines.forEach((line, index) => {
    if (skipping) {
      if (line === skipping) skipping = null;
      else return kept.at(-1).interior.push(line);
    }
    const block = blocks.find((entry) => entry.start === line);
    kept.push({ line, number: index + 1, ...(block ? { interior: [] } : {}) });
    if (block) skipping = block.end;
  });
  // A block whose end never comes is reported by the caller instead of
  // masking the rest of the page. A block's opening row carries the lines it
  // encloses as `interior`, so the section rules can read them.
  return Object.assign(kept, { unterminated: skipping });
}
const WHAT_RUNS_HEADING = "## What runs today";
// The guard judges the page as GitHub will show it, and GitHub's renderer is
// not the check's parser: rendering pages through GitHub shows the two
// disagree on where raw HTML begins and ends, on comments and references
// inside it, on elements GitHub hides, and on spellings the parser extends
// beyond GitHub's grammar (the corpus records each case). So the guard closes
// those surfaces instead of modelling them: the page holds no raw HTML outside
// code and its marker lines, and none of the parser's extensions. Each counted
// line is read twice, from the parser's rendering and from its raw source with
// the markup removed, and must be one sentence in both. The section's name is
// searched for in every parsed heading and in every raw line that could render
// as a heading.
//
// Inline node types whose rendered text the check knows: a reader sees the
// node's own value (text, inline code), its children's text (emphasis,
// strong, strikethrough, links and the link references the parser forms only
// for a label the page defines), an image, or a line break. The list is
// closed: a counted line holding any other type is refused rather than judged
// without that text, and each refusal names the fix.
const PROSE_INLINE = new Set([
  "text",
  "inlineCode",
  "emphasis",
  "strong",
  "delete",
  "link",
  "linkReference",
  "image",
  "imageReference",
  "break",
]);
// The pinned parser's extensions, which GitHub does not share: the page holds
// none of them anywhere, since each reads text GitHub shows another way.
const UNSHARED = new Set([
  "frontMatter",
  "math",
  "inlineMath",
  "liquidNode",
  "wikiLink",
]);
const NODE_FIX = {
  html: "raw HTML; write it as Markdown, put it in inline code, or escape the bracket as \\<",
  frontMatter: "front matter, which GitHub shows as page text; remove it",
  math: "a math block; put the expression in a fenced code block",
  liquidNode:
    "a template tag; escape its first brace with a backslash or put it in inline code",
  wikiLink:
    "a wiki link; escape its first bracket with a backslash or write a Markdown link",
  inlineMath:
    "inline math; escape each dollar sign with a backslash or put the expression in inline code",
  footnoteReference:
    "a footnote, whose note renders at the page foot outside the count; fold the note into the sentence",
};
const nodeFix = (type) =>
  NODE_FIX[type] ?? `a ${type} node; write it as Markdown text`;
// What a block between the markers is, and how to make it a counted sentence.
const BLOCKS = {
  list: "a list; drop the list marker and write each item as its own sentence",
  heading: "a heading; the section has no subheadings",
  html: "raw HTML; remove it, and keep notes for maintainers in the order's evidence",
  definition:
    "a link reference definition; move it to the end of the page or write an inline link",
  blockquote: "a block quote; drop the > and write the sentence plainly",
  code: "a code block; quote the code inline in a sentence",
  table: "a table; write each row's fact as its own sentence",
  thematicBreak: "a thematic break; remove it",
};
// The rendered text of a paragraph or heading, or the first descendant type
// outside the closed list.
export function proseText(node, breakText = " ") {
  const refused = [...nodes(node)].find(
    (child) => child !== node && !PROSE_INLINE.has(child.type),
  );
  return refused
    ? { refused: refused.type }
    : { text: renderedText(node, breakText) };
}
// Raw HTML: a "<" that starts a tag, comment, declaration or processing
// instruction. An autolink such as <https://…> or <name@host> is a link, and an
// escaped "\<" is text.
const HTML_OPENER =
  /(?<!\\)<(?=[A-Za-z/!?])(?!(?:[A-Za-z][A-Za-z0-9+.-]{1,31}:[^\s<>]*|[^\s<>@]+@[^\s<>@]+)>)/;
const withoutCodeSpans = (line) => line.replace(/(`+)(.+?)\1(?!`)/g, "");
// GitHub draws an emoji shortcode such as :rocket: as a picture. In a counted
// line it is refused, so the emoji itself is judged as a character; in a
// heading the name is read both with the picture and as typed.
// An alias that starts with a digit holds a letter, so a time such as 10:30:45
// is not one.
const SHORTCODE =
  ":(?:[a-z][a-z0-9_+-]*|[0-9][a-z0-9_+-]*[a-z_][a-z0-9_+-]*|\\+1|-1|100|1234):";
// Two names are the same when their letters and digits agree once invisible
// characters are removed and compatibility normalization and case folding
// applied. A look-alike letter from another script is a different letter, and
// so a different name.
const SECTION_NAME = "whatrunstoday";
const nameKey = (text) =>
  text
    .replace(/\p{Default_Ignorable_Code_Point}/gu, "")
    .normalize("NFKC")
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]/gu, "");
const namesSection = (text) =>
  [text.replace(new RegExp(SHORTCODE, "g"), " "), text]
    .map(nameKey)
    .includes(SECTION_NAME);
// Character references decode as HTML decodes them (decodeReferences, from
// the shared Markdown reader).
// An autolink such as <https://…> or <name@host> shows its address, which
// the raw reading masks; any other "<" is text, since the page holds no raw
// HTML.
const AUTOLINK =
  /<(?:[A-Za-z][A-Za-z0-9+.-]{1,31}:[^\s<>]*|[^\s<>@]+@[^\s<>@]+)>/g;
// Tags as HTML reads them: a quoted attribute value is part of its tag.
const HTML_TAG = /<(?:[^>"']|"[^"]*"|'[^']*')*>/g;
const unescape = (text) => text.replace(/\\([!-/:-@[-`{-~])/g, "$1");
// Bidirectional controls reorder what a reader sees, whether typed or written
// as a character reference.
const BIDI = /[\u202A-\u202E\u2066-\u2069]/;
// A line that could render as a heading: an ATX opener or setext underline,
// after any block-quote, list or footnote prefixes.
const CONTAINER = String.raw`^[ \t]*(?:(?:>|[-*+]|\d{1,9}[.)]|\[\^[^\]]+\]:)[ \t]*)*`;
const ATX_LINE = new RegExp(`${CONTAINER}#{1,6}(?:[ \\t]|$)`);
const SETEXT_UNDERLINE = new RegExp(`${CONTAINER}(?:=+|-+)[ \\t]*$`);
// Judge prose as a reader sees it. Invisible characters (format and other
// default-ignorable characters, controls, the blank braille pattern, the
// replacement character) read as spaces, so none can join two sentences out of
// the check's sight. A sentence ends at a Unicode sentence terminal, an
// ellipsis, the Greek question mark or an exclamation or question emoji; what
// may follow before the space is anything but a letter, a digit, a space or
// clause punctuation (closing quotes and brackets, note marks, dashes,
// emphasis delimiters GitHub may or may not render), or a short bracketed note
// mark such as [1]. Another sentence starts after whitespace; directly after
// an ideographic or fullwidth stop when a letter follows; where a lowercase letter or digit and a
// stop meet a capitalized word with no space (a name such as Socket.IO, whose
// stop meets capitals, is not a join); where two
// capitals and a stop meet a capitalized word; or where a stop meets a letter
// of a script without case.
// A trailing emoji after the final stop is decoration, not an unfinished
// sentence, unless the emoji is itself the stop.
const sentenceText = (text) =>
  text
    .replace(
      /[\p{Cf}\p{Default_Ignorable_Code_Point}\p{Cc}\u2800\ufffd\u{1D159}]/gu,
      " ",
    )
    .replace(/(?:\s|(?![❗❕❓❔‼⁉])\p{Extended_Pictographic})+$/u, "")
    .trim();
// The Greek question mark (U+037E) is written as an escape: it looks like an
// ASCII semicolon, which continues a sentence.
// Look-alike stops the property omits (enclosed "1." to "20.", vertical and
// Mongolian ellipses, Tibetan shad) end a sentence too.
const TERMINAL =
  "\\p{Sentence_Terminal}…‥⋯\\u037E❗❕❓❔\\u2488-\\u249B\\uFE19\\uFE30\\u1801\\u0F0D\\u0F0E";
// The alternatives share no character, so a long run cannot backtrack.
const TRAILING =
  "(?:[^\\p{L}\\p{Nd}\\s,;:،、，；：]|\\p{Lm}|[\\[(]\\^?[\\p{Lu}\\p{Ll}\\p{Lt}\\p{Lo}\\p{Nd}]{1,3}[\\])])*";
const SPACELESS = "。．！？｡︒︕︖﹒﹖﹗";
const SENTENCE_END = new RegExp(`[${TERMINAL}]${TRAILING}$`, "u");
const SENTENCE_BREAK = new RegExp(
  `[${TERMINAL}]${TRAILING}\\s+\\S|[${SPACELESS}]${TRAILING}\\p{L}`,
  "gu",
);
const SPACELESS_JOIN = new RegExp(
  `(?:\\p{Ll}|\\p{Nd})[${TERMINAL}]${TRAILING}\\p{Lu}(?:\\p{Ll}|\\s|$)|\\p{Lu}{2}[${TERMINAL}]${TRAILING}\\p{Lu}(?:\\p{Ll}|\\s|$)|\\p{Sentence_Terminal}${TRAILING}\\p{Lo}`,
  "gu",
);
// Inline code is judged apart: a quoted operator or dotted name is not a
// sentence break, but code that holds a sentence break before a capitalized
// word (after any quotes, brackets, dashes or numbers) holds two sentences, and a span
// that ends in a stop after a word ends one.
const CODE_SENTENCE = new RegExp(
  `[${TERMINAL}]${TRAILING}\\s+(?:[^\\p{L}\\s]+\\s+)*[^\\p{L}\\s]*\\p{Lu}`,
  "u",
);
const KEPT_STOP = new RegExp(
  `[^\\s${TERMINAL}]([${TERMINAL}]${TRAILING}\\s*)$`,
  "u",
);
const mask = (value) => {
  const kept = KEPT_STOP.exec(value)?.[1] ?? "";
  return value.slice(0, value.length - kept.length).replace(/\S/g, "0") + kept;
};
// A web or e-mail address shows as itself, so its stops are not prose; an
// address is ASCII, so text in another script after it stays prose.
const maskAddresses = (text) =>
  text.replace(
    /(?:https?:\/\/|www\.)[!-;=?-~]*(?=[!-;=?-~])[^\s<.!?,:;"')\]*_~]|[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+(?:\.[A-Za-z0-9-]+)+/g,
    mask,
  );
const breaks = (text) =>
  (text.match(SENTENCE_BREAK) ?? []).length +
  (text.match(SPACELESS_JOIN) ?? []).length;
// The raw reading of one source line: code spans set apart, link destinations
// and titles and autolinks removed, references decoded, escapes resolved
// and emphasis delimiters dropped.
function rawReading(line) {
  const code = [];
  const prose = unescape(
    decodeReferences(
      line
        .replace(/(`+)(.+?)\1(?!`)/g, (_, ticks, value) => {
          code.push(value);
          return mask(value);
        })
        .replace(/(?<!\\)\]\((?:[^)"']|"[^"]*"|'[^']*')*\)/g, "]")
        .replace(AUTOLINK, " "),
    ),
  )
    .replace(/!\[/g, " [")
    .replace(/[*_~]/g, "");
  return { prose: maskAddresses(sentenceText(prose)), code };
}
const quote = (text) =>
  JSON.stringify(text.length > 40 ? `${text.slice(0, 40)}…` : text);
// Constructs the page holds nowhere outside code and its generated blocks'
// interiors: raw HTML other than the registered marker lines, a parser
// extension GitHub does not share, and a bidirectional control. Generated
// interiors are read for bidirectional controls too.
function pageConstructs(rows, ast, page, markerLine) {
  const failures = [];
  const rowOf = (node) => rows[node.position.start.line - 1].number;
  const inCode = new Set(
    [...nodes(ast)]
      .filter((node) => node.type === "code")
      .flatMap((node) =>
        Array.from(
          { length: node.position.end.line - node.position.start.line + 1 },
          (_, offset) => node.position.start.line - 1 + offset,
        ),
      ),
  );
  const html = new Set();
  rows.forEach(({ line, number, interior }, index) => {
    for (const text of [line, ...(interior ?? [])])
      if (BIDI.test(text) || BIDI.test(decodeReferences(text)))
        failures.push(
          `${page}:${number}: a bidirectional control character, which reorders what a reader sees; remove it`,
        );
    if (!markerLine(line) && !inCode.has(index)) {
      const opener = HTML_OPENER.exec(withoutCodeSpans(line));
      if (opener) {
        html.add(index);
        failures.push(
          isCommentLine(line)
            ? `${page}:${number}: an HTML comment line; a generated block's marker lines are listed in the control record's generatedBlocks by the front-page order that adds the block, and a note for maintainers belongs in the order's evidence: ${quote(line.trim())}`
            : `${page}:${number}: ${nodeFix("html")}; the front page holds none outside its marker lines, since GitHub and the check's parser read it differently: ${quote(withoutCodeSpans(line).slice(opener.index))}`,
        );
      }
    }
  });
  for (const node of nodes(ast)) {
    const index = node.position.start.line - 1;
    if (UNSHARED.has(node.type))
      failures.push(`${page}:${rowOf(node)}: ${nodeFix(node.type)}`);
    else if (
      node.type === "html" &&
      !markerLine(rows[index].line) &&
      !html.has(index)
    ) {
      html.add(index);
      failures.push(
        `${page}:${rowOf(node)}: ${nodeFix("html")}; the front page holds none outside its marker lines: ${quote(node.value)}`,
      );
    }
  }
  return failures;
}
// The "What runs today" section is judged as one range: it opens at its
// heading and closes at the next heading of the same or a higher level, or
// the end of the page. The marker pair stands inside that range, in order,
// and nothing in the range but blank lines, generated blocks and the markers
// stands outside the pair, so every sentence under the heading is a line the
// budget counts; a sentence cannot escape the count by standing above the
// opening marker, below the closing one, under a subheading, or in a second
// section under the same heading, and the pair cannot move away from the
// heading. A blank line holds only spaces and tabs, as CommonMark defines it.
// `rows` are the page's lines outside the generated blocks' interiors, each
// with its line number, and `ast` their parse. Returns the counted rows, or
// null when the shape is not found, with the failures that say why.
function whatRunsSection(rows, ast, control, page) {
  const failures = [];
  const { start, end } = control.whatRunsToday;
  const blank = (line) => !/[^ \t]/.test(line);
  const generated = (line) =>
    control.generatedBlocks.find(
      (block) => block.start === line || block.end === line,
    );
  const at = (wanted) =>
    rows.flatMap((row, index) => (row.line === wanted ? [index] : []));
  const starts = at(start),
    ends = at(end);
  if (starts.length !== 1 || ends.length !== 1 || starts[0] >= ends[0]) {
    failures.push(
      `${page}: needs exactly one ordered pair of marker lines ${start} and ${end} around "What runs today"`,
    );
    return { failures, lines: null };
  }
  const rowOf = (node) => rows[node.position.start.line - 1].number;
  const linesOf = (node) =>
    Array.from(
      { length: node.position.end.line - node.position.start.line + 1 },
      (_, offset) => node.position.start.line - 1 + offset,
    );
  // The section's name is searched for twice: in every parsed heading at any
  // depth or nesting, with and without its pictures' alt text; and in every
  // raw line that could render as a heading (an ATX line, or the text over a
  // setext underline), generated interiors included, apart from the parsed
  // headings' own lines. A contents link or a sentence mentioning the section
  // is not a heading.
  const headings = [...nodes(ast)].filter(
    (node) =>
      node.type === "heading" &&
      [renderedText(node), renderedText(node, " ", { image: () => "" })].some(
        namesSection,
      ),
  );
  const own = new Set(headings.flatMap(linesOf));
  const raw = [];
  const candidates = rows.flatMap((row, index) => [
    ...(own.has(index)
      ? []
      : [
          ATX_LINE.test(row.line) ||
          SETEXT_UNDERLINE.test(rows[index + 1]?.line ?? "")
            ? { line: row.line, number: row.number, index }
            : null,
        ]),
    ...(row.interior ?? []).map((line) => ({ line, number: row.number })),
  ]);
  for (const candidate of candidates)
    if (
      candidate &&
      namesSection(
        unescape(decodeReferences(candidate.line.replace(HTML_TAG, " "))),
      )
    )
      raw.push(candidate);
  const inCode = new Set(
    [...nodes(ast)].filter((node) => node.type === "code").flatMap(linesOf),
  );
  const exampled = raw.some((candidate) => inCode.has(candidate.index));
  const found = headings.length + raw.length;
  if (found !== 1 || !headings.length) {
    failures.push(
      found > 1
        ? `${page}: needs exactly one heading ${WHAT_RUNS_HEADING}; found ${found}${raw.length ? `, ${raw.length} of them in a raw line at line ${raw.map((candidate) => candidate.number).join(", ")}` : ""}; the page names the section once${exampled ? ", even in an example in a code block, so change the example's heading" : ", so rename or remove the other heading"}`
        : `${page}: needs the heading ${WHAT_RUNS_HEADING}`,
    );
    return { failures, lines: null };
  }
  const [heading] = headings;
  if (heading.depth !== 2 || !ast.children.includes(heading)) {
    failures.push(`${page}: needs the top-level heading ${WHAT_RUNS_HEADING}`);
    return { failures, lines: null };
  }
  const headingAt = heading.position.start.line - 1,
    headingEndAt = heading.position.end.line - 1,
    [startAt] = starts,
    [endAt] = ends;
  const closer = ast.children.find(
    (node) =>
      node.type === "heading" &&
      node.depth <= heading.depth &&
      node.position.start.line - 1 > headingAt,
  );
  const closeAt = closer ? closer.position.start.line - 1 : rows.length;
  if (startAt <= headingEndAt || endAt >= closeAt) {
    failures.push(
      `${page}: the marker lines ${start} and ${end} stand under ${WHAT_RUNS_HEADING} and before the next heading; found them at lines ${rows[startAt].number} and ${rows[endAt].number}`,
    );
    return { failures, lines: null };
  }
  // The heading that closes the section names the next one on one line; a
  // heading whose only letters are a picture's alt text, or that renders no
  // letter or digit, or that spans lines, reads as the section running on.
  if (
    closer &&
    !nameKey(
      renderedText(closer, " ", { image: () => "" }).replace(
        new RegExp(SHORTCODE, "g"),
        " ",
      ),
    )
  )
    failures.push(
      `${page}:${rowOf(closer)}: the heading after ${WHAT_RUNS_HEADING} renders no letter or digit outside pictures and emoji, so a reader sees the section run on; name the next section`,
    );
  if (closer && renderedText(closer, "\n").includes("\n"))
    failures.push(
      `${page}:${rowOf(closer)}: the heading after ${WHAT_RUNS_HEADING} spans lines; write the next section's heading on one line`,
    );
  // Outside the pair, the range holds blank lines and generated blocks, each
  // of which holds only the one line its writer puts there.
  let run = null;
  const flushRun = () => {
    if (run)
      failures.push(
        `${page}:${run.join("-")}: prose under ${WHAT_RUNS_HEADING} outside the markers ${start} and ${end}; move each sentence between them, where the budget counts it, or end the section with a Markdown heading`,
      );
    run = null;
  };
  for (const { line, number, interior } of [
    ...rows.slice(headingEndAt + 1, startAt),
    ...rows.slice(endAt + 1, closeAt),
  ]) {
    const block = generated(line);
    if (block && (control.addedBlocks ?? []).includes(line))
      failures.push(
        `${page}:${number}: ${line} is a generated block main's record does not list; a new generated block stands in a section of its own, outside ${WHAT_RUNS_HEADING}`,
      );
    if (interior && interior.filter((text) => !blank(text)).length > 1)
      failures.push(
        `${page}:${number}: ${block.start} holds only the line ${block.writer ? `\`${block.writer}\`` : "its writer"} puts there; move other text between ${start} and ${end}`,
      );
    if (blank(line) || block) flushRun();
    else run = run ? [run[0], number] : [number];
  }
  flushRun();
  // Each counted line is one sentence of Markdown prose, read twice. The
  // parser reads each paragraph between the markers, refusing blocks, inline
  // types outside the closed list and inline code spanning lines; its
  // rendering must break into exactly the paragraph's lines, each one
  // sentence. Each line's raw reading must also be one sentence.
  const lines = rows.flatMap((row, index) =>
    index > startAt && index < endAt && !blank(row.line)
      ? [{ ...row, index }]
      : [],
  );
  const judged = new Set();
  const refuse = (row, reason) =>
    failures.push(
      `${page}:${row.number}: a "What runs today" line ${reason}: ${quote(row.line)}`,
    );
  for (const node of ast.children) {
    const first = node.position.start.line - 1,
      last = node.position.end.line - 1;
    if (first <= startAt || last >= endAt) continue;
    const counted = lines.filter(
      (row) => row.index >= first && row.index <= last,
    );
    counted.forEach((row) => judged.add(row.index));
    if (node.type !== "paragraph") {
      if (counted.length)
        refuse(
          counted[0],
          `must be Markdown prose, one sentence per line; it starts ${BLOCKS[node.type] ?? `a ${node.type} block`}`,
        );
      continue;
    }
    const inline = [...nodes(node)].find(
      (child) => child !== node && !PROSE_INLINE.has(child.type),
    );
    if (inline) {
      const row =
        counted.find(
          (entry) => entry.index === inline.position.start.line - 1,
        ) ?? counted[0];
      refuse(
        row,
        `must be Markdown prose, one sentence per line; it holds ${nodeFix(inline.type)}`,
      );
      continue;
    }
    const before = failures.length;
    counted.forEach((row, offset) => {
      const { prose, code } = rawReading(row.line);
      const next = counted[offset + 1];
      if (new RegExp(SHORTCODE).test(prose))
        refuse(
          row,
          "holds an emoji shortcode, which GitHub draws as a picture the check does not read; write the emoji itself or quote the code in inline code",
        );
      else if (!SENTENCE_END.test(prose))
        refuse(
          row,
          next && /^\s*\p{Ll}/u.test(next.line)
            ? `does not end a sentence; line ${next.number} continues it, and sentences here are never wrapped, so join the two lines`
            : "does not end a sentence; end it with a full stop, question or exclamation mark, or ellipsis",
        );
      else if (breaks(prose)) {
        const at = prose.search(
          new RegExp(`[${TERMINAL}]${TRAILING}\\s+\\S`, "u"),
        );
        refuse(
          row,
          `holds more than one sentence${at >= 0 ? `; the next starts at ${quote(prose.slice(at + 1).trimStart())}` : ""}. A stop followed by a space, or by a capitalized word with no space, starts a sentence wherever it stands (after an abbreviation such as "e.g.", inside quotation marks, at the end of inline code), so put each sentence on its own line, or reword that stop; a dotted name belongs in inline code`,
        );
      } else if (code.some((value) => CODE_SENTENCE.test(sentenceText(value))))
        refuse(
          row,
          "quotes inline code holding more than one sentence; quote one sentence's worth of code, or put each sentence on its own line",
        );
    });
    if (failures.length !== before) continue;
    const shown = maskAddresses(
      renderedText(node, "\n", { code: mask, image: (alt) => ` ${alt} ` }),
    )
      .split("\n")
      .map(sentenceText);
    if (
      shown.length !== counted.length ||
      shown.some((text) => !SENTENCE_END.test(text) || breaks(text))
    )
      refuse(
        counted[0],
        `and the paragraph it opens render as ${shown.length} line${shown.length === 1 ? "" : "s"} that are not one whole sentence each; write each sentence of plain prose on its own line`,
      );
  }
  for (const row of lines)
    if (!judged.has(row.index))
      refuse(row, "must be Markdown prose, one sentence per line");
  return { failures, lines };
}
const RECEIPT_SHAPES = [
  [/\bWO-\d{3}\b/i, "a work-order identifier"],
  [/\bD\d{3}\b/, "a decision identifier"],
  [/\b\d{4}-\d{2}-\d{2}\b/, "a date"],
  // A version may end a sentence, so a trailing full stop is allowed where
  // the release claim's stricter form would not count it.
  [/\bv\d+\.\d+\.\d+(?!\w|\.\d)/, "a version"],
  [/(?<![\w.])\d+\.\d+\.\d+(?!\w|\.\d)/, "a version number"],
];
// A receipt is screened as typed and as shown: with references decoded,
// escapes resolved, markup and emphasis removed, compatibility forms folded
// and every dash read as a hyphen.
const receiptReadings = (line) =>
  [
    line,
    unescape(
      decodeReferences(withoutHtmlComments(line).replace(HTML_TAG, "")),
    ).replace(/[*_~]/g, ""),
  ].map((text) => text.normalize("NFKC").replace(/[\p{Pd}−]/gu, "-"));
// The page's shape, judged from its text and the record alone: what a reader
// sees under "What runs today", and anywhere the page could carry a receipt, a
// second section or a construct GitHub reads differently. It reads no Git and
// no files, so the corpus judges each of its pages directly.
export function frontPageShapeFindings(
  current,
  control,
  page,
  recordPath = FRONT_PAGE_CONTROL,
) {
  const failures = [];
  const outside = outsideGeneratedBlocks(current, control.generatedBlocks);
  // CommonMark ends a line at a carriage return with no line feed, so such a
  // page means one thing to GitHub and another to a reader of its lines, and
  // the parser's line numbers would no longer match the rows every later rule
  // reads.
  const lone = /\r(?!\n)/.exec(current);
  if (lone) {
    failures.push(
      `${page}:${current.slice(0, lone.index).split("\n").length}: a carriage return without a line feed; save the page with LF or CRLF line endings`,
    );
    return { failures, lines: null, outside };
  }
  // GitHub's renderer reads a form feed or vertical tab as whitespace inside
  // links, labels and list markers where the check's parser does not, and the
  // two limit a link label's length differently, so the page holds neither a
  // control character nor a bracketed run of 1000 bytes.
  const controlChar =
    /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F-\u009F]/.exec(current);
  if (controlChar) {
    failures.push(
      `${page}:${current.slice(0, controlChar.index).split("\n").length}: a control character U+${controlChar[0].codePointAt(0).toString(16).toUpperCase().padStart(4, "0")}, which GitHub and the check's parser read differently; remove it`,
    );
    return { failures, lines: null, outside };
  }
  for (const run of current.matchAll(/\[[^[\]]*\]/g))
    if (Buffer.byteLength(run[0]) >= 1000)
      failures.push(
        `${page}:${current.slice(0, run.index).split("\n").length}: a bracketed run of ${Buffer.byteLength(run[0])} bytes, whose link label GitHub and the check's parser read differently; shorten it below 1000 bytes`,
      );
  if (outside.unterminated)
    failures.push(
      `${page}: a generated block opens and never closes with ${outside.unterminated}`,
    );
  for (const block of control.generatedBlocks) {
    const opens = outside.filter((row) => row.line === block.start).length;
    if (opens !== 1)
      failures.push(
        opens
          ? `${page}: the generated block ${block.start} opens ${opens} times; it stands once, where its writer puts it`
          : `${page}: the generated block ${block.start} listed in ${recordPath} is not on the page; its writer puts it there, or a front-page order removes it from the record`,
      );
  }
  const markerLine = (line) =>
    [control.whatRunsToday.start, control.whatRunsToday.end].includes(line) ||
    control.generatedBlocks.some(
      (block) => block.start === line || block.end === line,
    );
  // The guard closes what the pinned parser and GitHub read differently, so
  // it reads the parser's own reading, with the spans of its extensions.
  const ast = parseMarkdownWithExtensions(
    outside.map((row) => row.line).join("\n"),
  );
  failures.push(...pageConstructs(outside, ast, page, markerLine));
  const section = whatRunsSection(outside, ast, control, page);
  failures.push(...section.failures);
  const { lineBudget } = control.whatRunsToday;
  if (section.lines && section.lines.length > lineBudget)
    failures.push(
      `${page}: "What runs today" holds ${section.lines.length} counted lines (the non-empty lines between its markers); the budget in ${recordPath} is ${lineBudget}. Rewrite the line your capability supersedes, or fold it into a related line as one sentence; planning moves the budget on ${FRONT_PAGE_BASE}`,
    );
  for (const { line, number } of outside)
    for (const reading of receiptReadings(line)) {
      const shape = RECEIPT_SHAPES.find(([pattern]) => pattern.test(reading));
      if (shape) {
        failures.push(
          `${page}:${number}: ${quote(reading.match(shape[0])[0])} is ${shape[1]} outside a generated block; the page names no order, decision, date or version in text, code or link paths, so drop it or link a page whose path carries none, and keep the receipt in the order's evidence`,
        );
        break;
      }
    }
  return { failures, lines: section.lines, outside };
}
export function frontPageFindings(root, amendment = null) {
  const failures = [],
    notices = [];
  let base = null;
  try {
    base = runGit(root, ["merge-base", "HEAD", FRONT_PAGE_BASE]);
  } catch {
    base = null;
  }
  const atBase = (path) => {
    try {
      return runGit(root, ["show", `${base}:${path}`], { trim: false });
    } catch {
      return null;
    }
  };
  // The record is found where the merge base's configuration puts the control
  // root, so a branch cannot move the record out of the check's sight by
  // editing the configuration.
  let recordPath;
  try {
    recordPath =
      base === null
        ? docRelative(root, "control", FRONT_PAGE_CONTROL)
        : `${configuredRoots(atBase(CONFIG_FILENAME)).control}/${FRONT_PAGE_CONTROL}`;
  } catch (error) {
    failures.push(
      `${CONFIG_FILENAME} at the merge base with ${FRONT_PAGE_BASE}: ${error.message}; the front-page control record cannot be found`,
    );
    return { failures, notices };
  }
  const workingText = documentEntry(root, recordPath)
    ? readListed(root, recordPath)
    : null;
  const baseText = base ? atBase(recordPath) : null;
  if (workingText === null && baseText === null) return { failures, notices };
  const baseRecord =
    baseText === null
      ? null
      : parseFrontPageControl(
          baseText,
          `${recordPath} at ${base.slice(0, 12)}`,
        );
  if (baseRecord?.failure) {
    failures.push(baseRecord.failure);
    return { failures, notices };
  }
  const branch = runGit(root, ["branch", "--show-current"]);
  // The declaration is read at the merge base: an order filed on main carries
  // its field there, and a field added on the branch itself declares nothing.
  const scope = branchFrontPage(root, branch, (file) =>
    base === null ? null : atBase(file),
  );
  const pageOf = (record) => record?.control?.page ?? null;
  const declares = (record) =>
    pageOf(record) !== null && (scope.files?.includes(pageOf(record)) ?? false);
  // A declared order may move the record's page and generated blocks and is
  // judged by the record it wrote; every other branch is judged by the base's
  // record, which it cannot change.
  const workingRecord =
    workingText === null || workingText === baseText
      ? null
      : parseFrontPageControl(workingText, recordPath);
  if (workingRecord?.failure) failures.push(workingRecord.failure);
  const governing =
    baseRecord === null
      ? workingRecord
      : workingRecord && !workingRecord.failure && declares(baseRecord)
        ? workingRecord
        : baseRecord;
  if (!governing || governing.failure) return { failures, notices };
  // Whenever main has a record, the page and the section's markers and budget
  // are main's: a branch may add a generated block outside the section, but
  // cannot move the page or raise the budget that judges it.
  const baseControl = baseRecord?.control;
  const control = baseControl
    ? {
        ...baseControl,
        generatedBlocks: governing.control.generatedBlocks,
        addedBlocks: governing.control.generatedBlocks
          .filter(
            (block) =>
              !baseControl.generatedBlocks.some(
                (listed) => listed.start === block.start,
              ),
          )
          .map((block) => block.start),
      }
    : governing.control;
  if (
    baseControl &&
    workingRecord?.control &&
    workingRecord.control.page !== baseControl.page
  )
    failures.push(
      `${recordPath}: moves the front page from ${baseControl.page} to ${workingRecord.control.page}; the page moves only on ${FRONT_PAGE_BASE}, where planning moves it`,
    );
  const page = control.page;
  const admitted =
    declares(governing) ||
    (amendment?.workOrderId === scope.workOrderId &&
      amendment?.file === scope.file &&
      (amendment?.files?.includes(page) ?? false));
  const rule = `the front page changes only through an order whose leading header carries \`**Front page:** ${page}\`, and a sentence the page should carry is proposed in the order's evidence README`;
  if (baseText !== null && workingText !== baseText && !declares(baseRecord))
    failures.push(
      `${recordPath}: differs from its version at the merge base with ${FRONT_PAGE_BASE} ${scope.reason}; the record moves only with a front-page order`,
    );
  // GitHub may show another README in place of the page: one under .github,
  // or another README beside it.
  if (!page.includes("/"))
    for (const directory of [".github", "."]) {
      const path = join(root, directory);
      if (!existsSync(path) || !lstatSync(path).isDirectory()) continue;
      for (const name of readDocumentDirectory(root, directory))
        if (
          /^readme(?:\.[a-z0-9]+)?$/i.test(name) &&
          !(directory === "." && name === page)
        )
          failures.push(
            `${directory === "." ? "" : `${directory}/`}${name}: GitHub may show this README in place of ${page}; the front page is ${page}, which the control record owns`,
          );
    }
  const file = join(root, page);
  if (!existsSync(file)) {
    failures.push(
      `${page}: the front-page control record names a missing page`,
    );
    return { failures, notices };
  }
  if (!lstatSync(file).isFile()) {
    failures.push(
      `${page}: the front page must be a regular file, not a link or directory`,
    );
    return { failures, notices };
  }
  const current = readListed(root, page);
  const before = base === null ? null : atBase(page);
  const shape = frontPageShapeFindings(
    current,
    control,
    page,
    baseRecord ? `${recordPath} at the merge base` : recordPath,
  );
  const outside = shape.outside;
  const beforeOutside =
    before === null
      ? null
      : outsideGeneratedBlocks(before, control.generatedBlocks);
  const text = (rows) => rows.map((row) => row.line).join("\n");
  // An order is judged on its own change: on a branch that may not change the
  // page and has not, what the page shows is main's to repair, so it is
  // reported, not refused.
  const untouched =
    !admitted &&
    workingText === baseText &&
    beforeOutside !== null &&
    text(beforeOutside) === text(outside);
  if (untouched)
    notices.push(
      ...shape.failures.map(
        (finding) =>
          `${finding} (on ${FRONT_PAGE_BASE}; this branch does not change the page)`,
      ),
    );
  else failures.push(...shape.failures);
  if (base === null) {
    notices.push(
      `${page}: no merge base with ${FRONT_PAGE_BASE}; the front-page change is not compared`,
    );
    return { failures, notices };
  }
  // A base page that holds neither marker line is being brought under guard;
  // any other base page is compared.
  if (
    beforeOutside === null ||
    !beforeOutside.some((row) =>
      [control.whatRunsToday.start, control.whatRunsToday.end].includes(
        row.line,
      ),
    )
  )
    return { failures, notices };
  if (text(beforeOutside) === text(outside)) return { failures, notices };
  if (!admitted)
    failures.push(
      `${page}: changed outside its generated blocks ${scope.reason}; see \`git diff ${base.slice(0, 12)} -- ${page}\`; ${rule}. If the change is a command's output between marker lines, that block is not in ${recordPath}'s generatedBlocks; a front-page order lists it`,
    );
  return { failures, notices };
}

/** The three typed fields of a `FOR-CORE.md` entry's JSON block and each
 * one's set. */
const releaseVersion = (value) =>
  typeof value === "string" && /^v\d+\.\d+\.\d+$/u.test(value);
export const FOR_CORE_FIELDS = Object.freeze({
  kit: { admits: releaseVersion, set: 'a kit version, "vX.Y.Z"' },
  stopsNextOrder: {
    admits: (value) => typeof value === "boolean",
    set: "true or false",
  },
  answered: {
    admits: (value) => value === null || releaseVersion(value),
    set: 'null, or the answering release\'s version "vX.Y.Z"',
  },
});
export const FOR_CORE = "FOR-CORE.md";

/** What the screen asks of a source it refused. */
export const screenRemedy = (form) =>
  form === "JSON text"
    ? "reads JSON text by pattern; parse it with JSON.parse"
    : form === "a source the parser cannot read"
      ? "the JavaScript parser cannot read this source, so the Markdown screen cannot judge it"
      : `reads ${form} by pattern; read Markdown through the shared readers of scripts/lib/markdown-links.mjs (a runtime package takes the structure its caller parsed)`;

/** Each failure of the entries an instance's `FOR-CORE.md` holds, as the
 * pinned Markdown parser reads the file and JSON.parse reads each entry's
 * block: every second-level heading at its top level is an entry, which opens
 * with its date and has a `json` block directly under it holding one object
 * with each field inside its set and no other. A failure names the entry and
 * the field. */
export function forCoreFailures(text, path = FOR_CORE) {
  const failures = [];
  const children = parseMarkdown(text).children;
  const names = Object.keys(FOR_CORE_FIELDS).join(", ");
  children.forEach((node, index) => {
    if (node.type !== "heading" || node.depth !== 2) return;
    const heading = inlineSource(text, node).trim();
    const at = node.position.start.line;
    const entry = `entry "${heading}"`;
    if (!/^\d{4}-\d{2}-\d{2}\b/u.test(heading))
      failures.push(
        `${path}:${at}: ${entry}: its heading opens with no date (YYYY-MM-DD, then the order or pass it came from and one line)`,
      );
    const block = children[index + 1];
    if (block?.type !== "code" || block.lang !== "json") {
      failures.push(
        `${path}:${at}: ${entry}: no json block directly under its heading, so each field (${names}) is missing`,
      );
      return;
    }
    const open = block.position.start.line;
    let fields;
    try {
      fields = JSON.parse(block.value);
    } catch {
      // The parser's message may quote the entry's text, so it is not
      // printed.
      failures.push(`${path}:${open}: ${entry}: its json block is not JSON`);
      return;
    }
    if (
      fields === null ||
      typeof fields !== "object" ||
      Array.isArray(fields)
    ) {
      failures.push(
        `${path}:${open}: ${entry}: its json block holds no object of ${names}`,
      );
      return;
    }
    for (const name of Object.keys(fields))
      if (!Object.hasOwn(FOR_CORE_FIELDS, name))
        failures.push(
          `${path}:${open}: ${entry}: field ${name} is not one of ${names}`,
        );
    for (const [name, rule] of Object.entries(FOR_CORE_FIELDS)) {
      if (!Object.hasOwn(fields, name))
        failures.push(
          `${path}:${open}: ${entry}: field ${name} is missing; it holds ${rule.set}`,
        );
      else if (!rule.admits(fields[name]))
        failures.push(
          `${path}:${open}: ${entry}: field ${name} holds ${JSON.stringify(fields[name])}, outside its set (${rule.set})`,
        );
    }
  });
  return failures;
}

/** The figure of the long-paragraph list: the instance's own, from
 * `documents.paragraphWords` in its budgets; the kit's where the file or the
 * key is absent; null where the instance turns the list off. A value that
 * is none of those falls back to the kit's figure with a note, and so does
 * a `documents` section that holds some other key and no figure, which is
 * how a misspelled key shows: this check refuses nothing over a
 * paragraph's length, and it is the key's one reader. */
export function paragraphFigure(root) {
  const path = docRelative(root, "control", "budgets.json");
  const kit = { figure: PARAGRAPH_WORDS, source: "the kit's figure" };
  if (!documentEntry(root, path)) return kit;
  try {
    const budgets = readDocumentJson(root, path);
    const key = paragraphWordsKey(budgets);
    if (key !== undefined)
      return { figure: key, source: `documents.paragraphWords in ${path}` };
    const others = Object.keys(budgets?.documents ?? {});
    return others.length
      ? {
          ...kit,
          note: `${path}: documents holds ${others.join(", ")} and no paragraphWords; the long-paragraph list uses the kit's figure, ${PARAGRAPH_WORDS} words`,
        }
      : kit;
  } catch (error) {
    return {
      ...kit,
      note: `${path}: ${error.message}; the long-paragraph list uses the kit's figure, ${PARAGRAPH_WORDS} words`,
    };
  }
}

/** Each paragraph of a document that runs past `figure` words, with its
 * first and last line and its count. A paragraph is the parser's: a block
 * of running text, in a list item or a quotation as much as at the top
 * level; a table, a fenced block and a heading are none. Words are counted
 * as written, split at white space. */
export function paragraphsOver(text, figure) {
  return [...nodes(parseMarkdown(text))]
    .filter((node) => node.type === "paragraph")
    .map((node) => ({
      line: node.position.start.line,
      endLine: node.position.end.line,
      words: nodeSource(text, node).split(/\s+/u).filter(Boolean).length,
    }))
    .filter((row) => row.words > figure);
}

/** The first line the check prints of the list: off, or the figure and
 * where it came from, then what `scope` says the rows below it are. */
const paragraphStatus = ({ figure, source }, scope) =>
  figure === null
    ? `long paragraphs: off (${source} is null)`
    : `long paragraphs: over ${figure} words (${source})${scope}`;

/** The kit's own files in an instance, as its manifest lists them; null in
 * core, which has no manifest. */
const kitFileSet = (root) =>
  documentEntry(root, "KIT-MANIFEST.json")
    ? new Set(
        readDocumentJson(root, "KIT-MANIFEST.json").files.map(
          (entry) => entry.path,
        ),
      )
    : null;

// A standing document the instance may rewrite: Markdown, and in an instance
// not one of the kit's own documents, which an update replaces.
const rewritable = (kinds, kitFiles, file) =>
  kinds.get(file)?.kind === "standing" &&
  isMarkdownName(file) &&
  !kitFiles?.has(file);

/** The long paragraphs a branch writes: each paragraph of a standing
 * document that the branch adds or changes and that runs past the figure,
 * by file and line. A long paragraph is a smell for the stage at hand to
 * read and, where it is hard to follow, rewrite; it is never a failure, and
 * no total is kept of it. A document can be long and easy to follow, so the
 * list reads a paragraph and never a document's size. */
export function longParagraphs(root, { kinds, changes, kitFiles, figure }) {
  if (figure === null) return [];
  const rows = [];
  for (const file of [...changes.files.keys()].sort()) {
    if (!rewritable(kinds, kitFiles, file)) continue;
    const text = readChangedText(root, file);
    if (text === null) continue;
    for (const row of paragraphsOver(text, figure))
      if (addsLine(changes, file, row.line, row.endLine))
        rows.push({ file, line: row.line, words: row.words });
  }
  return rows;
}

/** The same reading over every standing document whole, for a reader
 * planning what to rewrite next: each document with a long paragraph, and
 * each such paragraph's line and words. */
export function standingLongParagraphs(root, figure) {
  if (figure === null) return [];
  const { kinds } = documentReport(root);
  const kitFiles = kitFileSet(root);
  return [...kinds.keys()]
    .filter((file) => rewritable(kinds, kitFiles, file))
    .sort()
    .map((file) => ({
      file,
      paragraphs: paragraphsOver(
        readDocumentInput(root, file, "document"),
        figure,
      ),
    }))
    .filter((row) => row.paragraphs.length);
}

export function checkDocs(
  root,
  {
    baseline,
    files,
    records,
    frontPageAmendment = null,
    changes,
    features,
    captures,
    screen = true,
  } = {},
) {
  // Carried operating documents retain upstream history and links. This
  // instance owns the editorial baseline for its own documents.
  const kitFiles = kitFileSet(root);
  baseline ??= readDocumentJson(
    root,
    docRelative(root, "control", "doc-baseline.json"),
  );
  if (baseline.schemaVersion !== 1)
    throw new Error("Unsupported document control schema");
  if (
    !baseline.products ||
    !baseline.dispatches ||
    !Array.isArray(baseline.links)
  )
    throw new Error("Invalid document control records");
  for (const entry of baseline.links) {
    if (
      ![entry.file, entry.href, entry.reason].every(
        (value) => typeof value === "string" && value.length,
      ) ||
      !Number.isSafeInteger(entry.count) ||
      entry.count < 1
    )
      throw new Error(
        "Historical link exceptions require a source, destination, reason and positive safe-integer count",
      );
  }
  const homePaths = homePathBaseline(baseline);
  files ??= markdownFiles(root);
  records ??= recordFiles(root);
  const failures = [],
    rows = [];
  // Each failure is one stop of the table, kept beside it in the same
  // order: a root's own level for that stop decides whether the failure
  // fails the check there or is reported and passed over.
  const failureStops = [];
  const fail = (stop, ...found) => {
    failures.push(...found);
    for (const _ of found) failureStops.push(stop);
  };
  fail("docs-form", ...formFindings(root, files));
  const products = readDocumentDirectory(root, docRelative(root, "product"), {
    recursive: true,
  })
    .filter((file) => file.endsWith(".md"))
    .filter(
      (file) =>
        !kitFiles ||
        (!kitFiles.has(docRelative(root, "product", file)) &&
          file !== "README.md"),
    )
    .sort();
  const notices = [];
  for (const name of products) {
    const file = docRelative(root, "product", name);
    const source = readListed(root, file);
    const measured = productContent(name, source);
    fail(
      "docs-product-shape",
      ...measured.failures.map((failure) => `${file}: ${failure}`),
    );
    if (name === RELEASE_HISTORY.product) {
      // The exemption stands on this comparison: the index's rule for tags.
      const history = checkReleaseHistory(root, source, file);
      fail("docs-form", ...history.failures);
      if (history.newer.length)
        notices.push(
          `NEWER local release tags not in ${file}: ${history.newer.join(", ")}; the table stays valid for its recorded tags; run ${historyCommand} to add them`,
        );
    }
    // A document's size is not its usefulness: the bytes are reported for
    // the reader and judge nothing.
    rows.push({
      document: file,
      bytes: measured.bytes,
      exemptBytes: measured.exemptBytes,
    });
    const available = new Map();
    for (const shape of baseline.products[name] ?? [])
      available.set(shapeKey(shape), (available.get(shapeKey(shape)) ?? 0) + 1);
    for (const shape of measured.shapes) {
      const key = shapeKey(shape),
        count = available.get(key) ?? 0;
      if (count) available.set(key, count - 1);
      else
        fail(
          "docs-product-shape",
          `${file}#${shape.heading}: new ${shape.kind}; ${shape.kind === "receipt" ? "edit the sentence the change amends; a receipt belongs in the order's evidence README" : "candidates go to the planning map"}`,
        );
    }
  }
  // Every committed document is standing, record or generated; an entry
  // point names standing documents only, a standing document has a reader,
  // and a red tag lives one planning pass before a disposition.
  const documents = documentReport(root);
  for (const row of documents.recordsNamed)
    fail(
      "docs-entry-point",
      `${row.file}: entry point ${row.entryPoint} names the record ${row.path}; an entry point names standing documents only, so cite the record from a standing section a reader reaches by link`,
    );
  // A moved path is never reused: a file there would give every record link
  // to the old path and every session read of it two documents.
  for (const { from, to } of reusedPaths(root, moveIndex(root)))
    fail(
      "docs-moved-path",
      `${from}: the move map lists this path as moved to ${to}; a moved path is never reused, so give the new document another path`,
    );
  const documentNotices = [];
  for (const id of documents.missingEntryPoints)
    documentNotices.push(
      `NOTICE entry point ${id}: none of its files holds its heading or lines in this checkout`,
    );
  for (const file of documents.unbound)
    documentNotices.push(
      `UNBOUND ${file}: no entry point names it, no standing page a reader reaches links to it and no program reads it; a planning pass red-tags it when no session reads it either`,
    );
  for (const row of documents.staleRedTags)
    fail(
      "docs-red-tag",
      `${row.pass}: red tag ${row.path}, tagged by ${row.since}, has no disposition${row.reason ? ` (${row.reason})` : ""}; a red tag lives one planning pass, and the next pass removes or folds the document and records why`,
    );
  const decisions = readDecisions(root);
  for (const row of decisions) {
    if (baseline.dispatches[dispatchKey(row)] === dispatchFingerprint(row))
      continue;
    if (!validDispatch(row.dispatch))
      fail(
        "docs-decision-form",
        `${dispatchKey(row)}: dispatch needs a control prefix and at most 240 characters of paraphrase on one line`,
      );
  }
  // An instance's file for core: each entry's typed fields, wherever the
  // root holds the file (core holds none).
  if (documentEntry(root, FOR_CORE))
    fail(
      "docs-instance-records",
      ...forCoreFailures(readDocumentInput(root, FOR_CORE)),
    );
  // An area note beside a registered repository's profile: its block names
  // the target paths it covers and the commit it was written at. The block's
  // shape is judged and nothing of the prose, which the verifier of the
  // order that wrote the note judges. A profile with no directory beside it
  // has no note.
  for (const repository of Object.values(loadConfig(root).repositories))
    fail(
      "docs-instance-records",
      ...areaNoteFailures(root, repository.profile),
    );
  // Each format has one reader: a source that reads Markdown syntax or JSON
  // text with its own pattern is refused by file and line.
  if (screen)
    for (const finding of markdownScreen(root))
      fail(
        "docs-pattern-reader",
        `${finding.file}:${finding.line}: ${screenRemedy(finding.form)}`,
      );
  // What the branch adds or changes against its merge base with main: the
  // forward-only checks below judge only those records and lines, so a record
  // written before the branch keeps its bytes (WO-259).
  changes ??= branchChanges(root);
  // A long paragraph the branch writes in a standing document is listed for
  // the stage at hand to read, and judged by nothing here.
  const paragraphFigureRead = paragraphFigure(root);
  const paragraphList = {
    ...paragraphFigureRead,
    rows: longParagraphs(root, {
      kinds: documents.kinds,
      changes,
      kitFiles,
      figure: paragraphFigureRead.figure,
    }),
  };
  features ??= readFeatures(root);
  // The election that turned the paraphrase rule off before its stop had a
  // level still advises, in its own words, where the root makes it and sets
  // no level for the stop; a line of the stops section is the newer word.
  const verbatimElected =
    features["verbatim-operator-words"] === true &&
    !Object.hasOwn(loadConfig(root).stops, "verbatim-operator-words");
  const spans = decisionSections(root, decisions);
  const changedRecord = (row) => {
    const { lines } = decisionSection(spans, row);
    return Boolean(
      lines && addsLine(changes, row.path, lines.line, lines.endLine),
    );
  };
  fail(
    "docs-decision-form",
    ...operatorQuoteFailures(decisions, changedRecord),
  );
  // A round's recorded findings, where a current decision holds them: the
  // shape only, by decision and field.
  fail("docs-decision-form", ...roundFindingFailures(decisions, changedRecord));
  const exceptions = new Map();
  for (const entry of baseline.links)
    exceptions.set(
      `${entry.file}\0${entry.href}\0${entry.reason}`,
      entry.count,
    );
  let historicalLinks = 0;
  for (const failure of linkFailures(
    root,
    files.filter((file) => !kitFiles?.has(file)),
    documents.bindings.links,
  )) {
    const key = `${failure.file}\0${failure.href}\0${failure.reason}`,
      count = exceptions.get(key) ?? 0;
    if (count > 0) {
      exceptions.set(key, count - 1);
      historicalLinks++;
    } else
      fail(
        "docs-links",
        `${failure.file}:${failure.line}: ${failure.reason}: ${privateLinkText(failure.href)}`,
      );
  }
  // A line that holds a private path today passes by its fingerprint; a new
  // or edited one fails. The failure never prints the path.
  const remainingHomePaths = new Map(
    Object.entries(homePaths).map(([file, list]) => [file, [...list]]),
  );
  let historicalHomePaths = 0;
  for (const row of homePathFindings(root, [
    ...files,
    ...records,
    ...extensionFiles(root),
  ])) {
    const list = remainingHomePaths.get(row.file) ?? [];
    const at = list.indexOf(row.fingerprint);
    if (at >= 0) {
      list.splice(at, 1);
      historicalHomePaths++;
    } else
      fail(
        "docs-private-path",
        isMarkdownName(row.file)
          ? `${row.file}:${row.line}: absolute home or private temporary path; write a repository-relative path or a placeholder such as <worktree>/ or <tmp>/`
          : `${row.file}:${row.line}: absolute home path in a ${extensionPath(row.file) ? `committed file under ${EXTENSIONS_ROOT}/` : "record"}; write a repository-relative path or a placeholder such as <home>/ or <worktree>/`,
      );
  }
  for (const [file, list] of remainingHomePaths)
    if (list.length)
      notices.push(
        `STALE ${docRelative(root, "control", "doc-baseline.json")}: ${file} no longer holds ${list.length} baselined private-path line${list.length === 1 ? "" : "s"}; run node scripts/docs-check.mjs --write-home-path-baseline to shrink it`,
      );
  const frontPage = frontPageFindings(root, frontPageAmendment);
  fail("docs-front-page", ...frontPage.failures);
  notices.push(...frontPage.notices);
  const operatorWords = operatorWordAdvisories(
    root,
    baseline.operatorWords,
    files,
  );
  // A current record's attributed speech without a capture citation fails
  // where the branch adds or changes it; elsewhere it stays the advisory it
  // was, and the historical baseline keeps its note.
  const advisories = [];
  const judgedRecords = new Set();
  for (const row of operatorWords.rows) {
    if (
      row.wordClass !== "attributed-speech" ||
      !row.line ||
      !addsLine(changes, row.file, row.line, row.endLine ?? row.line)
    )
      continue;
    judgedRecords.add(`${row.file}#${row.record}`);
    const found = `${row.file}#${row.record}: operator-attributed words without a capture citation in a record this branch adds or changes; paraphrase the operator and cite the ignored capture by its SHA-256${verbatimElected ? " (features.verbatim-operator-words is elected, so this advises)" : ""}`;
    if (verbatimElected) advisories.push(found);
    else fail("verbatim-operator-words", found);
  }
  // Off, the stop says nothing: the screen is not run, so no capture is
  // read for it and no run is counted. The election, where it applies,
  // advises and so runs it.
  const verbatimOff =
    !verbatimElected && stopLevel(root, "verbatim-operator-words") === "off";
  const verbatim = verbatimOff
    ? { status: "off", findings: [] }
    : verbatimScreen(root, {
        changes,
        captures,
        quotes: requestedQuotes(decisions, spans),
      });
  const electedNote = verbatimElected
    ? " (features.verbatim-operator-words is elected, so this advises)"
    : "";
  const remedy = (capture) =>
    `paraphrase the operator and cite ${capture} by its digest, or record a message the operator asked to save as an operatorQuote with captureSha256 and requestedIn${electedNote}`;
  const runFailure = (finding) =>
    `${finding.file}:${finding.line}: ${verbatim.window} or more consecutive words shared with the ignored capture ${finding.capture}; ${remedy("the capture")}`;
  // Where the rule advises, a file's runs are one line however many it
  // holds: a document that carries what its owner pasted is told of it once.
  const verbatimRuns = {
    failures: [],
    folded: foldVerbatimRuns(verbatim.findings ?? [], (file, runs) =>
      runs.length === 1
        ? runFailure(runs[0])
        : `${file}:${runs[0].line}: ${runs.length} runs of ${verbatim.window} or more consecutive words shared with ${plural(new Set(runs.map((run) => run.capture)).size, "ignored capture")}, the first at this line; ${remedy("each capture")}`,
    ),
  };
  if (verbatimElected) advisories.push(...verbatimRuns.folded);
  else
    for (const finding of verbatim.findings ?? []) {
      const found = runFailure(finding);
      verbatimRuns.failures.push(found);
      fail("verbatim-operator-words", found);
    }
  // Private material its owner closed never fails the check, and is named.
  for (const entry of verbatim.unread ?? []) advisories.push(entry);
  return {
    rows,
    failures,
    failureStops,
    advisories,
    judgedRecords,
    verbatim,
    verbatimRuns,
    changes: changes.base
      ? { base: changes.base, files: changes.files.size }
      : { base: null, reason: changes.reason },
    historicalLinks,
    historicalHomePaths,
    notices,
    operatorWords,
    paragraphList,
    documents: {
      counts: documents.counts,
      recordsNamed: documents.recordsNamed,
      unbound: documents.unbound,
      staleRedTags: documents.staleRedTags,
      notices: documentNotices,
    },
  };
}

if (isMainModule(import.meta.url)) {
  try {
    const args = process.argv.slice(2);
    if (
      args.length > 1 ||
      (args.length === 1 &&
        !["--write-home-path-baseline", "--long-paragraphs"].includes(args[0]))
    )
      throw new Error(
        "usage: node scripts/docs-check.mjs [--write-home-path-baseline | --long-paragraphs]",
      );
    const root = findLaunchpad();
    // This command reads every document in several passes and exits: it
    // keeps each tree for its own life, so no pass parses a document again.
    keepParsedDocuments(1024 * 1024 * 1024);
    if (args[0] === "--write-home-path-baseline") {
      const result = shrinkHomePathBaseline(root);
      console.log(
        `Wrote ${result.path}: ${result.lines} historical private-path lines in ${result.files} files; removed ${result.removed} stale fingerprints.`,
      );
    } else if (args[0] === "--long-paragraphs") {
      // The whole list, for planning a rewrite: every standing document
      // with a paragraph past the figure. It judges nothing and exits zero.
      const read = paragraphFigure(root);
      if (read.note) console.log(`ADVISORY ${read.note}`);
      console.log(
        paragraphStatus(
          read,
          ", in every standing document, as file: line (words)",
        ),
      );
      for (const { file, paragraphs } of standingLongParagraphs(
        root,
        read.figure,
      ))
        console.log(
          `${file}: ${paragraphs.map((row) => `${row.line} (${row.words})`).join(", ")}`,
        );
    } else {
      const result = checkDocs(root, {
        frontPageAmendment: await amendedFrontPageScope(root),
      });
      const { counts, unbound } = result.documents;
      console.log(
        `Documents: ${counts.standing} standing, ${counts.record} record, ${counts.generated} generated; ${unbound.length} standing without a reader binding`,
      );
      for (const notice of [...result.notices, ...result.documents.notices])
        console.log(notice);
      for (const row of result.operatorWords.rows.filter(
        (row) => !result.judgedRecords.has(`${row.file}#${row.record}`),
      ))
        console.log(
          row.wordClass === "attributed-speech"
            ? `ADVISORY ${row.file}#${row.record}: operator-attributed words need a capture digest (SHA-256 or --capture-hash), or a paraphrase`
            : `NOTE ${row.file}#${row.record}: operator-word candidate classified as ${row.wordClass}; no attributed-speech advisory`,
        );
      console.log(
        `Operator-word advisories: ${result.operatorWords.currentByClass["attributed-speech"]}; incidental JSON: ${result.operatorWords.currentByClass["incidental-json"]}; incidental code: ${result.operatorWords.currentByClass["incidental-code"]}; document terms: ${result.operatorWords.currentByClass["document-term"]}; current candidate records: ${result.operatorWords.current}; historical baseline: ${result.operatorWords.historical}.`,
      );
      const verbatim = result.verbatim;
      console.log(
        verbatim.status === "off"
          ? "verbatim screen: off (stop verbatim-operator-words)"
          : verbatim.status === "no captures"
            ? `verbatim screen: no ${verbatim.unread?.length ? "readable " : ""}captures`
            : verbatim.status === "no merge base"
              ? `verbatim screen: ${verbatim.reason}; nothing screened`
              : `verbatim screen: ${verbatim.files} changed files against ${verbatim.captures} captures, a ${verbatim.window}-word window; ${verbatim.findings.length} shared runs`,
      );
      for (const advisory of result.advisories)
        console.log(`ADVISORY ${advisory}`);
      const long = result.paragraphList;
      if (long.note) console.log(`ADVISORY ${long.note}`);
      console.log(
        paragraphStatus(
          long,
          long.rows.length
            ? "; this branch writes the ones listed"
            : "; none among the paragraphs this branch adds or changes in standing documents",
        ),
      );
      for (const row of long.rows)
        console.log(
          `ADVISORY ${row.file}:${row.line}: a paragraph of ${row.words} words, over ${long.figure}; a long paragraph is a smell: read it, and rewrite it where it is hard to follow`,
        );
      // Each failure is a stop of the table and answers at this root's
      // level for it. One at `refuse` fails the check and is named; one at
      // `advise` is printed as advised and fails nothing; one at `off` is
      // not printed.
      const { refused, advised } = failuresByLevel(
        result.failures.map((failure, index) => ({
          failure,
          stop: result.failureStops[index],
        })),
        (id) => stopLevel(root, id),
      );
      // The verbatim screen's runs that advise stand as one line a file, in
      // the place of the first of them.
      const runs = new Set(result.verbatimRuns.failures);
      const advisedLines = [];
      let folded = false;
      for (const entry of advised)
        if (!runs.has(entry.failure)) advisedLines.push(entry);
        else if (!folded) {
          folded = true;
          for (const failure of result.verbatimRuns.folded)
            advisedLines.push({ failure, stop: entry.stop });
        }
      for (const { failure, stop } of advisedLines)
        console.log(`ADVISED ${failure} (stop ${stop})`);
      for (const stop of new Set(advisedLines.map((entry) => entry.stop)))
        console.log(
          `ADVISORY ${stopAdvisory(stop, "the lines marked ADVISED for this stop fail nothing here")}.`,
        );
      for (const { failure } of refused) console.error(`FAIL ${failure}`);
      console.log(
        `${refused.length ? "FAIL" : "PASS"} docs check: ${result.rows.length} product documents; ${result.historicalLinks} declared historical link occurrences; ${result.historicalHomePaths} declared historical home-path lines; ${refused.length} failures${advisedLines.length ? `; ${advisedLines.length} advised` : ""}`,
      );
      if (!refused.length && advisedLines.length)
        console.log(
          `${ADVISED_STOPS_LINE}${JSON.stringify([...new Set(advisedLines.map((entry) => entry.stop))])}`,
        );
      process.exitCode = refused.length ? 1 : 0;
    }
  } catch (error) {
    // A check that could not run judged nothing, the private-path screen
    // included, so it fails at any level, as a task ended for time does.
    console.error(`FAIL docs check: ${error.message}`);
    process.exitCode = 1;
  }
}
