# WO-301 VER-001 F1, 2026-12-12. Run from the worktree root with
# node scripts/harness.mjs bounded -- zsh docs/evidence/WO-301/VER-001-cost.zsh
# Use the setup of criterion 2 through the line before its row registrar.
# Each case invokes the real lifecycle in a separate, disposable checkout.
# The report and all fields except cost follow the fixture defaults.
set -eo pipefail
cd scripts
grep -q "^const row = (criterion" test-phase-result.mjs
{
  sed '/^const row = (criterion/,$d' test-phase-result.mjs
  cat <<'JS'
for (const [label, cost, shouldPass] of [
  ["missing", { unknown: true }, false],
  ["two codes", { unknown: true, cause: ["no-session", "hooks-fallback"] }, false],
  ["string", { unknown: true, cause: "no-session" }, true],
  ["singleton array", { unknown: true, cause: ["no-session"] }, false],
]) {
  test(label, (t) => {
    const f = verifying(t);
    const result = f.judge("VER-001", "pass", { fields: { cost } });
    const event = completed(f).at(-1);
    const output = result.stderr + result.stdout;
    console.log(JSON.stringify({
      label, exit: result.status, namesCost: /\bcost\b/u.test(result.stderr),
      printsSchema: output.includes("schemaVersion"),
      event: event?.type ?? null, verdict: event?.verdict ?? null,
      bound: !!event && event.resultHash === sha256Bytes(f.read(event.resultPath))
    }));
    if (shouldPass) {
      ok(result);
      assert.equal(event.verdict, "pass");
    } else {
      refused(result, /\bcost\b/u);
      assert.equal(completed(f).length, 0);
    }
  });
}
JS
} | node --input-type=module
