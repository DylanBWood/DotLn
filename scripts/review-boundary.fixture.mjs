// Loaded only by disposable public-command fixtures through NODE_OPTIONS.
// Each mutation selects one alternate observation at the named boundary.
import { existsSync, readFileSync, renameSync, writeFileSync } from "node:fs";
import { registerHooks } from "node:module";
import { setTimeout as delay } from "node:timers/promises";

const control = JSON.parse(process.env.DOTLN_REVIEW_CASE_CONTROL);
const recorder = "/scripts/lib/review-worker.mjs";
const transport = "/dist/src/worker-transport.js";

export async function park(observed) {
  // The case parses the file as soon as it exists, so it is written whole
  // under another name and moved into place: a file opened and then written
  // can be read empty in between.
  const partial = control.ready + ".partial";
  writeFileSync(partial, JSON.stringify(observed));
  renameSync(partial, control.ready);
  const deadline = Date.now() + 20_000;
  while (!existsSync(control.go) && Date.now() < deadline) await delay(10);
  if (!existsSync(control.go)) throw new Error("fixture rendezvous expired");
}

const pause = "(await import(" + JSON.stringify(import.meta.url) + ")).park";
const prepared = "await afterPrepare?.({ checkout, input, reviewedTree });";
const readBytes = "bytes = readSlot(slot);";
const cases = {
  input: [
    recorder,
    prepared,
    prepared + " await " + pause + "({ checkout, input });",
  ],
  bytes: [recorder, readBytes, readBytes + " await " + pause + "({});"],
  accepted: [
    recorder,
    "response = projectReview(root, directory, bound, write);",
    "process.exit(77);",
  ],
  lookup: [
    recorder,
    "allocation = lookupReview(root, extra.request);",
    "allocation = lookupReview(root, " + JSON.stringify(control.lookup) + ");",
  ],
  claude: [
    transport,
    "const usage = result;",
    "result.structured_output = JSON.parse(result.result);\nconst usage = result;",
  ],
  codex: [
    transport,
    "const text = review",
    'if (review) writeFileSync(join(request.capture, "last-message.txt"), messages.at(-1).item.text);\nconst text = review',
  ],
  partial: [
    "/scripts/lib/review-record.mjs",
    "if (parts.some((part) => !part)) return null;",
    [
      "for (let index = parts.length - 1; index >= 0; index--) {",
      "  if (!parts[index]) parts.splice(index, 1);",
      "}",
      "if (!parts.length) return null;",
    ].join("\n"),
  ],
};
const records = "/scripts/lib/review-record.mjs";
const prechecked = 'globalThis[Symbol.for("dotln.fixture.prechecked")]';
const groups = {
  inputLabel: [
    cases.input,
    [
      recorder,
      "function pinnedTreeMatches(input, tree) {",
      "function pinnedTreeMatches(input, tree) { return true;",
    ],
  ],
  sourceMove: [
    [
      recorder,
      prepared,
      prepared +
        " await " +
        pause +
        "({checkout,input}); if (snapshot(resolved,checkout) !== reviewedTree) return incomplete(root,'source checkout moved',write);",
    ],
  ],
  overwrite: [
    [
      recorder,
      readBytes,
      readBytes +
        " " +
        prechecked +
        "=acceptedPart(root,directory,bound,index); await " +
        pause +
        "({});",
    ],
    [
      records,
      "const existing = acceptedPart(root, store.directory, bound, index);",
      "const existing = " + prechecked + ";",
    ],
    [
      records,
      'store.saveReviewRecord("accepted-" + (index + 1) + ".json", seal(acceptance));',
      'writeFileSync(join(store.directory,"accepted-"+(index+1)+".json"),JSON.stringify(seal(acceptance))+"\\n");',
    ],
  ],
};
const mutations = groups[control.mode] ?? [cases[control.mode]];
registerHooks({
  load(url, context, next) {
    const loaded = next(url, context);
    const matched = mutations.filter(([suffix]) => url.endsWith(suffix));
    if (!matched.length) return loaded;
    let source = String(loaded.source ?? readFileSync(new URL(url), "utf8"));
    for (const [, selected, alternate] of matched) {
      if (!source.includes(selected))
        throw new Error("missing fixture boundary " + control.mode);
      source = source.replace(selected, alternate);
    }
    return { ...loaded, source };
  },
});
