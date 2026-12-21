import { publicationBranch, publicationTitle } from "./lib/publish-command.mjs";
import { spawnSync } from "node:child_process";
import { absoluteBodyLinks, relativeLinkFailures } from "./lib/github-body.mjs";
import { readDecisions, writeDecisionsIndex } from "./lib/meta.mjs";
import { syncFollowups } from "./lib/planning-followups.mjs";
import { readTargetRecord } from "./lib/target-record-reader.mjs";
import { checkLocalTerms } from "./lib/terms.mjs";
import { checkDocs } from "./docs-check.mjs";
import { cloneMapPath } from "./lib/target-worktrees.mjs";
import test from "node:test";
import assert from "node:assert/strict";
import {
  chmodSync,
  existsSync,
  mkdirSync,
  readFileSync,
  renameSync,
  rmSync,
  symlinkSync,
  writeFileSync,
} from "node:fs";
import { dirname, join, posix } from "node:path";
import { markdownLinks } from "./lib/markdown-links.mjs";
import { docPath, TOOL_ROOT } from "./lib/config.mjs";
import { publicationFixture } from "./lib/phase-result-fixture.mjs";
import {
  isolatedGitEnvironment,
  releaseCloseCommand,
  runGit,
  spawnGit,
} from "./lib/git.mjs";
import { write } from "./lib/helpers.mjs";
import { readControl } from "./lib/control-store.mjs";
import { publicationGrant } from "./test-target-publication-fixture.mjs";
import { createHash } from "node:crypto";
import { appendEvent } from "../packages/kernel/dist/src/index.js";
import {
  git,
  recordTreeSnapshot,
  actorArgs,
  profile,
  fixture,
  withFixture,
  closeOrder,
  prepareFinalReview,
  commitInstanceRecords,
  plannedRecordsOrder,
  reviewedRecordsOrder,
  releaseSurfaces,
  publishRecordsTarget,
  publishRecordsOrder,
  publicationSetup,
  launchpadCommands,
  fixtureForgeUrl,
  assertNoResolvableFixtureRemote,
} from "./lib/target-worktree-fixture.mjs";

test("publication takes the title from the first block under the stored body heading rule", () => {
  assert.equal(
    publicationTitle("\n# :bug: Keep `courses` ###\n\nBody.\n", "PR.md"),
    ":bug: Keep `courses`",
  );
  for (const body of [
    "",
    "#",
    "## Other",
    "Title\n=====",
    "Text\n\n# Late",
    "> # Quoted",
  ])
    assert.throws(
      () => publicationTitle(body, "PR.md"),
      /PR\.md: open the body/u,
    );
});

test("a branch keeps the heading's conventional type and equivalent gitmoji agree", () => {
  const branch = (title) =>
    publicationBranch({ orderPath: "WO-999-scene-courses.md" }, title);
  for (const title of [
    "fix(courses)!: Add courses",
    "fix: Add courses",
    ":lock: Add courses",
    "🔒 Add courses",
    "🚑️ Add courses",
  ])
    assert.equal(branch(title), "fix/scene-courses");
  assert.equal(branch("feat: Add courses"), "feat/scene-courses");
  assert.equal(branch("📦 Add courses"), "build/scene-courses");
  const options = { orderPath: "WO-999-scene-courses.md" };
  const convention = { conventions: { branch: true }, types: ["ship", "docs"] };
  assert.equal(
    publicationBranch(options, "✨ Add courses", convention),
    "ship/scene-courses",
  );
  assert.equal(
    publicationBranch(
      { ...options, branch: "docs/draft" },
      "✨ Add courses",
      convention,
    ),
    "docs/draft",
  );
});

// Execute the kit's own output, including its retry, in the shell that
// received it. All repository operations stay on the two local remotes.
for (const mode of ["derived", "recorded", "clean"]) {
  test(`finished publication command follows the reviewed head and then the records (${mode})`, () =>
    withFixture((f) => {
      const id = "WO-999";
      const relative = "node scripts/worktree.mjs publish " + id;
      const draft = "records/evidence/WO-999/draft-body.md";
      const review = "records/final-reviews/WO-999";
      const cwd = mode === "derived" ? f.orderRoot : f.target;
      const command =
        cwd === f.target
          ? `node ${f.orderRoot}/scripts/worktree.mjs publish ${id}`
          : relative;
      const run = (line) =>
        spawnSync("/bin/sh", ["-c", line], {
          cwd,
          env: f.env,
          encoding: "utf8",
        });
      const ref = (remote, branch) =>
        runGit(
          join(f.base, remote + ".git"),
          ["rev-parse", "--verify", "--quiet", "refs/heads/" + branch],
          { onFailure: () => null },
        );
      const branch =
        mode === "recorded" ? "feat/older-name" : "feat/scene-courses";
      if (mode !== "clean") f.config.repositories.target.records = "instance";
      f.config.contributions = {
        operatorAuthor: "Fixture <fixture@example.invalid>",
      };
      releaseSurfaces(f);
      const file = f.order.replace("fixture", "scene-courses");
      renameSync(join(f.main, f.order), join(f.main, file));
      const forge = publicationSetup(f, { launchpadForge: true });
      f.mapClone();
      f.ok(f.worktree("start", id, file));
      write(f.target, "reviewed.txt", "Reviewed change.\n");
      const gate = () =>
        f.ok(f.call(f.orderRoot, f.orderRoot, "target-gate", [id, "--review"]));
      gate();
      f.ok(f.resume(["implementation-ready", ...actorArgs]));
      f.ok(f.resume(["verify"]));
      f.ok(f.resume(["verification-result", "pass", ...actorArgs]));
      if (mode !== "clean") {
        write(f.orderRoot, draft, "# :sparkles: Add courses\n\nAdd courses.\n");
        const flags =
          mode === "recorded"
            ? [
                "--target-worktree",
                "--draft",
                "--branch",
                branch,
                "--title",
                ":sparkles: Add courses",
                "--body-file",
                draft,
              ]
            : [];
        f.ok(f.worktree("publish", id, ...flags));
        assert.ok(ref("target", branch), branch);
      }
      git(f.target, "add", "-A");
      git(f.target, "commit", "-qm", "feat: add courses");
      gate();
      f.ok(f.resume(["final-review"]));
      const pass = f.ok(
        f.resume(["final-review-result", "pass", ...actorArgs], {}, cwd),
      );
      const line = pass.split("\n").find((s) => s.includes("publish WO-999"));
      assert.equal(line, command);
      const title =
        mode === "clean" ? ":sparkles: Add courses" : ":bug: Keep courses";
      write(
        f.orderRoot,
        review + "/TARGET-PR.md",
        `# ${title}\n\n${mode === "clean" ? "A course" : "A gem"} for every student.\n`,
      );
      write(
        f.orderRoot,
        review + "/PR.md",
        "# :memo: File records\n\nRecord the reviewed courses.\n",
      );
      if (mode === "clean") {
        write(
          f.orderRoot,
          "records/evidence/WO-999/decisions.md",
          "# Decisions\n\nKeep the reviewed courses.\n",
        );
        commitInstanceRecords(f);
        f.ok(f.resume(["target-records", ...actorArgs]));
      }
      const records = commitInstanceRecords(f);
      let published = run(line);
      if (mode !== "clean") {
        assert.notEqual(published.status, 0);
        const retry = published.stderr.trimEnd().split("\n").at(-1);
        assert.equal(retry.slice(0, command.length), command, published.stderr);
        assert.match(
          retry.slice(command.length),
          /^ --confirm-terms sha256:[a-f0-9]{64}$/u,
        );
        published = run(retry);
      }
      f.ok(published);
      assert.equal(ref("target", branch), git(f.target, "rev-parse", "HEAD"));
      assert.equal(ref("launchpad", "wo-999"), null);
      f.ok(run(line));
      assert.equal(ref("launchpad", "wo-999"), records);
      write(f.orderRoot, "unfinished.txt", "A later local edit.\n");
      assert.match(f.ok(run(line)), /Already published wo-999/u);
      const { pulls } = JSON.parse(readFileSync(forge.state, "utf8"));
      assert.deepEqual(
        Object.values(pulls).map((p) => [p.head, p.title, p.draft]),
        [
          [branch, title, false],
          ["wo-999", ":memo: File records", false],
        ],
      );
    }));
}

test("publication setup applies listed-term refusals under a configured control root", () =>
  withFixture(
    (f) => {
      publicationSetup(f);
      assert.deepEqual(
        checkLocalTerms(f.main, [{ name: "body.md", text: "Reviewed text." }]),
        { status: "present", terms: 1, refuse: 1, context: 0, findings: [] },
      );
      assert.throws(
        () =>
          checkLocalTerms(f.main, [
            { name: "body.md", text: "Private Fixture Term" },
          ]),
        (error) => {
          assert.match(error.message, /local-terms list present; refused/u);
          assert.doesNotMatch(error.message, /Private Fixture Term/u);
          return true;
        },
      );
      assert.equal(git(f.main, "status", "--porcelain"), "");
      assert.equal(
        git(
          f.main,
          "ls-files",
          "--",
          `${f.config.roots.control}/local/terms.txt`,
        ),
        "",
      );
    },
    { roots: { docs: "records", control: "records/coordination" } },
  ));

test("a fixture push carries the fixture environment to the local bare repository only, and one without it fails at resolution", () =>
  withFixture((f) => {
    const forge = publicationSetup(f);
    assert.equal(
      git(f.clone, "remote", "get-url", "origin"),
      fixtureForgeUrl(),
    );
    write(f.clone, "probe.txt", "probe\n");
    git(f.clone, "add", "probe.txt");
    git(f.clone, "-c", "maintenance.auto=false", "commit", "-qm", "probe");
    const probe = git(f.clone, "rev-parse", "HEAD");
    const bare = join(f.base, "target.git");
    const forgeLog = () =>
      existsSync(forge.log) ? readFileSync(forge.log, "utf8") : "";
    const before = forgeLog();
    git(f.clone, "push", "-q", "origin", "HEAD:refs/heads/probe");
    assert.equal(runGit(bare, ["rev-parse", "refs/heads/probe"]), probe);
    assert.equal(forgeLog(), before, "the forge adapter saw no call");
    // Without the fixture environment the origin is the reserved host, which
    // no resolver answers: the push fails before any object leaves (WO-247-D009).
    const unreached = spawnGit(
      ["-C", f.clone, "push", "-q", "origin", "HEAD:refs/heads/unreached"],
      {
        encoding: "utf8",
        env: {
          // No proxy may carry the request: the failure must be the resolver's.
          ...Object.fromEntries(
            Object.entries(process.env).filter(
              ([key]) => !/^(?:https?|all|no)_proxy$/iu.test(key),
            ),
          ),
          // An empty home of its own: no developer configuration either.
          ...isolatedGitEnvironment(join(f.base, "unreached")),
          GIT_TERMINAL_PROMPT: "0",
        },
        timeout: 60000,
      },
    );
    assert.notEqual(unreached.status, 0);
    assert.match(unreached.stderr, /Could not resolve host: github\.invalid/u);
    assert.equal(
      runGit(
        bare,
        ["rev-parse", "--verify", "--quiet", "refs/heads/unreached"],
        {
          onFailure: () => "absent",
        },
      ),
      "absent",
    );
    assert.equal(forgeLog(), before);
    // A fixture remote on a resolvable host is refused before any test runs
    // against it.
    git(
      f.clone,
      "remote",
      "set-url",
      "origin",
      "https://github.com/dotln-fixture/target.git",
    );
    assert.throws(
      () => assertNoResolvableFixtureRemote(f),
      /fixture remote https:\/\/github\.com\/dotln-fixture\/target\.git names a resolvable host/u,
    );
    git(f.clone, "remote", "set-url", "origin", fixtureForgeUrl());
    assertNoResolvableFixtureRemote(f);
  }));

test("target records preserve reviewed reports, refuse changed inputs and publish only the bound records commit", () =>
  withFixture((f) => {
    const forge = publicationSetup(f);
    f.mapClone();
    f.start();
    write(f.target, "reviewed.txt", "Reviewed change.\n");
    write(f.target, ".gitignore", "deps/\n");
    git(f.target, "add", "reviewed.txt", ".gitignore");
    git(
      f.target,
      "-c",
      "maintenance.auto=false",
      "commit",
      "-qm",
      "fix: preserve reviewed text",
    );
    const reviewed = git(f.target, "rev-parse", "HEAD");
    const reports = closeOrder(f);
    const decisions = "records/evidence/WO-999/decisions.md";
    // The record links its evidence and its order, as a real one does, so
    // the filed copy has relative links for a reader to follow.
    write(
      f.orderRoot,
      decisions,
      "# Decisions\n\nThe fixture keeps the reviewed behavior at <home>/x, as [the probe](probe.json) and [the order](../../work-orders/WO-999-fixture.md) show.\n",
    );
    write(f.orderRoot, "records/evidence/WO-999/probe.json", "{}\n");
    const segment = docPath(f.orderRoot, "orders", "WO-999.jsonl");
    const before = readFileSync(segment);
    const targetBefore = recordTreeSnapshot(f.target),
      refsBefore = git(f.target, "show-ref"),
      originBefore = git(join(f.base, "target.git"), "show-ref");
    const refuse = (pattern) => {
      const result = f.resume(["target-records", ...actorArgs]);
      assert.notEqual(result.status, 0);
      assert.match(result.stderr, pattern);
      assert.deepEqual(readFileSync(segment), before);
      assert.equal(git(f.target, "rev-parse", "HEAD"), reviewed);
      assert.equal(git(f.target, "status", "--porcelain"), "");
      assert.deepEqual(recordTreeSnapshot(f.target), targetBefore);
      assert.equal(git(f.target, "show-ref"), refsBefore);
      assert.equal(git(join(f.base, "target.git"), "show-ref"), originBefore);
      assert.equal(existsSync(forge.log), false);
      return result;
    };
    const report = readFileSync(reports.verification);
    writeFileSync(reports.verification, "Changed report bytes.\n");
    refuse(/report hash differs/u);
    writeFileSync(reports.verification, report);
    const decisionBytes = readFileSync(join(f.orderRoot, decisions));
    write(
      f.orderRoot,
      decisions,
      decisionBytes.toString("utf8").replace("<home>", "/Users/fixture-user"),
    );
    const privateDecision = refuse(
      /docs\/evidence\/WO-999\/decisions\.md:3: private absolute path/u,
    );
    assert.doesNotMatch(
      privateDecision.stdout + privateDecision.stderr,
      /fixture-user/u,
    );
    assert.match(privateDecision.stderr, /<home>/u);
    write(f.orderRoot, decisions, "# Decisions\n\nPrivate Fixture Term\n");
    refuse(/local-terms.*line/u);
    writeFileSync(join(f.orderRoot, decisions), decisionBytes);
    renameSync(
      join(f.orderRoot, decisions),
      join(f.orderRoot, `${decisions}.saved`),
    );
    symlinkSync(
      `${decisions.split("/").at(-1)}.saved`,
      join(f.orderRoot, decisions),
    );
    refuse(/contained regular file/u);
    rmSync(join(f.orderRoot, decisions));
    renameSync(
      join(f.orderRoot, `${decisions}.saved`),
      join(f.orderRoot, decisions),
    );
    // The filing reads its sources and the files they link at the launchpad's
    // HEAD, which its footer names: an uncommitted report, or an uncommitted
    // file a record links, refuses naming the commit step (WO-259).
    const uncommitted = refuse(
      /at the launchpad's HEAD; commit the instance records first \(the order's records and evidence, as one commit on the order branch\), then rerun .*target-records <actor flags>, and the footer names that commit/u,
    );
    for (const named of [
      /VER-001\.md is not committed/u,
      /FINAL-001\.md is not committed/u,
      /records\/evidence\/WO-999\/decisions\.md is not committed/u,
      /records\/evidence\/WO-999\/probe\.json, which a record links, is not committed/u,
    ])
      assert.match(uncommitted.stderr, named);
    assert.doesNotMatch(uncommitted.stderr, /WO-999-fixture\.md, which/u);
    git(f.orderRoot, "add", "-A");
    git(
      f.orderRoot,
      "-c",
      "maintenance.auto=false",
      "commit",
      "-qm",
      "docs: the instance records",
    );
    const recordsCommit = git(f.orderRoot, "rev-parse", "HEAD");
    f.ok(f.resume(["target-records", ...actorArgs]));
    const event = readFileSync(segment, "utf8")
      .trim()
      .split("\n")
      .map(JSON.parse)
      .filter((row) => row.type === "TargetRecordsCommitted")
      .at(-1);
    assert.equal(event.parent, reviewed);
    assert.equal(event.root, "docs");
    // The order, its decisions and its two reports, and each judgment's
    // record beside its report.
    const phaseRecords = event.records.filter((row) =>
      /\/(?:VER|FINAL)-001\.json$/u.test(row.path),
    );
    assert.deepEqual(
      phaseRecords.map((row) => row.path.split("/").at(-1)).sort(),
      ["FINAL-001.json", "VER-001.json"],
    );
    assert.equal(event.records.length, 6);
    assert.match(
      readFileSync(join(f.target, "docs/evidence/WO-999/decisions.md"), "utf8"),
      /<home>\/x/u,
    );
    assert.equal(
      git(f.target, "rev-list", "--parents", "-n", "1", "HEAD"),
      `${event.commit} ${reviewed}`,
    );
    for (const row of event.records)
      assert.equal(
        createHash("sha256")
          .update(readFileSync(join(f.target, row.path)))
          .digest("hex"),
        row.sha256,
      );
    // Each filed record keeps its bytes and ends with one provenance footer
    // naming the launchpad repository, the commit that holds the record and
    // its path there: the records commit, the launchpad's HEAD at filing
    // (WO-257 criterion 6, WO-259).
    const filedDecisions = readFileSync(
      join(f.target, "docs/evidence/WO-999/decisions.md"),
      "utf8",
    );
    assert.ok(filedDecisions.startsWith(decisionBytes.toString("utf8")));
    assert.equal(git(f.orderRoot, "rev-parse", "HEAD"), recordsCommit);
    assert.match(
      filedDecisions,
      new RegExp(
        `\\n\\nFiled from the launchpad .+ at commit ${recordsCommit}, where this record's path was records/evidence/WO-999/decisions\\.md: its relative links resolve at that commit on the launchpad, whose order branch history the launchpad records publish pushes, and not in this repository\\.\\n$`,
        "u",
      ),
    );
    const footer =
      /\n\nFiled from the launchpad .+ at commit ([0-9a-f]{40,64}), where this record's path was (\S+): its relative links resolve at that commit on the launchpad, whose order branch history the launchpad records publish pushes, and not in this repository\.\n$/u;
    // A phase's record is filed as it is, so its copy hashes to the digest
    // its completion bound; every other record takes the footer.
    const boundDigests = readFileSync(segment, "utf8")
      .trim()
      .split("\n")
      .map(JSON.parse)
      .filter((row) => row.resultHash)
      .map((row) => row.resultHash);
    for (const row of event.records)
      if (phaseRecords.includes(row))
        assert.ok(boundDigests.includes(`sha256:${row.sha256}`), row.path);
      else assert.match(readFileSync(join(f.target, row.path), "utf8"), footer);
    assert.ok(existsSync(join(f.orderRoot, f.order)));
    assert.ok(!existsSync(join(f.orderRoot, decisions)));
    assert.ok(!existsSync(reports.verification));
    assert.ok(!existsSync(reports.finalReview));
    assert.match(
      f.ok(f.resume(["target-records", ...actorArgs])),
      /Already recorded/u,
    );
    write(
      f.orderRoot,
      "reviewed-body.md",
      "## Result\n\nPreserve reviewed text and its validation.\n",
    );
    git(f.orderRoot, "add", "-A");
    git(
      f.orderRoot,
      "-c",
      "maintenance.auto=false",
      "commit",
      "-qm",
      "docs: preserve validation links",
    );
    const launchpadHead = git(f.orderRoot, "rev-parse", "HEAD");
    const publish = (...args) =>
      f.worktree(
        "publish",
        "WO-999",
        "--target-worktree",
        "--branch",
        "fix/preserve-reviewed-text",
        "--title",
        "fix: preserve reviewed text",
        "--body-file",
        "reviewed-body.md",
        ...args,
      );
    const origin = join(f.base, "target.git"),
      originRefs = git(origin, "show-ref");
    const noPublish = (pattern, options = {}) => {
      const result = f.worktree(
        "publish",
        "WO-999",
        "--target-worktree",
        "--branch",
        options.branch ?? "fix/preserve-reviewed-text",
        "--title",
        options.title ?? "fix: preserve reviewed text",
        "--body-file",
        options.body ?? "reviewed-body.md",
      );
      assert.notEqual(result.status, 0, "invalid publication must refuse");
      assert.match(result.stderr, pattern);
      assert.equal(git(origin, "show-ref"), originRefs);
      assert.equal(
        existsSync(forge.log),
        false,
        "local refusal must precede gh",
      );
      return result;
    };
    const save = (path) => readFileSync(join(f.orderRoot, path));
    const committedMutation = (path, bytes, pattern, root = f.orderRoot) => {
      const original = readFileSync(join(root, path));
      write(root, path, bytes);
      git(root, "add", "-A");
      git(
        root,
        "-c",
        "maintenance.auto=false",
        "commit",
        "-qm",
        "test: invalid publication input",
      );
      noPublish(pattern);
      write(root, path, original);
      git(root, "add", "-A");
      git(
        root,
        "-c",
        "maintenance.auto=false",
        "commit",
        "-qm",
        "test: restore publication input",
      );
    };
    for (const [root, path] of [
      [f.target, "reviewed.txt"],
      [f.target, "untracked.txt"],
      [f.orderRoot, "reviewed-body.md"],
      [f.orderRoot, "untracked.txt"],
    ]) {
      const file = join(root, path),
        original = existsSync(file) ? readFileSync(file) : undefined;
      write(root, path, "dirty fixture input\n");
      const refusal = noPublish(/dirty|uncommitted|untracked|changes|clean/u);
      if (root === f.target) {
        assert.ok(refusal.stderr.includes(path));
        assert.match(
          refusal.stderr,
          /do not add a commit after the passing review/u,
        );
      }
      if (original) writeFileSync(file, original);
      else rmSync(file);
    }
    const committedEvents = readFileSync(segment, "utf8")
      .trim()
      .split("\n")
      .map(JSON.parse);
    for (const field of ["targetSubject", "targetGate", "records"]) {
      const invalid = structuredClone(committedEvents).filter((row) =>
        field === "records" ? row.type !== "TargetRecordsCommitted" : true,
      );
      if (field !== "records") {
        // A historical final review may lack optional bindings; records cannot
        // exist without a subject, so remove that dependent event as well.
        delete invalid.findLast((row) => row.type === "FinalReviewCompleted")[
          field
        ];
        if (field === "targetSubject") {
          delete invalid.findLast((row) => row.type === "FinalReviewCompleted")
            .targetGate;
          invalid.splice(
            invalid.findIndex((row) => row.type === "TargetRecordsCommitted"),
            1,
          );
        }
      }
      committedMutation(
        "records/state/orders/WO-999.jsonl",
        invalid.map((row) => JSON.stringify(row)).join("\n") + "\n",
        /targetSubject|targetGate|TargetRecordsCommitted/u,
      );
    }
    const unfinished = committedEvents.filter(
      (row) =>
        !["FinalReviewCompleted", "TargetRecordsCommitted"].includes(row.type),
    );
    committedMutation(
      "records/state/orders/WO-999.jsonl",
      unfinished.map((row) => JSON.stringify(row)).join("\n") + "\n",
      /no committed passing final review/u,
    );
    const unchangedSubject = structuredClone(committedEvents);
    const unchangedReview = unchangedSubject.findLast(
      (row) => row.type === "FinalReviewCompleted",
    );
    unchangedReview.targetSubject.commit = f.baseCommit;
    unchangedReview.targetGate.commit = f.baseCommit;
    unchangedSubject.findLast(
      (row) => row.type === "TargetRecordsCommitted",
    ).parent = f.baseCommit;
    committedMutation(
      "records/state/orders/WO-999.jsonl",
      unchangedSubject.map(JSON.stringify).join("\n") + "\n",
      /reviewed target commit equals the base/u,
    );
    const badMessage = git(
      f.target,
      "commit-tree",
      `${event.commit}^{tree}`,
      "-p",
      reviewed,
      "-m",
      "docs: record evt_123",
    );
    git(f.target, "update-ref", "refs/heads/wo-999", badMessage);
    const badMessageEvents = structuredClone(committedEvents);
    badMessageEvents.findLast(
      (row) => row.type === "TargetRecordsCommitted",
    ).commit = badMessage;
    committedMutation(
      "records/state/orders/WO-999.jsonl",
      badMessageEvents.map(JSON.stringify).join("\n") + "\n",
      /identifier.runtime/u,
    );
    git(f.target, "update-ref", "refs/heads/wo-999", event.commit);
    const bundlePath = join(f.target, ".claude/target-worker-manifest.json"),
      bundleBytes = readFileSync(bundlePath);
    const bundle = JSON.parse(bundleBytes);
    bundle.installed.push({ path: "reviewed.txt" });
    writeFileSync(bundlePath, JSON.stringify(bundle));
    noPublish(/bundle ownership.*manifest/u);
    writeFileSync(bundlePath, bundleBytes);
    rmSync(bundlePath);
    noPublish(/bundle ownership/u);
    writeFileSync(bundlePath, bundleBytes);
    const changedHead = git(
      f.target,
      "commit-tree",
      `${event.commit}^{tree}`,
      "-p",
      event.commit,
      "-m",
      "docs: later target commit",
    );
    git(f.target, "update-ref", "refs/heads/wo-999", changedHead);
    noPublish(/differs from records commit/u);
    git(f.target, "update-ref", "refs/heads/wo-999", event.commit);
    const config = JSON.parse(save("dotln.config.json"));
    for (const override of [
      { deniedEffects: ["repo.push"] },
      { allowedEffects: ["repo.read"] },
      { expiresAt: 1 },
      { requiredEvidence: ["needed"] },
      { revocationConditions: [{ registryId: "unknown", version: 1 }] },
    ]) {
      const invalid = structuredClone(config);
      Object.assign(invalid.repositories.target.authorityProfile, override);
      committedMutation(
        "dotln.config.json",
        JSON.stringify(invalid),
        /repo.push|pr.open|revocation|authority/u,
        f.main,
      );
    }
    for (const grant of [
      null,
      { ...publicationGrant, grantedBy: "host-policy" },
      { ...publicationGrant, repo: "another" },
      { ...publicationGrant, effects: ["repo.push"] },
      { ...publicationGrant, operations: ["repo.push"] },
    ])
      committedMutation(
        "packages/skeleton/loadouts/grants.json",
        JSON.stringify(grant ? [grant] : []),
        /operator grant|cannot admit/u,
        f.main,
      );
    for (const path of [
      "dotln.config.json",
      "packages/skeleton/loadouts/grants.json",
    ]) {
      const original = readFileSync(join(f.main, path));
      const changed = path === "dotln.config.json" ? JSON.parse(original) : [];
      if (changed.repositories)
        changed.repositories.target.authorityProfile.deniedEffects = [
          "repo.push",
        ];
      write(f.main, path, JSON.stringify(changed));
      noPublish(/main's publication authority.*committed/u);
      writeFileSync(join(f.main, path), original);
    }
    // The order branch commits authority main lacks. The session publication
    // reads only main's committed profile and grant registry, so it refuses
    // before any push while the branch holds a valid grant or profile.
    const onBranchOnly = (path, lacking, pattern) => {
      const granted = readFileSync(join(f.orderRoot, path), "utf8");
      for (const bytes of [lacking, granted]) {
        write(f.orderRoot, path, bytes);
        git(f.orderRoot, "add", "-A");
        git(
          f.orderRoot,
          "-c",
          "maintenance.auto=false",
          "commit",
          "-qm",
          "test: order branch authority",
        );
      }
      committedMutation(path, lacking, pattern, f.main);
      assert.equal(readFileSync(join(f.orderRoot, path), "utf8"), granted);
    };
    onBranchOnly(
      "packages/skeleton/loadouts/grants.json",
      "[]",
      /operator grant naming target/u,
    );
    const unpublishable = structuredClone(config);
    unpublishable.repositories.target.authorityProfile.allowedEffects = [
      "repo.read",
    ];
    onBranchOnly(
      "dotln.config.json",
      JSON.stringify(unpublishable),
      /repo\.push/u,
    );
    const unregistered = structuredClone(config);
    delete unregistered.repositories.target;
    onBranchOnly(
      "dotln.config.json",
      JSON.stringify(unregistered),
      /repository target is not registered in main's committed authority/u,
    );
    git(
      f.target,
      "config",
      "--add",
      "remote.origin.pushurl",
      "https://github.invalid/dotln-fixture/target.git",
    );
    git(
      f.target,
      "config",
      "--add",
      "remote.origin.pushurl",
      "https://github.invalid/dotln-fixture/second.git",
    );
    noPublish(/one push URL/u);
    git(f.target, "config", "--unset-all", "remote.origin.pushurl");
    git(
      f.target,
      "config",
      "remote.origin.pushurl",
      "https://example.invalid/owner/repo.git",
    );
    noPublish(/origin differs from the registered target repository/u);
    git(f.target, "config", "--unset-all", "remote.origin.pushurl");
    noPublish(/identifier.runtime/u, { branch: "fix/evt_123" });
    noPublish(/identifier.runtime/u, { title: "fix: preserve evt_123" });
    committedMutation(
      "reviewed-body.md",
      "## Result\n\nReview source-event:123.\n",
      /identifier.runtime/u,
    );
    committedMutation(
      "reviewed-body.md",
      "## Result\n\nGenerated with ChatGPT\n",
      /attribution/u,
    );
    committedMutation(
      "reviewed-body.md",
      "## Result\n\nA paragraph split\nacross physical lines.\n",
      /body|wrap|paragraph/u,
    );
    const terms = join(f.main, "records/state/local/terms.txt"),
      termBytes = readFileSync(terms);
    rmSync(terms);
    noPublish(/local-terms list absent/u);
    writeFileSync(terms, termBytes);
    noPublish(/contained regular file/u, { body: "../missing.md" });
    write(
      f.orderRoot,
      "records/state/local/body.md",
      "## Result\n\nIgnored body.\n",
    );
    noPublish(/committed|tracked|HEAD/u, {
      body: "records/state/local/body.md",
    });
    rmSync(join(f.orderRoot, "records/state/local/body.md"));
    symlinkSync("reviewed-body.md", join(f.orderRoot, "body-link.md"));
    git(f.orderRoot, "add", "body-link.md");
    git(
      f.orderRoot,
      "-c",
      "maintenance.auto=false",
      "commit",
      "-qm",
      "test: symbolic body",
    );
    noPublish(/contained regular file/u, { body: "body-link.md" });
    rmSync(join(f.orderRoot, "body-link.md"));
    git(f.orderRoot, "add", "-A");
    git(
      f.orderRoot,
      "-c",
      "maintenance.auto=false",
      "commit",
      "-qm",
      "test: remove symbolic body",
    );
    const gitWrapper = forge.gitAdapter,
      gitWrapperBytes = readFileSync(gitWrapper, "utf8");
    const wrongRemote = gitWrapperBytes.replace(
      "process.stdout.write(result.stdout); process.exit(result.status ?? 1);",
      "process.stdout.write('https://github.invalid/dotln-fixture/other.git\\n'); process.exit(0);",
    );
    assert.notEqual(wrongRemote, gitWrapperBytes, "remote fault is installed");
    writeFileSync(gitWrapper, wrongRemote);
    const wrongForge = publish();
    assert.notEqual(wrongForge.status, 0);
    assert.match(
      wrongForge.stderr,
      /origin differs from the bound target repository/u,
    );
    assert.equal(git(origin, "show-ref"), originRefs);
    assert.ok(!readFileSync(forge.log, "utf8").includes('"pr","create"'));
    writeFileSync(gitWrapper, gitWrapperBytes);
    rmSync(forge.log);
    const validLaunchpadHead = git(f.orderRoot, "rev-parse", "HEAD");
    const instanceRefs = git(f.main, "show-ref"),
      instanceOriginRefs = git(join(f.base, "launchpad.git"), "show-ref");
    const output = f.ok(publish());
    assert.match(output, /opened pull request #7/u);
    assert.equal(git(f.main, "show-ref"), instanceRefs);
    assert.equal(
      git(join(f.base, "launchpad.git"), "show-ref"),
      instanceOriginRefs,
    );
    assert.equal(
      git(
        join(f.base, "target.git"),
        "rev-parse",
        "refs/heads/fix/preserve-reviewed-text",
      ),
      event.commit,
    );
    const calls = readFileSync(forge.log, "utf8");
    assert.match(f.ok(publish()), /Already published/u);
    assert.equal(readFileSync(forge.log, "utf8"), calls);
    assert.notEqual(validLaunchpadHead, launchpadHead);
    assert.equal(git(f.orderRoot, "rev-parse", "HEAD"), validLaunchpadHead);
    const body = readFileSync(forge.body, "utf8");
    assert.match(body, /## Change/u);
    assert.match(body, /## Target checks/u);
    assert.ok(body.includes(reviewed));
    assert.doesNotMatch(body, /target-gate:|source-event:|argv/u);
    git(f.main, "merge", "-q", "--no-ff", "-m", "Merge records", "wo-999");
    git(f.main, "push", "-q", "origin", "main");
    // With the order branch's history on the launchpad's origin, every
    // relative link of each filed record resolves at the commit its footer
    // names (WO-259 criterion 9).
    const launchpadOrigin = join(f.base, "launchpad.git");
    let resolved = 0;
    const decisionsLinks = [];
    for (const row of event.records) {
      // A phase's record is JSON with no footer and no link of its own.
      if (phaseRecords.includes(row)) continue;
      const filed = readFileSync(join(f.target, row.path), "utf8");
      const [, commit, source] = footer.exec(filed);
      assert.equal(commit, recordsCommit, row.path);
      for (const { href } of markdownLinks(
        filed.slice(0, filed.lastIndexOf("\n\nFiled from the launchpad ")),
      )) {
        const target = decodeURIComponent(href.split("#")[0]);
        if (!target || /^[a-z][a-z0-9+.-]*:/iu.test(target)) continue;
        const path = posix.normalize(posix.join(posix.dirname(source), target));
        if (source === decisions) decisionsLinks.push(path);
        assert.equal(
          spawnGit([
            "--git-dir",
            launchpadOrigin,
            "cat-file",
            "-e",
            `${commit}:${path}`,
          ]).status,
          0,
          `${row.path} links ${path}, absent at ${commit} on the origin`,
        );
        resolved++;
      }
    }
    assert.equal(resolved, 2, "the decisions record's two links resolve");
    // Named here, not by the extractor the filing uses.
    assert.deepEqual(decisionsLinks.sort(), [
      "records/evidence/WO-999/probe.json",
      "records/work-orders/WO-999-fixture.md",
    ]);
    write(
      f.orderRoot,
      "docs/control/local/harness/unrelated.json",
      "Retain this unknown ignored file.\n",
    );
    const unknownCache = f.worktree("finish", "WO-999", "--dry-run");
    assert.notEqual(unknownCache.status, 0);
    assert.match(unknownCache.stderr, /ignored material[\s\S]*unrelated.json/u);
    assert.ok(
      existsSync(
        join(f.orderRoot, "docs/control/local/harness/unrelated.json"),
      ),
    );
    rmSync(join(f.orderRoot, "docs/control/local/harness/unrelated.json"));
    const cloneBase = git(f.clone, "rev-parse", "main");
    const merged = join(f.base, "forge-merge");
    git(
      f.base,
      "-c",
      "maintenance.auto=false",
      "clone",
      "-q",
      join(f.base, "target.git"),
      merged,
    );
    git(merged, "config", "user.name", "Fixture");
    git(merged, "config", "user.email", "fixture@example.invalid");
    git(
      merged,
      "merge",
      "-q",
      "--no-ff",
      "-m",
      "Merge reviewed change",
      "origin/fix/preserve-reviewed-text",
    );
    git(merged, "push", "-q", "origin", "main");
    assert.equal(
      git(f.clone, "rev-parse", "main"),
      cloneBase,
      "only the forge has merged the target",
    );
    const fetchedBase = git(merged, "rev-parse", "HEAD");
    const cloneRefs = git(f.clone, "show-ref"),
      sourceBytes = readFileSync(join(f.clone, "source.txt"));
    const refusedClose = (pattern, refs = cloneRefs, mode = "--publish") => {
      const result = f.close(mode);
      assert.notEqual(result.status, 0);
      assert.match(result.stderr, pattern);
      assert.ok(
        result.stderr.includes(releaseCloseCommand(f.main, "WO-999", mode)),
        result.stderr,
      );
      assert.equal(git(f.clone, "show-ref"), refs);
      assert.ok(existsSync(f.orderRoot));
      assert.ok(
        existsSync(join(f.target, ".claude/target-worker-manifest.json")),
      );
    };
    write(f.clone, "source.txt", "dirty clone base\n");
    refusedClose(/source.txt/u);
    refusedClose(/source.txt/u, cloneRefs, "--dry-run");
    writeFileSync(join(f.clone, "source.txt"), sourceBytes);
    const divergent = git(
      f.clone,
      "commit-tree",
      `${cloneBase}^{tree}`,
      "-p",
      cloneBase,
      "-m",
      "test: divergent clone base",
    );
    git(f.clone, "update-ref", "refs/heads/main", divergent);
    refusedClose(/cannot fast-forward/u, git(f.clone, "show-ref"));
    refusedClose(/cannot fast-forward/u, git(f.clone, "show-ref"), "--dry-run");
    git(f.clone, "update-ref", "refs/heads/main", cloneBase);
    const cloneUrl = git(f.clone, "config", "remote.origin.url");
    git(
      f.clone,
      "config",
      "remote.origin.url",
      join(f.base, "absent-origin.git"),
    );
    refusedClose(/fetch failed/u);
    git(f.clone, "config", "remote.origin.url", cloneUrl);
    assert.match(f.ok(f.close("--dry-run")), /would-remove/u);
    assert.equal(git(f.clone, "rev-parse", "main"), cloneBase);
    write(f.target, "deps/pkg/one.txt", "ignored one\n");
    write(f.target, "deps/pkg/two.txt", "ignored two\n");
    const dryIgnored = f.close("--dry-run");
    assert.notEqual(dryIgnored.status, 0);
    assert.match(dryIgnored.stderr, /ignored material.*deps\//u);
    assert.doesNotMatch(
      dryIgnored.stderr,
      /deps\/pkg\/|target-worker-manifest/u,
    );
    assert.match(dryIgnored.stderr, /close WO-999 --dry-run/u);
    git(f.clone, "switch", "--detach", "-q", "HEAD");
    const ignored = f.close("--publish");
    assert.notEqual(ignored.status, 0);
    assert.match(ignored.stderr, /ignored material.*deps\//u);
    assert.doesNotMatch(ignored.stderr, /deps\/pkg\/|target-worker-manifest/u);
    assert.match(
      ignored.stderr,
      /Declare it disposable in the registration or remove it.*release.mjs.*close WO-999 --publish/u,
    );
    assert.ok(existsSync(f.orderRoot));
    assert.ok(
      existsSync(join(f.target, ".claude/target-worker-manifest.json")),
    );
    rmSync(join(f.target, "deps"), { recursive: true });
    assert.match(f.ok(f.close("--publish")), /no-release/u);
    assert.equal(git(f.clone, "rev-parse", "main"), fetchedBase);
    for (const root of [f.main, f.clone]) {
      assert.equal(git(root, "branch", "--list", "wo-999"), "");
      assert.equal(git(root, "tag", "--list"), "");
    }
    assert.equal(existsSync(f.target), false);
    assert.equal(existsSync(f.orderRoot), false);
    git(f.clone, "switch", "-q", "main");
    for (const row of event.records)
      assert.ok(existsSync(join(f.clone, row.path)));
  }));

// Part N: where a target order's records go is its registration's. The
// fixture's order with a reviewed change, a passing final review and its
// instance records committed, under the registration value given.
// The order's four records, where the records step files them in the
// target and where they are in the instance. Named here, not by the reader
// the lifecycle uses.
const RECORDS_IN_TARGET = [
  "docs/work-orders/WO-999-fixture.md",
  "docs/evidence/WO-999/decisions.md",
  "docs/verifications/WO-999/VER-001.md",
  "docs/final-reviews/WO-999/FINAL-001.md",
];
const RECORDS_IN_INSTANCE = [
  "records/work-orders/WO-999-fixture.md",
  "records/evidence/WO-999/decisions.md",
  "records/verifications/WO-999/VER-001.md",
  "records/final-reviews/WO-999/FINAL-001.md",
];
const offered = (f) =>
  JSON.parse(f.ok(f.resume(["status", "--json"]))).legalNextActions;

test("WO-276 criterion N2: with the repository registered instance, an order past its final review is offered no records step, the step is refused naming the setting, and the target is published at the reviewed commit with none of the order's records in its tree", () =>
  withFixture((f) => {
    const { reviewed, passed, planFirst } = reviewedRecordsOrder(f, "instance");
    assert.equal(
      planFirst,
      join(f.orderRoot, "records/evidence/WO-999/plan-first"),
    );
    assert.match(
      passed,
      /repositories\.target\.records keeps them in this instance, so no records step is owed and the target is published at the reviewed commit\./u,
    );
    assert.doesNotMatch(passed, /target-records/u);
    assert.ok(!offered(f).includes("target-records"), offered(f).join(", "));
    const step = f.resume(["target-records", ...actorArgs]);
    assert.notEqual(step.status, 0);
    assert.match(
      step.stderr,
      /target-records refused: repositories\.target\.records is "instance", so WO-999's records stay in this instance/u,
    );
    assert.equal(git(f.target, "rev-parse", "HEAD"), reviewed);
    // The value is main's, where both publishes read it. A registration
    // that changes there to target before any record is filed offers the
    // step again; the order worktree's own copy of the file, which may lag
    // main or run ahead of it, changes nothing.
    const registered = readFileSync(join(f.main, "dotln.config.json"), "utf8");
    const asTarget = registered.replace(
      '"records":"instance"',
      '"records":"target"',
    );
    assert.notEqual(asTarget, registered);
    write(f.main, "dotln.config.json", asTarget);
    assert.ok(offered(f).includes("target-records"));
    write(f.main, "dotln.config.json", registered);
    assert.ok(!offered(f).includes("target-records"));
    write(f.orderRoot, "dotln.config.json", asTarget);
    assert.ok(!offered(f).includes("target-records"));
    write(f.orderRoot, "dotln.config.json", registered);
    // A commit after the reviewed one is refused, with both ways out.
    write(f.target, "after-review.txt", "Not reviewed.\n");
    git(f.target, "add", "-A");
    git(
      f.target,
      "-c",
      "maintenance.auto=false",
      "commit",
      "-qm",
      "fix: after the review",
    );
    const moved = publishRecordsTarget(f);
    assert.notEqual(moved.status, 0);
    assert.match(
      moved.stderr,
      /differs from the reviewed commit [0-9a-f]+; repositories\.target\.records keeps this order's records in the instance, so nothing follows the reviewed commit\. Review the changed target before publication; if the commit after it is a records commit made while the key was "target", set the key back and rerun the records step, or return the target branch to the reviewed commit/u,
    );
    git(f.target, "reset", "-q", "--hard", reviewed);
    const target = publishRecordsTarget(f);
    assert.equal(target.status, 0, target.stderr || target.stdout);
    const origin = join(f.base, "target.git");
    assert.equal(
      git(origin, "rev-parse", "refs/heads/fix/preserve-reviewed-text"),
      reviewed,
    );
    const published = git(
      origin,
      "ls-tree",
      "-r",
      "--name-only",
      "refs/heads/fix/preserve-reviewed-text",
    ).split("\n");
    assert.ok(published.includes("reviewed.txt"));
    assert.deepEqual(
      published.filter((file) => /WO-999/u.test(file)),
      [],
    );
    for (const record of RECORDS_IN_TARGET)
      assert.ok(!published.includes(record), record);
    // The order's own publish proceeds with no records binding, says where
    // the records are, and its branch on the instance's origin holds the
    // order's text, its decisions and its two reports.
    const order = publishRecordsOrder(f);
    assert.equal(order.status, 0, `${order.stdout}\n${order.stderr}`);
    assert.ok(
      order.stdout.includes(
        'WO-999: target order records no release; its records are in this instance (repositories.target.records is "instance") and this pull request publishes them.',
      ),
      order.stdout,
    );
    const instance = git(
      join(f.base, "launchpad.git"),
      "ls-tree",
      "-r",
      "--name-only",
      "refs/heads/wo-999",
    ).split("\n");
    for (const record of RECORDS_IN_INSTANCE)
      assert.ok(instance.includes(record), record);
  }));

// The fixture keeps its documents under records/, and the gate's code
// identity sets documents aside by the name docs/ or by Git's
// documentation mark. Every other case of this file runs with the root
// marked; this one leaves the mark out, as an instance does that moves a
// root and marks nothing, and holds what it meets.
test("WO-276 Part N (the twenty-seventh critic): where the instance's document root is moved and carries no documentation mark, an order's records commits count as a change of code, and the order's own publish is refused for want of a test row at the new identity with nothing pushed", () =>
  withFixture((f) => {
    reviewedRecordsOrder(f, "instance", { documentationMark: false });
    const target = publishRecordsTarget(f);
    assert.equal(target.status, 0, `${target.stdout}\n${target.stderr}`);
    const refused = publishRecordsOrder(f);
    assert.notEqual(refused.status, 0);
    assert.match(
      refused.stderr,
      /WO-999 has no recorded passing reviewer npm test row/u,
    );
    assert.equal(
      spawnGit([
        "--git-dir",
        join(f.base, "launchpad.git"),
        "rev-parse",
        "--verify",
        "--quiet",
        "refs/heads/wo-999",
      ]).status,
      1,
      "nothing was pushed",
    );
  }));

test("WO-276 Part N (the attack pass): with records kept in the instance, a reviewed target change that adds one of the order's record paths is refused by name, and a record path the target's base already held is left alone", () => {
  // The base already holds a file at one of the order's record paths, as a
  // target does that received this order's records in an earlier cycle or
  // another instance's under the same number: the change does not touch it,
  // and the publish proceeds.
  withFixture(
    (f) => {
      const { reviewed } = reviewedRecordsOrder(f, "instance");
      const published = publishRecordsTarget(f);
      assert.equal(published.status, 0, published.stderr);
      assert.equal(
        git(
          join(f.base, "target.git"),
          "rev-parse",
          "refs/heads/fix/preserve-reviewed-text",
        ),
        reviewed,
      );
    },
    {
      baseFiles: {
        "docs/evidence/WO-999/decisions.md":
          "# Decisions\n\nAn earlier cycle's.\n",
      },
    },
  );
  withFixture((f) => {
    reviewedRecordsOrder(f, "instance", {
      reviewedFiles: {
        "reviewed.txt": "Reviewed change.\n",
        "docs/evidence/WO-999/decisions.md": "# Decisions\n\nCopied here.\n",
      },
    });
    const refused = publishRecordsTarget(f);
    assert.notEqual(refused.status, 0);
    assert.match(
      refused.stderr,
      /the reviewed target change holds this order's records \(docs\/evidence\/WO-999\/decisions\.md\), and repositories\.target\.records keeps them in the instance; remove them from the target change and review it again, or set the key to "target" and run the records step/u,
    );
    assert.equal(
      spawnGit([
        "--git-dir",
        join(f.base, "target.git"),
        "rev-parse",
        "--verify",
        "--quiet",
        "refs/heads/fix/preserve-reviewed-text",
      ]).status,
      1,
      "nothing was pushed",
    );
  });
});

test("WO-276 criterion N2: with records kept in the instance, a reviewed change that deletes a record path the target's base held is published, since its tree holds no record there, and a change that deletes one such path and edits another is refused naming the edited path alone", () => {
  const earlier = {
    "docs/evidence/WO-999/decisions.md": "# Decisions\n\nAn earlier cycle's.\n",
    "docs/verifications/WO-999/VER-001.md":
      "# Verification\n\nAn earlier cycle's.\n",
  };
  const heldAt = (f, commit) =>
    git(f.target, "ls-tree", "-r", "--name-only", commit)
      .split("\n")
      .filter((path) => RECORDS_IN_TARGET.includes(path));
  // The reviewed change removes both of the earlier cycle's records beside
  // an ordinary product file: nothing of the order's is filed in the target.
  withFixture(
    (f) => {
      const { reviewed } = reviewedRecordsOrder(f, "instance", {
        removedFiles: Object.keys(earlier),
      });
      assert.deepEqual(heldAt(f, `${reviewed}^`), Object.keys(earlier));
      assert.deepEqual(heldAt(f, reviewed), []);
      const published = publishRecordsTarget(f);
      assert.equal(published.status, 0, published.stderr);
      assert.equal(
        git(
          join(f.base, "target.git"),
          "rev-parse",
          "refs/heads/fix/preserve-reviewed-text",
        ),
        reviewed,
      );
    },
    { baseFiles: earlier },
  );
  // One removed and one edited: the edited record is in the reviewed tree
  // and is refused by name; the removed one is not named.
  withFixture(
    (f) => {
      reviewedRecordsOrder(f, "instance", {
        reviewedFiles: {
          "reviewed.txt": "Reviewed change.\n",
          "docs/verifications/WO-999/VER-001.md":
            "# Verification\n\nRewritten here.\n",
        },
        removedFiles: ["docs/evidence/WO-999/decisions.md"],
      });
      const refused = publishRecordsTarget(f);
      assert.notEqual(refused.status, 0);
      assert.match(
        refused.stderr,
        /the reviewed target change holds this order's records \(docs\/verifications\/WO-999\/VER-001\.md\), and repositories\.target\.records keeps them in the instance/u,
      );
      assert.equal(
        spawnGit([
          "--git-dir",
          join(f.base, "target.git"),
          "rev-parse",
          "--verify",
          "--quiet",
          "refs/heads/fix/preserve-reviewed-text",
        ]).status,
        1,
        "nothing was pushed",
      );
    },
    { baseFiles: earlier },
  );
});

test("WO-276 Part N (the twenty-sixth critic): with plan-first elected, a plan approved under one registration value stands when main's value then changes; its documents stay where the order's own checkout put them; the records step and both publishes follow main; and documents kept in the target are refused by the target publish with the change or without it", () => {
  const publishedHead = (f) =>
    git(
      join(f.base, "target.git"),
      "rev-parse",
      "refs/heads/fix/preserve-reviewed-text",
    );
  const inTarget = (f) => join(f.target, "docs/evidence/WO-999/plan-first");
  const inInstance = (f) =>
    join(f.orderRoot, "records/evidence/WO-999/plan-first");
  // Kept in the instance throughout: nothing of the plan is in the reviewed
  // change, and both publishes proceed at the reviewed commit.
  withFixture((f) => {
    const order = plannedRecordsOrder(f, {
      before: "instance",
      after: "instance",
    });
    assert.equal(order.directory, inInstance(f));
    assert.ok(order.approvalStood);
    assert.deepEqual(
      git(f.target, "ls-tree", "-r", "--name-only", order.reviewed).split("\n"),
      ["reviewed.txt", "source.txt"],
    );
    const target = publishRecordsTarget(f);
    assert.equal(target.status, 0, target.stderr);
    assert.equal(publishedHead(f), order.reviewed);
    const records = publishRecordsOrder(f);
    assert.equal(records.status, 0, `${records.stdout}\n${records.stderr}`);
  });
  // Approved under instance, main then target: the documents stay in the
  // instance, the approval stands, the step is offered and both publishes
  // proceed at the records commit.
  withFixture((f) => {
    const order = plannedRecordsOrder(f, {
      before: "instance",
      after: "target",
    });
    assert.equal(order.directory, inInstance(f));
    assert.ok(order.approvalStood);
    assert.match(order.passed, /target-records <actor flags>/u);
    assert.ok(offered(f).includes("target-records"));
    f.ok(f.resume(["target-records", ...actorArgs]));
    commitInstanceRecords(f, "docs: the moved records' removal");
    const filed = git(f.target, "rev-parse", "HEAD");
    const target = publishRecordsTarget(f);
    assert.equal(target.status, 0, target.stderr);
    assert.equal(publishedHead(f), filed);
    const records = publishRecordsOrder(f);
    assert.equal(records.status, 0, `${records.stdout}\n${records.stderr}`);
  });
  // Documents kept in the target, as a plan made under target keeps them:
  // they are committed with the reviewed change, and the target publish
  // refuses their paths by the identifier rule, with main's value changed
  // to instance after the approval and with it unchanged alike. The
  // approval stands in both, and the order's own publish proceeds.
  for (const after of ["instance", undefined])
    withFixture((f) => {
      const order = plannedRecordsOrder(f, { before: undefined, after });
      assert.equal(order.directory, inTarget(f));
      assert.ok(order.approvalStood, String(after));
      assert.equal(offered(f).includes("target-records"), after === undefined);
      if (after === undefined) {
        f.ok(f.resume(["target-records", ...actorArgs]));
        commitInstanceRecords(f, "docs: the moved records' removal");
      }
      const target = publishRecordsTarget(f);
      assert.notEqual(target.status, 0, String(after));
      assert.match(
        target.stderr,
        /outward lint: pr-body refused: identifier\.launchpad: WO-999 \(line \d+, Change table, path docs\/evidence\/WO-999\/plan-first\/conversation\.md\)/u,
        String(after),
      );
      const records = publishRecordsOrder(f);
      assert.equal(records.status, 0, `${records.stdout}\n${records.stderr}`);
    });
});

test("WO-276 criteria N3 and N4: with the repository registered target the order is offered the records step, both publishes refuse without it and proceed with it at the records commit; and records already filed are published from the target after the registration changes to instance, the order's publish saying so", () => {
  // The order with its records filed into the target: the records commit.
  const filed = (f) => {
    f.ok(f.resume(["target-records", ...actorArgs]));
    commitInstanceRecords(f, "docs: the moved records' removal");
    return git(f.target, "rev-parse", "HEAD");
  };
  const publishedHead = (f) =>
    git(
      join(f.base, "target.git"),
      "rev-parse",
      "refs/heads/fix/preserve-reviewed-text",
    );
  withFixture((f) => {
    const { reviewed, passed, planFirst } = reviewedRecordsOrder(f, "target");
    assert.equal(planFirst, join(f.target, "docs/evidence/WO-999/plan-first"));
    assert.match(passed, /target-records <actor flags>/u);
    assert.ok(offered(f).includes("target-records"), offered(f).join(", "));
    // An order branch whose own copy of the registration says instance,
    // against main's target, is still offered the step both publishes
    // require: there is no state in which neither value publishes.
    const ownCopy = readFileSync(
      join(f.orderRoot, "dotln.config.json"),
      "utf8",
    );
    write(
      f.orderRoot,
      "dotln.config.json",
      ownCopy.replace('"records":"target"', '"records":"instance"'),
    );
    assert.ok(offered(f).includes("target-records"));
    write(f.orderRoot, "dotln.config.json", ownCopy);
    // The records action reads main's registration or refuses: with a main
    // configuration that does not load, nothing is filed into the target.
    const mainCopy = readFileSync(join(f.main, "dotln.config.json"), "utf8");
    write(f.main, "dotln.config.json", "{ not a configuration");
    const unread = f.resume(["target-records", ...actorArgs]);
    write(f.main, "dotln.config.json", mainCopy);
    assert.notEqual(unread.status, 0);
    assert.match(
      unread.stderr,
      /target-records refused: where WO-999's records go could not be read from main's registration \(.+\); nothing was filed/u,
    );
    assert.equal(git(f.target, "rev-parse", "HEAD"), reviewed);
    const target = publishRecordsTarget(f);
    assert.notEqual(target.status, 0);
    assert.match(
      target.stderr,
      /WO-999 has no committed TargetRecordsCommitted/u,
    );
    const order = publishRecordsOrder(f);
    assert.notEqual(order.status, 0);
    assert.match(
      order.stderr,
      /WO-999: committed control has no TargetRecordsCommitted/u,
    );
    const records = filed(f);
    assert.notEqual(records, reviewed);
    assert.ok(!offered(f).includes("target-records"));
    const withRecords = publishRecordsTarget(f);
    assert.equal(withRecords.status, 0, withRecords.stderr);
    assert.equal(publishedHead(f), records);
    const published = git(
      join(f.base, "target.git"),
      "ls-tree",
      "-r",
      "--name-only",
      records,
    ).split("\n");
    for (const record of RECORDS_IN_TARGET)
      assert.ok(published.includes(record), record);
    const orderWithRecords = publishRecordsOrder(f);
    assert.equal(
      orderWithRecords.status,
      0,
      `${orderWithRecords.stdout}\n${orderWithRecords.stderr}`,
    );
    assert.ok(
      orderWithRecords.stdout.includes(
        `WO-999: target order records no release; records live in target at ${records}.\n`,
      ),
      orderWithRecords.stdout,
    );
  });
  // Criterion N4: filed under the default, then the registration changes.
  withFixture((f) => {
    reviewedRecordsOrder(f);
    const records = filed(f);
    f.config.repositories.target.records = "instance";
    write(f.main, "dotln.config.json", JSON.stringify(f.config));
    git(f.main, "add", "-A");
    git(
      f.main,
      "-c",
      "maintenance.auto=false",
      "commit",
      "-qm",
      "test: keep this repository's records in the instance",
    );
    git(f.main, "push", "-q", "origin", "main");
    const target = publishRecordsTarget(f);
    assert.equal(target.status, 0, target.stderr);
    assert.equal(publishedHead(f), records);
    const order = publishRecordsOrder(f);
    assert.equal(order.status, 0, `${order.stdout}\n${order.stderr}`);
    assert.ok(
      order.stdout.includes(
        `WO-999: target order records no release; records live in target at ${records}. repositories.target.records is now "instance": this order's records were already filed into the target at that commit and are published from there.\n`,
      ),
      order.stdout,
    );
  });
});

test("target records refuse missing review, dirty targets and destination collisions without losing inputs", () =>
  withFixture((f) => {
    publicationSetup(f);
    f.mapClone();
    f.start();
    const early = f.resume(["target-records", ...actorArgs]);
    assert.notEqual(early.status, 0);
    assert.match(early.stderr, /closed|phase/u);
    write(
      f.target,
      "docs/evidence/WO-999/decisions.md",
      "Existing target history.\n",
    );
    git(f.target, "add", "docs");
    git(
      f.target,
      "-c",
      "maintenance.auto=false",
      "commit",
      "-qm",
      "docs: existing target history",
    );
    const reports = closeOrder(f);
    write(
      f.orderRoot,
      "records/evidence/WO-999/decisions.md",
      "# Decisions\n\nNew order history.\n",
    );
    const segment = docPath(f.orderRoot, "orders", "WO-999.jsonl"),
      original = readFileSync(segment),
      head = git(f.target, "rev-parse", "HEAD");
    const refuse = (pattern) => {
      const before = git(f.target, "status", "--porcelain");
      const result = f.resume(["target-records", ...actorArgs]);
      assert.notEqual(result.status, 0);
      assert.match(result.stderr, pattern);
      assert.deepEqual(readFileSync(segment), original);
      assert.equal(git(f.target, "rev-parse", "HEAD"), head);
      assert.equal(git(f.target, "status", "--porcelain"), before);
      assert.ok(existsSync(reports.verification));
      assert.ok(existsSync(reports.finalReview));
    };
    refuse(/destination already holds different bytes/u);
    const source = readFileSync(join(f.target, "source.txt"));
    write(f.target, "source.txt", "dirty\n");
    refuse(/tracked changes/u);
    writeFileSync(join(f.target, "source.txt"), source);
    write(f.target, "untracked.txt", "new input\n");
    refuse(/untracked/u);
    rmSync(join(f.target, "untracked.txt"));
  }));

test("target records screen a hash-bound verification before writing and admit its placeholder", () => {
  for (const [location, refused] of [
    ["/private/var/folders/fixture-user/T/x", true],
    ["<tmp>/x", false],
  ])
    withFixture((f) => {
      const forge = publicationSetup(f);
      f.mapClone();
      f.start();
      const reports = closeOrder(f, {}, `\nInspected ${location}.\n`);
      write(
        f.orderRoot,
        "records/evidence/WO-999/decisions.md",
        "# Decisions\n\nPreserve the reviewed fixture behavior.\n",
      );
      const segment = docPath(f.orderRoot, "orders", "WO-999.jsonl");
      const before = readFileSync(segment),
        files = recordTreeSnapshot(f.target),
        refs = git(f.target, "show-ref"),
        origin = git(join(f.base, "target.git"), "show-ref"),
        verification = readFileSync(reports.verification);
      commitInstanceRecords(f);
      const result = f.resume(["target-records", ...actorArgs]);
      if (refused) {
        assert.notEqual(result.status, 0);
        assert.match(
          result.stderr,
          /docs\/verifications\/WO-999\/VER-001\.md:\d+: private absolute path/u,
        );
        assert.doesNotMatch(result.stdout + result.stderr, /fixture-user/u);
        assert.match(result.stderr, /<tmp>/u);
        assert.deepEqual(readFileSync(segment), before);
        assert.deepEqual(recordTreeSnapshot(f.target), files);
        assert.equal(git(f.target, "show-ref"), refs);
        assert.deepEqual(readFileSync(reports.verification), verification);
      } else {
        f.ok(result);
        // The filed report is the verification's bytes with the provenance
        // footer after them (WO-257 criterion 6).
        const filed = readFileSync(
          join(f.target, "docs/verifications/WO-999/VER-001.md"),
        );
        assert.ok(filed.subarray(0, verification.length).equals(verification));
        assert.match(
          filed.subarray(verification.length).toString("utf8"),
          /^\n\nFiled from the launchpad .+ at commit [0-9a-f]{40}, where this record's path was \S+: its relative links resolve at that commit on the launchpad, whose order branch history the launchpad records publish pushes, and not in this repository\.\n$/u,
        );
      }
      assert.equal(git(join(f.base, "target.git"), "show-ref"), origin);
      assert.equal(existsSync(forge.log), false);
    });
});

test("a filing reads each link at its literal path: a moved document's old path and an edited linked file refuse until the records commit holds them (WO-259)", () =>
  withFixture((f) => {
    publicationSetup(f);
    f.mapClone();
    f.start();
    write(f.target, "reviewed.txt", "Reviewed change.\n");
    git(f.target, "add", "reviewed.txt");
    git(
      f.target,
      "-c",
      "maintenance.auto=false",
      "commit",
      "-qm",
      "fix: reviewed change",
    );
    closeOrder(f);
    // A document the launchpad moved: its own document check follows the
    // move map, but a reader at the footer's commit follows the literal path.
    write(f.orderRoot, "records/planning/passes/old-notes.md", "# Notes\n");
    write(
      f.orderRoot,
      `${f.config.roots.control}/document-moves.json`,
      JSON.stringify({
        schemaVersion: 1,
        purpose: "Fixture moves.",
        moves: [
          {
            from: "records/planning/old-notes.md",
            to: "records/planning/passes/old-notes.md",
            workOrder: "WO-999",
          },
        ],
      }),
    );
    const decisions = "records/evidence/WO-999/decisions.md";
    // A link written as raw HTML is followed the same way, its character
    // references decoded as a browser decodes them.
    write(
      f.orderRoot,
      decisions,
      '# Decisions\n\nAs [the notes](../../planning/old-notes.md), [the probe](probe.json) and <a href="&#109;issing.json">the log</a> show.\n',
    );
    write(f.orderRoot, "records/evidence/WO-999/probe.json", "{}\n");
    commitInstanceRecords(f);
    const moved = f.resume(["target-records", ...actorArgs]);
    assert.notEqual(moved.status, 0);
    assert.match(
      moved.stderr,
      /records\/evidence\/WO-999\/missing\.json, which a record links, is not committed; records\/planning\/old-notes\.md, which a record links, is not committed at the launchpad's HEAD/u,
    );
    // Linked where it lives, the record's links resolve; an edited linked
    // file still refuses until the records commit holds its bytes.
    // An attribute that only names a file (data-src) and an HTML comment are
    // no links; an encoded link to a committed file resolves, its numeric
    // and named references (&period;) decoded as a browser decodes them.
    write(
      f.orderRoot,
      decisions,
      '# Decisions\n\nAs [the notes](../../planning/passes/old-notes.md) and <a href="pro&#98;e&period;json">the probe</a> show.\n\n<div data-src="not-a-link.json"></div>\n\n<!-- href="not-a-link.json" -->\n',
    );
    commitInstanceRecords(f);
    write(
      f.orderRoot,
      "records/evidence/WO-999/probe.json",
      '{"edited":true}\n',
    );
    const edited = f.resume(["target-records", ...actorArgs]);
    assert.notEqual(edited.status, 0);
    assert.match(
      edited.stderr,
      /records\/evidence\/WO-999\/probe\.json, which a record links, is not committed at the launchpad's HEAD/u,
    );
    const head = commitInstanceRecords(f);
    f.ok(f.resume(["target-records", ...actorArgs]));
    assert.match(
      readFileSync(join(f.target, "docs/evidence/WO-999/decisions.md"), "utf8"),
      new RegExp(
        `at commit ${head}, where this record's path was ${decisions}:`,
        "u",
      ),
    );
  }));

test("WO-257 the provenance footer's display name is screened like the record bytes it joins, and an unset name is an advisory", () =>
  withFixture((f) => {
    f.config.release = { displayName: "Fixture private name" };
    publicationSetup(f);
    f.mapClone();
    f.start();
    closeOrder(f, {}, "\nInspected <tmp>/x.\n");
    write(
      f.orderRoot,
      "records/evidence/WO-999/decisions.md",
      "# Decisions\n\nPreserve the reviewed fixture behavior.\n",
    );
    const termsFile = docPath(f.main, "control", "local/terms.txt");
    const originalTerms = readFileSync(termsFile, "utf8");
    writeFileSync(
      termsFile,
      `${originalTerms}\nrefuse: fixture private name\n`,
    );
    commitInstanceRecords(f);
    const refused = f.resume(["target-records", ...actorArgs]);
    assert.notEqual(refused.status, 0);
    assert.match(
      refused.stderr,
      /release\.displayName \(the provenance footer\)/u,
    );
    assert.doesNotMatch(refused.stderr, /Fixture private name/u);
    writeFileSync(termsFile, originalTerms);
    const filed = f.ok(f.resume(["target-records", ...actorArgs]));
    assert.doesNotMatch(filed, /release\.displayName is unset/u);
    assert.match(
      readFileSync(join(f.target, "docs/evidence/WO-999/decisions.md"), "utf8"),
      /Filed from the launchpad Fixture private name at commit /u,
    );
  }));

test("target records resume interrupted commits and removals with literal document roots", async () => {
  const {
    commitTargetRecords,
    provenanceFooterText,
    targetRecordDestination,
    targetRecordSources,
  } = await import("./lib/target-records.mjs");
  const { eventsForOrder, readControl } =
    await import("./lib/control-store.mjs");
  withFixture((f) => {
    f.config.repositories.target.documentationRoot = ":(literal)manual";
    publicationSetup(f);
    f.mapClone();
    f.start();
    write(f.target, "reviewed.txt", "Reviewed change.\n");
    git(f.target, "add", "reviewed.txt");
    git(
      f.target,
      "-c",
      "maintenance.auto=false",
      "commit",
      "-qm",
      "fix: reviewed change",
    );
    const reports = closeOrder(f);
    write(
      f.orderRoot,
      "records/evidence/WO-999/decisions.md",
      "# Decisions\n\nKeep reviewed behavior.\n",
    );
    const control = readControl(f.orderRoot),
      state = control.orders.get("WO-999").state;
    const verificationBytes = readFileSync(reports.verification);
    const signer = join(f.base, "fixture-signer"),
      signAttempt = join(f.base, "signing-requested");
    writeFileSync(
      signer,
      `#!/bin/sh\nprintf attempted > '${signAttempt}'\nexit 1\n`,
    );
    chmodSync(signer, 0o755);
    git(f.target, "config", "gpg.format", "openpgp");
    git(f.target, "config", "gpg.program", signer);
    git(f.target, "config", "commit.gpgsign", "true");
    commitInstanceRecords(f);
    assert.throws(
      () => commitTargetRecords(f.orderRoot, state, control),
      /sign|gpg/u,
    );
    assert.ok(
      existsSync(signAttempt),
      "records commit honors the host signing policy",
    );
    assert.equal(
      git(f.target, "rev-parse", "HEAD"),
      state.targetSubject.commit,
    );
    assert.ok(existsSync(reports.verification));
    git(f.target, "config", "commit.gpgsign", "false");
    // An operation interrupted before the footer named its commit kept the
    // earlier footer: model it from this one (the saved hashes and the
    // target's uncommitted copies), and it resumes with that footer (WO-259).
    const receipt = docPath(
      f.orderRoot,
      "control",
      "local/target-operations/records/WO-999.json",
    );
    const operation = JSON.parse(readFileSync(receipt, "utf8"));
    assert.equal(operation.binding.footer, 2);
    delete operation.binding.footer;
    const sources = targetRecordSources(
      f.orderRoot,
      state,
      eventsForOrder(control, "WO-999"),
    );
    for (const record of operation.binding.records) {
      const { source, kind } = sources.find((row) => row.path === record.path);
      // A phase's record is filed as it is; a document takes the footer.
      const bytes = readFileSync(join(f.orderRoot, source));
      const filed = kind.endsWith("-result")
        ? bytes
        : Buffer.concat([
            bytes,
            Buffer.from(
              provenanceFooterText(
                "DotLn",
                operation.binding.launchpadCommit,
                source,
                1,
              ),
              "utf8",
            ),
          ]);
      writeFileSync(targetRecordDestination(f.target, record.path), filed);
      record.sha256 = createHash("sha256").update(filed).digest("hex");
    }
    writeFileSync(receipt, `${JSON.stringify(operation, null, 2)}\n`);
    // Stop at the real commit/event boundary, then use the public command.
    const result = commitTargetRecords(f.orderRoot, state, control);
    assert.match(
      readFileSync(
        targetRecordDestination(f.target, result.payload.records[0].path),
        "utf8",
      ),
      /\n\nFiled from the launchpad DotLn \(its tree at commit [0-9a-f]{40}\); this record's launchpad path was \S+, and its relative links resolve against that path there, not in this repository\.\n$/u,
    );
    const receiptBytes = readFileSync(receipt);
    const offered = () =>
      JSON.parse(
        f.ok(f.resume(["status", "--json"])),
      ).legalNextActions.includes("target-records");
    assert.equal(
      readControl(f.orderRoot).orders.get("WO-999").state.targetRecords,
      undefined,
    );
    assert.ok(existsSync(reports.verification));
    assert.equal(
      git(f.target, "ls-tree", "HEAD", "--", result.payload.records[0].path),
      "",
    );
    assert.notEqual(
      git(
        f.target,
        "ls-tree",
        "HEAD",
        "--",
        `:(literal)${result.payload.records[0].path}`,
      ),
      "",
    );
    // A retry reads each -z entry whole: a staged rename in the target is
    // named by both of its paths, and nothing records.
    git(f.target, "mv", "reviewed.txt", "renamed-reviewed.txt");
    const renamed = f.resume(["target-records", ...actorArgs]);
    assert.notEqual(renamed.status, 0);
    assert.match(
      renamed.stderr,
      /pending operation has changed or unrelated input: reviewed\.txt -> renamed-reviewed\.txt$/mu,
    );
    git(f.target, "mv", "renamed-reviewed.txt", "reviewed.txt");
    assert.equal(
      readControl(f.orderRoot).orders.get("WO-999").state.targetRecords,
      undefined,
    );
    f.ok(f.resume(["target-records", ...actorArgs]));
    assert.equal(git(f.target, "rev-parse", "HEAD"), result.payload.commit);
    assert.equal(existsSync(reports.verification), false);
    assert.equal(offered(), false);
    // Model interruption after the event and the removals but before the
    // receipt is forgotten: status keeps offering the rerun that finishes it.
    writeFileSync(receipt, receiptBytes);
    assert.equal(offered(), true);
    // The committed projection stays a fold of the segments: the receipt
    // shows only on one status line after it, and no drift is reported.
    const projection = readFileSync(
      docPath(f.orderRoot, "control", "current.md"),
      "utf8",
    );
    assert.match(
      projection,
      /Legal next actions: release-close, next, activate/u,
    );
    const human = f.resume(["status"]);
    assert.equal(human.status, 0, human.stderr);
    assert.doesNotMatch(human.stderr, /disagrees/u);
    assert.ok(human.stdout.startsWith(projection));
    assert.match(
      human.stdout.slice(projection.length),
      /^\nLocal recovery \(WO-999\): target-records can rerun; a records receipt or moved source remains\.\n/u,
    );
    assert.match(
      f.ok(f.resume(["target-records", ...actorArgs])),
      /Already recorded/u,
    );
    assert.equal(existsSync(receipt), false);
    assert.equal(offered(), false);
    assert.doesNotMatch(f.ok(f.resume(["status"])), /Local recovery/u);
    // Model interruption after the event and before every source is removed.
    writeFileSync(reports.verification, "Changed source must survive.\n");
    assert.equal(offered(), true);
    const changedSource = f.resume(["target-records", ...actorArgs]);
    assert.notEqual(changedSource.status, 0);
    // The source is named relative to the launchpad, and the rerun in the
    // launchpad form the briefings print.
    assert.match(
      changedSource.stderr,
      /target records refused: records\/verifications\/WO-999\/VER-001\.md: moved source differs from its recorded bytes; source retained\./u,
    );
    const [rerun] = launchpadCommands(f, changedSource.stderr);
    assert.equal(rerun.command, "scripts/resume.mjs target-records");
    assert.equal(offered(), true);
    assert.equal(
      readFileSync(reports.verification, "utf8"),
      "Changed source must survive.\n",
    );
    writeFileSync(reports.verification, verificationBytes);
    const retry = rerun.run();
    assert.equal(retry.status, 0, retry.stderr);
    assert.match(retry.stdout, /Already recorded/u);
    assert.equal(existsSync(reports.verification), false);
    assert.equal(offered(), false);
    // A file in place of a moved report's directory is local state the check
    // reports on and never throws over: the report cannot be there, so status
    // offers nothing; with the receipt back, the rerun finishes past it.
    const reportDirectory = dirname(reports.verification);
    rmSync(reportDirectory, { recursive: true });
    writeFileSync(reportDirectory, "Not a directory.\n");
    f.ok(f.resume(["status"]));
    f.ok(f.resume(["next"]));
    assert.equal(offered(), false);
    writeFileSync(receipt, receiptBytes);
    assert.equal(offered(), true);
    assert.match(
      f.ok(f.resume(["target-records", ...actorArgs])),
      /Already recorded/u,
    );
    assert.equal(existsSync(receipt), false);
    assert.equal(offered(), false);
    rmSync(reportDirectory);
    mkdirSync(reportDirectory);
    assert.equal(git(f.target, "rev-parse", "HEAD"), result.payload.commit);
    const original = "records/verifications/WO-999/VER-001.md",
      corrected = "records/verifications/WO-999/filed/VER-001.md";
    const rows = targetRecordSources(
      f.orderRoot,
      {
        ...state,
        corrections: [
          {
            subject: { type: "VerificationCompleted", reportPath: original },
            fields: { reportPath: corrected },
          },
        ],
      },
      [
        {
          type: "VerificationCompleted",
          reportPath: original,
          reportHash: "sha256:" + "a".repeat(64),
        },
      ],
    );
    assert.equal(
      rows.find((row) => row.kind === "verification").source,
      corrected,
    );
  });
});

test("records publication validates parent, paths, modes and every recorded blob", async () => {
  const { validateTargetRecordsCommit } =
    await import("./lib/target-records.mjs");
  withFixture((f) => {
    write(f.clone, "docs/record.md", "Old record.\n");
    git(f.clone, "add", "docs");
    git(
      f.clone,
      "-c",
      "maintenance.auto=false",
      "commit",
      "-qm",
      "docs: original record",
    );
    const parent = git(f.clone, "rev-parse", "HEAD"),
      bytes = "Reviewed record.\n",
      sha256 = createHash("sha256").update(bytes).digest("hex");
    const blob = runGit(f.clone, ["hash-object", "-w", "--stdin"], {
      input: bytes,
    });
    const env = {
      ...process.env,
      GIT_INDEX_FILE: join(f.base, "record-validation-index"),
    };
    const treeCommit = (changes, parents = [parent]) => {
      runGit(f.clone, ["read-tree", parent], { env });
      for (const [path, mode] of changes)
        runGit(
          f.clone,
          mode
            ? [
                "update-index",
                "--add",
                "--cacheinfo",
                `${mode},${blob},${path}`,
              ]
            : ["update-index", "--force-remove", path],
          { env },
        );
      const tree = runGit(f.clone, ["write-tree"], { env });
      return runGit(f.clone, [
        "commit-tree",
        tree,
        ...parents.flatMap((value) => ["-p", value]),
        "-m",
        "docs: reviewed records",
      ]);
    };
    const subject = {
      repositoryId: "target",
      branch: "wo-999",
      baseCommit: f.baseCommit,
      commit: parent,
    };
    const record = { kind: "decisions", path: "docs/record.md", sha256 };
    const binding = (commit, records = [record]) => ({
      repositoryId: "target",
      branch: "wo-999",
      parent,
      commit,
      root: "docs",
      records,
    });
    const repository = { documentationRoot: "docs" };
    const valid = treeCommit([[record.path, "100644"]]);
    validateTargetRecordsCommit(f.clone, subject, binding(valid), repository);
    const invalid = (commit, pattern, records) =>
      assert.throws(
        () =>
          validateTargetRecordsCommit(
            f.clone,
            subject,
            binding(commit, records),
            repository,
          ),
        pattern,
      );
    invalid(
      treeCommit([[record.path, "100644"]], [f.baseCommit]),
      /single parent/u,
    );
    invalid(
      treeCommit([[record.path, "100644"]], [parent, f.baseCommit]),
      /single parent/u,
    );
    invalid(
      treeCommit([
        [record.path, "100644"],
        ["outside.txt", "100644"],
      ]),
      /outside.txt/u,
    );
    invalid(treeCommit([[record.path, null]]), /docs\/record.md/u);
    invalid(
      treeCommit([
        [record.path, null],
        ["docs/renamed.md", "100644"],
      ]),
      /docs\/record.md/u,
      [{ ...record, path: "docs/renamed.md" }],
    );
    invalid(treeCommit([[record.path, "100755"]]), /docs\/record.md/u);
    invalid(
      treeCommit([
        [record.path, "100644"],
        ["docs/unrecorded.md", "100644"],
      ]),
      /docs\/unrecorded.md/u,
    );
    invalid(valid, /recorded bytes differ.*docs\/record.md/u, [
      { ...record, sha256: "0".repeat(64) },
    ]);
  });
});

test("target planning publishes only product and planning documents under the registered root", () =>
  withFixture((f) => {
    f.config.repositories.target.documentationRoot = ":(literal)manual";
    const forge = publicationSetup(f);
    f.mapClone();
    const from = join(f.base, "planning-input"),
      bodyFile = join(f.base, "planning-body.md");
    write(from, "product/purpose.md", "# Purpose\n\nA synthetic target.\n");
    write(
      from,
      "planning/next.md",
      "# Plan\n\nImplement the reviewed change.\n",
    );
    writeFileSync(
      bodyFile,
      "## Result\n\nRecord the target purpose and plan.\n",
    );
    const call = (extra = {}) =>
      f.call(f.main, f.main, "refute-plan", [
        "target-publish",
        "target",
        "--base",
        extra.base ?? f.baseCommit,
        "--from",
        from,
        "--branch",
        extra.branch ?? "docs/target-plan",
        "--title",
        extra.title ?? "docs(api): record target plan",
        "--body-file",
        bodyFile,
      ]);
    const refs = git(join(f.base, "target.git"), "show-ref");
    const refuse = (pattern, extra) => {
      const cloneBefore = recordTreeSnapshot(f.clone),
        cloneRefs = git(f.clone, "show-ref"),
        worktrees = git(f.clone, "worktree", "list", "--porcelain");
      const result = call(extra);
      assert.notEqual(result.status, 0);
      assert.match(result.stderr, pattern);
      assert.equal(git(join(f.base, "target.git"), "show-ref"), refs);
      assert.equal(existsSync(forge.log), false);
      assert.equal(git(f.clone, "branch", "--list", "docs/target-plan"), "");
      assert.deepEqual(recordTreeSnapshot(f.clone), cloneBefore);
      assert.equal(git(f.clone, "show-ref"), cloneRefs);
      assert.equal(git(f.clone, "worktree", "list", "--porcelain"), worktrees);
      return result;
    };
    for (const [path, location] of [
      ["planning/next.md", "/Users/fixture-user/x"],
      ["product/purpose.md", "/private/var/folders/fixture-user/T/x"],
      ["planning/record.json", "/home/fixture-user/x"],
      ["product/record.JSON", "/home/fixture-user/x"],
    ]) {
      const original = existsSync(join(from, path))
        ? readFileSync(join(from, path))
        : null;
      write(from, path, `Inspected ${location}.\n`);
      const result = refuse(
        /manual\/(?:planning|product)\/[^:]+:1: private absolute path/u,
      );
      assert.doesNotMatch(result.stdout + result.stderr, /fixture-user/u);
      assert.match(result.stderr, /<home>/u);
      if (original) writeFileSync(join(from, path), original);
      else rmSync(join(from, path));
    }
    for (const name of [
      "planning/.DS_Store",
      "planning/.jsonl",
      "planning/note.md~",
      "product/editor.swp",
      "product/program.js",
    ]) {
      write(from, name, "editor residue\n");
      refuse(
        /file type|hidden|editor|unsupported|admitted planning files are/u,
      );
      rmSync(join(from, name));
    }
    // The title and body reach the commit and the forge; both take the
    // Markdown rule before any write, commit or forge call.
    let screened = refuse(
      /pull-request title \(also the commit message\): private absolute path/u,
      { title: "docs(api): record /Users/fixture-user/x" },
    );
    assert.doesNotMatch(screened.stdout + screened.stderr, /fixture-user/u);
    const bodyBytes = readFileSync(bodyFile);
    writeFileSync(
      bodyFile,
      "## Result\n\nInspect /private/var/folders/fixture-user/T/x.\n",
    );
    screened = refuse(/pull-request body line 3: private absolute path/u);
    assert.doesNotMatch(screened.stdout + screened.stderr, /fixture-user/u);
    writeFileSync(bodyFile, bodyBytes);
    write(from, "planning/next.md", "# Plan\n\nInspect <home>/x.\n");
    write(
      from,
      "planning/record.json",
      '{"path":"<home>/x","temporary":"/tmp/fixture/x"}\n',
    );
    write(from, "source.txt", "not a document");
    refuse(/only planning and product/u);
    rmSync(join(from, "source.txt"));
    symlinkSync(bodyFile, join(from, "planning/symbolic.md"));
    refuse(/not a regular file/u);
    rmSync(join(from, "planning/symbolic.md"));
    write(from, "product/bad\\name.md", "Invalid path.\n");
    refuse(/normalized path/u);
    rmSync(join(from, "product/bad\\name.md"));
    refuse(/outward lint.*identifier.runtime/u, {
      title: "docs: record evt_123",
    });
    refuse(/title.*docs/u, { title: "feat: record target plan" });
    refuse(/title.*docs/u, { title: "fix(api): record target plan" });
    const configBytes = readFileSync(join(f.main, "dotln.config.json"));
    f.config.repositories.target.authorityProfile.deniedEffects = ["repo.push"];
    write(f.main, "dotln.config.json", JSON.stringify(f.config));
    refuse(/repo.push/u);
    writeFileSync(join(f.main, "dotln.config.json"), configBytes);
    const grants = join(f.main, "packages/skeleton/loadouts/grants.json"),
      grantBytes = readFileSync(grants);
    writeFileSync(grants, "[]");
    refuse(/operator grant/u);
    git(f.main, "add", "packages/skeleton/loadouts/grants.json");
    git(
      f.main,
      "-c",
      "maintenance.auto=false",
      "commit",
      "-qm",
      "test: revoke committed grant",
    );
    writeFileSync(grants, grantBytes);
    refuse(/grant registry differs from committed authority/u);
    git(f.main, "add", "packages/skeleton/loadouts/grants.json");
    git(
      f.main,
      "-c",
      "maintenance.auto=false",
      "commit",
      "-qm",
      "test: restore committed grant",
    );
    const monitor = join(f.base, "monitor-fired"),
      hook = join(f.base, "monitor.sh");
    writeFileSync(
      hook,
      `#!/bin/sh\n: > '${monitor}'\nprintf 'token\\000/\\000'\n`,
    );
    chmodSync(hook, 0o755);
    git(f.clone, "config", "core.fsmonitor", hook);
    git(f.clone, "config", "core.fsmonitorHookVersion", "2");
    git(f.clone, "switch", "-qc", "divergent-planning-base");
    write(f.clone, "divergent.txt", "unmerged\n");
    git(f.clone, "add", "-A");
    git(
      f.clone,
      "-c",
      "maintenance.auto=false",
      "commit",
      "-qm",
      "test: divergent base",
    );
    const divergent = git(f.clone, "rev-parse", "HEAD");
    git(f.clone, "switch", "-q", "main");
    refuse(/not an ancestor/u, { base: divergent });
    rmSync(monitor, { force: true });
    const gh = join(forge.bin, "gh"),
      ghBytes = readFileSync(gh);
    const signer = join(f.base, "planning-signer"),
      signAttempt = join(f.base, "planning-signing-requested");
    writeFileSync(
      signer,
      `#!/bin/sh\nprintf attempted > '${signAttempt}'\nexit 1\n`,
    );
    chmodSync(signer, 0o755);
    git(f.clone, "config", "gpg.format", "openpgp");
    git(f.clone, "config", "gpg.program", signer);
    git(f.clone, "config", "commit.gpgsign", "true");
    const signingRefused = call();
    assert.notEqual(signingRefused.status, 0);
    assert.ok(
      existsSync(signAttempt),
      "planning commit honors the host signing policy",
    );
    assert.equal(git(join(f.base, "target.git"), "show-ref"), refs);
    git(f.clone, "config", "commit.gpgsign", "false");
    writeFileSync(gh, "#!/bin/sh\nexit 71\n");
    const interrupted = call();
    assert.notEqual(interrupted.status, 0);
    assert.match(
      interrupted.stderr,
      /planning recovery retained.*retry the same/u,
    );
    assert.match(
      interrupted.stderr,
      /gh is required before any remote mutation/u,
    );
    assert.equal(
      existsSync(monitor),
      false,
      "publication must disable fsmonitor",
    );
    git(f.clone, "config", "core.fsmonitor", "false");
    const retained = git(f.clone, "rev-parse", "docs/target-plan");
    const originalPlan = readFileSync(join(from, "planning/next.md"));
    write(from, "planning/next.md", "Changed plan.\n");
    const changedInput = call();
    assert.notEqual(changedInput.status, 0);
    assert.match(changedInput.stderr, /pending publication differs/u);
    assert.equal(git(f.clone, "rev-parse", "docs/target-plan"), retained);
    writeFileSync(join(from, "planning/next.md"), originalPlan);
    writeFileSync(gh, ghBytes);
    const retainedWorktree = git(f.clone, "worktree", "list", "--porcelain")
      .split("\n\n")
      .find((row) => row.includes("branch refs/heads/docs/target-plan"))
      .split("\n")[0]
      .slice("worktree ".length);
    const retainedNote = join(dirname(retainedWorktree), "operator-note.txt");
    writeFileSync(retainedNote, "Preserve this fixture note.\n");
    const cleanupInterrupted = call();
    assert.notEqual(cleanupInterrupted.status, 0);
    assert.match(
      cleanupInterrupted.stderr,
      /ENOTEMPTY.*planning recovery retained/u,
    );
    assert.equal(
      readFileSync(retainedNote, "utf8"),
      "Preserve this fixture note.\n",
    );
    rmSync(retainedNote);
    const output = f.ok(call());
    assert.equal(
      readFileSync(forge.log, "utf8")
        .split("\n")
        .filter((line) => line.includes('"pr","create"')).length,
      1,
    );
    assert.equal(
      git(
        join(f.base, "target.git"),
        "rev-parse",
        "refs/heads/docs/target-plan",
      ),
      retained,
    );
    const commit = git(
      join(f.base, "target.git"),
      "rev-parse",
      "refs/heads/docs/target-plan",
    );
    assert.ok(output.includes(commit));
    assert.match(output, /manual\/product\/purpose.md/u);
    assert.match(output, /manual\/planning\/next.md/u);
    assert.match(
      git(
        join(f.base, "target.git"),
        "show",
        `${commit}::(literal)manual/product/purpose.md`,
      ),
      /synthetic target/u,
    );
    assert.equal(git(f.clone, "branch", "--list", "docs/target-plan"), "");
    assert.equal(
      git(f.clone, "worktree", "list", "--porcelain").split("worktree ")
        .length - 1,
      1,
    );
    assert.ok(readFileSync(forge.log, "utf8").includes('"--base","main"'));
  }));

test("WO-221 the draft form at verified pushes the working tree under a draft pull request that the closed-phase publish reuses", () =>
  withFixture((f) => {
    const forge = publicationSetup(f);
    f.mapClone();
    f.start();
    // Uncommitted target work: the draft carries the working tree while HEAD
    // and the index stay where the executor rule leaves them.
    write(f.target, "reviewed.txt", "Reviewed change.\n");
    const headBefore = git(f.target, "rev-parse", "HEAD");
    const statusBefore = git(f.target, "status", "--porcelain");
    write(
      f.orderRoot,
      "draft-body.md",
      "## Draft\n\nPreserve reviewed behavior.\n",
    );
    const draftArgs = [
      "publish",
      "WO-999",
      "--target-worktree",
      "--draft",
      "--branch",
      "feat/reviewed-behavior",
      "--title",
      ":memo: Preserve reviewed behavior",
      "--body-file",
      "draft-body.md",
    ];
    const early = f.worktree(...draftArgs);
    assert.notEqual(early.status, 0);
    assert.match(early.stderr, /legal at verified[^\n]*WO-999 is active/u);
    f.ok(
      f.call(f.orderRoot, f.orderRoot, "target-gate", ["WO-999", "--review"]),
    );
    f.ok(f.resume(["implementation-ready", ...actorArgs]));
    const ready = f.worktree(...draftArgs);
    assert.notEqual(ready.status, 0);
    assert.match(ready.stderr, /WO-999 is ready-to-verify/u);
    f.ok(f.resume(["verify"]));
    write(
      f.orderRoot,
      "records/verifications/WO-999/VER-001.md",
      "# Verification fixture\n\nA person reads this report.\n",
    );
    f.ok(f.resume(["verification-result", "pass", ...actorArgs]));
    write(
      f.orderRoot,
      "records/intake/private-body.md",
      "## Draft\n\nPrivate fixture body.\n",
    );
    const intakeDraft = f.worktree(
      ...draftArgs.map((arg) =>
        arg === "draft-body.md" ? "records/intake/private-body.md" : arg,
      ),
    );
    assert.notEqual(intakeDraft.status, 0);
    assert.match(intakeDraft.stderr, /ignored or intake/u);
    const ghFile = join(forge.bin, "gh"),
      originalGh = readFileSync(ghFile);
    writeFileSync(ghFile, "#!/bin/sh\nexit 71\n");
    const beforePushFailure = f.worktree(...draftArgs);
    assert.notEqual(beforePushFailure.status, 0);
    assert.match(beforePushFailure.stderr, /gh is required/u);
    assert.equal(
      git(
        join(f.base, "target.git"),
        "branch",
        "--list",
        "feat/reviewed-behavior",
      ),
      "",
    );
    writeFileSync(
      ghFile,
      `#!/bin/sh\nif [ "$1" = pr ] && [ "$2" = create ]; then exit 72; fi\nexec '${ghFile}.original.mjs' "$@"\n`,
    );
    writeFileSync(`${ghFile}.original.mjs`, originalGh);
    chmodSync(`${ghFile}.original.mjs`, 0o755);
    const failedDraft = f.worktree(...draftArgs);
    assert.notEqual(failedDraft.status, 0);
    assert.match(failedDraft.stderr, /prepared commit is retained/u);
    const preparedHead = git(f.target, "rev-parse", "refs/dotln/draft/WO-999");
    writeFileSync(ghFile, originalGh);
    const drafted = f.ok(f.worktree(...draftArgs));
    assert.equal(
      git(f.target, "rev-parse", "refs/dotln/draft/WO-999"),
      preparedHead,
    );
    assert.match(
      drafted,
      /Pushed draft feat\/reviewed-behavior at [0-9a-f]{40} and opened draft pull request #7 on github\.invalid\/dotln-fixture\/target; HEAD and the index are unchanged/u,
    );
    assert.equal(git(f.target, "rev-parse", "HEAD"), headBefore);
    assert.equal(git(f.target, "status", "--porcelain"), statusBefore);
    const remote = join(f.base, "target.git");
    const draftHead = git(
      remote,
      "rev-parse",
      "refs/heads/feat/reviewed-behavior",
    );
    assert.equal(git(remote, "rev-parse", `${draftHead}^`), headBefore);
    assert.equal(
      git(remote, "show", `${draftHead}:reviewed.txt`),
      "Reviewed change.",
    );
    const calls = () =>
      readFileSync(forge.log, "utf8")
        .trim()
        .split("\n")
        .map(JSON.parse)
        .filter((args) => !(args[0] === "pr" && args[1] === "view"));
    assert.ok(
      calls().some(
        (args) =>
          args[0] === "pr" && args[1] === "create" && args.includes("--draft"),
      ),
    );
    const store = join(
      docPath(f.main, "control", "local/target-publications", "WO-999"),
      "events.jsonl",
    );
    const events = () =>
      readFileSync(store, "utf8").trim().split("\n").map(JSON.parse);
    const refuseForeignDraft = (args) => {
      const original = readFileSync(store, "utf8");
      const prior = events().findLast(
        (event) => event.type === "PullRequestOpened" && event.payload.draft,
      );
      writeFileSync(
        store,
        appendEvent(original, {
          ...prior,
          payload: {
            ...prior.payload,
            repositoryId: "github.invalid/dotln-fixture/another",
          },
        }).log,
      );
      try {
        const refused = f.worktree(...args);
        assert.notEqual(refused.status, 0);
        assert.match(
          refused.stderr,
          /origin differs from the recorded draft repository/u,
        );
      } finally {
        writeFileSync(store, original);
      }
    };
    assert.deepEqual(
      events().map((event) => [
        event.type,
        event.payload.draft,
        event.payload.headSha,
        event.payload.branch,
      ]),
      [
        ["DraftPrepared", undefined, draftHead, "feat/reviewed-behavior"],
        ["PullRequestOpened", true, draftHead, "feat/reviewed-behavior"],
      ],
    );
    const originalUrl = git(f.target, "config", "--get", "remote.origin.url");
    refuseForeignDraft(draftArgs);
    git(
      f.target,
      "config",
      "remote.origin.url",
      "https://github.invalid/dotln-fixture/another",
    );
    const wrongOrigin = f.worktree(...draftArgs);
    assert.notEqual(wrongOrigin.status, 0);
    assert.match(wrongOrigin.stderr, /origin differs/u);
    git(f.target, "config", "remote.origin.url", originalUrl);
    // A second draft at the same tree reports already published; nothing is pushed.
    assert.match(f.ok(f.worktree(...draftArgs)), /Already published draft/u);
    for (const replacement of [f.baseCommit, null]) {
      git(
        remote,
        "update-ref",
        ...(replacement
          ? ["refs/heads/feat/reviewed-behavior", replacement]
          : ["-d", "refs/heads/feat/reviewed-behavior"]),
      );
      const changedRemote = f.worktree(...draftArgs);
      assert.notEqual(changedRemote.status, 0);
      assert.match(
        changedRemote.stderr,
        /remote draft branch feat\/reviewed-behavior for pull request #7 moved from the recorded head/u,
      );
      assert.ok(
        changedRemote.stderr.includes(
          `moved from the recorded head ${draftHead} to ${replacement ?? "absent"}; ${replacement ? "preserve it with git -C" : "recreate the absent recorded branch with git -C"}`,
        ),
        changedRemote.stderr,
      );
      assert.equal(git(f.target, "rev-parse", "HEAD"), headBefore);
      assert.equal(git(f.target, "status", "--porcelain"), statusBefore);
      git(remote, "update-ref", "refs/heads/feat/reviewed-behavior", draftHead);
    }
    assert.equal(calls().filter((args) => args[0] === "pr").length, 1);
    write(
      f.target,
      "title-retry.txt",
      "The same draft tree survives a failed edit.\n",
    );
    writeFileSync(
      ghFile,
      `#!/bin/sh\nif [ "$1" = pr ] && [ "$2" = edit ]; then exit 73; fi\nexec '${ghFile}.original.mjs' "$@"\n`,
    );
    const editFailed = f.worktree(...draftArgs);
    assert.notEqual(editFailed.status, 0);
    const pushedPreparation = git(
      remote,
      "rev-parse",
      "refs/heads/feat/reviewed-behavior",
    );
    assert.notEqual(pushedPreparation, draftHead);
    writeFileSync(ghFile, originalGh);
    const correctedTitle = draftArgs.map((arg) =>
      arg === ":memo: Preserve reviewed behavior"
        ? "feat: preserve corrected draft behavior"
        : arg,
    );
    const retried = f.ok(f.worktree(...correctedTitle));
    assert.match(retried, /updated draft pull request #7/u);
    assert.equal(
      git(remote, "show", "refs/heads/feat/reviewed-behavior:title-retry.txt"),
      "The same draft tree survives a failed edit.",
    );
    assert.equal(
      calls().filter((args) => args[0] === "pr" && args[1] === "create").length,
      1,
    );
    // Restore the scenario's earlier draft binding for its final-publish controls.
    rmSync(join(f.target, "title-retry.txt"));
    writeFileSync(
      store,
      events()
        .slice(0, 2)
        .map((event) => JSON.stringify(event))
        .join("\n") + "\n",
    );
    git(remote, "update-ref", "refs/heads/feat/reviewed-behavior", draftHead);
    // The reviewed commit on wo-999, the final review and the records.
    git(f.target, "add", "reviewed.txt");
    git(
      f.target,
      "-c",
      "maintenance.auto=false",
      "commit",
      "-qm",
      "feat: preserve reviewed behavior",
    );
    f.ok(
      f.call(f.orderRoot, f.orderRoot, "target-gate", ["WO-999", "--review"]),
    );
    f.ok(f.resume(["final-review"]));
    write(
      f.orderRoot,
      "records/final-reviews/WO-999/FINAL-001.md",
      "# Final fixture\n\nA person reads this report.\n",
    );
    f.ok(f.resume(["final-review-result", "pass", ...actorArgs]));
    write(
      f.orderRoot,
      "records/evidence/WO-999/decisions.md",
      "# Decisions\n\nPreserve reviewed behavior.\n",
    );
    commitInstanceRecords(f);
    f.ok(f.resume(["target-records", ...actorArgs]));
    write(
      f.orderRoot,
      "reviewed-body.md",
      "## Result\n\nPreserve reviewed behavior.\n",
    );
    git(f.orderRoot, "add", "-A");
    git(
      f.orderRoot,
      "-c",
      "maintenance.auto=false",
      "commit",
      "-qm",
      "docs: record validation",
    );
    const publishArgs = (branch) => [
      "publish",
      "WO-999",
      "--target-worktree",
      "--branch",
      branch,
      "--title",
      ":sparkles: Preserve reviewed behavior",
      "--body-file",
      "reviewed-body.md",
    ];
    const wrongBranch = f.worktree(...publishArgs("fix/other"));
    assert.notEqual(wrongBranch.status, 0);
    assert.match(
      wrongBranch.stderr,
      /one pull request per order: the draft is on feat\/reviewed-behavior/u,
    );
    refuseForeignDraft(publishArgs("feat/reviewed-behavior"));
    git(
      remote,
      "update-ref",
      "refs/heads/feat/reviewed-behavior",
      f.baseCommit,
    );
    const trace = join(f.base, "moved-draft.jsonl");
    const movedDraft = f.call(
      f.main,
      f.main,
      "worktree",
      publishArgs("feat/reviewed-behavior"),
      { GIT_TRACE2_EVENT: trace },
    );
    assert.notEqual(movedDraft.status, 0);
    assert.match(
      movedDraft.stderr,
      /remote draft branch feat\/reviewed-behavior for pull request #7 moved from the recorded head/u,
    );
    assert.ok(
      movedDraft.stderr.includes(
        `moved from the recorded head ${draftHead} to ${f.baseCommit}; preserve it with git -C`,
      ),
      movedDraft.stderr,
    );
    // A detached repack can race removal of the disposable lane and mask
    // the refusal. Check the child launch even when cleanup wins the race.
    const gitEvents = readFileSync(trace, "utf8")
      .trim()
      .split("\n")
      .map((line) => JSON.parse(line));
    const fetches = gitEvents.filter(
      (event) =>
        event.event === "start" &&
        event.argv.includes("fetch") &&
        event.argv.some((arg) => arg.includes("/dotln-target-push-")),
    );
    assert.ok(fetches.length, "traced a publish lane fetch");
    for (const fetch of fetches)
      assert.ok(
        !gitEvents.some(
          (event) =>
            event.sid === fetch.sid &&
            event.event === "child_start" &&
            event.argv.some((arg) => arg === "maintenance" || arg === "gc"),
        ),
        "a disposable publish fetch started automatic maintenance",
      );
    git(remote, "update-ref", "refs/heads/feat/reviewed-behavior", draftHead);
    const published = f.ok(
      f.worktree(...publishArgs("feat/reviewed-behavior")),
    );
    assert.match(
      published,
      /over draft [0-9a-f]{40} and marked pull request #7 on github\.invalid\/dotln-fixture\/target ready/u,
    );
    const reviewed = git(f.target, "rev-parse", "HEAD");
    assert.equal(
      git(remote, "rev-parse", "refs/heads/feat/reviewed-behavior"),
      reviewed,
    );
    assert.deepEqual(
      calls()
        .filter((args) => args[0] === "pr")
        .map((args) => args.slice(0, 3)),
      [
        ["pr", "create", "--draft"],
        ["pr", "edit", "7"],
        ["pr", "edit", "7"],
        ["pr", "ready", "7"],
      ],
    );
    const forgeState = JSON.parse(readFileSync(forge.state, "utf8"));
    assert.equal(forgeState.pulls[7].draft, false);
    assert.equal(forgeState.pulls[7].ready, true);
    assert.equal(
      forgeState.pulls[7].title,
      ":sparkles: Preserve reviewed behavior",
    );
    const last = events().at(-1).payload;
    assert.equal(last.reusedDraft, draftHead);
    assert.equal(last.headSha, reviewed);
    assert.equal(last.number, 7);
    // A rerun reports the recorded publication and pushes nothing.
    assert.match(
      f.ok(f.worktree(...publishArgs("feat/reviewed-behavior"))),
      /Already published commit/u,
    );
    assert.equal(calls().filter((args) => args[0] === "pr").length, 4);
  }));

test("WO-227 criteria 2 to 4: a target publication checks private terms on kit paths, reviews listed words under a recorded confirmation, and preserves base-path and kit-identifier exemptions", () =>
  withFixture((f) => {
    // A base that already holds a path named with a review word, pushed
    // before the publication fixture points the clone's origin at the forge.
    write(f.clone, "src/mask.ts", "export const mask = 1;\n");
    git(f.clone, "add", "-A");
    git(f.clone, "-c", "maintenance.auto=false", "commit", "-qm", "feat: mask");
    git(f.clone, "push", "-q", "origin", "main");
    const base = git(f.clone, "rev-parse", "HEAD");
    const forge = publicationSetup(f);
    write(
      f.main,
      f.order,
      `# WO-999 — target lifecycle fixture\n\n**Model:** any.\n**Effort:** executor any; verifier any; reviewer any.\n**Repository:** target @ ${base}\n`,
    );
    git(f.main, "add", "-A");
    git(
      f.main,
      "-c",
      "maintenance.auto=false",
      "commit",
      "-qm",
      "test: declare the base that holds the mask",
    );
    git(f.main, "push", "-q", "origin", "main");
    f.mapClone();
    f.start();
    write(f.target, "fixtures/launchpad-board.json", "{}\n");
    write(f.target, "docs/WO-006-notes.md", "Notes.\n");
    write(f.target, "src/mask.ts", "export const mask = 2;\n");
    write(
      f.orderRoot,
      "draft-body.md",
      "## Draft\n\nPreserve the launchpad board.\n",
    );
    f.ok(
      f.call(f.orderRoot, f.orderRoot, "target-gate", ["WO-999", "--review"]),
    );
    f.ok(f.resume(["implementation-ready", ...actorArgs]));
    f.ok(f.resume(["verify"]));
    write(
      f.orderRoot,
      "records/verifications/WO-999/VER-001.md",
      "# Verification fixture\n\nA person reads this report.\n",
    );
    f.ok(f.resume(["verification-result", "pass", ...actorArgs]));
    const draft = (...extra) =>
      f.worktree(
        "publish",
        "WO-999",
        "--target-worktree",
        "--draft",
        "--branch",
        "feat/board",
        "--title",
        "feat: add the board",
        "--body-file",
        "draft-body.md",
        ...extra,
      );
    const remote = join(f.base, "target.git");
    const refused = (result, pattern) => {
      assert.notEqual(result.status, 0);
      assert.match(result.stderr, pattern);
      assert.equal(existsSync(forge.log), false, "a lint refusal precedes gh");
      assert.equal(git(remote, "branch", "--list", "feat/board"), "");
      return result;
    };
    const store = join(
      docPath(f.main, "control", "local/target-publications", "WO-999"),
      "events.jsonl",
    );
    const events = () =>
      readFileSync(store, "utf8").trim().split("\n").map(JSON.parse);
    const prepared = () =>
      events().filter((event) => event.type === "DraftPrepared").length;
    // An identifier in an added path refuses by path and section, while the
    // target's own path that carries a review word is not reported.
    const identifier = refused(
      draft(),
      /pr-body refused: identifier\.launchpad: WO-006 \(line \d+, Change table, path docs\/WO-006-notes\.md\)/u,
    );
    assert.doesNotMatch(identifier.stderr, /mask/u);
    assert.equal(prepared(), 1);
    rmSync(join(f.target, "docs"), { recursive: true });
    // Review words in the reviewed prose and in an added path wait for the
    // reviewer, who confirms the composed body by its digest.
    const unconfirmed = refused(
      draft(),
      /2 review items wait for the reviewer: pr-body: vocabulary\.review: launchpad \(line 3, reviewed prose\); pr-body: vocabulary\.review: launchpad \(line \d+, Change table, path fixtures\/launchpad-board\.json\)/u,
    );
    assert.doesNotMatch(unconfirmed.stderr, /mask/u);
    const digest = /sha256:[0-9a-f]{64}/u.exec(unconfirmed.stderr)[0];
    refused(
      draft("--confirm-terms", `sha256:${"0".repeat(64)}`),
      /--confirm-terms names another body; the composed body is sha256:[0-9a-f]{64}/u,
    );
    // The changed tree prepared a second commit; the refusals since reuse it,
    // so the digest the refusal named is the digest of the body that publishes.
    assert.equal(prepared(), 2);
    const drafted = f.ok(draft("--confirm-terms", digest));
    assert.match(
      drafted,
      /Review items confirmed: 2 matches under sha256:[0-9a-f]{64}; journal row (?:recorded|unobserved)\./u,
    );
    assert.match(drafted, /opened draft pull request #7/u);
    assert.equal(prepared(), 2);
    const opened = events().findLast(
      (event) => event.type === "PullRequestOpened",
    );
    assert.equal(opened.payload.confirmation.confirmedDigest, digest);
    assert.equal(opened.payload.confirmation.matches, 2);
    assert.deepEqual(
      Object.keys(opened.payload.confirmation.attestation).sort(),
      ["effort", "harness", "model", "role", "source"],
    );
    const body = JSON.parse(readFileSync(forge.state, "utf8")).pulls[7].body;
    assert.match(body, /\| fixtures\/launchpad-board\.json \| 1 \| 0 \|/u);
    assert.match(body, /\| src\/mask\.ts \| 1 \| 1 \|/u);
    // Moved records retain their launchpad identifiers, while private terms
    // on their paths still refuse or require the reviewer's confirmation.
    git(f.target, "add", "-A");
    git(
      f.target,
      "-c",
      "maintenance.auto=false",
      "commit",
      "-qm",
      "feat: add the board",
    );
    f.ok(
      f.call(f.orderRoot, f.orderRoot, "target-gate", ["WO-999", "--review"]),
    );
    f.ok(f.resume(["final-review"]));
    write(
      f.orderRoot,
      "records/final-reviews/WO-999/FINAL-001.md",
      "# Final fixture\n\nA person reads this report.\n",
    );
    f.ok(f.resume(["final-review-result", "pass", ...actorArgs]));
    write(
      f.orderRoot,
      "records/evidence/WO-999/decisions.md",
      "# Decisions\n\nAdd the board.\n",
    );
    // Only the moved order's basename carries this term, so checking record
    // contents alone cannot protect the generated Change-table row.
    const termsFile = docPath(f.main, "control", "local/terms.txt");
    const originalTerms = readFileSync(termsFile, "utf8");
    writeFileSync(termsFile, `${originalTerms}\nrefuse: fixture md\n`);
    commitInstanceRecords(f);
    f.ok(f.resume(["target-records", ...actorArgs]));
    write(
      f.orderRoot,
      "reviewed-body.md",
      "## Result\n\nThe launchpad board lands.\n",
    );
    git(f.orderRoot, "add", "-A");
    git(
      f.orderRoot,
      "-c",
      "maintenance.auto=false",
      "commit",
      "-qm",
      "docs: record validation",
    );
    const publish = (...extra) =>
      f.worktree(
        "publish",
        "WO-999",
        "--target-worktree",
        "--branch",
        "feat/board",
        "--title",
        "feat: add the board",
        "--body-file",
        "reviewed-body.md",
        ...extra,
      );
    const beforeRefusal = {
      calls: readFileSync(forge.log, "utf8"),
      state: readFileSync(forge.state, "utf8"),
      head: git(remote, "rev-parse", "refs/heads/feat/board"),
      events: readFileSync(store, "utf8"),
    };
    const privateRefusal = publish();
    assert.notEqual(privateRefusal.status, 0);
    assert.match(
      privateRefusal.stderr,
      /vocabulary\.local: refuse \(line \d+, Change table\)/u,
    );
    assert.doesNotMatch(privateRefusal.stderr, /fixture|WO-999|work-orders/u);
    assert.deepEqual(
      {
        calls: readFileSync(forge.log, "utf8"),
        state: readFileSync(forge.state, "utf8"),
        head: git(remote, "rev-parse", "refs/heads/feat/board"),
        events: readFileSync(store, "utf8"),
      },
      beforeRefusal,
      "private-term refusal precedes forge, push and publication-record effects",
    );
    writeFileSync(termsFile, `${originalTerms}\nfixture md\n`);
    const pending = publish();
    assert.notEqual(pending.status, 0);
    assert.match(
      pending.stderr,
      /3 review items wait for the reviewer: pr-body: vocabulary\.review: launchpad \(line 3, reviewed prose\)/u,
    );
    assert.match(
      pending.stderr,
      /vocabulary\.local: context \(line \d+, Change table\)/u,
    );
    assert.match(pending.stderr, /path fixtures\/launchpad-board\.json/u);
    // Only the retry names the order. Its arguments must be exactly the
    // caller's flags and the digest from the redacted diagnostic.
    const diagnostic = pending.stderr.trimEnd().split("\n");
    const retry = diagnostic.pop();
    const message = diagnostic.join("\n");
    assert.doesNotMatch(
      message,
      /fixture md|WO-999|work-orders|decisions\.md/u,
    );
    const reviewedDigest = /sha256:[0-9a-f]{64}/u.exec(message)[0];
    assert.equal(
      retry,
      `node scripts/worktree.mjs publish WO-999 --target-worktree --branch feat/board --title 'feat: add the board' --body-file reviewed-body.md --confirm-terms ${reviewedDigest}`,
    );
    assert.notEqual(reviewedDigest, digest);
    const published = f.ok(publish("--confirm-terms", reviewedDigest));
    assert.match(published, /Review items confirmed: 3 matches under/u);
    assert.match(
      published,
      /marked pull request #7 on github\.invalid\/dotln-fixture\/target ready/u,
    );
    const last = events().at(-1).payload;
    assert.equal(last.confirmation.confirmedDigest, reviewedDigest);
    assert.equal(last.confirmation.matches, 3);
    assert.match(
      JSON.parse(readFileSync(forge.state, "utf8")).pulls[7].body,
      /\| docs\/work-orders\/WO-999-fixture\.md \|/u,
    );
  }));

test("a private match spanning three Change rows refuses before draft publication and records review confirmation", () =>
  withFixture((f) => {
    for (const path of ["a.txt", "bridge.md"])
      write(f.clone, path, "Before.\n");
    git(f.clone, "add", "-A");
    git(
      f.clone,
      "-c",
      "maintenance.auto=false",
      "commit",
      "-qm",
      "feat: add base files",
    );
    git(f.clone, "push", "-q", "origin", "main");
    const base = git(f.clone, "rev-parse", "HEAD");
    const forge = publicationSetup(f);
    write(
      f.main,
      f.order,
      `# WO-999 — target lifecycle fixture\n\n**Model:** any.\n**Effort:** executor any; verifier any; reviewer any.\n**Repository:** target @ ${base}\n`,
    );
    git(f.main, "add", "-A");
    git(
      f.main,
      "-c",
      "maintenance.auto=false",
      "commit",
      "-qm",
      "test: declare base files",
    );
    git(f.main, "push", "-q", "origin", "main");
    f.mapClone();
    f.start();
    for (const path of ["a.txt", "bridge.md"])
      write(f.target, path, "Before.\nAfter.\n");
    write(f.target, "day.md", "A day.\n");
    write(f.orderRoot, "draft-body.md", "## Draft\n\nThe board changes.\n");
    f.ok(
      f.call(f.orderRoot, f.orderRoot, "target-gate", ["WO-999", "--review"]),
    );
    f.ok(f.resume(["implementation-ready", ...actorArgs]));
    f.ok(f.resume(["verify"]));
    write(
      f.orderRoot,
      "records/verifications/WO-999/VER-001.md",
      "# Verification fixture\n\nA person reads this report.\n",
    );
    f.ok(f.resume(["verification-result", "pass", ...actorArgs]));
    const draft = (...extra) =>
      f.worktree(
        "publish",
        "WO-999",
        "--target-worktree",
        "--draft",
        "--branch",
        "feat/board",
        "--title",
        "feat: add the board",
        "--body-file",
        "draft-body.md",
        ...extra,
      );
    const termsFile = docPath(f.main, "control", "local/terms.txt");
    const original = readFileSync(termsFile, "utf8");
    const store = join(
      docPath(f.main, "control", "local/target-publications", "WO-999"),
      "events.jsonl",
    );
    const events = () =>
      readFileSync(store, "utf8").trim().split("\n").map(JSON.parse);
    const refused = (result, pattern) => {
      assert.notEqual(result.status, 0);
      assert.match(result.stderr, pattern);
      assert.doesNotMatch(result.stderr, /a\.txt|bridge|day/u);
      assert.equal(existsSync(forge.log), false);
      assert.equal(
        git(join(f.base, "target.git"), "branch", "--list", "feat/board"),
        "",
      );
      assert.ok(events().every((event) => event.type !== "PullRequestOpened"));
      return result;
    };
    let digest;
    // The entry carries the pipes that part the table's cells: a run on
    // either side of a pipe is one word only for such an entry (WO-276).
    for (const marker of ["refuse: ", "context: ", "review: ", ""]) {
      writeFileSync(
        termsFile,
        `${original}\n${marker}0 | bridge.md | 1 | 0 | day\n`,
      );
      const result = refused(
        draft(),
        marker.startsWith("refuse")
          ? /vocabulary\.local: refuse/u
          : /1 review item waits for the reviewer/u,
      );
      if (!marker.startsWith("refuse")) {
        digest = /sha256:[0-9a-f]{64}/u.exec(result.stderr)[0];
        refused(
          draft("--confirm-terms", `sha256:${"0".repeat(64)}`),
          /--confirm-terms names another body/u,
        );
      }
    }
    const published = f.ok(draft("--confirm-terms", digest));
    assert.match(published, /Review items confirmed: 1 match under/u);
    const confirmation = events().findLast(
      (event) => event.type === "PullRequestOpened",
    ).payload.confirmation;
    assert.equal(confirmation.confirmedDigest, digest);
    assert.equal(confirmation.matches, 1);
    assert.deepEqual(Object.keys(confirmation.attestation).sort(), [
      "effort",
      "harness",
      "model",
      "role",
      "source",
    ]);
    const body = JSON.parse(readFileSync(forge.state, "utf8")).pulls[7].body;
    assert.match(
      body,
      /\| a\.txt \| 1 \| 0 \|\n\| bridge\.md \| 1 \| 0 \|\n\| day\.md \| 1 \| 0 \|/u,
    );
  }));

test("target publication retains installation ownership when its live manifest disappears", () =>
  withFixture((f) => {
    const forge = publicationSetup(f);
    f.mapClone();
    f.start();
    const manifest = join(f.target, ".claude/target-worker-manifest.json");
    const bytes = readFileSync(manifest);
    write(f.target, "reviewed.txt", "Reviewed change.\n");
    git(f.target, "add", "reviewed.txt");
    git(f.target, "add", "-f", ".claude/settings.json");
    git(
      f.target,
      "-c",
      "maintenance.auto=false",
      "commit",
      "-qm",
      "fix: preserve reviewed behavior",
    );
    closeOrder(f);
    write(
      f.orderRoot,
      "records/evidence/WO-999/decisions.md",
      "# Decisions\n\nPreserve reviewed behavior.\n",
    );
    commitInstanceRecords(f);
    f.ok(f.resume(["target-records", ...actorArgs]));
    write(
      f.orderRoot,
      "reviewed-body.md",
      "## Result\n\nPreserve reviewed behavior.\n",
    );
    git(f.orderRoot, "add", "-A");
    git(
      f.orderRoot,
      "-c",
      "maintenance.auto=false",
      "commit",
      "-qm",
      "docs: record validation",
    );
    const before = git(join(f.base, "target.git"), "show-ref");
    for (const missing of [false, true]) {
      if (missing) rmSync(manifest);
      const result = f.worktree(
        "publish",
        "WO-999",
        "--target-worktree",
        "--branch",
        "fix/reviewed-behavior",
        "--title",
        "fix: preserve reviewed behavior",
        "--body-file",
        "reviewed-body.md",
      );
      assert.notEqual(result.status, 0);
      assert.match(result.stderr, /bundle ownership/u);
      assert.equal(git(join(f.base, "target.git"), "show-ref"), before);
      assert.equal(existsSync(forge.log), false);
    }
    writeFileSync(manifest, bytes);
  }));

test("moved decisions and reports resolve from the bound immutable target commit", () =>
  withFixture((f) => {
    publicationSetup(f);
    f.mapClone();
    f.start();
    closeOrder(f);
    const decision = {
      id: "WO-999-D001",
      date: "2026-10-19",
      dispatch: "resume: next",
      decision: 'The operator said "keep the fixture behavior".',
      evidence: ["Fixture commit."],
      rejected: [],
      followup: "Recheck the fixture when its contract changes.",
      reopenWhen: "The fixture contract changes.",
    };
    write(
      f.orderRoot,
      "records/evidence/WO-999/decisions.md",
      `# Decisions\n\n## WO-999-D001\n\n\`\`\`json\n${JSON.stringify(decision)}\n\`\`\`\n`,
    );
    commitInstanceRecords(f);
    f.ok(f.resume(["target-records", ...actorArgs]));
    const state = readControl(f.orderRoot).orders.get("WO-999").state;
    assert.equal(
      readDecisions(f.orderRoot).find((row) => row.id === decision.id)
        .targetRecord.commit,
      state.targetRecords.commit,
    );
    mkdirSync(docPath(f.orderRoot, "product"), { recursive: true });
    const documents = checkDocs(f.orderRoot, {
      baseline: { schemaVersion: 1, products: {}, dispatches: {}, links: [] },
      files: [],
      records: [],
    });
    assert.deepEqual(documents.failures, []);
    assert.ok(
      documents.operatorWords.rows.some((row) => row.record === decision.id),
    );
    const moved = readDecisions(f.orderRoot).find(
      (row) => row.id === decision.id,
    );
    assert.equal(
      moved.recordSource,
      readTargetRecord(f.orderRoot, state, moved.targetRecord),
      "the carried text and a repeated immutable read have identical bytes",
    );
    writeDecisionsIndex(f.orderRoot);
    writeDecisionsIndex(f.orderRoot, { check: true });
    write(
      f.orderRoot,
      "records/evidence/WO-998/decisions.md",
      `# Decisions\n\n## WO-998-D001\n\n\`\`\`json\n${JSON.stringify({ ...decision, id: "WO-998-D001", followup: undefined, reopens: { decisionId: decision.id, observation: "The fixture contract changed." } })}\n\`\`\`\n`,
    );
    syncFollowups(f.orderRoot);
    syncFollowups(f.orderRoot, { check: true });
    const projection = JSON.parse(f.ok(f.resume(["status", "--json"])));
    assert.equal(
      projection.verificationRecord.commit,
      state.targetRecords.commit,
    );
    assert.equal(
      projection.finalReviewRecord.commit,
      state.targetRecords.commit,
    );
    assert.match(
      readFileSync(docPath(f.orderRoot, "control", "current.md"), "utf8"),
      /target@[a-f0-9]{40}:docs\/verifications/u,
    );
    const record = readDecisions(f.orderRoot).find(
      (row) => row.id === decision.id,
    ).targetRecord;
    assert.throws(
      () =>
        readTargetRecord(f.orderRoot, state, {
          ...record,
          sha256: "0".repeat(64),
        }),
      /binding differs/u,
    );
    assert.throws(
      () =>
        readTargetRecord(f.orderRoot, state, {
          ...record,
          repositoryId: "other-fixture",
        }),
      /binding differs/u,
    );
    write(f.target, record.path, "working copy is irrelevant\n");
    assert.ok(
      readTargetRecord(f.orderRoot, state, record).includes(decision.id),
    );
    const blob = git(f.target, "rev-parse", `${record.commit}:${record.path}`);
    const replacement = git(f.target, "hash-object", "-w", record.path);
    git(f.target, "replace", blob, replacement);
    assert.ok(
      readTargetRecord(f.orderRoot, state, record).includes(decision.id),
    );
    git(f.target, "replace", "-d", blob);
    const config = JSON.parse(
      readFileSync(join(f.orderRoot, "dotln.config.json"), "utf8"),
    );
    config.repositories.target.documentationRoot = "changed-documents";
    write(f.orderRoot, "dotln.config.json", JSON.stringify(config));
    assert.equal(
      readDecisions(f.orderRoot).find((row) => row.id === decision.id)
        .targetRecord.path,
      record.path,
    );
  }));

test("moved record lookup uses the running, primary and main checkouts in order", () =>
  withFixture((f) => {
    publicationSetup(f);
    f.mapClone();
    f.start();
    closeOrder(f);
    const decision = {
      id: "WO-999-D001",
      date: "2026-10-20",
      dispatch: "resume: next",
      decision: "Keep the fixture behavior.",
      evidence: ["Fixture commit."],
      rejected: [],
      reopenWhen: "The fixture contract changes.",
    };
    write(
      f.orderRoot,
      "records/evidence/WO-999/decisions.md",
      `# Decisions\n\n## WO-999-D001\n\n\`\`\`json\n${JSON.stringify(decision)}\n\`\`\`\n`,
    );
    commitInstanceRecords(f);
    f.ok(f.resume(["target-records", ...actorArgs]));
    const state = readControl(f.orderRoot).orders.get("WO-999").state;
    const record = readDecisions(f.orderRoot)[0].targetRecord;
    const mapping = readFileSync(cloneMapPath(f.main));
    git(f.main, "switch", "-c", "planning/fixture");
    const read = () => readTargetRecord(f.orderRoot, state, record);
    assert.ok(read().includes(decision.id));
    // This is the meta artifact's writer used by npm run sync, executed
    // from the secondary checkout while no checkout holds main.
    f.ok(f.call(f.orderRoot, f.orderRoot, "meta", []));
    f.ok(f.call(f.orderRoot, f.orderRoot, "meta", ["--check"]));

    // A running-checkout mapping wins without reading another checkout's lane.
    mkdirSync(dirname(cloneMapPath(f.orderRoot)), { recursive: true });
    writeFileSync(cloneMapPath(f.orderRoot), mapping);
    writeFileSync(cloneMapPath(f.main), "malformed mapping");
    assert.ok(read().includes(decision.id));
    rmSync(cloneMapPath(f.orderRoot));
    rmSync(cloneMapPath(f.main));
    assert.throws(
      read,
      /checked the running checkout, the primary checkout .* and the main-branch worktree.*primary checkout may be on any branch/u,
    );
    assert.throws(
      () => readDecisions(f.orderRoot),
      (error) =>
        error.message.startsWith(
          `target@${record.commit}:${record.path}: WO-999: recorded`,
        ),
    );

    // A separate checkout on main remains a valid final fallback.
    const main = join(f.base, "launchpad-main");
    git(f.main, "worktree", "add", main, "main");
    mkdirSync(dirname(cloneMapPath(main)), { recursive: true });
    writeFileSync(cloneMapPath(main), mapping);
    assert.ok(read().includes(decision.id));
    writeFileSync(cloneMapPath(f.main), mapping);
    writeFileSync(cloneMapPath(main), "malformed mapping");
    assert.ok(read().includes(decision.id));
  }));

test("target publication normalizes nested links and preserves encoded paths and queries", () => {
  const options = {
    from: "docs/PR.md",
    repository: { selector: "github.com/fixture/target" },
    revision: "reviewed",
  };
  const body = absoluteBodyLinks(
    "[outer [inner]()](file%281%29.md?plain=1#here) ![image](pic.png?size=2)\n",
    options,
  );
  assert.ok(body.includes("file%281%29.md?plain=1#here"));
  assert.ok(body.includes("pic.png?size=2&raw=true"));
  assert.deepEqual(relativeLinkFailures(body), []);
  assert.equal(absoluteBodyLinks(body, options), body);
});

const verifyDraftBaseFixture = (f) => {
  write(
    f.orderRoot,
    "draft-body.md",
    "## Draft\n\nPreserve reviewed behavior.\n",
  );
  f.ok(f.call(f.orderRoot, f.orderRoot, "target-gate", ["WO-999", "--review"]));
  f.ok(f.resume(["implementation-ready", ...actorArgs]));
  f.ok(f.resume(["verify"]));
  write(
    f.orderRoot,
    "records/verifications/WO-999/VER-001.md",
    "# Verification fixture\n\nA person reads this report.\n",
  );
  f.ok(f.resume(["verification-result", "pass", ...actorArgs]));
  return () =>
    f.worktree(
      "publish",
      "WO-999",
      "--target-worktree",
      "--draft",
      "--branch",
      "feat/reviewed-behavior",
      "--title",
      "feat: preserve reviewed behavior",
      "--body-file",
      "draft-body.md",
    );
};

for (const integrated of [false, true]) {
  test(`target draft describes the fetched merge base: integrated=${integrated}`, () =>
    withFixture((f) => {
      const forge = publicationSetup(f);
      f.mapClone();
      f.start();
      const later = git(f.clone, "rev-parse", "main");
      if (integrated) git(f.target, "merge", "--ff-only", later);
      else write(f.target, "later.txt", "not in declared base\n");
      write(f.target, "reviewed.txt", "Reviewed change.\n");
      // The checkout's stale tracking ref is deliberately not the fetch result.
      git(f.target, "update-ref", "refs/remotes/origin/main", f.baseCommit);
      const draft = verifyDraftBaseFixture(f);
      const result = f.ok(draft());
      assert.doesNotMatch(result, /identifier\.launchpad/u);
      const body = JSON.parse(readFileSync(forge.state, "utf8")).pulls[7].body;
      const paths = [...body.matchAll(/^\| ([^|]+) \| \d+ \| \d+ \|$/gm)].map(
        (m) => m[1],
      );
      assert.deepEqual(
        paths,
        integrated ? ["reviewed.txt"] : ["later.txt", "reviewed.txt"],
      );
      const head = git(f.target, "rev-parse", "refs/dotln/draft/WO-999");
      const described = integrated ? later : f.baseCommit;
      assert.ok(
        body.endsWith(
          `${paths.length} ${paths.length === 1 ? "file" : "files"} changed from base ${described} to head ${head}${integrated ? `; activated at base ${f.baseCommit}, which ${later} descends from` : ""}.\n`,
        ),
      );
      assert.equal(
        git(f.target, "rev-parse", "refs/remotes/origin/main"),
        f.baseCommit,
      );
      assert.equal(
        readControl(f.orderRoot).orders.get("WO-999").state.baseCommit,
        f.baseCommit,
      );
    }));
}

test("target draft retains its preparation across a redacted fetch failure and reuses it on retry", () =>
  withFixture((f) => {
    const forge = publicationSetup(f);
    f.mapClone();
    f.start();
    git(f.target, "merge", "--ff-only", "main");
    write(f.target, "reviewed.txt", "Reviewed change.\n");
    const draft = verifyDraftBaseFixture(f);
    const head = git(f.target, "rev-parse", "HEAD");
    const before = git(f.target, "status", "--porcelain");
    const remote = join(f.base, "target.git");
    renameSync(remote, `${remote}.offline`);
    const failed = draft();
    assert.notEqual(failed.status, 0);
    assert.match(
      failed.stderr,
      /fetch failed for origin base branch main on github\.invalid\/dotln-fixture\/target; prepared work retained/u,
    );
    assert.ok(!failed.stderr.includes(f.base));
    assert.equal(existsSync(forge.log), false);
    assert.equal(git(f.target, "rev-parse", "HEAD"), head);
    assert.equal(git(f.target, "status", "--porcelain"), before);
    const prepared = git(f.target, "rev-parse", "refs/dotln/draft/WO-999");
    const eventsPath = docPath(
      f.main,
      "control",
      "local/target-publications/WO-999/events.jsonl",
    );
    const preparations = () =>
      readFileSync(eventsPath, "utf8")
        .trim()
        .split("\n")
        .map(JSON.parse)
        .filter((row) => row.type === "DraftPrepared");
    assert.equal(preparations().length, 1);
    renameSync(`${remote}.offline`, remote);
    assert.equal(git(remote, "branch", "--list", "feat/reviewed-behavior"), "");
    f.ok(draft());
    assert.equal(
      git(f.target, "rev-parse", "refs/dotln/draft/WO-999"),
      prepared,
    );
    assert.equal(
      git(remote, "rev-parse", "refs/heads/feat/reviewed-behavior"),
      prepared,
    );
    assert.equal(preparations().length, 1);
  }));

test("target draft refuses a tree equal to the described base and a subject outside its activation ancestry", () =>
  withFixture((f) => {
    const forge = publicationSetup(f);
    f.mapClone();
    f.start();
    git(f.target, "merge", "--ff-only", "main");
    const draft = verifyDraftBaseFixture(f);
    const unchanged = draft();
    assert.notEqual(unchanged.status, 0);
    assert.match(unchanged.stderr, /no change to draft/u);
    const orphan = git(
      f.target,
      "commit-tree",
      "HEAD^{tree}",
      "-m",
      "test: unrelated history",
    );
    git(f.target, "update-ref", "refs/heads/wo-999", orphan);
    const unrelated = draft();
    assert.notEqual(unrelated.status, 0);
    assert.match(
      unrelated.stderr,
      /target HEAD does not descend from the activated base commit/u,
    );
    assert.equal(existsSync(forge.log), false);
    assert.equal(
      git(
        join(f.base, "target.git"),
        "branch",
        "--list",
        "feat/reviewed-behavior",
      ),
      "",
    );
  }));

test("target final publish excludes earlier records, exempts fetched-base paths and refuses an already integrated records tree", () =>
  withFixture((f) => {
    const priorRecord = "docs/evidence/WO-998/decisions.md";
    const existingPath = "docs/WO-006-notes.md";
    write(f.clone, priorRecord, "# Earlier records\n");
    write(f.clone, existingPath, "Existing target notes.\n");
    git(f.clone, "add", "-A");
    git(f.clone, "commit", "-qm", "docs: preserve earlier notes");
    git(f.clone, "push", "-q", "origin", "main");
    const described = git(f.clone, "rev-parse", "HEAD");
    const forge = publicationSetup(f);
    f.mapClone();
    f.start();
    git(f.target, "merge", "--ff-only", described);
    write(f.target, "reviewed.txt", "Reviewed change.\n");
    write(f.target, existingPath, "Updated target notes.\n");
    git(f.target, "add", "-A");
    git(f.target, "commit", "-qm", "fix: preserve reviewed behavior");
    const reviewed = git(f.target, "rev-parse", "HEAD");
    closeOrder(f);
    write(
      f.orderRoot,
      "records/evidence/WO-999/decisions.md",
      "# Decisions\n\nPreserve reviewed behavior.\n",
    );
    commitInstanceRecords(f);
    f.ok(f.resume(["target-records", ...actorArgs]));
    const records = git(f.target, "rev-parse", "HEAD");
    write(
      f.orderRoot,
      "reviewed-body.md",
      "## Result\n\nPreserve reviewed behavior.\n",
    );
    git(f.orderRoot, "add", "-A");
    git(f.orderRoot, "commit", "-qm", "docs: preserve reviewed behavior");
    const publish = () =>
      f.worktree(
        "publish",
        "WO-999",
        "--target-worktree",
        "--branch",
        "fix/reviewed-behavior",
        "--title",
        "fix: preserve reviewed behavior",
        "--body-file",
        "reviewed-body.md",
      );
    const remote = join(f.base, "target.git");
    renameSync(remote, `${remote}.offline`);
    const failed = publish();
    assert.notEqual(failed.status, 0);
    assert.match(
      failed.stderr,
      /fetch failed for origin base branch main on github\.invalid\/dotln-fixture\/target/u,
    );
    assert.ok(!failed.stderr.includes(f.base));
    assert.equal(existsSync(forge.log), false);
    assert.equal(git(f.target, "rev-parse", "HEAD"), records);
    renameSync(`${remote}.offline`, remote);
    const result = f.ok(publish());
    assert.doesNotMatch(result, /identifier\.launchpad/u);
    const body = JSON.parse(readFileSync(forge.state, "utf8")).pulls[7].body;
    assert.ok(!body.includes(priorRecord));
    assert.ok(!body.includes("later.txt"));
    assert.ok(body.includes(`| ${existingPath} | 1 | 1 |`));
    assert.ok(body.includes("| reviewed.txt | 1 | 0 |"));
    assert.ok(
      body.includes(
        `activated at base ${f.baseCommit}, which ${described} descends from`,
      ),
    );
    const fromMergeBase = git(
      f.target,
      "diff",
      "--name-only",
      described,
      records,
    ).split("\n");
    const fromParent = git(
      f.target,
      "diff",
      "--name-only",
      reviewed,
      records,
    ).split("\n");
    // The records commit holds the order, its decisions, its two reports and
    // each judgment's record beside its report.
    assert.equal(fromMergeBase.length, 8);
    assert.equal(fromParent.length, 6);
    assert.deepEqual(
      fromParent.filter((path) => path.endsWith(".json")).length,
      2,
    );
    assert.ok(
      !fromParent.includes("reviewed.txt"),
      "the parent comparison would lose the reviewed change",
    );
    assert.equal(
      readControl(f.orderRoot).orders.get("WO-999").state.baseCommit,
      f.baseCommit,
    );
    // After the forge base incorporates the records, a stale tracking ref
    // must not allow another publication with an empty pull-request diff.
    git(remote, "update-ref", "refs/heads/main", records);
    const calls = readFileSync(forge.log, "utf8");
    const unchanged = publish();
    assert.notEqual(unchanged.status, 0);
    assert.match(unchanged.stderr, /no target change to publish/u);
    assert.equal(readFileSync(forge.log, "utf8"), calls);
    assert.equal(git(f.target, "rev-parse", "HEAD"), records);
  }));

test("same-tree draft retry refreshes the body when the remote base advances without preparing another commit", () =>
  withFixture((f) => {
    const later = git(f.clone, "rev-parse", "main");
    const remote = join(f.base, "target.git");
    // The target already includes this ancestor before the base branch does.
    git(remote, "update-ref", "refs/heads/main", f.baseCommit);
    const forge = publicationSetup(f);
    f.mapClone();
    f.start();
    git(f.target, "merge", "--ff-only", later);
    write(f.target, "reviewed.txt", "Reviewed change.\n");
    const draft = verifyDraftBaseFixture(f);
    f.ok(draft());
    const prepared = git(f.target, "rev-parse", "refs/dotln/draft/WO-999");
    const body = () =>
      JSON.parse(readFileSync(forge.state, "utf8")).pulls[7].body;
    assert.ok(body().includes("| later.txt | 1 | 0 |"));
    assert.ok(body().includes(`2 files changed from base ${f.baseCommit}`));
    assert.ok(!body().includes("activated at base"));
    git(remote, "update-ref", "refs/heads/main", later);
    f.ok(draft());
    assert.ok(!body().includes("later.txt"));
    assert.ok(
      body().includes(
        `1 file changed from base ${later} to head ${prepared}; activated at base ${f.baseCommit}, which ${later} descends from.`,
      ),
    );
    assert.equal(
      git(f.target, "rev-parse", "refs/dotln/draft/WO-999"),
      prepared,
    );
    assert.equal(
      git(remote, "rev-parse", "refs/heads/feat/reviewed-behavior"),
      prepared,
    );
    const events = readFileSync(
      docPath(
        f.main,
        "control",
        "local/target-publications/WO-999/events.jsonl",
      ),
      "utf8",
    )
      .trim()
      .split("\n")
      .map(JSON.parse);
    assert.equal(
      events.filter((row) => row.type === "DraftPrepared").length,
      1,
    );
    const calls = readFileSync(forge.log, "utf8")
      .trim()
      .split("\n")
      .map(JSON.parse);
    assert.equal(
      calls.filter((args) => args[0] === "pr" && args[1] === "create").length,
      1,
    );
    assert.equal(
      calls.filter((args) => args[0] === "pr" && args[1] === "edit").length,
      1,
    );
  }));

import { publishChangedWord } from "./lib/target-worktree-fixture.mjs";
test("WO-354 criterion 4: target publication refuses a changed word", () =>
  publishChangedWord(false));

test("target review screens publications when owners decline naming conventions", () =>
  withFixture((f) => {
    const root = f.orderRoot;
    write(
      f.main,
      `${f.config.roots.control}/document-forms.json`,
      readFileSync(
        docPath(TOOL_ROOT, "control", "document-forms.json"),
        "utf8",
      ),
    );
    f.config.repositories.target.release = { policy: "declared" };
    f.config.repositories.target.records = "instance";
    write(
      f.main,
      f.order,
      `${readFileSync(join(f.main, f.order), "utf8")}**Target release classification:** minor\n**Target release notes:** reviewed\n`,
    );
    publicationSetup(f);
    f.mapClone();
    f.start();
    const vocabulary = `${f.config.roots.control}/outward-vocabulary.json`;
    write(
      f.main,
      vocabulary,
      JSON.stringify({
        ...JSON.parse(readFileSync(join(f.main, vocabulary), "utf8")),
        repositories: { target: false },
      }),
    );
    const base = spawnSync(
      process.execPath,
      ["scripts/outward-lint.mjs", "branch", "--target", "target"],
      {
        cwd: f.main,
        env: f.env,
        encoding: "utf8",
        input: "main",
      },
    );
    assert.equal(base.status, 1, base.stderr);
    assert.equal(JSON.parse(base.stdout).findings[0].rule, "branch.base");
    write(f.target, "reviewed.txt", "Reviewed change.\n");
    git(f.target, "add", "-A");
    git(f.target, "commit", "-qm", "[UI-42] Add courses");
    prepareFinalReview(f);
    const judge = (changes) =>
      f.resume(["final-review-result", "pass", ...actorArgs], {}, root, root, {
        fields: {
          unread: Array.from({ length: 6 }, (_, index) => ({
            what: `Case ${index}`,
            risk: "Not exercised.",
          })),
          publication: { ...publicationFixture(), ...changes },
        },
      });
    for (const [changes, rule] of [
      [
        { title: ":bug: Correct WO-999" },
        /pr-title refused: identifier\.launchpad/u,
      ],
      [
        { check: [{ what: "Course", how: "Private Fixture Term" }] },
        /pr-body refused: vocabulary\.local/u,
      ],
      [
        { polish: ["FINAL-001 changed the text."] },
        /release-body refused: identifier\.launchpad/u,
      ],
    ]) {
      const result = judge(changes);
      assert.notEqual(result.status, 0);
      assert.match(result.stderr, rule);
      assert.doesNotMatch(result.stderr, /Private Fixture Term/u);
      assert.equal(
        readControl(root).orders.get("WO-999").state.phase,
        "final-review",
      );
    }
    const valid = { title: "[UI-42] Add courses.", now: "The mask fits." };
    const terms = `${f.config.roots.control}/local/terms.txt`;
    const list = join(f.main, terms);
    renameSync(list, `${list}.saved`);
    const missing = judge(valid);
    assert.notEqual(missing.status, 0);
    assert.ok(
      missing.stderr.includes(`register the local-terms list at ${terms}`),
    );
    assert.doesNotMatch(missing.stderr, /correct the final review/u);
    assert.equal(
      readControl(root).orders.get("WO-999").state.phase,
      "final-review",
    );
    renameSync(`${list}.saved`, list);
    f.ok(judge(valid));
    const request = readFileSync(
      docPath(root, "finalReviews", "WO-999/PR.md"),
      "utf8",
    );
    assert.match(
      request,
      /All unchecked items in the final review\]\(FINAL-001\.json\)/u,
    );
    commitInstanceRecords(f);
    write(
      f.main,
      vocabulary,
      JSON.stringify({
        reviewTerms: ["mask"],
        repositories: { target: { branch: true, types: ["ship", "docs"] } },
      }),
    );
    const publish = (...args) => f.worktree("publish", "WO-999", ...args);
    const pending = publish();
    const digest = /--confirm-terms (sha256:[a-f0-9]{64})/u.exec(
      pending.stderr,
    )?.[1];
    assert.ok(digest, pending.stderr);
    f.ok(publish("--confirm-terms", digest));
    assert.match(
      git(join(f.base, "target.git"), "branch", "--list", "ship/*"),
      /ship\//u,
    );
  }));
