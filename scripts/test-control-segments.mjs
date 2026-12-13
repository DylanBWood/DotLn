import { copyFixtureFiles } from "./lib/fixture-inputs.mjs";
import { spawnGit } from "./lib/git.mjs";
import { write as writeFixture } from "./lib/helpers.mjs";
import test from "node:test";
import { installBeaconFixture } from "./test-beacon-fixture.mjs";
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { spawnSync } from "node:child_process";
import {
  cpSync,
  existsSync,
  mkdirSync,
  readFileSync,
  readdirSync,
  realpathSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { dirname, isAbsolute, join } from "node:path";
import { fileURLToPath } from "node:url";
import {
  foldSegments,
  foldWorkOrders,
  LEGACY_CONTROL_PATH,
  orderSegmentPath,
  parseControlEvents,
} from "./lib/control.mjs";
import {
  addedSegmentEvents,
  controlFromSources,
  foldWithRecord,
  readControl,
} from "./lib/control-store.mjs";
import { statusProjection } from "./resume.mjs";
import { recoverControlTimes } from "./lib/control-time.mjs";
import { PHASE_RESULT_KINDS } from "./lib/phase-result.mjs";
import { phaseRecordFixture } from "./lib/phase-result-fixture.mjs";
const selection = process.argv[3] ?? "--all";
assert.ok(["--all", "--fixtures-only", "--documents-only"].includes(selection));
await test("WO-210 target review subjects bind exactly to the activation", () => {
  const activation = {
    type: "WorkOrderActivated",
    workOrderId: "WO-999",
    workOrderPath: "docs/work-orders/WO-999-fixture.md",
    repositoryId: "target",
    baseCommit: "a".repeat(40),
  };
  const targetSubject = {
    repositoryId: "target",
    branch: "wo-999",
    baseCommit: activation.baseCommit,
    commit: "b".repeat(40),
  };
  const review = {
    type: "FinalReviewCompleted",
    workOrderId: "WO-999",
    verdict: "pass",
    targetSubject,
  };
  const state = (events) => foldWorkOrders(events).orders.get("WO-999").state;
  assert.deepEqual(state([activation, review]).targetSubject, targetSubject);
  const targetGate = {
    repositoryId: "target",
    commit: targetSubject.commit,
    treeHash: "d".repeat(64),
    selection: "review",
    names: ["test"],
    durationMs: 1,
    evidenceRef: "fixture:gate",
    recordedAt: "2026-10-14T10:00:00.000Z",
  };
  assert.deepEqual(
    state([activation, { ...review, targetGate }]).targetGate,
    targetGate,
  );
  const records = {
    type: "TargetRecordsCommitted",
    workOrderId: "WO-999",
    repositoryId: "target",
    branch: "wo-999",
    parent: targetSubject.commit,
    commit: "c".repeat(40),
    root: "docs",
    records: [
      {
        kind: "order",
        path: "docs/work-orders/WO-999-fixture.md",
        sha256: "e".repeat(64),
      },
    ],
  };
  assert.equal(
    state([activation, review, records]).targetRecords.commit,
    records.commit,
  );
  assert.throws(
    () =>
      state([{ ...activation, documentationRoot: "notes" }, review, records]),
    /target records documentation root/u,
  );
  for (const events of [
    [activation, records],
    [
      activation,
      { ...review, verdict: "fail", targetSubject: undefined },
      records,
    ],
    ...[
      { ...records, repositoryId: "other" },
      { ...records, branch: "main" },
      { ...records, parent: activation.baseCommit },
      { ...records, commit: "bad" },
      { ...records, root: "../outside" },
      {
        ...records,
        records: [{ ...records.records[0], path: "outside/record.md" }],
      },
      {
        ...records,
        records: [{ ...records.records[0], path: "docs/../outside.md" }],
      },
    ].map((record) => [activation, review, record]),
  ])
    assert.throws(() => state(events), /target records/u);
  for (const gate of [
    null,
    {},
    { ...targetGate, extra: true },
    { ...targetGate, commit: activation.baseCommit },
    { ...targetGate, repositoryId: "other" },
    { ...targetGate, selection: "plain" },
    { ...targetGate, names: [] },
    { ...targetGate, durationMs: -1 },
    { ...targetGate, evidenceRef: "" },
    { ...targetGate, recordedAt: "bad" },
  ])
    assert.throws(
      () => state([activation, { ...review, targetGate: gate }]),
      /target gate/u,
    );
  assert.equal(
    state([activation, { ...review, targetSubject: undefined }]).targetSubject,
    undefined,
  );
  for (const subject of [
    null,
    {},
    { ...targetSubject, extra: true },
    { ...targetSubject, repositoryId: "other" },
    { ...targetSubject, baseCommit: "c".repeat(40) },
    { ...targetSubject, branch: "main" },
    { ...targetSubject, commit: "bad" },
  ])
    assert.throws(
      () => state([activation, { ...review, targetSubject: subject }]),
      /target subject/u,
    );
  assert.throws(
    () =>
      state([
        { ...activation, repositoryId: undefined, baseCommit: undefined },
        review,
      ]),
    /target subject/u,
  );
  assert.throws(
    () => state([activation, { ...review, verdict: "fail" }]),
    /target subject/u,
  );
  assert.equal(
    state([activation, review, activation]).targetSubject,
    undefined,
  );
});
await test("WO-254 a record the fold refuses throws before any write and leaves the sources as they were; one it admits folds", () => {
  const segment = orderSegmentPath("WO-999");
  const activation = {
    type: "WorkOrderActivated",
    workOrderId: "WO-999",
    workOrderPath: "docs/work-orders/WO-999.md",
  };
  const control = controlFromSources(
    new Map([[segment, `${JSON.stringify(activation)}\n`]]),
  );
  const before = new Map(control.sources);
  const accepted = {
    type: "DispatchBoundAccepted",
    workOrderId: "WO-999",
    phase: "active",
    metric: "completeRuns",
    ceiling: 4,
    reason: "fixture",
    capture: "docs/intake/operator.md",
    captureHash: `sha256:${"a".repeat(64)}`,
    actor: {
      harness: "human",
      harnessVersion: "fixture",
      model: "human",
      effort: "unknown",
      source: "operator-attested",
    },
  };
  assert.throws(
    () => foldWithRecord(control, segment, { ...accepted, metric: "tokens" }),
    /invalid DispatchBoundAccepted/u,
  );
  assert.deepEqual(control.sources, before, "a refused record writes nothing");
  const folded = foldWithRecord(control, segment, accepted);
  assert.equal(
    folded.orders.get("WO-999").state.boundAcceptances[0].ceiling,
    4,
  );
  assert.deepEqual(control.sources, before, "the given sources are unchanged");
});
await test("dispatch acceptance fold validates the metric, ceiling, phase and capture", () => {
  const activation = {
    type: "WorkOrderActivated",
    workOrderId: "WO-999",
    workOrderPath: "docs/work-orders/WO-999.md",
  };
  const event = {
    type: "DispatchBoundAccepted",
    workOrderId: "WO-999",
    phase: "active",
    metric: "completeRuns",
    ceiling: 4,
    reason: "fixture",
    capture: "docs/intake/operator.md",
    captureHash: `sha256:${"a".repeat(64)}`,
    actor: {
      harness: "human",
      harnessVersion: "fixture",
      model: "human",
      effort: "unknown",
      source: "operator-attested",
    },
  };
  const state = (entry) =>
    foldWorkOrders([activation, entry]).orders.get("WO-999").state;
  assert.equal(state(event).boundAcceptances[0].ceiling, 4);
  assert.equal(state(event).phase, "active");
  assert.equal(
    state({ ...event, ceiling: null }).boundAcceptances[0].ceiling,
    null,
  );
  for (const invalid of [
    { metric: "tokens" },
    { ceiling: -1 },
    { ceiling: "4" },
    { ceiling: undefined },
    { phase: "closed" },
    { captureHash: "wrong" },
    { actor: {} },
  ])
    assert.throws(
      () => state({ ...event, ...invalid }),
      /invalid DispatchBoundAccepted/u,
    );
});

await test("test-control-segments", async (t) => {
  const fixtureTest =
    selection === "--documents-only" ? async () => {} : t.test.bind(t);
  const documentTest =
    selection === "--fixtures-only" ? async () => {} : t.test.bind(t);
  let scriptRoot,
    root,
    repo,
    write,
    lines,
    activation,
    actorArgs,
    run,
    pass,
    interleaved,
    folded,
    newBefore,
    seen,
    original,
    mutations,
    actions,
    before,
    extended,
    legacyBeforeReactivation,
    closedBytes,
    activeBytes,
    evidence,
    expected,
    source,
    legacy,
    result,
    observation,
    observed,
    refs,
    timesRepo,
    bin,
    timed;
  await t.test(
    "synthetic interleaving: WO-901 ready-to-verify; WO-902 active",
    () => {
      scriptRoot = dirname(fileURLToPath(import.meta.url));

      root = process.argv[2];

      assert.ok(root && isAbsolute(root) && realpathSync(root) === root);
      assert.ok(existsSync(join(root, ".dotln-test-root-owner")));
      repo = join(root, "control-segments");

      mkdirSync(join(repo, "scripts"), { recursive: true });
      copyFixtureFiles(
        join(scriptRoot, ".."),
        repo,
        "scripts/test-control-segments.fixture-inputs.json",
      );
      cpSync(join(scriptRoot, "lib"), join(repo, "scripts/lib"), {
        recursive: true,
      });
      installBeaconFixture(repo);
      assert.equal(spawnGit(["init", "-q", repo]).status, 0);
      writeFileSync(join(repo, ".gitignore"), "docs/control/local/\n");
      write = (path, bytes) => writeFixture(repo, path, bytes);

      lines = (events) => events.map(JSON.stringify).join("\n") + "\n";

      activation = (id) => ({
        schemaVersion: 1,
        type: "WorkOrderActivated",
        workOrderId: id,
        workOrderPath: `docs/work-orders/${id}-fixture.md`,
      });

      actorArgs = [
        "--harness",
        "human",
        "--harness-version",
        "not-applicable",
        "--model",
        "human",
        "--effort",
        "unknown",
        "--source",
        "operator-attested",
      ];

      run = (args, env = process.env) =>
        spawnSync(
          process.execPath,
          [join(repo, "scripts/resume.mjs"), ...args],
          {
            encoding: "utf8",
            env,
          },
        );

      // A completion reads the record its role wrote before it.
      pass = (args) => {
        if (Object.hasOwn(PHASE_RESULT_KINDS, args[0]))
          phaseRecordFixture(args, {
            resume: join(repo, "scripts/resume.mjs"),
          });
        const result = run(args);
        assert.equal(result.status, 0, result.stderr);
        return result.stdout;
      };

      for (const id of ["WO-900", "WO-901", "WO-902"])
        write(
          `docs/work-orders/${id}-fixture.md`,
          `# ${id} — fixture\n\n**Model:** any.\n**Effort:** executor any; verifier any; reviewer any.\n`,
        );

      interleaved = [
        activation("WO-901"),
        activation("WO-902"),
        { type: "ImplementationReady", workOrderId: "WO-901" },
      ];

      folded = foldWorkOrders(interleaved);

      assert.equal(folded.orders.get("WO-901").state.phase, "ready-to-verify");
      assert.equal(folded.orders.get("WO-902").state.phase, "active");
    },
  );
  await fixtureTest(
    "activation owns storage: legacy appends remain legacy; new orders never span segments",
    () => {
      write(LEGACY_CONTROL_PATH, lines([activation("WO-900")]));
      pass(["activate", "WO-901", "docs/work-orders/WO-901-fixture.md"]);
      newBefore = readFileSync(join(repo, orderSegmentPath("WO-901")));

      pass(["implementation-ready", "--work-order", "WO-900", ...actorArgs]);
      assert.deepEqual(
        readFileSync(join(repo, orderSegmentPath("WO-901"))),
        newBefore,
      );
      assert.equal(
        parseControlEvents(
          readFileSync(join(repo, LEGACY_CONTROL_PATH), "utf8"),
        ).length,
        2,
      );
      assert.equal(existsSync(join(repo, orderSegmentPath("WO-900"))), false);
      assert.equal(
        JSON.parse(pass(["status", "--json", "--work-order", "WO-900"])).phase,
        "ready-to-verify",
      );
      assert.equal(
        JSON.parse(pass(["status", "--json", "--work-order", "WO-901"])).phase,
        "active",
      );
      seen = new Map();

      for (const [path, events] of readControl(repo).eventSegments)
        for (const event of events) {
          assert.ok(
            !seen.has(event.workOrderId) ||
              seen.get(event.workOrderId) === path,
          );
          seen.set(event.workOrderId, path);
        }
    },
  );
  await fixtureTest(
    "disposable control basenames are skipped; every other stray refuses",
    () => {
      const before = [...readControl(repo).sources];
      for (const name of [".DS_Store", "fixture.tsbuildinfo"]) {
        write(`docs/control/orders/${name}`, "not JSON\n");
        assert.deepEqual([...readControl(repo).sources], before);
        assert.equal(run(["status"]).status, 0);
        rmSync(join(repo, "docs/control/orders", name));
      }
      write("docs/control/orders/stray.txt", "{}\n");
      assert.throws(
        () => readControl(repo),
        /stray.txt: invalid control segment name at ordinal 1/,
      );
      rmSync(join(repo, "docs/control/orders/stray.txt"));
    },
  );
  await fixtureTest(
    "malformed actor labels and failed checkpoint reads name their ordinal",
    () => {
      assert.throws(
        () =>
          foldWorkOrders([
            activation("WO-901"),
            {
              type: "ImplementationReady",
              workOrderId: "WO-901",
              actor: { accountLabel: "bad@label" },
            },
          ]),
        /invalid account label.*at ordinal 2/,
      );
      assert.throws(
        () =>
          recoverControlTimes(
            join(root, "not-a-repository"),
            [
              {
                workOrderId: "WO-901",
                checkpointRef: "refs/dotln/checkpoint/WO-901/1",
              },
            ],
            [{ segment: "docs/control/orders/WO-901.jsonl", ordinal: 7 }],
          ),
        /cannot recover checkpoint time in docs\/control\/orders\/WO-901.jsonl at ordinal 7/,
      );
    },
  );
  await fixtureTest(
    "corrupt segments: path and ordinal reported; all observed commands preserve every control byte",
    () => {
      original = readFileSync(join(repo, orderSegmentPath("WO-901")), "utf8");

      mutations = [
        [
          lines([activation("WO-902")]),
          /WO-901.jsonl: foreign workOrderId at ordinal 1/,
        ],
        [
          original +
            lines([{ type: "ImplementationReady", workOrderId: "WO-902" }]),
          /WO-901.jsonl: foreign workOrderId at ordinal 2/,
        ],
        [
          lines([{ type: "ImplementationReady", workOrderId: "WO-901" }]),
          /WO-901.jsonl: expected activation at ordinal 1/,
        ],
        ["", /WO-901.jsonl: missing activation at ordinal 1/],
      ];

      actions = [
        ["status"],
        ["status", "--json"],
        ["next"],
        ["times"],
        ["activate", "WO-902", "docs/work-orders/WO-902-fixture.md"],
        ["implementation-ready", ...actorArgs],
        ["verify"],
        ["verification-result", "pass", ...actorArgs],
        ["fix"],
        ["repair-complete", ...actorArgs],
        ["final-review"],
        ["final-review-result", "pass", ...actorArgs],
        ["release-close"],
        // Off-ramps read the same fold and refuse on the same damage (WO-158).
        ["waive", "2", "--reason", "fixture", ...actorArgs],
        ["withdraw", "--disposition", "failed", ...actorArgs],
        ["correct", "1", "--set", "model=fixture", ...actorArgs],
        [
          "override-record",
          "--bypassed",
          "fixture",
          "--effects",
          "none",
          "--reason",
          "fixture",
          ...actorArgs,
        ],
      ];

      for (const [bytes, expected] of mutations) {
        write(orderSegmentPath("WO-901"), bytes);
        const before = [
          readFileSync(join(repo, LEGACY_CONTROL_PATH)),
          readFileSync(join(repo, "docs/control/current.md")),
        ];
        for (const args of actions) {
          const result = run(args);
          assert.equal(result.status, 1, args.join(" "));
          assert.match(result.stderr, expected);
          assert.equal(result.stdout, "");
          assert.equal(
            readFileSync(join(repo, orderSegmentPath("WO-901")), "utf8"),
            bytes,
          );
          assert.deepEqual(
            [
              readFileSync(join(repo, LEGACY_CONTROL_PATH)),
              readFileSync(join(repo, "docs/control/current.md")),
            ],
            before,
          );
          assert.equal(
            existsSync(join(repo, orderSegmentPath("WO-902"))),
            false,
          );
        }
      }
      write(orderSegmentPath("WO-901"), original);
      assert.throws(
        () =>
          foldSegments(
            [activation("WO-901")],
            new Map([[orderSegmentPath("WO-901"), [activation("WO-901")]]]),
          ),
        /already belongs to docs\/control\/resume.jsonl at ordinal 1/,
      );
      assert.throws(
        () =>
          foldSegments(
            [],
            new Map([
              ["docs/control/orders/wrong.jsonl", [activation("WO-901")]],
            ]),
          ),
        /invalid control segment name/,
      );
    },
  );
  await fixtureTest(
    "per-segment byte-prefix proof: sibling additions pass; deletions and equivalent-JSON rewrites refuse",
    () => {
      before = readControl(repo);

      extended = new Map(before.sources);

      extended.set(
        orderSegmentPath("WO-901"),
        original +
          lines([{ type: "ImplementationReady", workOrderId: "WO-901" }]),
      );
      extended.set(orderSegmentPath("WO-902"), lines([activation("WO-902")]));
      assert.deepEqual(
        addedSegmentEvents(
          before,
          controlFromSources(extended),
          "fixture revisions",
        ).map((event) => event.workOrderId),
        ["WO-901", "WO-902"],
      );
      for (const path of before.sources.keys()) {
        const removed = new Map(extended);
        removed.delete(path);
        assert.throws(
          () =>
            addedSegmentEvents(
              before,
              controlFromSources(removed),
              "fixture revisions",
            ),
          /not append-only/,
        );
        const rewritten = new Map(extended);
        rewritten.set(
          path,
          rewritten
            .get(path)
            .replace('"schemaVersion":1', '"schemaVersion": 1'),
        );
        assert.throws(
          () =>
            addedSegmentEvents(
              before,
              controlFromSources(rewritten),
              "fixture revisions",
            ),
          /not append-only/,
        );
      }
    },
  );
  await fixtureTest(
    "named-order reactivation retains its segment while a sibling is open; active reactivation refuses",
    () => {
      legacyBeforeReactivation = readFileSync(join(repo, LEGACY_CONTROL_PATH));

      pass(["implementation-ready", "--work-order", "WO-901", ...actorArgs]);
      pass(["verify", "--work-order", "WO-901"]);
      write(
        "docs/verifications/WO-901/VER-001.md",
        "# Verification fixture\n\nA person reads this report.\n",
      );
      pass([
        "verification-result",
        "pass",
        "--work-order",
        "WO-901",
        ...actorArgs,
      ]);
      pass(["final-review", "--work-order", "WO-901"]);
      write(
        "docs/final-reviews/WO-901/FINAL-001.md",
        "# Final fixture\n\nA person reads this report.\n",
      );
      pass([
        "final-review-result",
        "pass",
        "--work-order",
        "WO-901",
        ...actorArgs,
      ]);
      assert.match(
        pass(["next", "--work-order", "WO-901"]),
        /Other in-flight orders: WO-900/,
      );
      closedBytes = readFileSync(
        join(repo, orderSegmentPath("WO-901")),
        "utf8",
      );

      pass(["activate", "WO-901", "docs/work-orders/WO-901-fixture.md"]);
      assert.ok(
        readFileSync(join(repo, orderSegmentPath("WO-901")), "utf8").startsWith(
          closedBytes,
        ),
      );
      assert.deepEqual(
        readFileSync(join(repo, LEGACY_CONTROL_PATH)),
        legacyBeforeReactivation,
      );
      activeBytes = readFileSync(join(repo, orderSegmentPath("WO-901")));

      assert.equal(
        run(["activate", "WO-901", "docs/work-orders/WO-901-fixture.md"])
          .status,
        1,
      );
      assert.deepEqual(
        readFileSync(join(repo, orderSegmentPath("WO-901"))),
        activeBytes,
      );
    },
  );
  await fixtureTest(
    "WO-164 status --all --json returns every order's per-order object and appends nothing",
    () => {
      const authority = "docs/work-orders/WO-903-fixture.md";
      const header = `# WO-903 — fixture\n\n**Model:** any.\n**Effort:** executor any; verifier any; reviewer any.\n`;
      write(authority, header);
      pass(["activate", "WO-903", authority]);
      // A release edge makes the fold read the release set it shares.
      write(
        authority,
        `${header}\n<!-- dotln-dependencies:start -->\n${JSON.stringify([{ workOrderId: "WO-901", relation: "satisfied-by-release", release: "v9.9.9", reason: "fixture release edge" }])}\n<!-- dotln-dependencies:end -->\n\n**Objective:** fixture.\n`,
      );
      const controlBytes = () => [
        readFileSync(join(repo, LEGACY_CONTROL_PATH)),
        readFileSync(join(repo, "docs/control/current.md")),
        ...readdirSync(join(repo, "docs/control/orders"))
          .sort()
          .map((name) => [
            name,
            readFileSync(join(repo, "docs/control/orders", name)),
          ]),
      ];
      const before = controlBytes();
      const sessionless = { ...process.env };
      for (const name of [
        "CLAUDE_EFFORT",
        "CODEX_THREAD_ID",
        "COPILOT_AGENT_SESSION_ID",
      ])
        delete sessionless[name];
      for (const env of [
        sessionless,
        { ...sessionless, CLAUDE_EFFORT: "high" },
      ]) {
        const all = run(["status", "--all", "--json"], env);
        assert.equal(all.status, 0, all.stderr);
        const statuses = JSON.parse(all.stdout);
        assert.deepEqual(
          statuses.map((status) => status.workOrder),
          ["WO-900", "WO-901", "WO-903"],
        );
        for (const status of statuses) {
          const one = run(
            ["status", "--json", "--work-order", status.workOrder],
            env,
          );
          assert.equal(one.status, 0, one.stderr);
          assert.deepEqual(status, JSON.parse(one.stdout));
          assert.equal("currentSession" in status, "CLAUDE_EFFORT" in env);
        }
        assert.equal(
          statuses.at(-1).dependencies.entries[0].state,
          "unmet",
          "the release edge is judged against the shared release set",
        );
      }
      for (const args of [
        ["status", "--all"],
        ["status", "--all", "--json", "--json"],
        ["status", "--all", "--json", "--work-order", "WO-900"],
      ]) {
        const refused = run(args);
        assert.equal(refused.status, 1);
        assert.match(
          refused.stderr,
          /usage: resume status \[--json\] \[--refresh\] \| resume status --all --json/,
        );
      }
      assert.deepEqual(controlBytes(), before);
    },
  );
  await documentTest(
    "legacy comparison: observed events, unchanged bytes and v0.6.0 per-order states",
    () => {
      // The expected JSON was captured with v0.6.0's fold, including WO-030's
      // activation before this code changed. Hash the immutable input prefix too.
      evidence = join(scriptRoot, "../docs/evidence/WO-030");

      expected = JSON.parse(
        readFileSync(join(evidence, "legacy-fold.json"), "utf8"),
      );

      source =
        readFileSync(join(scriptRoot, "..", LEGACY_CONTROL_PATH), "utf8")
          .split("\n")
          .slice(0, expected.eventCount)
          .join("\n") + "\n";

      assert.equal(
        createHash("sha256").update(source).digest("hex"),
        expected.sourceSha256,
      );
      legacy = parseControlEvents(source);

      result = foldSegments(legacy);

      // The capture predates verification chronology and judgment counts.
      // Check those fields against the original events, then compare every
      // field the capture recorded.
      const historicalState = (state) => {
        const {
          latestVerificationOrdinal,
          failedJudgments,
          judgmentCeiling,
          lastFailedJudgmentId,
          ...recorded
        } = state;
        const completedAt = legacy.findLastIndex(
          (event) =>
            event.type === "VerificationCompleted" &&
            event.workOrderId === state.workOrderId &&
            event.verificationId === state.latestVerificationId,
        );
        assert.equal(
          latestVerificationOrdinal,
          completedAt < 0 ? undefined : completedAt + 1,
        );
        const orderEvents = legacy.filter(
          (event) => event.workOrderId === state.workOrderId,
        );
        const activation = orderEvents.findLastIndex(
          (event) => event.type === "WorkOrderActivated",
        );
        const failures = orderEvents
          .slice(activation + 1)
          .filter(
            (event) =>
              event.verdict === "fail" &&
              ["VerificationCompleted", "FinalReviewCompleted"].includes(
                event.type,
              ),
          );
        const lastFailure = failures.at(-1);
        assert.equal(failedJudgments, failures.length);
        assert.equal(judgmentCeiling, 3);
        assert.equal(
          lastFailedJudgmentId,
          lastFailure?.verificationId ?? lastFailure?.finalReviewId,
        );
        return recorded;
      };
      assert.deepEqual(
        JSON.parse(
          JSON.stringify(
            [...result.orders].map(([id, row]) => [
              id,
              { ...row, state: historicalState(row.state) },
            ]),
          ),
        ),
        expected.orders,
      );
      assert.deepEqual(
        JSON.parse(JSON.stringify(historicalState(result.legacy))),
        expected.current,
      );
    },
  );
  await documentTest(
    "legacy times: byte-identical observation, observed named local refs, original global ordinals and source labels",
    () => {
      // Portable reproduction of the captured local-ref observation: the Git stub
      // serves only the named refs, matching their recorded SHA and observed seconds.
      // The actual local refs were read and compared byte-for-byte during execution.
      observation = readFileSync(join(evidence, "legacy-times.json"), "utf8");

      observed = JSON.parse(observation);

      refs = {};

      for (const row of observed.events) {
        if (row.source !== "recovered-from-local-checkpoint-ref") continue;
        const event = legacy[row.ordinal - 1];
        refs[event.checkpointRef] =
          `${event.checkpointRef} commit ${event.checkpointSha} ${Date.parse(row.time) / 1000}`;
      }
      timesRepo = join(root, "legacy-times");

      mkdirSync(join(timesRepo, "scripts"), { recursive: true });
      cpSync(join(repo, "scripts"), join(timesRepo, "scripts"), {
        recursive: true,
      });
      installBeaconFixture(timesRepo);
      mkdirSync(join(timesRepo, "docs/control"), { recursive: true });
      writeFileSync(join(timesRepo, LEGACY_CONTROL_PATH), source);
      bin = join(timesRepo, "bin");

      mkdirSync(bin);
      writeFileSync(
        join(bin, "git"),
        `#!${process.execPath}\nconst refs = ${JSON.stringify(refs)};\nconst args = process.argv.slice(2);\nif (args[2] !== "for-each-ref" || !refs[args.at(-1)]) process.exit(77);\nprocess.stdout.write(refs[args.at(-1)] + "\\n");\n`,
        { mode: 0o755 },
      );
      timed = spawnSync(
        process.execPath,
        [join(timesRepo, "scripts/resume.mjs"), "times"],
        { encoding: "utf8", env: { ...process.env, PATH: bin } },
      );

      assert.equal(timed.status, 0, timed.stderr);
      assert.equal(timed.stdout, observation);
      assert.equal(
        statusProjection(legacy, "WO-030").orders.length,
        result.orders.size,
      );
    },
  );
});
