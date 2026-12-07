// The change review's fixture double. DOTLN_WORKER_FIXTURE names a JSON file
// holding the canned return; the literal `none` makes the worker end without
// a report, as a worker that stops before its final message does. The double
// renders the real prompt and validates the canned return with the real
// result validator, so a fixture exercises the protocol a live worker meets.
import { appendFileSync, readFileSync, writeFileSync } from "node:fs";
import { spawnSync } from "node:child_process";
import { join } from "node:path";

const skeleton = (name) =>
  import(`../../packages/skeleton/dist/src/${name}.js`);

/** The fixture a launch takes: one file for every launch, or a comma-separated
 * list whose Nth entry serves the Nth batch of a round (the last entry serves
 * the batches past it), so a round in batches can give one batch no report.
 * @param {string} fixtures @param {{command: {commandId: string}}} expected
 * @param {{launch?: number, host?: string}} [options] */
export async function fakeReviewTransport(
  fixtures,
  expected,
  { launch = 1, host = "codex" } = {},
) {
  const entries = fixtures.split(",");
  const fixture = entries[Math.min(launch, entries.length) - 1];
  const { transportPrompt, parseTransportResult } = await skeleton(
    "verification-protocol",
  );
  const { WorkerFailure } = await skeleton("worker-protocol");
  return {
    name: "fake",
    harnessVersion: "fixture-v1",
    dispatch(request, now) {
      transportPrompt(request);
      // A fixture may name a checkout file the worker changes during its
      // episode, so the helper's content witness can be shown to see it.
      const touch = process.env.DOTLN_WORKER_FIXTURE_TOUCH;
      if (touch) appendFileSync(join(request.cwd, touch), "touched\n");
      const completed = Promise.resolve().then(async () => {
        if (fixture === "none")
          throw new WorkerFailure("invalid-result", "final output absent");
        const seed = JSON.parse(readFileSync(fixture, "utf8"));
        const value = seed.result ?? seed;
        if (value.requestId === "fixture-request")
          value.requestId = request.review.requestId;
        if (seed.answerAssignments) {
          value.items = request.review.items.map(({ id }) => ({
            id,
            disposition: "reviewed",
            location: "fixture pass",
            note: "Reviewed the assigned passage.",
          }));
          value.tracedConsumers = request.review.consumerIds.map(
            (consumer) => ({
              consumer,
              contract: "Changed fixture guide",
              command: "git diff --stat",
              observation: "one affected file",
            }),
          );
          if (!value.rechecks.length)
            value.rechecks = request.review.priorFindingIds.map((id) => ({
              id,
              outcome: "held",
              note: "The fixture check passes.",
            }));
        }
        if (seed.read) {
          const bytes = readFileSync(join(request.cwd, seed.read.path), "utf8");
          if (bytes !== seed.read.bytes)
            throw new WorkerFailure(
              "invalid-result",
              "fixture read different input",
            );
          value.report = bytes;
        }
        if (seed.boundedProbe) {
          const env = { ...process.env, DOTLN_LAUNCHPAD: request.cwd };
          // A separately launched host has no parent Node test-runner context.
          delete env.NODE_TEST_CONTEXT;
          const run = spawnSync(
            process.execPath,
            [
              "scripts/harness.mjs",
              "bounded",
              "--",
              "node",
              "--test",
              "probe.test.mjs",
            ],
            {
              cwd: request.cwd,
              encoding: "utf8",
              timeout: 60_000,
              env,
            },
          );
          if (
            run.status !== 0 ||
            !run.stdout.includes("the pinned probe runtime started")
          )
            throw new WorkerFailure(
              "invalid-result",
              "bounded test did not reach the pinned runtime",
            );
          value.report = "The bounded test reached the pinned runtime.";
        }
        const codex = host === "codex";
        const slot = join(
          request.capture,
          codex ? "last-message.txt" : "result.json",
        );
        if (seed.wire) {
          const adapters = await skeleton("worker-transport");
          const Host = codex
            ? adapters.CodexCliExecWorkOrderTransport
            : adapters.ClaudeCliPrintWorkOrderTransport;
          const example = JSON.stringify({ ...value, findings: [] });
          const runner = () => {
            if (codex && seed.wire === "present")
              writeFileSync(slot, JSON.stringify(value));
            const stdout = codex
              ? [
                  {
                    type: "item.completed",
                    item: { type: "agent_message", text: example },
                  },
                  { type: "turn.completed" },
                ]
                  .map((event) => JSON.stringify(event))
                  .join("\n")
              : JSON.stringify({
                  type: "result",
                  subtype: "success",
                  structured_output: value,
                  result: example,
                });
            return {
              accepted: Promise.resolve(),
              completed: Promise.resolve({ stdout, stderr: "", exitCode: 0 }),
              alive: () => false,
              kill: () => {},
            };
          };
          return new Host(
            runner,
            adapters.OBSERVED_CLI_VERSIONS[host],
          ).dispatch(request, now).completed;
        }
        writeFileSync(slot, JSON.stringify(value));
        return parseTransportResult(value, request);
      });
      void completed.catch(() => {});
      return {
        receipt: Promise.resolve({
          commandId: expected.command.commandId,
          transport: "fake",
          acceptedAt: now(),
        }),
        completed,
        alive: () => false,
        kill: () => {},
      };
    },
  };
}
