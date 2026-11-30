import assert from "node:assert/strict";
import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { pathToFileURL } from "node:url";

// Model an order that introduces and elects its own feature in the same
// change. Only the order's copy of the kit recognizes the two new names.
export async function installLaterConfiguration(root, overrides = {}) {
  for (const [module, declaration, addition] of [
    ["config", "const SECTION_KEYS = [", '"fixtureSection",'],
    [
      "feature-registry",
      "export const featureRegistry = Object.freeze([",
      'row("fixture-feature", "instance", false, "Fixture feature", "features.fixture-feature", "fixture"),',
    ],
  ]) {
    const file = join(root, "scripts/lib", `${module}.mjs`);
    const source = readFileSync(file, "utf8");
    assert.ok(source.includes(declaration), file);
    writeFileSync(
      file,
      source.replace(declaration, `${declaration}\n  ${addition}`),
    );
  }
  const file = join(root, "dotln.config.json");
  const config = JSON.parse(readFileSync(file, "utf8"));
  writeFileSync(
    file,
    JSON.stringify({
      ...config,
      ...overrides,
      fixtureSection: {},
      features: { ...config.features, "fixture-feature": true },
    }),
  );
  const { loadConfig } = await import(
    pathToFileURL(join(root, "scripts/lib/config.mjs"))
  );
  assert.equal(loadConfig(root).features["fixture-feature"], true);
}
