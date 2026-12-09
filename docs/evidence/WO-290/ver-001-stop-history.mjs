import { registerHooks } from "node:module";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";

// Run this case inside the existing suite so it can use the same disposable
// instance, emitted hooks and host input as criterion 2.
function verifyContinuationHistory(t) {
  for (const missing of [false, true]) {
    const fixture = unfinishedTurnFixture(t);
    const id = "verification-history";
    fixture.prompt(id, "resume: next");
    assert.equal(fixture.stop(id).row.continuationRequested, true);
    assert.equal(fixture.stop(id, { stop_hook_active: true }).asks, false);
    fixture.says(id, "What remains?", "question");

    if (missing) {
      const journal = fixture.journal(id);
      renameSync(journal, journal + ".fixture-copy");
      assert.equal(existsSync(journal), false);
    }
    const later = fixture.stop(id, { stop_hook_active: false });
    fixture.release(id);
    console.log(JSON.stringify({ missing, laterRequest: later.asks }));
    assert.equal(
      later.asks,
      false,
      "this dispatch already used its continuation",
    );
  }
}

const suite = pathToFileURL(resolve("scripts/test-harness.mjs")).href;
registerHooks({
  load(url, context, next) {
    const module = next(url, context);
    if (url !== suite) return module;
    const addition =
      '\ntest("VER-001 missing continuation history", ' +
      verifyContinuationHistory.toString() +
      ");\n";
    return { ...module, source: String(module.source) + addition };
  },
});
