import assert from "node:assert/strict";
import { execFile, spawnSync } from "node:child_process";
import test from "node:test";
import {
  copyFileSync,
  lstatSync,
  cpSync,
  existsSync,
  mkdirSync,
  readFileSync,
  realpathSync,
  writeFileSync,
  renameSync,
  unlinkSync,
} from "node:fs";
import { basename, dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { runChangeReview, readAcceptedReview } from "./lib/review-worker.mjs";
import { sha256Hex as sha256 } from "./lib/helpers.mjs";

export async function wholeReviewCases(parent, fixture) {
  const { orderRepository, planningRepository, roundOne, git, write } = fixture;
  const quiet = { write() {} };
  const prepare = async (repo, args = [], extra = {}) => {
    const flags = ["--kind", "criteria", "--round", "1", "--prepare", ...args];
    if (extra.recut)
      return runChangeReview(repo, flags, { ...quiet, ...extra });
    const run = fixture.workerCli(repo, ["review", ...flags]);
    assert.equal(run.status, 0, run.stdout + run.stderr);
    return JSON.parse(run.stdout);
  };
  // These disposable CLI children rendezvous at the actual admission
  // boundaries. The installed recorder has no interception switches.
  const loader = fileURLToPath(
    new URL("./review-boundary.fixture.mjs", import.meta.url),
  );
  const boundary = (control) => ({
    NODE_OPTIONS: "--import=" + JSON.stringify(loader),
    DOTLN_REVIEW_CASE_CONTROL: JSON.stringify(control),
  });
  const startCli = (repo, args, env) =>
    new Promise((done) =>
      execFile(
        "npm",
        ["run", "--silent", "worker", "--", ...args],
        {
          cwd: new URL("..", import.meta.url),
          env: { ...process.env, ...env, DOTLN_LAUNCHPAD: repo },
          timeout: 30_000,
          maxBuffer: 8 * 1024 * 1024,
        },
        (error, stdout, stderr) =>
          done({ status: error?.code ?? 0, stdout, stderr }),
      ),
    );
  const ready = async (path) => {
    const until = Date.now() + 20_000;
    while (!existsSync(path) && Date.now() < until)
      await new Promise((done) => setTimeout(done, 10));
    assert.ok(existsSync(path), "CLI reached its fixture rendezvous");
    return JSON.parse(readFileSync(path, "utf8"));
  };
  const read = (repo, recorded) => readAcceptedReview(repo, recorded.record);
  const copy = (value) => structuredClone(value);
  const receiptCount = (repo) =>
    fixture.reviewArtifacts(repo).filter((text) => {
      try {
        return typeof JSON.parse(text).value?.submissionDigest === "string";
      } catch {
        return false;
      }
    }).length;
  const from = (request, result, repr = JSON.stringify) => {
    writeFileSync(request.returnSlot, repr(result));
    return ["--request", request.requestId, "--from", request.returnSlot];
  };
  const answer = (request) => ({
    schemaVersion: 2,
    requestId: request.requestId,
    findings: [copy(roundOne.findings[0])],
    rechecks: request.priorFindingIds.map((id) => ({
      id,
      outcome: "held",
      note: "The original reproduction passes.",
    })),
    filesRead: ["src/module.mjs"],
    report: "Read the changed module.",
    items: request.items.map(({ id }) => ({
      id,
      disposition: "reviewed",
      location: "section 4",
      note: "see section 4",
    })),
    tracedConsumers: request.consumerIds.map((consumer) => ({
      consumer,
      contract: "Changed review guide",
      command: "git diff --stat",
      observation: "one generated page",
    })),
  });
  const fresh = async (args = [], extra = {}) => {
    const repo = orderRepository(parent);
    const {
      requests: [request],
    } = await prepare(repo, args, extra);
    return { repo, request, valid: answer(request) };
  };
  const recordedOutput = (repo, request, run) => {
    assert.ifError(run.error);
    const printed = run.stdout + run.stderr;
    const address = request.requestId.slice(
      0,
      request.requestId.lastIndexOf("/"),
    );
    const base = "docs/control/local/reviews/" + address;
    const failure = /review incomplete: ([^\n]+)/u
      .exec(printed)?.[1]
      .split(". This is stop record-input")[0];
    if (run.status !== 0 || failure || !existsSync(join(repo, base + ".md"))) {
      assert.ok(
        [0, 2].includes(run.status),
        "public recorder exit " +
          run.status +
          ", signal " +
          (run.signal ?? "none") +
          ": " +
          printed,
      );
      return {
        status: "incomplete",
        failure,
        report: null,
        record: null,
        printed,
        refused: run.status === 2,
      };
    }
    readAcceptedReview(repo, base + ".json");
    return {
      status: "completed",
      report: base + ".md",
      record: base + ".json",
      printed,
    };
  };
  const publicRecord = (repo, request, args, env) =>
    recordedOutput(
      repo,
      request,
      fixture.workerCli(repo, ["record", ...args], env),
    );
  const submit = async (repo, request, value, repr) =>
    publicRecord(repo, request, from(request, value, repr));
  const clean = async (repo, request, result) => {
    const accepted = await submit(repo, request, result);
    assert.equal(accepted.status, "completed");
    return read(repo, accepted);
  };
  const witnessed = (id, actual, control) => {
    assert.notDeepEqual(
      actual,
      control,
      id + " control must change the selected observation",
    );
    console.log(
      "WO-300 case " + id + " " + JSON.stringify({ observed: actual, control }),
    );
  };
  const wholeValueControl = (id, valid, bytes) => {
    const example = { ...valid, findings: [] };
    if (id === "W09")
      return bytes.endsWith("}") ? valid.findings[0].id : "rejected whitespace";
    if (id === "W10" || id === "W11")
      return JSON.parse(bytes.split("\n").find((line) => line.startsWith("{")))
        .findings[0].id;
    if (id === "W12") return [JSON.parse(bytes.split("\n").at(-1))].length;
    if (id === "W13")
      return JSON.parse(JSON.parse(bytes).report).findings.map((f) => f.id);
    if (id === "W14")
      return Object.hasOwn(JSON.parse(bytes), "controls")
        ? "accepted extra field"
        : "incomplete";
    return JSON.parse(bytes).schemaVersion === 1 ? [example].length : 0;
  };
  const wireSeed = (name, host, wire, extras = {}) => {
    const path = join(parent, name + ".json");
    writeFileSync(
      path,
      JSON.stringify({
        result: { ...roundOne, findings: [roundOne.findings[0]] },
        answerAssignments: true,
        wire,
        ...extras,
      }),
    );
    return {
      DOTLN_WORKER_FIXTURE: path,
      CLAUDE_CODE_SESSION_ID: "fixture-wire-session",
    };
  };
  for (const [id, host, wire] of [
    ["W01", "claude", "present"],
    ["W02", "codex", "present"],
    ["W03", "codex", "absent"],
  ]) {
    await test(
      id + " uses the assigned " + host + " return channel",
      async () => {
        const repo = orderRepository(parent);
        const env = wireSeed(id, host, wire);
        const run = fixture.workerCli(
          repo,
          ["review", "--kind", "criteria", "--host", host],
          env,
        );
        const path = "docs/control/local/reviews/WO-901/round-1-criteria.json";
        const alternate = orderRepository(parent);
        const wrong = fixture.workerCli(
          alternate,
          ["review", "--kind", "criteria", "--host", host],
          { ...env, ...boundary({ mode: host }) },
        );
        assert.equal(wrong.status, 0, wrong.stdout + wrong.stderr);
        const control = readAcceptedReview(alternate, path).findings.map(
          (f) => f.id,
        );
        assert.deepEqual(control, []);
        if (wire === "absent") {
          assert.notEqual(run.status, 0);
          assert.match(run.stdout, /final output absent/);
          assert.ok(!existsSync(join(repo, path)));
          witnessed(id, "final output absent", control);
        } else {
          assert.equal(run.status, 0, run.stdout + run.stderr);
          const ids = readAcceptedReview(repo, path).findings.map((f) => f.id);
          assert.deepEqual(ids, ["F1"]);
          witnessed(id, ids, control);
        }
      },
    );
  }
  for (const [id, retained] of [
    ["W08", false],
    ["W08a", true],
  ])
    await test(id + " first read after the source checkout moves", async () => {
      const runArm = async (mode) => {
        const repo = orderRepository(parent),
          before = fixture.workingTree(repo);
        const original = readFileSync(join(repo, "src/module.mjs"), "utf8"),
          moved = "export const value = 3;\n";
        const signal = {
          mode,
          ready: join(parent, id + "-" + mode + "-ready"),
          go: join(parent, id + "-" + mode + "-go"),
        };
        const child = startCli(
          repo,
          ["review", "--kind", "criteria", "--host", "codex"],
          {
            ...wireSeed(id + "-" + mode, "codex", "present", {
              read: {
                path: "src/module.mjs",
                bytes: retained ? original : moved,
              },
            }),
            ...boundary(signal),
          },
        );
        const { checkout, input } = await ready(signal.ready);
        write(checkout, "src/module.mjs", moved);
        if (!retained) {
          renameSync(input, join(input, "..", "unavailable-to-worker"));
          write(
            input,
            "src/module.mjs",
            readFileSync(join(checkout, "src/module.mjs"), "utf8"),
          );
        }
        writeFileSync(signal.go, "go");
        const row = recordedOutput(
          repo,
          { requestId: "WO-901/round-1-criteria/1-fixture" },
          await child,
        );
        assert.notEqual(fixture.workingTree(repo), before);
        return { repo, before, original, moved, row };
      };
      const production = await runArm("input");
      const alternate = await runArm(retained ? "sourceMove" : "inputLabel");
      assert.equal(alternate.before, production.before);
      if (retained) {
        const filed = read(production.repo, production.row);
        assert.equal(filed.reviewedTree, production.before);
        assert.equal(filed.report, production.original);
        assert.equal(alternate.row.status, "incomplete");
        assert.equal(alternate.row.failure, "source checkout moved");
        assert.equal(await fixture.launchCount(alternate.repo), 0);
        witnessed(id, filed.reviewedTree, alternate.row.status);
      } else {
        assert.equal(production.row.status, "incomplete");
        assert.equal(await fixture.launchCount(production.repo), 0);
        const wrong = read(alternate.repo, alternate.row);
        assert.equal(wrong.reviewedTree, alternate.before);
        assert.equal(wrong.report, alternate.moved);
        witnessed(id, production.row.status, {
          filedTree: wrong.reviewedTree,
          workerRead: wrong.report.trim(),
        });
      }
    });
  await test("W16 a launched planning review keeps the typed reviewed disposition", async () => {
    const repo = planningRepository(parent, "planning/typed-launch");
    const capture = join(parent, "W16-capture.md");
    writeFileSync(capture, "1. Review the change to section four.\n");
    const run = fixture.workerCli(
      repo,
      [
        "review",
        "--kind",
        "criteria",
        "--subject",
        "planning",
        "--capture",
        capture,
        "--host",
        "codex",
      ],
      wireSeed("W16", "codex", "present"),
    );
    assert.equal(run.status, 0, run.stdout + run.stderr);
    const record = read(repo, {
      record:
        "docs/control/local/reviews/planning-typed-launch/round-1-criteria.json",
    });
    assert.ok(record.items[0].note);
    assert.equal(record.items[0].disposition, "reviewed");
    witnessed(
      "W16",
      record.items[0].disposition,
      ["acted on", "reviewed", "missing"].includes("reviewed (see section 4)")
        ? "reviewed"
        : "refused",
    );
  });
  for (const [id, description, repr, message] of [
    [
      "W09",
      "trailing JSON whitespace",
      (value) => JSON.stringify(value) + " \r\n\t",
      null,
    ],
    [
      "W10",
      "leading sentence",
      (value) => "Here is the review.\n" + JSON.stringify(value),
      "one whole JSON result required",
    ],
    [
      "W11",
      "two whole values",
      (value) => JSON.stringify(value) + "\n" + JSON.stringify(value),
      "one whole JSON result required",
    ],
    [
      "W12",
      "a damaged return followed by an empty example",
      (value) =>
        JSON.stringify(value).slice(0, -3) +
        "\n" +
        JSON.stringify({ ...value, findings: [] }),
      "one whole JSON result required",
    ],
    [
      "W13",
      "a JSON example inside narrative",
      (value) =>
        JSON.stringify({
          ...value,
          report: JSON.stringify({ ...value, findings: [] }),
        }),
      null,
    ],
    [
      "W14",
      "an unknown controls field",
      (value) => JSON.stringify({ ...value, controls: [] }),
      "unknown field controls",
    ],
    [
      "W28",
      "a damaged current version",
      (value) => JSON.stringify({ ...value, schemaVersion: 1 }),
      "version",
    ],
  ])
    await test(id + " " + description, async () => {
      const positive = await fresh();
      assert.deepEqual(
        (
          await clean(positive.repo, positive.request, positive.valid)
        ).findings.map((f) => f.id),
        ["F1"],
      );
      const { repo, request, valid } = await fresh();
      const row = await submit(repo, request, valid, repr);
      if (message) {
        assert.equal(row.status, "incomplete");
        assert.ok(row.failure.includes(message), row.failure);
        assert.equal(
          existsSync(
            join(
              repo,
              "docs/control/local/reviews/WO-901/round-1-criteria.json",
            ),
          ),
          false,
        );
      } else
        assert.deepEqual(
          read(repo, row).findings.map((f) => f.id),
          ["F1"],
        );
      const observed = ["W12", "W28"].includes(id)
        ? receiptCount(repo)
        : id === "W13"
          ? read(repo, row).findings.map((f) => f.id)
          : message
            ? row.failure
            : read(repo, row).findings[0].id;
      witnessed(id, observed, wholeValueControl(id, valid, repr(valid)));
    });

  const accepted = async (id, description, act) =>
    test(id + " " + description, async () => {
      const s = await fresh();
      await act(s);
    });
  await accepted(
    "W04",
    "the result belongs to its allocation",
    async ({ repo, request, valid }) => {
      const args = from(request, valid);
      const {
        requests: [alternate],
      } = await prepare(repo, ["--kind", "design"]);
      const accepted = publicRecord(repo, request, args);
      const actual = read(repo, accepted).requestId;
      assert.equal(actual, request.requestId);
      const control = publicRecord(
        repo,
        request,
        args,
        boundary({ mode: "lookup", lookup: alternate.requestId }),
      );
      assert.match(control.failure, /return channel differs/u);
      assert.equal(read(repo, accepted).requestId, actual);
      witnessed("W04", actual, control.failure);
    },
  );
  await accepted(
    "W05",
    "filing after a checkout move preserves the reviewed tree",
    async ({ repo, request, valid }) => {
      const before = fixture.workingTree(repo);
      assert.equal(request.reviewedTree, before);
      assert.equal(
        readFileSync(join(request.inputDirectory, "src/module.mjs"), "utf8"),
        readFileSync(join(repo, "src/module.mjs"), "utf8"),
      );
      write(repo, "src/added.mjs", "export const changed = true;\n");
      assert.notEqual(fixture.workingTree(repo), before);
      const reviewed = (await clean(repo, request, valid)).reviewedTree;
      assert.equal(reviewed, before);
      witnessed("W05", reviewed, fixture.workingTree(repo));
    },
  );
  await accepted(
    "W06",
    "an echoed ID from another allocation supplies no channel",
    async ({ repo, request, valid }) => {
      const other = await fresh();
      writeFileSync(other.request.returnSlot, JSON.stringify(valid));
      const failure = publicRecord(repo, request, [
        "--request",
        request.requestId,
        "--from",
        other.request.returnSlot,
      ]);
      assert.match(failure.failure, /return channel differs/);
      witnessed(
        "W06",
        failure.failure,
        JSON.parse(readFileSync(other.request.returnSlot, "utf8")).requestId ===
          request.requestId
          ? "accepted"
          : "incomplete",
      );
    },
  );
  await accepted(
    "W44",
    "a byte-identical retry retrieves one accepted result",
    async ({ repo, request, valid }) => {
      const a = await clean(repo, request, valid);
      const same = await clean(repo, request, valid);
      assert.deepEqual(same, a);
      assert.equal(receiptCount(repo), 1);
      witnessed("W44", receiptCount(repo), [a, same].length);
    },
  );
  await accepted(
    "W45",
    "different bytes conflict with the first acceptance",
    async ({ repo, request, valid }) => {
      const a = await clean(repo, request, valid);
      const conflict = await submit(repo, request, {
        ...valid,
        report: "Another valid report.",
      });
      assert.match(conflict.failure, /conflicting result for request/);
      witnessed(
        "W45",
        conflict.failure,
        a.submissionDigests.length === 1 ? "already occupied" : "available",
      );
      assert.equal(
        read(repo, {
          record: "docs/control/local/reviews/WO-901/round-1-criteria.json",
        }).report,
        a.report,
      );
    },
  );

  await accepted(
    "W46",
    "two submissions compete under the existing store lock",
    async ({ repo, request, valid }) => {
      const other = { ...valid, report: "Independent competing reply." };
      const bytes = [valid, other].map((v) => JSON.stringify(v));
      const children = [],
        go = join(parent, "W46-go");
      for (const [index, value] of [valid, other].entries()) {
        const signal = {
          mode: "bytes",
          ready: join(parent, "W46-ready-" + index),
          go,
        };
        children.push(
          startCli(repo, ["record", ...from(request, value)], boundary(signal)),
        );
        await ready(signal.ready);
      }
      writeFileSync(go, "go");
      const results = (await Promise.all(children)).map((run) =>
        recordedOutput(repo, request, run),
      );
      const winner = results.findIndex((r) => r.status === "completed");
      assert.notEqual(winner, -1);
      assert.match(
        results[1 - winner].failure,
        /conflicting result for request/,
      );
      const [digest] = read(repo, results[winner]).submissionDigests;
      assert.equal(digest, sha256(bytes[winner]));
      assert.equal(
        (await submit(repo, request, [valid, other][winner])).status,
        "completed",
      );
      assert.match(
        (await submit(repo, request, [other, valid][winner])).failure,
        /conflicting result/u,
      );
      const fault = await fresh();
      const competing = [
        fault.valid,
        {
          ...fault.valid,
          report: "Independently replaced the recorded reply.",
        },
      ];
      const { lookupReview, acceptedPart } =
        await import("./lib/review-record.mjs");
      const { bound, directory } = lookupReview(
        fault.repo,
        fault.request.requestId,
      );
      const input = join(bound.value.scratch, "subject"),
        saved = join(parent, "W46-control-input");
      cpSync(input, saved, { recursive: true });
      const writers = [],
        signals = [];
      for (const [index, value] of competing.entries()) {
        const signal = {
          mode: "overwrite",
          ready: join(parent, "W46-control-ready-" + index),
          go: join(parent, "W46-control-go-" + index),
        };
        writers.push(
          startCli(
            fault.repo,
            ["record", ...from(fault.request, value)],
            boundary(signal),
          ),
        );
        signals.push(signal);
        await ready(signal.ready);
      }
      writeFileSync(signals[0].go, "go");
      const first = recordedOutput(fault.repo, fault.request, await writers[0]);
      const firstDigest = read(fault.repo, first).submissionDigests[0];
      assert.equal(firstDigest, sha256(JSON.stringify(competing[0])));
      if (!existsSync(input)) cpSync(saved, input, { recursive: true });
      writeFileSync(signals[1].go, "go");
      const second = recordedOutput(
        fault.repo,
        fault.request,
        await writers[1],
      );
      assert.match(second.failure, /review view unavailable/u);
      const overwritten = acceptedPart(
        fault.repo,
        directory,
        bound,
        0,
      ).submissionDigest;
      assert.notEqual(overwritten, firstDigest);
      // The immutable projection detects the changed acceptance. Removing the
      // stale derived view lets the ordinary recovery reader show what won.
      unlinkSync(join(fault.repo, first.record));
      const rebuilt = publicRecord(fault.repo, fault.request, [
        "--request",
        fault.request.requestId,
        "--recover",
      ]);
      const finalDigest = read(fault.repo, rebuilt).submissionDigests[0];
      assert.equal(finalDigest, overwritten);
      assert.equal(finalDigest, sha256(JSON.stringify(competing[1])));
      witnessed("W46", digest, { before: firstDigest, after: finalDigest });
    },
  );
  await test("W48 a launcher retry renders the accepted result without another worker", async () => {
    const repo = orderRepository(parent);
    const args = ["--kind", "criteria", "--host", "codex"];
    const report = join(
      repo,
      "docs/control/local/reviews/WO-901/round-1-criteria.md",
    );
    const env = wireSeed("W48", "codex", "present");
    const interrupted = await fixture.review(repo, args, env, {
      afterPrepare: () => fixture.mkdir(report),
    });
    assert.match(interrupted.result.failure, /view unavailable/u);
    assert.equal(await fixture.launchCount(repo), 1);
    fixture.rmdir(report);
    const before = await fixture.launchCount(repo);
    const { result } = await fixture.review(repo, args, env);
    assert.equal(read(repo, result).findings[0].id, "F1");
    witnessed("W48", (await fixture.launchCount(repo)) - before, before);
  });
  const planned = async (two = false, large = false) => {
    const repo = planningRepository(parent, "planning/typed-items");
    const a = join(parent, "synthetic-capture-a.md");
    const b = join(parent, "synthetic-capture-b.md");
    writeFileSync(a, "1. Review the new path in section four of the order.\n");
    writeFileSync(
      b,
      "1. Check whether the previous item is deferred in the pass.\n",
    );
    if (large)
      for (const id of ["WO-903", "WO-904", "WO-905"])
        write(
          repo,
          "docs/work-orders/" + id + "-fixture-order.md",
          "# " +
            id +
            "\n\n" +
            "This order carries a long paragraph of fixture prose. ".repeat(
              3000,
            ) +
            "\n",
        );
    const args = [
      "--subject",
      "planning",
      "--capture",
      a,
      ...(two ? ["--capture", b] : []),
    ];
    const expectedItems = (two ? [a, b] : [a]).map((path) => {
      const identity = sha256(readFileSync(path));
      // Both fixture items start at byte zero in distinct captures.
      return "I" + sha256(JSON.stringify([identity, 0, 0])).slice(0, 24);
    });
    return { repo, args, expectedItems, prepared: await prepare(repo, args) };
  };
  for (const [id, disposition] of [
    ["W17", "reviewed"],
    ["W18", "missing"],
    ["W19", "deferred"],
  ])
    await test(
      id + " an item retains its typed disposition and note",
      async () => {
        const {
          repo,
          prepared: {
            requests: [request],
          },
        } = await planned();
        assert.equal(request.items.length, 1);
        const value = answer(request);
        value.report =
          "## Items\n\n| Item | Location | Disposition |\n| --- | --- | --- |\n| 1 | order | acted on |";
        value.items[0].disposition = disposition;
        if (id === "W19")
          value.items[0].note = "Reopen when the revised criterion is filed.";
        const recorded = await submit(repo, request, value);
        const item = read(repo, recorded).items[0];
        assert.equal(
          item.note,
          id === "W19"
            ? "Reopen when the revised criterion is filed."
            : "see section 4",
        );
        assert.equal(item.disposition, disposition);
        if (id === "W19")
          assert.match(
            readFileSync(join(repo, recorded.report), "utf8"),
            /deferred.*Reopen when the revised criterion is filed/s,
          );
        const proseDisposition = value.report.trim().split("|").at(-2).trim();
        const flattened = {
          id: item.id,
          disposition: item.disposition,
          location: item.location,
        };
        witnessed(
          id,
          id === "W17" ? item.note : item.disposition,
          id === "W17" ? (flattened.note ?? null) : proseDisposition,
        );
      },
    );
  for (const [id, damage, diagnostic] of [
    ["W20", (items) => items.slice(0, 1), "missing"],
    ["W21", (items) => [...items, items[0]], "duplicate"],
  ])
    await test(
      id + " item coverage uses capture-scoped identities",
      async () => {
        const {
          repo,
          prepared: {
            requests: [request],
          },
        } = await planned(true);
        assert.deepEqual(
          request.items.map((i) => i.display),
          ["1", "1"],
        );
        assert.notEqual(request.items[0].id, request.items[1].id);
        const value = answer(request);
        value.items = damage(value.items);
        const row = await submit(repo, request, value);
        assert.equal(row.status, "incomplete");
        assert.ok(row.failure.includes(diagnostic));
        assert.ok(row.failure.includes(request.items[id === "W20" ? 1 : 0].id));
        const displayed = new Set(request.items.map((item) => item.display));
        const answered = new Set(value.items.map((item) => item.id));
        witnessed(
          id,
          row.failure,
          (id === "W20" && displayed.size === 1) ||
            (id === "W21" && answered.size === request.items.length)
            ? "covered"
            : "missing",
        );
      },
    );
  for (const id of ["W22", "W23"])
    await test(id + " traced consumers are typed", async () => {
      const { repo, request, valid } = await fresh(["--kind", "consistency"]);
      assert.deepEqual(request.consumerIds, [
        "generated-pages",
        "fixture-manifests",
      ]);
      valid.report = [
        "## Traced consumers",
        "",
        "| Changed contract | Consumer | Command | Result |",
        "| --- | --- | --- | --- |",
        "| fixture manifests | tests/fixtures.json | rg fixture tests | no matches |",
        "| generated pages | docs/README.md | node scripts/meta.mjs --check | conflicting prose |",
      ].join("\n");
      if (id === "W22") {
        valid.tracedConsumers.pop();
        const failure = (await submit(repo, request, valid)).failure;
        assert.match(failure, /missing.*fixture-manifests/);
        witnessed(
          id,
          failure,
          valid.report.includes("fixture manifests")
            ? "covered by prose"
            : "missing",
        );
      } else {
        const observed = (await clean(repo, request, valid)).tracedConsumers[0]
          .observation;
        assert.equal(observed, "one generated page");
        witnessed(id, observed, valid.report.trim().split("|").at(-2).trim());
      }
    });
  for (const id of ["W24", "W25", "W29"])
    await test(
      id + " split round combines exactly the admitted batches",
      async () => {
        const {
          repo,
          expectedItems,
          prepared: { requests },
        } = await planned(true, true);
        assert.equal(requests.length, 2);
        const results = [];
        for (const request of requests) {
          const value = answer(request);
          value.report =
            "## Items\n\n| Item | Location | Disposition |\n| --- | --- | --- |\n| 999 | prose | acted on |";
          const row = await submit(repo, request, value);
          results.push(row);
          if (id === "W25") break;
        }
        if (id === "W25") {
          assert.equal(results[0].status, "incomplete");
          const address = requests[0].requestId
            .split("/")
            .slice(0, -1)
            .join("/");
          const base = "docs/control/local/reviews/" + address;
          const next = [
            "review",
            "--kind",
            "criteria",
            "--round",
            "2",
            "--subject",
            "planning",
            "--recheck",
            base + ".md",
            "--prepare",
          ];
          assert.ok(
            !existsSync(join(repo, base + ".json")) &&
              !existsSync(join(repo, base + ".md")),
          );
          assert.throws(() => readAcceptedReview(repo, base + ".md"));
          const missing = fixture.workerCli(repo, next);
          assert.notEqual(missing.status, 0);
          const relaxed = boundary({ mode: "partial" });
          const projected = fixture.workerCli(
            repo,
            ["record", "--request", requests[0].requestId, "--recover"],
            relaxed,
          );
          assert.equal(
            projected.status,
            0,
            projected.stdout + projected.stderr,
          );
          const admitted = fixture.workerCli(repo, next, relaxed);
          assert.equal(admitted.status, 0, admitted.stdout + admitted.stderr);
          const ids = JSON.parse(admitted.stdout).requests[0].priorFindingIds;
          assert.deepEqual(ids, ["criteria.1.F1"]);
          witnessed(id, results[0].status, ids);
        } else {
          const round = read(repo, results.at(-1));
          assert.deepEqual(
            round.findings.map((f) => f.id),
            ["b1.F1", "b2.F1"],
          );
          assert.deepEqual(
            round.items.map((i) => i.id).sort(),
            expectedItems.sort(),
          );
          if (id === "W24")
            witnessed(
              id,
              round.findings.map((f) => f.id),
              [...new Set(requests.map((r) => answer(r).findings[0].id))],
            );
          else
            witnessed(id, round.items.map((i) => i.id).sort(), [
              ...new Set(
                round.report
                  .split("\n")
                  .filter((line) => line.includes("| 999 |"))
                  .map((line) => line.split("|")[1].trim()),
              ),
            ]);
        }
      },
    );

  await test("long colliding batch names remain unique and fit a later recheck", async () => {
    const {
      repo,
      prepared: { requests },
      args,
    } = await planned(true, true);
    let accepted;
    for (const request of requests) {
      const value = answer(request);
      value.findings = ["L".repeat(64), "F1", "F2"].map((id) => ({
        ...value.findings[0],
        id,
      }));
      accepted = await submit(repo, request, value);
    }
    const expected = ["b1.F3", "b1.F1", "b1.F2", "b2.F3", "b2.F1", "b2.F2"];
    assert.deepEqual(
      read(repo, accepted).findings.map((row) => row.id),
      expected,
    );
    const next = await prepare(repo, [
      ...args,
      "--recheck",
      accepted.report,
      "--round",
      "2",
    ]);
    assert.deepEqual(
      next.requests[0].priorFindingIds,
      expected.map((id) => "criteria.1." + id),
    );
  });
  const first = "J1",
    second = "J2";
  const replacement =
    "2. The command prints the assigned result.\n\n| Case | Input | Observable | Control |\n| --- | --- | --- | --- |\n| C2.a | one record | its identifier | replace the identifier |\n";
  const recutCase = async (role = "planner", judges = [second], key = "C2") => {
    const repo = orderRepository(parent);
    const filedRevision = git(repo, ["rev-parse", "HEAD"]);
    const orderPath = "docs/work-orders/WO-901-fixture-order.md";
    const filedBytes = readFileSync(join(repo, orderPath));
    const activation = "fixture-activation";
    const criterion = key === "S1" ? null : key;
    // Two judged reports and their completions exist independently of the request writer.
    const reports = [first, second].flatMap((id, number) => {
      const directory = "docs/control/local/judgments/";
      const report = {
        id,
        findings: judges.includes(id)
          ? [
              {
                key,
                criterion,
                summary: "The assigned fixture observable differs.",
              },
            ]
          : [],
      };
      write(repo, directory + id + ".json", JSON.stringify(report) + "\n");
      const digest = sha256(readFileSync(join(repo, directory + id + ".json")));
      const completionId = "E" + (number + 1);
      write(
        repo,
        directory + completionId + ".json",
        JSON.stringify({
          completionId,
          activation,
          filedRevision,
          judgment: id,
          digest,
        }) + "\n",
      );
      const completionDigest = sha256(
        readFileSync(join(repo, directory + completionId + ".json")),
      );
      return report.findings.some((f) => f.key === key)
        ? [{ id, digest, completionId, completionDigest }]
        : [];
    });
    const assignment = { key, criterion, reports };
    const planner = {
      activation,
      filedRevision,
      filedDigest: sha256(filedBytes),
      role: "planner",
      assignments: [assignment],
    };
    const {
      requests: [plan],
    } = await prepare(repo, [], { recut: planner });
    assert.deepEqual(
      readFileSync(join(plan.inputDirectory, "..", "filed-order.md")),
      filedBytes,
    );
    const stands = {
      ...copy(assignment),
      role: "planner",
      decision: "stands",
      repair: "Restore the recorded request identity.",
    };
    const planResult = { ...answer(plan), recut: [stands] };
    if (role === "planner")
      return { repo, request: plan, value: planResult, recut: planner };
    await clean(repo, plan, planResult);
    const accepted = JSON.parse(
      readFileSync(
        join(
          repo,
          "docs/control/local/reviews/WO-901/round-1-criteria.requests/accepted-1.json",
        ),
        "utf8",
      ),
    );
    const proposal = {
      id: plan.requestId,
      digest: sha256(JSON.stringify(accepted.value.result)),
    };
    const recut = { ...planner, role: "refuter", priorRound: proposal };
    const {
      requests: [request],
    } = await prepare(repo, ["--kind", "design"], { recut });
    assert.deepEqual(
      readFileSync(join(request.inputDirectory, "..", "filed-order.md")),
      filedBytes,
    );
    const value = {
      ...answer(request),
      recut: [
        {
          ...copy(assignment),
          role,
          priorRound: copy(proposal),
          judgment: "admit",
          reason: "The repair covers the reproduction.",
        },
      ],
    };
    return { repo, request, value, recut, proposal };
  };
  await test("a release-close retained v2 round supplies the next public recheck", async () => {
    const { repo, request, valid } = await fresh();
    await clean(repo, request, valid);
    const main = join(parent, "retained-main");
    git(repo, ["worktree", "add", "--quiet", main, "main"]);
    const { retainWorktreeJournals, journalLane } =
      await import("./lib/worktree-removal.mjs");
    retainWorktreeJournals(main, repo, "WO-901");
    const retained =
      journalLane(main, "WO-901") + "/reviews/round-1-criteria.md";
    assert.equal(
      readAcceptedReview(main, retained).requestId,
      request.requestId,
    );
    const reply = fixture.workerCli(main, [
      "review",
      "--order",
      "WO-901",
      "--kind",
      "criteria",
      "--round",
      "2",
      "--recheck",
      retained,
      "--prepare",
    ]);
    assert.equal(reply.status, 0, reply.stderr + reply.stdout);
    assert.deepEqual(JSON.parse(reply.stdout).requests[0].priorFindingIds, [
      "criteria.1.F1",
    ]);
  });
  await test("a screened prepared reply recovers its accepted view after its assigned slot is removed", async () => {
    const {
      repo,
      prepared: {
        requests: [request],
      },
    } = await planned();
    const value = answer(request);
    value.report =
      "A careful reader names the precise source text in a report.";
    const capture = join(parent, "screened-recovery.md");
    writeFileSync(capture, "1. " + value.report + "\n");
    const {
      requests: [guarded],
    } = await prepare(repo, [
      "--subject",
      "planning",
      "--capture",
      capture,
      "--since",
      git(repo, ["rev-parse", "main"]),
    ]);
    const submitted = { ...answer(guarded), report: value.report };
    const address = guarded.requestId.slice(
      0,
      guarded.requestId.lastIndexOf("/"),
    );
    const view = join(repo, "docs/control/local/reviews", address + ".md");
    fixture.mkdir(view);
    const failed = await submit(repo, guarded, submitted);
    assert.match(failed.failure, /view unavailable/u);
    assert.ok(
      !failed.printed.includes(repo) && !failed.printed.includes(value.report),
    );
    assert.equal(existsSync(guarded.returnSlot), false);
    fixture.rmdir(view);
    const rebuilt = publicRecord(repo, guarded, [
      "--request",
      guarded.requestId,
      "--from",
      guarded.returnSlot,
    ]);
    assert.equal(read(repo, rebuilt).findings[0].id, "F1");
    assert.ok(!readFileSync(view, "utf8").includes(value.report));
  });
  await test("a hooked session at its worker cap can recover through the public zero-launch command", async () => {
    const repo = orderRepository(parent),
      session = "fixture-claude-at-cap";
    write(
      repo,
      "docs/control/budgets.json",
      JSON.stringify({ subagentCap: 1 }),
    );
    const budget =
      await import("../packages/skeleton/dist/src/subagent-budget.js");
    const { kitWorkerLaunch } =
      await import("../packages/skeleton/dist/src/harness-host.js");
    const directory = join(repo, "docs/control/local/harness");
    budget.initializeSubagentCounter(directory, session);
    const admission = (id, command) =>
      budget.admitSubagentTool(
        repo,
        directory,
        { session_id: session, tool_use_id: id },
        false,
        { kit: kitWorkerLaunch(command) ?? undefined },
      );
    const launch = "npm run worker -- review --kind criteria --host claude";
    assert.equal(admission("launch", launch).usage.count, 1);
    const view = join(
      repo,
      "docs/control/local/reviews/WO-901/round-1-criteria.md",
    );
    const broken = await fixture.review(
      repo,
      ["--kind", "criteria", "--host", "claude"],
      wireSeed("capped-recovery", "claude", "present"),
      { afterPrepare: () => fixture.mkdir(view) },
    );
    fixture.rmdir(view);
    const id = /--request (\S+) --recover/u.exec(broken.result.failure)[1];
    assert.ok(admission("would-launch", launch).refusal);
    assert.equal(
      kitWorkerLaunch(
        "npm run worker -- record --request " + id + " --recover",
      ),
      null,
    );
    assert.equal(
      admission(
        "recover",
        "npm run worker -- record --request " + id + " --recover",
      ).usage.count,
      1,
    );
    const rebuilt = publicRecord(repo, { requestId: id }, [
      "--request",
      id,
      "--recover",
    ]);
    assert.equal(read(repo, rebuilt).findings[0].id, "F1");
    assert.equal(await fixture.launchCount(repo), 1);
  });
  await test("capture assignments preserve nested and continued authored numbering and protect exact source paths", async () => {
    const repo = planningRepository(parent, "planning/capture-markers");
    const capture = join(parent, "continued-items.md");
    const path = "src/an author gives six exact words here.mjs";
    const text = [
      "Dispatch follows",
      "7. Read the first change.",
      "8. Read " + path,
      "",
      "(1) Check the first link.",
      "(2) Check the second link.",
      "(a) Read the first lettered point.",
      "(b) Read the second lettered point.",
      "",
      "1. Inspect the parent.",
      "   1. Inspect the nested task.",
      "",
      "```",
      "4. Example only.",
      "```",
    ].join("\n");
    write(repo, path, "export const value = true;\n");
    writeFileSync(capture, text);
    const {
      requests: [r],
    } = await prepare(repo, ["--subject", "planning", "--capture", capture]);
    assert.deepEqual(
      r.items.map((i) => i.display),
      ["7", "8", "1", "2", "a", "b", "1", "1"],
    );
    assert.equal(new Set(r.items.map((i) => i.id)).size, 8);
    const valid = answer(r);
    for (const k of ["file", "filesRead", "location"]) {
      const body = copy(valid);
      if (k === "file") body.findings[0].file = path;
      else if (k === "location") body.items[0].location = path;
      else body.filesRead = [path];
      const reply = await submit(repo, r, body);
      assert.equal(reply.failure, "protected content in " + k);
      assert.ok(!reply.printed.includes(path));
    }
    for (const placeholder of ["—", "**not run**"]) {
      const body = copy(valid);
      body.items[0].location = placeholder;
      assert.equal((await submit(repo, r, body)).status, "incomplete");
    }
    assert.equal(
      (await submit(repo, r, { ...valid, items: valid.items.slice(0, -1) }))
        .status,
      "incomplete",
    );
    assert.equal((await submit(repo, r, valid)).status, "completed");
  });
  await test("prepared refuter enums and consistency observations preserve schema types and reject placeholders", async () => {
    const { repo, request, value, recut } = await recutCase("refuter");
    const repeated = await prepare(repo, ["--kind", "design"], { recut });
    assert.equal(repeated.requests[0].requestId, request.requestId);
    const body = copy(value);
    body.recut[0].judgment = ["admit"];
    assert.match((await submit(repo, request, body)).failure, /judgment/u);
    assert.equal((await submit(repo, request, value)).status, "completed");
    const trace = await fresh(["--kind", "consistency"]);
    for (const field of ["command", "observation"])
      for (const placeholder of [
        "**not run**",
        "**not  run**",
        "**not\nchecked**",
      ]) {
        const bad = copy(trace.valid);
        bad.tracedConsumers[0][field] = placeholder;
        assert.equal(
          (await submit(trace.repo, trace.request, bad)).status,
          "incomplete",
        );
      }
    trace.valid.tracedConsumers[0].command = "git  diff";
    trace.valid.tracedConsumers[0].observation = "none";
    assert.equal(
      (await submit(trace.repo, trace.request, trace.valid)).status,
      "completed",
    );
  });
  await test("a projected item cannot join two screened fields into the captured passage", async () => {
    const repo = planningRepository(parent, "planning/composed-view");
    const capture = join(parent, "projection-capture.md");
    const location = "Verify the archive",
      note = "compare the published checksum.";
    const phrase = location + " — " + note;
    writeFileSync(capture, "1. " + phrase + "\n");
    const {
      requests: [request],
    } = await prepare(repo, ["--subject", "planning", "--capture", capture]);
    const value = answer(request);
    Object.assign(value.items[0], { location, note });
    const row = await submit(repo, request, value);
    assert.equal(row.status, "completed", row.printed);
    assert.equal(read(repo, row).items[0].location, location);
    assert.equal(read(repo, row).items[0].note, note);
    const view = readFileSync(join(repo, row.report), "utf8");
    assert.ok(!view.includes(phrase));
    assert.match(view, /omitted/iu);
  });
  await test("a recheck keeps its verified prior link while omitting composed capture text", async () => {
    const {
      repo,
      args,
      prepared: {
        requests: [first],
      },
    } = await planned();
    const filed = await submit(repo, first, answer(first));
    const file = basename(filed.record),
      link = "[" + file + "](" + file + ")";
    const capture = join(parent, "recheck-link-capture.md");
    const location = "Verify the archive",
      note = "compare the published checksum.",
      phrase = location + " — " + note;
    writeFileSync(capture, "1. Rechecked: " + link + "\n2. " + phrase + "\n");
    const {
      requests: [next],
    } = await prepare(repo, [
      ...args.slice(0, 2),
      "--capture",
      capture,
      "--round",
      "2",
      "--recheck",
      filed.record,
    ]);
    const value = answer(next);
    Object.assign(value.items.at(-1), { location, note });
    const second = await submit(repo, next, value);
    assert.equal(second.status, "completed", second.printed);
    const view = readFileSync(join(repo, second.report), "utf8");
    assert.ok(
      view.includes(link),
      "the verified accepted-record link survives the projection",
    );
    assert.ok(!view.includes(phrase));
    assert.match(view, /omitted/u);
    assert.ok(existsSync(join(dirname(join(repo, second.report)), file)));
  });
  await accepted(
    "duplicate-members",
    "duplicate JSON members and encoded private paths never reach acceptance",
    async ({ repo, request, valid }) => {
      const protectedPath = "/" + ["home", "fixture-user", "local"].join("/");
      const raw = JSON.stringify(valid);
      const inserts = [
        '{"report":' + JSON.stringify(protectedPath) + "," + raw.slice(1),
        '{"findings":[],' + raw.slice(1),
        raw.replace('"id":"F1"', '"\\u0069d":"unused","id":"F1"'),
      ];
      for (const bytes of inserts) {
        assert.notEqual(bytes, raw);
        const refusal = await submit(repo, request, valid, () => bytes);
        assert.equal(refusal.status, "incomplete");
        assert.ok(!refusal.printed.includes(protectedPath));
        assert.equal(receiptCount(repo), 0);
        assert.equal(existsSync(request.returnSlot), false);
      }
      const protectedReply = await submit(repo, request, {
        ...valid,
        report: "first\\n" + protectedPath,
      });
      assert.equal(protectedReply.failure, "protected content in report");
      assert.ok(!protectedReply.printed.includes(protectedPath));
      assert.equal(
        (
          await submit(repo, request, {
            ...valid,
            report: 'Example {"same":1,"same":2} in prose.',
          })
        ).status,
        "completed",
      );
    },
  );
  await accepted(
    "writer-guard",
    "writer acquisition failures expose only the public diagnostic",
    async ({ repo, request, valid }) => {
      const { lookupReview } = await import("./lib/review-record.mjs");
      const { directory } = lookupReview(repo, request.requestId);
      const guard = join(directory, "host-lock-recovery");
      writeFileSync(guard, "fixture owns this guard");
      for (const args of [
        from(request, valid),
        ["--request", request.requestId, "--recover"],
      ]) {
        const row = publicRecord(repo, request, args);
        assert.equal(row.failure, "review store unavailable");
        assert.ok(!row.printed.includes(repo) && !row.printed.includes(guard));
      }
      unlinkSync(guard);
      assert.equal((await submit(repo, request, valid)).status, "completed");
    },
  );
  await test("explicit recovery removes only raw bytes matching a screened immutable receipt after a crash", async () => {
    for (const replace of [false, true]) {
      const repo = planningRepository(parent, "planning/crash-" + replace);
      const capture = join(parent, "crash-capture-" + replace + ".md");
      const passage =
        "Keep the first four dated reports together for the reviewer.";
      writeFileSync(capture, "1. " + passage + "\n");
      const {
        requests: [request],
      } = await prepare(repo, ["--subject", "planning", "--capture", capture]);
      const result = { ...answer(request), report: passage };
      const crashed = fixture.workerCli(
        repo,
        ["record", ...from(request, result)],
        boundary({ mode: "accepted" }),
      );
      assert.equal(crashed.status, 77, crashed.stdout + crashed.stderr);
      assert.equal(receiptCount(repo), 1);
      assert.ok(readFileSync(request.returnSlot, "utf8").includes(passage));
      const newer = JSON.stringify({
        ...result,
        report: "A later independently submitted reply.",
      });
      if (replace) writeFileSync(request.returnSlot, newer);
      const restored = publicRecord(repo, request, [
        "--request",
        request.requestId,
        "--recover",
      ]);
      assert.equal(restored.status, "completed", restored.printed);
      assert.equal(
        read(repo, restored).submissionDigests[0],
        sha256(JSON.stringify(result)),
      );
      assert.ok(
        !readFileSync(join(repo, restored.report), "utf8").includes(passage),
      );
      if (replace)
        assert.equal(readFileSync(request.returnSlot, "utf8"), newer);
      else assert.equal(existsSync(request.returnSlot), false);
    }
  });
  await test("a large authored capture fits its assignment and brief into each complete worker prompt", async () => {
    const repo = planningRepository(parent, "planning/assignment-sizing");
    const capture = join(parent, "long-assignments.md");
    writeFileSync(
      capture,
      Array.from(
        { length: 8000 },
        (_, i) => i + 1 + ". Read fixture text.",
      ).join("\n"),
    );
    const { requests, measured } = await prepare(repo, [
      "--subject",
      "planning",
      "--capture",
      capture,
    ]);
    assert.ok(requests.length > 1);
    assert.equal(
      new Set(requests.flatMap((r) => r.items.map((i) => i.id))).size,
      8000,
    );
    requests.forEach((r, i) => {
      assert.equal(r.prompt.length, measured.batches[i].prompt);
      assert.ok(r.prompt.length <= measured.ceiling);
    });
  });
  await test("a launched worker reads an initialized submodule at its bound commit", async () => {
    const repo = orderRepository(parent),
      nested = join(repo, "vendor", "fixture");
    mkdirSync(nested, { recursive: true });
    git(nested, ["init", "--quiet", "-b", "main"]);
    write(nested, "module.txt", "the pinned submodule\n");
    git(nested, ["add", "--", "module.txt"]);
    git(nested, [
      "-c",
      "user.name=Fixture",
      "-c",
      "user.email=fixture@example.invalid",
      "-c",
      "commit.gpgsign=false",
      "commit",
      "--quiet",
      "-m",
      "fixture",
    ]);
    write(
      repo,
      ".gitmodules",
      '[submodule "fixture"]\n\tpath = vendor/fixture\n\turl = ../fixture\n',
    );
    git(repo, ["add", "--", "vendor/fixture", ".gitmodules"]);
    const run = fixture.workerCli(
      repo,
      ["review", "--kind", "criteria", "--host", "codex"],
      wireSeed("pinned-submodule", "codex", "present", {
        read: {
          path: "vendor/fixture/module.txt",
          bytes: "the pinned submodule\n",
        },
      }),
    );
    assert.equal(run.status, 0, run.stdout + run.stderr);
    assert.equal(
      readAcceptedReview(
        repo,
        "docs/control/local/reviews/WO-901/round-1-criteria.md",
      ).report,
      "the pinned submodule\n",
    );
    const childOid = git(nested, ["rev-parse", "HEAD"]);
    write(
      nested,
      ".gitmodules",
      '[submodule "child"]\n\tpath = child\n\turl = ../child\n',
    );
    git(nested, ["add", "--", ".gitmodules"]);
    git(nested, [
      "update-index",
      "--add",
      "--cacheinfo",
      "160000",
      childOid,
      "child",
    ]);
    git(nested, [
      "-c",
      "user.name=Fixture",
      "-c",
      "user.email=fixture@example.invalid",
      "-c",
      "commit.gpgsign=false",
      "commit",
      "--quiet",
      "-m",
      "unpopulated child",
    ]);
    mkdirSync(join(nested, "child"));
    git(repo, ["add", "--", "vendor/fixture"]);
    const childRun = fixture.workerCli(
      repo,
      ["review", "--kind", "consistency", "--host", "codex"],
      wireSeed("unpopulated-child", "codex", "present", {
        read: {
          path: "vendor/fixture/module.txt",
          bytes: "the pinned submodule\n",
        },
      }),
    );
    assert.equal(childRun.status, 0, childRun.stdout + childRun.stderr);
    assert.equal(
      readAcceptedReview(
        repo,
        "docs/control/local/reviews/WO-901/round-1-consistency.md",
      ).report,
      "the pinned submodule\n",
    );
    const moved = await fixture.review(
      repo,
      ["--kind", "design", "--host", "codex"],
      wireSeed("changed-submodule", "codex", "present"),
      {
        afterPrepare: ({ input }) =>
          writeFileSync(
            join(input, "vendor/fixture/module.txt"),
            "different source\n",
          ),
      },
    );
    assert.equal(moved.result.status, "incomplete");
    assert.equal(moved.result.report, null);
  });
  await test("the Codex preview uses its observed provider version without charging a launch", async () => {
    const repo = orderRepository(parent);
    const run = fixture.workerCli(repo, [
      "review",
      "--kind",
      "criteria",
      "--host",
      "codex",
      "--dry-run",
    ]);
    assert.equal(run.status, 0, run.stdout + run.stderr);
    assert.ok(JSON.parse(run.stdout).argv.includes("--output-last-message"));
    assert.doesNotMatch(run.stderr, /unknown|unobserved|version advisory/iu);
    assert.equal(await fixture.launchCount(repo), 0);
  });
  await test("the allowed bounded test starts from the launched worker's pinned kit checkout", async () => {
    const repo = orderRepository(parent),
      source = fileURLToPath(new URL("../", import.meta.url));
    const { runGitPathList } = await import("./lib/git.mjs");
    const { runtimePackageNames } =
      await import("../packages/skeleton/src/runtime-inputs.mjs");
    const { buildFreshness } = await import("./lib/build-freshness.mjs");
    // Copy only the checked project sources and their attested build. The
    // fixture has its own order, Git repository, configuration and journals.
    const files = runGitPathList(source, [
      "ls-files",
      "-z",
      "--cached",
      "--others",
      "--exclude-standard",
      "--",
      "scripts",
      "packages",
      "package.json",
      "package-lock.json",
      "tsconfig.json",
    ]);
    for (const path of files) {
      // The index still names tracked files removed in the working tree.
      if (!lstatSync(join(source, path), { throwIfNoEntry: false })) continue;
      mkdirSync(dirname(join(repo, path)), { recursive: true });
      copyFileSync(join(source, path), join(repo, path));
    }
    for (const name of runtimePackageNames(source)) {
      const dist = "packages/" + name + "/dist";
      if (existsSync(join(source, dist)))
        cpSync(join(source, dist), join(repo, dist), { recursive: true });
    }
    mkdirSync(join(repo, ".runtime"), { recursive: true });
    copyFileSync(
      join(source, ".runtime/build-freshness.json"),
      join(repo, ".runtime/build-freshness.json"),
    );
    assert.equal(buildFreshness(repo).current, true);
    write(
      repo,
      ".gitignore",
      "docs/control/local/\n.dotln-owner.json\n.runtime/\nnode_modules/\ndist/\n",
    );
    const warm = spawnSync(
      "npm",
      ["ci", "--offline", "--ignore-scripts", "--no-audit", "--no-fund"],
      { cwd: repo, encoding: "utf8" },
    );
    assert.equal(warm.status, 0, warm.stdout + warm.stderr);
    const reserve = ".runtime/review-package-cache";
    cpSync(join(source, reserve), join(repo, reserve), { recursive: true });
    const installedFile = join(repo, "node_modules/prettier/index.cjs");
    const expected = sha256(readFileSync(installedFile));
    write(
      repo,
      "probe.test.mjs",
      [
        'import test from "node:test";',
        'import assert from "node:assert/strict";',
        'import { createRequire } from "node:module";',
        'import { createHash } from "node:crypto";',
        'import { readFileSync } from "node:fs";',
        'test("the pinned probe runtime started", () => {',
        '  const file = createRequire(import.meta.url).resolve("prettier");',
        '  assert.ok(file.startsWith(process.cwd()+"/node_modules/"));',
        '  assert.equal(createHash("sha256").update(readFileSync(file)).digest("hex"),' +
          JSON.stringify(expected) +
          ");",
        "});",
      ].join("\n") + "\n",
    );
    const run = fixture.workerCli(
      repo,
      ["review", "--kind", "criteria", "--host", "codex"],
      wireSeed("pinned-probe-runtime", "codex", "present", {
        boundedProbe: true,
      }),
    );
    assert.equal(run.status, 0, run.stdout + run.stderr);
    assert.equal(
      readAcceptedReview(
        repo,
        "docs/control/local/reviews/WO-901/round-1-criteria.md",
      ).report,
      "The bounded test reached the pinned runtime.",
    );
    assert.ok(
      realpathSync(join(repo, "node_modules/.bin/prettier")).startsWith(
        repo + "/node_modules/prettier/",
      ),
    );
    const emptyCache = join(parent, "empty-npm-cache");
    mkdirSync(emptyCache);
    const cold = fixture.workerCli(
      repo,
      ["review", "--kind", "design", "--host", "codex"],
      {
        ...wireSeed("empty-cache-probe", "codex", "present", {
          boundedProbe: true,
        }),
        npm_config_cache: emptyCache,
      },
    );
    assert.equal(cold.status, 0, cold.stdout + cold.stderr);
    assert.equal(
      readAcceptedReview(
        repo,
        "docs/control/local/reviews/WO-901/round-1-design.md",
      ).report,
      "The bounded test reached the pinned runtime.",
    );
    const original = readFileSync(installedFile);
    writeFileSync(
      installedFile,
      Buffer.concat([
        original,
        Buffer.from("\n/* locally changed fixture */\n"),
      ]),
    );
    assert.notEqual(sha256(readFileSync(installedFile)), expected);
    const env = {
      ...wireSeed("changed-package", "codex", "present", {
        boundedProbe: true,
      }),
      npm_config_cache: emptyCache,
    };
    const restored = fixture.workerCli(
      repo,
      ["review", "--kind", "consistency", "--host", "codex"],
      env,
    );
    assert.equal(restored.status, 0, restored.stdout + restored.stderr);
    assert.equal(
      readAcceptedReview(
        repo,
        "docs/control/local/reviews/WO-901/round-1-consistency.md",
      ).report,
      "The bounded test reached the pinned runtime.",
    );
    renameSync(join(repo, reserve), join(repo, reserve + "-unavailable"));
    const missing = fixture.workerCli(
      repo,
      ["review", "--kind", "combined", "--round", "1", "--host", "codex"],
      env,
    );
    assert.notEqual(missing.status, 0);
    assert.match(missing.stdout, /review incomplete/u);
    assert.ok(
      !existsSync(
        join(repo, "docs/control/local/reviews/WO-901/round-1-combined.json"),
      ),
    );
  });
  await accepted(
    "W30",
    "ordinary result uses the ordinary schema",
    async ({ repo, request, valid }) => {
      const row = await clean(repo, request, valid);
      assert.equal(Object.hasOwn(row, "recut"), false);
      assert.deepEqual(
        Object.keys(row.result).sort(),
        Object.keys(valid).sort(),
      );
      witnessed(
        "W30",
        Object.keys(row.result).sort(),
        [...Object.keys(valid), "recut"].sort(),
      );
    },
  );
  for (const [id, role, reports, key, alter, observe] of [
    [
      "W31",
      "planner",
      [second],
      "C2",
      null,
      (row) =>
        assert.deepEqual(
          row.reports.map((r) => r.id),
          ["J2"],
        ),
    ],
    [
      "W32",
      "planner",
      [first, second],
      "C2",
      null,
      (row) =>
        assert.deepEqual(
          row.reports.map((r) => r.id),
          ["J1", "J2"],
        ),
    ],
    [
      "W33",
      "planner",
      [second],
      "S1",
      null,
      (row) => assert.equal(row.criterion, null),
    ],
    [
      "W34",
      "planner",
      [second],
      "C2",
      null,
      (row) =>
        assert.equal(row.repair, "Restore the recorded request identity."),
    ],
    [
      "W35",
      "planner",
      [second],
      "C2",
      (row) => {
        delete row.repair;
        Object.assign(row, {
          decision: "re-evidence",
          replacement,
          retiredEvidence: "The old stdout check.",
          ownerCut: null,
        });
      },
      (row) => assert.equal(sha256(row.replacement), sha256(replacement)),
    ],
    [
      "W41",
      "refuter",
      [second],
      "C2",
      null,
      (row, s) => assert.deepEqual(row.priorRound, s.proposal),
    ],
  ])
    await test(id + " preserves the assigned re-cut answer", async () => {
      const s = await recutCase(role, reports, key);
      alter?.(s.value.recut[0]);
      let latest;
      if (id === "W41") {
        const planner = { ...s.recut, role: "planner" };
        delete planner.priorRound;
        const {
          requests: [later],
        } = await prepare(s.repo, ["--kind", "consistency"], {
          recut: planner,
        });
        const value = {
          ...answer(later),
          recut: [
            {
              ...copy(planner.assignments[0]),
              role: "planner",
              decision: "stands",
              repair: "Another later repair.",
            },
          ],
        };
        latest = await clean(s.repo, later, value);
      }
      const kept = (await clean(s.repo, s.request, s.value)).recut[0];
      observe(kept, s);
      if (id === "W31" || id === "W32")
        witnessed(
          id,
          kept.reports.map((r) => r.id),
          id === "W31"
            ? [first, second]
            : kept.reports.slice(-1).map((r) => r.id),
        );
      if (id === "W33")
        witnessed(
          id,
          kept.criterion,
          readFileSync(
            join(s.repo, "docs/work-orders/WO-901-fixture-order.md"),
            "utf8",
          )
            .split("\n")
            .find((line) => line.startsWith("1."))
            .slice(0, 1),
        );
      if (id === "W34")
        witnessed(
          id,
          kept.repair,
          (({ repair, ...rest }) => rest)(kept).repair ?? null,
        );
      if (id === "W35")
        witnessed(
          id,
          sha256(kept.replacement),
          sha256(replacement.split("\n\n")[0]),
        );
      if (id === "W41")
        witnessed(
          id,
          kept.priorRound.digest,
          sha256(JSON.stringify(latest.result)),
        );
    });
  for (const [id, role, mutate, diagnostic] of [
    [
      "W15",
      "planner",
      (v) => {
        delete v.recut;
      },
      /missing.*recut/,
    ],
    [
      "W36",
      "planner",
      (v) => {
        v.recut = [];
      },
      /missing.*C2/,
    ],
    [
      "W37",
      "planner",
      (v) => v.recut.push({ ...v.recut[0], key: "C9" }),
      /extra.*C9/,
    ],
    ["W38", "planner", (v) => v.recut.push(copy(v.recut[0])), /duplicate.*C2/],
    [
      "W39",
      "planner",
      (v) => {
        v.recut[0].reports[0].digest = sha256("another source");
      },
      /J2.*mismatch|mismatch.*J2/,
    ],
    [
      "W40",
      "planner",
      (v) => {
        const row = v.recut[0];
        delete row.repair;
        Object.assign(row, {
          decision: "re-evidence",
          replacement,
          retiredEvidence: "Old stdout check.",
          ownerCut: {
            revision: "1".repeat(40),
            passage: "src/module.mjs exports value 2.",
          },
        });
      },
      /order revision/,
    ],
    [
      "W42",
      "refuter",
      (v) => {
        v.recut[0].priorRound.digest = sha256("another proposal");
      },
      /proposal.*mismatch/,
    ],
    [
      "W42a",
      "refuter",
      (v) => {
        v.recut[0].priorRound.id = "another-round";
      },
      /prior.round.*mismatch/,
    ],
    [
      "W43",
      "planner",
      (v) => {
        const row = v.recut[0];
        delete row.repair;
        delete row.decision;
        Object.assign(row, {
          role: "refuter",
          priorRound: { id: "another-round", digest: sha256("another answer") },
          judgment: "admit",
          reason: "It covers the finding.",
        });
      },
      /role mismatch/,
    ],
  ])
    await test(id + " refuses the damaged re-cut answer", async () => {
      const positive = await recutCase(role);
      await clean(positive.repo, positive.request, positive.value);
      const { repo, request, value } = await recutCase(role);
      const changed = copy(value);
      mutate(changed);
      const returned = await submit(repo, request, changed);
      assert.equal(returned.status, "incomplete");
      assert.match(returned.failure, diagnostic);
      const rows = changed.recut ?? [];
      const source = request.recut.assignments[0];
      const candidate = rows[0];
      const sameKey = rows.some((row) => row.key === source.key);
      const relaxed = {
        W15: rows.length === 0,
        W36: rows.every((row) => row.key === source.key),
        W37: sameKey,
        W38: new Set(rows.map((r) => r.key)).size === 1,
        W39: candidate?.reports[0].id === source.reports[0].id,
        W40: Boolean(candidate?.ownerCut?.passage),
        W42: sameKey,
        W42a:
          candidate?.priorRound?.digest === request.recut.priorRound?.digest,
        W43: candidate?.role === "refuter" && Boolean(candidate.reason),
      };
      assert.equal(relaxed[id], true);
      witnessed(id, returned.failure, "accepted by the partial check");
    });

  await test("W07 preparation charges no worker and W08b preview writes no request", async () => {
    const repo = orderRepository(parent);
    const { kitWorkerLaunch } =
      await import("../packages/skeleton/dist/src/harness-host.js");
    const previewRun = fixture.workerCli(repo, [
      "review",
      "--kind",
      "criteria",
      "--host",
      "codex",
      "--dry-run",
    ]);
    assert.equal(previewRun.status, 0, previewRun.stdout + previewRun.stderr);
    const preview = JSON.parse(previewRun.stdout);
    assert.equal(preview.dryRun, true);
    assert.ok(!existsSync(join(repo, "docs/control/local/reviews")));
    assert.equal(
      kitWorkerLaunch("npm run worker -- review --kind criteria --prepare"),
      null,
    );
    const previewCount = existsSync(join(repo, "docs/control/local/reviews"))
      ? fixture.reviewArtifacts(repo).length
      : 0;
    const count = await fixture.launchCount(repo);
    const prepared = await prepare(repo);
    assert.equal(prepared.requests.length, 1);
    assert.equal(await fixture.launchCount(repo), count);
    const alternate = orderRepository(parent);
    const launched = fixture.workerCli(
      alternate,
      ["review", "--kind", "criteria", "--host", "codex"],
      wireSeed("W07-control", "codex", "present"),
    );
    assert.equal(launched.status, 0, launched.stdout + launched.stderr);
    readAcceptedReview(
      alternate,
      "docs/control/local/reviews/WO-901/round-1-criteria.md",
    );
    witnessed(
      "W07",
      (await fixture.launchCount(repo)) - count,
      await fixture.launchCount(alternate),
    );
    witnessed(
      "W08b",
      previewCount,
      fixture.reviewArtifacts(repo).filter((body) => body.includes('"batches"'))
        .length,
    );
  });
  await test("W27 a v1 finding reaches the next brief with its original qualified ID", async () => {
    const repo = orderRepository(parent);
    const path = "docs/control/local/reviews/WO-901/round-1-criteria.json";
    const v1 = {
      schemaVersion: 1,
      kind: "change-review-report",
      review: { kind: "criteria", round: 1 },
      reviewedTree: fixture.workingTree(repo),
      findings: [copy(roundOne.findings[0])],
      endedAt: "2030-01-02T12:00:00Z",
    };
    write(repo, path, JSON.stringify(v1));
    const next = await prepare(repo, ["--round", "2", "--recheck", path]);
    assert.deepEqual(next.requests[0].priorFindingIds, ["criteria.1.F1"]);
    assert.ok(next.requests[0].prompt.includes("criteria.1.F1"));
    assert.equal(readFileSync(join(repo, path), "utf8"), JSON.stringify(v1));
    witnessed(
      "W27",
      next.requests[0].priorFindingIds,
      v1.schemaVersion === 2 ? v1.findings.map((f) => f.id) : [],
    );
  });
  for (const [id, omit] of [
    ["W26", false],
    ["W26a", true],
  ])
    await test(
      id + " a split recheck answers each assigned prior",
      async () => {
        const p = await planned(true, true);
        let first;
        for (const request of p.prepared.requests)
          first = await submit(p.repo, request, answer(request));
        const next = await prepare(p.repo, [
          ...p.args,
          "--round",
          "2",
          "--recheck",
          first.report,
        ]);
        assert.equal(next.requests.length, 2);
        const prior = next.requests[0].priorFindingIds[0];
        let row;
        for (const [n, request] of next.requests.entries()) {
          const value = answer(request);
          if (n === 1) {
            if (omit)
              value.rechecks = value.rechecks.filter((r) => r.id !== prior);
            else
              value.rechecks.find((r) => r.id === prior).outcome = "not-held";
          }
          row = await submit(p.repo, request, value);
        }
        if (omit) {
          assert.equal(row.status, "incomplete");
          assert.ok(row.failure.includes(prior));
          const present = answer(next.requests[1]).rechecks.filter(
            (r) => r.id !== prior,
          );
          witnessed(
            id,
            row.failure,
            present.every((r) =>
              next.requests[1].priorFindingIds.includes(r.id),
            )
              ? "accepted present rows"
              : "incomplete",
          );
        } else {
          const outcome = read(p.repo, row).rechecks.find(
            (r) => r.id === prior,
          ).outcome;
          assert.equal(outcome, "not-held");
          witnessed(
            id,
            outcome,
            answer(next.requests[0]).rechecks.find((r) => r.id === prior)
              .outcome,
          );
        }
      },
    );
  await test("W47 an interrupted Markdown projection is recoverable and W54 a damaged stored result is unavailable", async () => {
    const { repo, request, valid } = await fresh();
    const reportPath = join(
      repo,
      "docs/control/local/reviews/WO-901/round-1-criteria.md",
    );
    // An ordinary file-write failure after the result has been durably accepted.
    fixture.mkdir(reportPath);
    const interrupted = await submit(repo, request, valid);
    assert.match(interrupted.failure, /view unavailable/u);
    assert.ok(!interrupted.printed.includes(repo));
    fixture.rmdir(reportPath);
    const absent = existsSync(reportPath)
      ? readFileSync(reportPath, "utf8")
      : null;
    const recovered = await submit(repo, request, valid);
    assert.match(readFileSync(reportPath, "utf8"), /\*\*F1\*\*/);
    const recordPath = join(repo, recovered.record);
    const old = JSON.parse(readFileSync(recordPath, "utf8"));
    witnessed("W47", old.findings[0].id, absent);
    old.findings[0].summary = "Changed bytes after acceptance.";
    writeFileSync(recordPath, JSON.stringify(old));
    assert.throws(() => read(repo, recovered), /unavailable/);
    witnessed(
      "W54",
      "unavailable",
      JSON.parse(readFileSync(recordPath, "utf8")).findings[0].summary,
    );
    writeFileSync(
      recordPath,
      JSON.stringify({ ...old, findings: valid.findings }),
    );
    const part = recordPath.replace(/\.json$/, ".requests/accepted-1.json");
    const hand = JSON.parse(readFileSync(part, "utf8"));
    hand.value.result.report += " Changed.";
    writeFileSync(part, JSON.stringify(hand));
    assert.throws(() => read(repo, recovered), /unavailable/);
  });
  const historicalBody = JSON.stringify({
    schemaVersion: 1,
    findings: roundOne.findings,
    rechecks: roundOne.rechecks,
    filesRead: roundOne.filesRead,
    report: roundOne.report,
  });
  for (const [id, flags, body] of [
    ["W55", ["--format", "prose"], "Read the changed module. No findings."],
    ["W56", ["--format", "json"], historicalBody],
    ["W57", [], historicalBody],
  ])
    await test(
      id + " the original public spelling names its replacement",
      async () => {
        const repo = orderRepository(parent);
        const path = join(parent, id + ".txt");
        writeFileSync(path, body);
        const run = fixture.workerCli(repo, [
          "record",
          "--kind",
          "criteria",
          "--round",
          "1",
          "--from",
          path,
          ...flags,
        ]);
        assert.notEqual(run.status, 0);
        const message = run.stdout + run.stderr;
        assert.match(
          message,
          /npm run worker -- review --kind criteria --round 1 --prepare/,
        );
        assert.match(
          message,
          /npm run worker -- record --request <request-id> --from <assigned-slot>/,
        );
        // The judged-base CLI observations are retained in the order's preflight.
        witnessed(id, run.status, 0);
      },
    );

  // Use the list owned by each disposable fixture. No real private term is copied.
  await test("W49 screen every retained string in each result variant", async () => {
    const sentinel = "privatefixtureword";
    // Only this disposable child module has a field-local control. It gives
    // a legal enum or bound ID its own synthetic protected vocabulary, even
    // when another assigned field must contain the same spelling.
    const loader = join(parent, "outward-field-control.mjs");
    writeFileSync(
      loader,
      `
import { registerHooks } from "node:module";
registerHooks({ load(url, context, nextLoad) {
  const loaded = nextLoad(url, context);
  if (!url.endsWith("/scripts/lib/review-worker.mjs")) return loaded;
  const source = String(loaded.source);
  const begin = "const inspect = (text, field, exact) => {";
  const check = "screenPlanPassage(root, {}, text).status";
  if (!source.includes(begin) || !source.includes(check)) throw new Error("field control has no screen");
  return { ...loaded, source: source.replace(begin, [
    "const fixtureField = JSON.parse(process.env.DOTLN_W49_FIELD); let fixtureMatch = 0;",
    begin,
    "const selected = value?.schemaVersion === 2 && field === fixtureField.field && text === fixtureField.text && ++fixtureMatch === fixtureField.ordinal;",
    "if (selected && fixtureField.bypass) return text;",
  ].join("\\n")).replace(check, "screenPlanPassage(selected ? fixtureField.root : root, {}, text).status") };
}});
`,
    );
    const guardRoot = orderRepository(parent);
    const leaves = (v, at = []) =>
      typeof v === "string"
        ? [at]
        : v && typeof v === "object"
          ? Object.entries(v).flatMap(([k, x]) => leaves(x, [...at, k]))
          : [];
    const factory = async (variant) => {
      if (variant === "item") {
        const {
          repo,
          prepared: {
            requests: [request],
          },
        } = await planned();
        return { repo, request, value: answer(request) };
      }
      if (variant === "recheck") {
        const { repo, request, valid } = await fresh();
        const first = await submit(repo, request, valid);
        const {
          requests: [retry],
        } = await prepare(repo, ["--round", "2", "--recheck", first.report]);
        const value = answer(retry);
        value.findings[0].basis = {
          regression: "The previous reader kept the original finding.",
        };
        return { repo, request: retry, value };
      }
      if (variant === "trace") {
        const {
          repo,
          request,
          valid: value,
        } = await fresh(["--kind", "consistency"]);
        return { repo, request, value };
      }
      const s = await recutCase(variant === "refuter" ? "refuter" : "planner");
      if (variant === "proposal") {
        const row = s.value.recut[0];
        delete row.repair;
        Object.assign(row, {
          decision: "re-evidence",
          replacement,
          retiredEvidence: "Old evidence.",
          ownerCut: {
            revision: s.recut.filedRevision,
            passage: "src/module.mjs exports value 2.",
          },
        });
      }
      return s;
    };
    let screenedFields = 0,
      exposedFields = 0;
    for (const variant of [
      "item",
      "trace",
      "recheck",
      "planner",
      "proposal",
      "refuter",
    ]) {
      const s = await factory(variant);
      await clean(s.repo, s.request, s.value);
      const keep = new Set();
      for (const leaf of leaves(s.value)) {
        // Repeated rows have the same field contract.
        const name = leaf.map((k) => (/^\d+$/.test(k) ? "[]" : k)).join(".");
        if (keep.has(name)) continue;
        keep.add(name);
        const { repo, request, value } = await factory(variant);
        write(
          repo,
          "docs/control/local/terms.txt",
          "refuse:\n" + sentinel + "\n",
        );
        const field = leaf.filter((k) => !/^\d+$/u.test(k)).at(-1);
        const container = leaf.slice(0, -1).reduce((base, k) => base[k], value);
        const legal = container[leaf.at(-1)];
        container[leaf.at(-1)] = sentinel;
        let row;
        try {
          row = publicRecord(repo, request, from(request, value));
        } catch (error) {
          throw new Error(
            variant + "." + name + " public recorder: " + error.message,
            { cause: error },
          );
        }
        const printed = row.printed;
        assert.equal(row.status, "incomplete", variant + "." + name);
        assert.equal(
          row.failure,
          "protected content in " + field,
          variant + "." + name,
        );
        assert.ok(
          !printed.includes(sentinel),
          variant + "." + name + " diagnostic",
        );
        assert.ok(
          !existsSync(request.returnSlot),
          variant + "." + name + " refused return slot",
        );
        const bodies = fixture.reviewArtifacts(repo);
        assert.ok(
          bodies.every((body) => !body.includes(sentinel)),
          variant + "." + name + " stored bytes",
        );
        container[leaf.at(-1)] = legal;
        const get = (path, body) => path.reduce((v, k) => v[k], body);
        const matches = leaves(value).filter(
          (p) =>
            p.filter((k) => !/^\d+$/u.test(k)).at(-1) === field &&
            get(p, value) === legal,
        );
        const ordinal =
          matches.findIndex((p) => p.join(".") === leaf.join(".")) + 1;
        assert.ok(ordinal > 0);
        const token = legal
          .match(/[A-Za-z0-9]+/gu)
          .sort((a, b) => b.length - a.length)[0];
        write(
          guardRoot,
          "docs/control/local/terms.txt",
          "refuse:\n" + token + "\n",
        );
        const control = (bypass) =>
          publicRecord(repo, request, from(request, value), {
            NODE_OPTIONS: "--import=" + JSON.stringify(loader),
            DOTLN_W49_FIELD: JSON.stringify({
              field,
              ordinal,
              text: legal,
              root: guardRoot,
              bypass,
            }),
          });
        assert.equal(
          control(false).failure,
          "protected content in " + field,
          variant + "." + name + " legal protected field",
        );
        const admitted = control(true);
        assert.equal(admitted.status, "completed", admitted.printed);
        const retained = get(leaf, read(repo, admitted).result);
        assert.equal(
          retained,
          legal,
          variant + "." + name + " retained by the field control",
        );
        if (retained.includes(token)) exposedFields++;
        screenedFields++;
      }
    }
    witnessed(
      "W49",
      { fields: screenedFields, occurrences: 0 },
      { fields: screenedFields, exposedFields },
    );
  });
  await test("W50 a protected exact replacement stays incomplete", async () => {
    const { repo, request, value } = await recutCase("planner");
    const row = value.recut[0];
    delete row.repair;
    Object.assign(row, {
      decision: "re-evidence",
      replacement: replacement + "privatefixtureword",
      retiredEvidence: "Old evidence.",
      ownerCut: null,
    });
    write(
      repo,
      "docs/control/local/terms.txt",
      "refuse:\nprivatefixtureword\n",
    );
    const submitted = await submit(repo, request, value);
    assert.equal(submitted.status, "incomplete");
    assert.match(submitted.failure, /replacement/);
    witnessed(
      "W50",
      submitted.status,
      sha256(row.replacement.replace("privatefixtureword", "")),
    );
  });
  for (const [id, level] of [
    ["W51", "refuse"],
    ["W52", "advise"],
    ["W53", "off"],
  ])
    await test(id + " an incomplete input at " + level, async () => {
      const repo = orderRepository(parent);
      if (level === "advise") write(repo, "KIT-MANIFEST.json", "{}\n");
      if (level === "off")
        write(
          repo,
          "dotln.config.json",
          JSON.stringify({ version: 1, stops: { "record-input": "off" } }),
        );
      const {
        requests: [request],
      } = await prepare(repo);
      const row = publicRecord(
        repo,
        request,
        from(request, answer(request), () => "{"),
      );
      const printed = row.printed;
      assert.equal(row.status, "incomplete");
      assert.equal(Boolean(row.refused), level === "refuse");
      if (level === "advise") assert.match(printed, /advisory/i);
      if (level === "off") assert.doesNotMatch(printed, /refusal|advisory/i);
      witnessed(
        id,
        level === "off"
          ? 0
          : level === "advise"
            ? printed.includes("advises")
            : Boolean(row.refused),
        level === "off"
          ? Number(!printed)
          : level === "advise"
            ? Boolean(row.refused)
            : printed.includes("advises"),
      );
      assert.ok(
        !existsSync(
          join(repo, "docs/control/local/reviews/WO-901/round-1-criteria.json"),
        ),
      );
    });
}
