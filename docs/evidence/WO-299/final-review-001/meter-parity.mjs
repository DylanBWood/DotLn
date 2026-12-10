// Prints a digest of the meter's whole output over one root's gate record,
// from the code of one checkout over the root of another, so the base's code
// and the candidate's can be compared over the same record (the final review
// of WO-299). The record's file listing is digested before and after the
// run: a later run over another listing read another record.
// Usage: node meter-parity.mjs <code checkout> <root> <now> [whole]
// "whole" passes the candidate's collector a reducer that keeps each row
// whole; the base's collector takes no such option and ignores it.
import { createHash } from "node:crypto";
import { readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { pathToFileURL } from "node:url";

const [code, root, now, mode] = process.argv.slice(2);
const sha = (value) =>
  createHash("sha256")
    .update(typeof value === "string" ? value : (JSON.stringify(value) ?? ""))
    .digest("hex");
const record = () => {
  const harness = join(root, "docs/control/local/harness");
  const history = join(harness, "check-history");
  let names = [];
  try {
    names = readdirSync(history).sort();
  } catch {
    /* no archive directory */
  }
  const stat = (path) => {
    const file = statSync(path, { throwIfNoEntry: false });
    return file ? `${file.size}:${Math.floor(file.mtimeMs)}` : "absent";
  };
  return {
    archives: names.length,
    listing: sha(
      [
        `checks.json ${stat(join(harness, "checks.json"))}`,
        ...names.map((name) => `${name} ${stat(join(history, name))}`),
      ].join("\n"),
    ).slice(0, 16),
  };
};
const before = record();
const { collectMeta, metaHealth } = await import(
  pathToFileURL(join(code, "scripts/lib/meta.mjs")).href
);
const meta = await collectMeta(root, {
  now,
  ...(mode === "whole" ? { reduceGateRow: (row) => row } : {}),
});
const text = JSON.stringify(meta);
console.log(
  JSON.stringify(
    {
      mode: mode ?? "default",
      now,
      revision: meta.revision,
      bytes: text.length,
      sha256: sha(text),
      health: metaHealth(meta),
      orders: meta.orders.length,
      recordBefore: before,
      recordAfter: record(),
      keys: Object.fromEntries(
        Object.entries(meta).map(([key, value]) => [
          key,
          sha(value).slice(0, 16),
        ]),
      ),
    },
    null,
    1,
  ),
);
