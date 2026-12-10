// Drops one kept field from every reduced gate row, one field a run, and
// compares the meter's gate figures and health line with the frozen ones,
// over criterion 1's fixture root and over the same root without its archive
// directory (the final review of WO-299, for criterion 1's defect record).
// Usage: node drop-one-field.mjs <repository root>
import { isDeepStrictEqual } from "node:util";
import { readFileSync, realpathSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { pathToFileURL } from "node:url";

const repository = process.argv[2];
const load = (path) => import(pathToFileURL(join(repository, path)).href);
const { collectMeta, metaHealth, meterGateRow } = await load(
  "scripts/lib/meta.mjs",
);
const { writeMeterRoot, meterNow, meterGateFigures, meterInputDigest } =
  await load("scripts/test-meter-fixture.mjs");
const { archiveDirectory } = await load("scripts/test-gate-record-fixture.mjs");
const { createFixtureRoot, removeTemporaryPath } = await load(
  "scripts/lib/temporary-roots.mjs",
);
const frozen = JSON.parse(
  readFileSync(join(repository, "scripts/fixtures/meter-base.json"), "utf8"),
);
// The fields the reduced row keeps, read from the reducer itself.
const fields = Object.keys(
  meterGateRow({ taskTimeline: [], dispatchBound: { role: "x" } }),
);
const faults = [
  ["none", (row) => meterGateRow(row)],
  ...fields.map((field) => [
    `drop-${field}`,
    (row) => {
      const reduced = meterGateRow(row);
      if (reduced !== null && typeof reduced === "object")
        delete reduced[field];
      return reduced;
    },
  ]),
];
const result = { fields, roots: {} };
for (const [name, withoutArchives] of [
  ["record", false],
  ["hotIndexOnly", true],
]) {
  const root = realpathSync(createFixtureRoot(join(tmpdir(), "dotln-fr299-")));
  try {
    writeMeterRoot(root);
    const input = meterInputDigest(root);
    if (withoutArchives)
      rmSync(archiveDirectory(root), { recursive: true, force: true });
    const rows = {};
    for (const [fault, reduceGateRow] of faults) {
      try {
        const meta = await collectMeta(root, { now: meterNow, reduceGateRow });
        rows[fault] = {
          figures: isDeepStrictEqual(
            meterGateFigures(meta),
            frozen[name].figures,
          ),
          health: metaHealth(meta) === frozen[name].health,
        };
      } catch (error) {
        rows[fault] = { error: String(error) };
      }
    }
    result.roots[name] = { inputIsFrozen: input === frozen.input, rows };
  } finally {
    removeTemporaryPath(root, { recursive: true, force: true });
  }
}
const under = (rows, key, value) =>
  Object.entries(rows)
    .filter(([, row]) => row[key] === value)
    .map(([fault]) => fault);
for (const [name, { inputIsFrozen, rows }] of Object.entries(result.roots)) {
  console.log(`${name}: input is the frozen input: ${inputIsFrozen}`);
  console.log(`  unplanted: ${JSON.stringify(rows.none)}`);
  console.log(
    `  figures differ from frozen under: ${under(rows, "figures", false).join(", ")}`,
  );
  console.log(
    `  health line differs under: ${under(rows, "health", false).join(", ")}`,
  );
  console.log(
    `  health line identical under: ${under(rows, "health", true)
      .filter((fault) => fault !== "none")
      .join(", ")}`,
  );
  console.log(
    `  errors: ${JSON.stringify(Object.fromEntries(Object.entries(rows).filter(([, row]) => row.error)))}`,
  );
}
console.log(`fields kept: ${fields.length}: ${fields.join(", ")}`);
