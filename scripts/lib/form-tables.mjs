// Writes the form tables and compares their limits with the last release.
import { writeFileSync } from "node:fs";
import { join } from "node:path";
import { isDeepStrictEqual } from "node:util";
import { isKitRoot } from "../../packages/skeleton/src/runtime-inputs.mjs";
import {
  CONFIG_FILENAME,
  configuredRoots,
  docRelative,
  findLaunchpad,
} from "./config.mjs";
import {
  formsPage,
  formsFile,
  requestForm,
  notesForm,
  readForms,
  sharedParts,
} from "./document-forms.mjs";
import { passDocuments } from "./document-kinds.mjs";
import {
  checkRulesRecorded,
  rulesRecordedBlock,
} from "./planning-document.mjs";
import { gitTreeEntry, runGit, runGitPathList } from "./git.mjs";
import { markdownSection, markdownTables } from "./markdown-links.mjs";
import { documentEntry, readDocumentInput, isMainModule } from "./paths.mjs";
import { localReleaseTags } from "./release-tags.mjs";

function most({ id, texts, items, source }) {
  if (source === "publish") return "added by the publish";
  if (id === "overview") return "the same texts";
  if (id === "upgrade" && !texts) return "the same items";
  if (!texts) return "from the records";
  const sizes = Object.values(texts).join(" + ");
  if (items !== undefined)
    return items === "all"
      ? `every one, ${sizes}`
      : `${items} items of ${sizes}`;
  return sizes;
}

/** Renders one table in the order the form declares. */
export function formTable(name, forms) {
  const parts = forms[name];
  const request = name === requestForm;
  return [
    request
      ? "| Part | What it says | Most | Target |"
      : "| Section | What it says | Most |",
    request ? "| --- | --- | --- | --- |" : "| --- | --- | --- |",
    ...parts.map((p) => {
      const mark =
        !request || ["title", "meter"].includes(p.id)
          ? ""
          : p.texts && p.items === undefined
            ? "**"
            : "_";
      const fields = sharedParts(forms, p).map((part) => part.heading);
      const reuse = fields.length ? `. Reuses ${fields.join(", ")}` : "";
      return `| ${mark}${p.heading}${mark} | ${p.says}${reuse} | ${most(p)} |${request ? ` ${p.target ? "Yes" : "No"} |` : ""}`;
    }),
  ].join("\n");
}

function pageTables(page, forms, file) {
  const changes = [];
  for (const name of [requestForm, notesForm]) {
    const section = markdownSection(page, name, { depths: [2] });
    const tables = section && markdownTables(section.body);
    if (tables?.length !== 1)
      throw new Error(`${file} needs one table under ${name}`);
    const start = section.bodyStart + tables[0].start,
      end = section.bodyStart + tables[0].end;
    const table = formTable(name, forms);
    if (page.slice(start, end) !== table)
      changes.push({ name, start, end, table });
  }
  return changes;
}

const dimensions = (part) => ({
  ...part.texts,
  ...(part.items !== undefined && { items: part.items }),
});

/** Names each increase separately so that a cut cannot pay for another field. */
export function formGrowth(before, after) {
  const growth = [];
  for (const [form, parts] of Object.entries(after)) {
    if (!Object.hasOwn(before, form)) continue;
    for (const part of parts) {
      const previous = before[form].find((p) => p.id === part.id);
      const next = dimensions(part);
      if (!previous) {
        const fields = sharedParts(after, part);
        if (fields.length)
          next.from = Object.fromEntries(
            fields.map((p) => [p.id, dimensions(p)]),
          );
        if (part.target) next.target = true;
        growth.push({ form, part: part.id, limit: next });
        continue;
      }
      if (part.target && !previous.target)
        growth.push({ form, part: part.id, field: "target", limit: true });
      const shared = new Set(sharedParts(before, previous).map((p) => p.id));
      for (const added of sharedParts(after, part))
        if (!shared.has(added.id))
          growth.push({
            form,
            part: part.id,
            field: `from.${added.id}`,
            limit: dimensions(added),
          });
      const prior = dimensions(previous);
      if (prior.items !== undefined && next.items === undefined)
        next.items = "all";
      for (const [field, limit] of Object.entries(next)) {
        if (
          prior[field] === "all" ||
          limit === prior[field] ||
          limit <= prior[field]
        )
          continue;
        growth.push({
          form,
          part: part.id,
          ...(field !== part.id && { field }),
          limit,
        });
      }
    }
  }
  return growth;
}

function growthFindings(root, file, page, forms, files) {
  const tag = localReleaseTags(root).at(-1)?.name;
  if (!tag) return [];
  const tagged = (path) =>
    gitTreeEntry(root, tag, path)
      ? runGit(root, ["show", `${tag}:${path}`], { trim: false })
      : null;
  const roots = configuredRoots(tagged(CONFIG_FILENAME));
  const oldFile = tagged(`${roots.control}/${formsFile}`);
  if (oldFile === null) return [];
  const growth = formGrowth(JSON.parse(oldFile), forms);
  if (!growth.length) return [];
  const oldPasses = `${roots.planning}/passes/`;
  const prior = new Set(
    runGitPathList(root, [
      "ls-tree",
      "-rz",
      "--name-only",
      tag,
      "--",
      oldPasses,
    ]).map((path) => path.slice(oldPasses.length)),
  );
  const grants = [];
  for (const path of passDocuments(root, files)) {
    if (
      prior.has(path.slice(docRelative(root, "planning", "passes").length + 1))
    )
      continue;
    const rules = rulesRecordedBlock(readDocumentInput(root, path), path) ?? [];
    const matching = growth.filter((g) =>
      rules.some(
        (r) =>
          r.document === page &&
          r.section === g.form &&
          isDeepStrictEqual(r.grows, g),
      ),
    );
    if (!matching.length) continue;
    // The plan gate checks its own branch. A delivery branch may also see
    // new pass documents, and must verify the message behind each grant.
    try {
      checkRulesRecorded(root, path);
    } catch (error) {
      return matching.map(
        (g) => `${file}: ${g.form} ${g.part}: ${error.message}`,
      );
    }
    grants.push(...matching);
  }
  return growth
    .filter((g) => !grants.includes(g))
    .map(
      (g) =>
        `${file}: ${g.form} ${g.part} grew since ${tag} without a recorded rule for ${JSON.stringify(g)}`,
    );
}

/** Checks the tables and every growth authorization under the document form stop. */
export function formFindings(root, files) {
  const file = docRelative(root, "control", formsFile),
    page = docRelative(root, "product", formsPage);
  try {
    if (
      !documentEntry(root, file) &&
      !documentEntry(root, page) &&
      !documentEntry(root, "packages/skeleton/tsconfig.json") &&
      !isKitRoot(root)
    )
      return [];
    const forms = readForms(readDocumentInput(root, file));
    const changes = pageTables(readDocumentInput(root, page), forms, page);
    const remedy = isKitRoot(root)
      ? "keep an intentional local limit or restore the kit's forms to match its page"
      : "run npm run sync";
    return [
      ...changes.map(
        (c) => `${page}: ${c.name} differs from ${file}, ${remedy}`,
      ),
      ...growthFindings(root, file, page, forms, files),
    ];
  } catch (error) {
    return [`${file}: ${error.message}`];
  }
}

if (isMainModule(import.meta.url)) {
  const root = findLaunchpad(),
    file = docRelative(root, "product", formsPage);
  const forms = readForms(
    readDocumentInput(root, docRelative(root, "control", formsFile)),
  );
  let page = readDocumentInput(root, file);
  const changes = pageTables(page, forms, file);
  if (changes.length && process.argv.includes("--check")) {
    console.error(
      `${file}: ${changes.map((c) => c.name).join(", ")} needs npm run sync\nDOTLN_ARTIFACT_STALE form-tables`,
    );
    process.exitCode = 1;
  } else if (changes.length && !isKitRoot(root)) {
    for (const { start, end, table } of changes.sort(
      (a, b) => b.start - a.start,
    ))
      page = `${page.slice(0, start)}${table}${page.slice(end)}`;
    writeFileSync(join(root, file), page);
  }
}
