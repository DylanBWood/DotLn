// Verifier-only: serve a substitute source for named modules, in memory.
import { registerHooks } from "node:module";
import { readFileSync } from "node:fs";
const map = JSON.parse(process.env.VERIFY_SUBSTITUTE ?? "{}");
registerHooks({
  load(url, context, nextLoad) {
    for (const [suffix, file] of Object.entries(map))
      if (url.endsWith(suffix)) {
        if (process.env.VERIFY_SUBSTITUTE_TRACE)
          process.stderr.write(`substituted ${suffix}\n`);
        return {
          format: "module",
          source: readFileSync(file, "utf8"),
          shortCircuit: true,
        };
      }
    return nextLoad(url, context);
  },
});
