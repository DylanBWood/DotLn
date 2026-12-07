import test from "node:test";
import assert from "node:assert/strict";
import {
  CHANGE_REVIEW_EFFECT,
  CHANGE_REVIEW_TOOLS,
  changeReviewPrompt,
  parseChangeReviewJson,
  changeReviewResultSchema,
  type ChangeReviewRequest,
  type RecutRequest,
} from "../src/change-review-protocol.js";
import {
  parseTransportResult,
  transportResultSchema,
} from "../src/verification-protocol.js";

const request: ChangeReviewRequest = {
  kind: "change-review",
  command: {
    commandId: "cmd_review_fixture",
    workstreamId: "ws_change_review",
    intent: { kind: "Act", effect: CHANGE_REVIEW_EFFECT, payload: {} },
  },
  episodeId: "ep_review_fixture",
  model: "fixture-model",
  effort: "high",
  cwd: "/tmp/review-fixture/subject",
  capture: "/tmp/review-fixture/batch-1",
  brief: "Review the fixture using the assigned input.",
  review: {
    kind: "consistency",
    round: 1,
    subject: "WO-901",
    requestId: "fixture-request",
    items: [],
    priorFindingIds: [],
    consumerIds: ["fixture-manifests"],
  },
  profile: {
    profileId: "change-review-v2",
    modelTools: [...CHANGE_REVIEW_TOOLS],
  },
};
const ordinary = {
  schemaVersion: 2,
  requestId: request.review.requestId,
  findings: [],
  rechecks: [],
  filesRead: [],
  report: "Read the fixture.",
  items: [],
  tracedConsumers: [
    {
      consumer: "fixture-manifests",
      contract: "Changed input",
      command: "rg fixture manifests",
      observation: "none",
    },
  ],
};

test("the canonical schema and validator select the same review variant", () => {
  assert.deepEqual(
    transportResultSchema(request),
    changeReviewResultSchema(request),
  );
  assert.deepEqual(parseTransportResult(ordinary, request), ordinary);
  const assignment = {
    key: "C2",
    criterion: "C2",
    reports: [
      {
        id: "J2",
        digest: "a".repeat(64),
        completionId: "E2",
        completionDigest: "b".repeat(64),
      },
    ],
  };
  const planner: RecutRequest = {
    role: "planner",
    activation: "activation",
    filedRevision: "a".repeat(40),
    filedDigest: "c".repeat(64),
    assignments: [assignment],
  };
  for (const recut of [
    planner,
    {
      ...planner,
      role: "refuter" as const,
      priorRound: { id: "planner-round", digest: "d".repeat(64) },
    },
  ]) {
    const bound = { ...request, review: { ...request.review, recut } };
    const schema = changeReviewResultSchema(bound);
    assert.deepEqual(transportResultSchema(bound), schema);
    assert.ok(schema.required.includes("recut"));
    assert.ok(changeReviewPrompt(bound).includes(JSON.stringify(recut)));
    assert.throws(
      () => parseTransportResult(ordinary, bound),
      /missing field recut/,
    );
  }
  assert.throws(
    () => parseTransportResult({ ...ordinary, recut: [] }, request),
    /unknown field recut/,
  );
});

test("consistency observations name the work done, including an empty search result", () => {
  for (const key of ["consumer", "contract", "command", "observation"]) {
    const candidate = {
      ...ordinary,
      tracedConsumers: [{ ...ordinary.tracedConsumers[0], [key]: "not run" }],
    };
    assert.throws(
      () => parseTransportResult(candidate, request),
      /command and observation/,
    );
  }
  assert.deepEqual(parseTransportResult(ordinary, request), ordinary);
});

test("the whole review value preserves all member identities", () => {
  assert.deepEqual(
    parseChangeReviewJson(
      ' {"x":[{"a":1},{"a":2}],"y":"{\\"same\\":1,\\"same\\":2}"} ',
    ),
    { x: [{ a: 1 }, { a: 2 }], y: '{"same":1,"same":2}' },
  );
  for (const text of [
    '{"findings":[],"findings":[1]}',
    '{"one":{"id":"x","\\u0069d":"y"}}',
    '{"id":1} prose',
    '{"id":1} {"id":1}',
  ])
    assert.throws(() => parseChangeReviewJson(text));
});
