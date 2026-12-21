// Reads the publication forms and renders the texts of a final review.
import {
  markdownHeadings,
  markdownListItems,
  markdownNodes,
  markdownText,
  nodeSource,
  parseMarkdown,
} from "./markdown-links.mjs";
import { METER_MARKERS, CRITERION_RECORD_MARKERS } from "./github-body.mjs";

export const requestForm = "Pull request";
export const notesForm = "Release notes";
export const formsFile = "document-forms.json";
export const formsPage = "15-what-each-document-says.md";
const object = (value) =>
  value && typeof value === "object" && !Array.isArray(value);
const line = (value) =>
  typeof value === "string" &&
  value.trim() &&
  !/[\p{Cc}\p{Zl}\p{Zp}]/u.test(value);
const limit = (value) => Number.isSafeInteger(value) && value >= 0;

/** Reads ordered parts with one name for each limit. */
export function readForms(source) {
  const forms = JSON.parse(source);
  for (const name of [requestForm, notesForm]) {
    const parts = forms?.[name];
    if (!Array.isArray(parts) || !parts.length)
      throw new Error(`${formsFile} needs ${name}`);
    const ids = new Set();
    for (const {
      id,
      heading,
      says,
      source,
      texts,
      items,
      empty,
      target,
      from,
    } of parts) {
      if (
        !line(id) ||
        ids.has(id) ||
        !line(heading) ||
        !line(says) ||
        (target !== undefined && typeof target !== "boolean") ||
        (from !== undefined &&
          (!Array.isArray(from) ||
            !from.every(line) ||
            new Set(from).size !== from.length)) ||
        !["record", "writer", "publish"].includes(source) ||
        (source === "writer" &&
          (!object(texts) ||
            !Object.values(texts).every(limit) ||
            (items === undefined
              ? Object.keys(texts).length !== 1 || !Object.hasOwn(texts, id)
              : id === "polish"
                ? Object.keys(texts).length !== 1 ||
                  !Object.hasOwn(texts, "text")
                : Object.keys(texts).length !== 2))) ||
        (items !== undefined &&
          (!(limit(items) || items === "all") || !line(empty)))
      )
        throw new Error(
          `${formsFile} has an invalid part or limit in ${name} at ${id}`,
        );
      ids.add(id);
    }
  }
  for (const part of forms[notesForm]) {
    const sources = sharedParts(forms, part);
    if (
      (part.from && !["overview", "upgrade", "evidence"].includes(part.id)) ||
      sources.some(
        (source) =>
          source.source !== "writer" ||
          (part.id === "overview") !== (source.items === undefined),
      ) ||
      (part.id === "upgrade" && sources.length > 1)
    )
      throw new Error(
        `${formsFile} has an invalid reference for ${part.heading}`,
      );
  }
  return forms;
}

/** A cut to the pull request also removes its text from the release notes. */
export const sharedParts = (forms, part) =>
  (part.from ?? [])
    .map((id) => forms[requestForm].find((p) => p.id === id))
    .filter(Boolean);

const writers = (forms) =>
  [...forms[requestForm], ...forms[notesForm]].filter(
    (p) => p.source === "writer",
  );

/** Describes the record the reviewer fills in, including the names inside each item. */
export function publicationFields(forms) {
  return writers(forms)
    .filter((p) => p.id !== "unread")
    .map(({ id, items, texts }) => {
      if (items === undefined) return id;
      const keys = Object.keys(texts);
      if (id === "open") keys.unshift("id");
      return `${id} [${keys.length === 1 ? "<line>" : `{${keys.join(", ")}}`}]`;
    })
    .join(", ");
}

/** Reports all the writer's field errors at once. */
export function publicationProblems(forms, record, followups = []) {
  const problems = [];
  const checkKeys = (value, path, keys) => {
    if (!object(value)) {
      problems.push(`${path} needs an object`);
      return false;
    }
    for (const key of Object.keys(value))
      if (!keys.includes(key)) problems.push(`unknown field ${path}.${key}`);
    return true;
  };
  const checkText = (value, path, max) => {
    if (!line(value))
      problems.push(
        `${path} needs one nonempty line of at most ${max} characters`,
      );
    else if ([...value].length > max)
      problems.push(`${path} exceeds ${max} characters`);
  };
  const parts = writers(forms).filter(
    (p) => p.id === "unread" || record.verdict === "pass",
  );
  const pub = record.publication;
  if (record.verdict === "pass")
    checkKeys(
      pub,
      "publication",
      parts.filter((p) => p.id !== "unread").map((p) => p.id),
    );
  const pending = new Set(followups);
  for (const { id, texts, items } of parts) {
    const unread = id === "unread";
    if (!unread && !object(pub)) continue;
    const path = unread ? id : `publication.${id}`;
    const value = unread ? record.unread : pub[id];
    if (items === undefined) {
      checkText(value, path, texts[id]);
      // Publishing takes its title from the parsed heading.
      if (
        id === "title" &&
        line(value) &&
        markdownHeadings(`# ${value}`)[0]?.title !== value
      )
        problems.push(
          `${path} changes in Markdown. Remove surrounding spaces or closing hashes`,
        );
      continue;
    }
    if (!Array.isArray(value)) {
      problems.push(`${path} needs a list (${items} items)`);
      continue;
    }
    if (!unread && items !== "all" && value.length > items)
      problems.push(`${path} exceeds ${items} items`);
    for (const [index, row] of value.entries()) {
      const at = `${path}[${index}]`;
      if (id === "polish") {
        checkText(row, at, texts.text);
        continue;
      }
      const keys = Object.keys(texts);
      if (id === "open") keys.push("id");
      if (!checkKeys(row, at, keys)) continue;
      for (const [key, max] of Object.entries(texts))
        checkText(row[key], `${at}.${key}`, max);
      if (id === "open" && !pending.delete(row.id))
        problems.push(
          `${at}.id needs a unique follow-up decision of this order`,
        );
    }
  }
  if (record.verdict === "pass")
    for (const id of pending) problems.push(`publication.open omits ${id}`);
  return problems;
}

const section = (heading, body) => `## ${heading}\n\n${body}`;
const block = (markers, text) => `${markers.begin}\n${text}\n${markers.end}`;
const escapeText = (text) => text.replaceAll(/([\\`*_[\]<>~&])/gu, "\\$1");
function prose(text) {
  if (!/[:@]|www\./iu.test(text)) return escapeText(text);
  // The record is plain text. Hide code, HTML and link openers from the
  // Markdown parser without moving offsets. An asterisk lets it find a
  // bare link after [ and keeps brackets inside a query in the same token.
  const plain = text
    .replaceAll(/[`<>"{}«»“”]|['‘](?=www\.)|’(?!\w)/giu, " ")
    .replaceAll("[", "*")
    .replaceAll(/(?<!\w)__(\S+@\S+)__(?!\w)/gu, "**$1**");
  let cursor = 0;
  const parts = [];
  for (const node of markdownNodes(parseMarkdown(plain))) {
    if (node.type !== "link" || nodeSource(plain, node) !== markdownText(node))
      continue;
    const address = nodeSource(text, node);
    // Delimit the destination before escaping the next punctuation mark.
    // A www address needs a separate label to keep the scheme implicit.
    parts.push(
      escapeText(text.slice(cursor, node.position.start.offset)),
      /^www\./iu.test(address) && !node.url.startsWith("mailto:")
        ? `[${escapeText(address)}](<http://${address.replaceAll("&", "&amp;")}>)`
        : `<${address}>`,
    );
    cursor = node.position.end.offset;
  }
  return `${parts.join("")}${escapeText(text.slice(cursor))}`;
}
const paragraphs = (lines) => lines.filter(Boolean).join("\n\n");
// Keep a quoted list marker in the text instead of nesting its contents.
function listText(text) {
  const content = prose(text.trimStart());
  const [item] = markdownListItems(content);
  if (!item) return content.replace(/^([#=+~-])/u, "\\$1");
  const end = item.marker.length - 1;
  return content.slice(0, end) + "\\" + content.slice(end);
}

/** Renders every stored surface from the same fields and the same recorded facts. */
export function renderPublication(forms, record, facts) {
  const pub = record.publication;
  const descriptions = forms[requestForm];
  const inline = ({ heading, id }) => `**${heading}** ${prose(pub[id])}`;
  function list({ id, texts, empty, items }, target = false) {
    const rows = id === "unread" ? record.unread : pub[id];
    const visible =
      id === "unread" && items !== "all" ? rows.slice(0, items) : rows;
    const shown =
      visible
        .map((row) => {
          if (id === "polish") return `- ${listText(row)}`;
          const [first, last] = Object.keys(texts);
          const prefix = id === "open" ? `${row.id} — ` : "";
          return `- ${prefix}**${prose(row[first])}** ${prose(row[last])}`;
        })
        .join("\n") || empty;
    if (visible.length === rows.length) return shown;
    const more = `${rows.length - visible.length} more in the full review.`;
    return paragraphs([shown, target ? more : (facts.unreadLink ?? more)]);
  }
  const verdicts = new Map(
    facts.verified?.map(({ id, judgment }) => [id, judgment]),
  );
  const table = [
    "| Criterion | Verification | Final review |",
    "| --- | --- | --- |",
    ...record.criteria.map(
      ({ id, judgment }) =>
        `| ${id} | ${verdicts.get(id) ?? "Unrecorded"} | ${judgment} |`,
    ),
  ].join("\n");
  const judgments = paragraphs([
    table,
    ...facts.failures,
    facts.retractions?.length &&
      block(CRITERION_RECORD_MARKERS, `\n${facts.retractions.join("\n")}\n`),
  ]);
  const body = (target) =>
    `${paragraphs(
      descriptions
        .filter((p) => p.source !== "publish" && (!target || p.target))
        .map((p) => {
          switch (p.id) {
            case "title":
              return `# ${pub.title}`;
            case "meter":
              return facts.meter && block(METER_MARKERS, facts.meter);
            case "after":
              return section(p.heading, facts.after);
            case "judgments":
              return section(p.heading, judgments);
            default:
              return p.items === undefined
                ? inline(p)
                : section(p.heading, list(p, target));
          }
        }),
    )}\n`;
  const notes = forms[notesForm].map((p) => {
    const shared = sharedParts(forms, p);
    switch (p.id) {
      case "overview":
        return section(p.heading, paragraphs(shared.map(inline)) || p.empty);
      case "upgrade":
        return section(p.heading, shared.length ? list(shared[0]) : p.empty);
      case "evidence":
        return section(
          p.heading,
          paragraphs([
            facts.evidence,
            ...facts.failures,
            ...shared.flatMap((item) => [`**${item.heading}**`, list(item)]),
          ]),
        );
      default:
        return section(p.heading, list(p));
    }
  });
  return {
    "PR.md": body(false),
    ...(facts.target ? { "TARGET-PR.md": body(true) } : {}),
    "RELEASE-NOTES.md": `${paragraphs(notes)}\n`,
  };
}
