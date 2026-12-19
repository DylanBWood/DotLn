import {
  chmodSync,
  existsSync,
  mkdirSync,
  readFileSync,
  writeFileSync,
} from "node:fs";
import { spawnSync } from "node:child_process";
import { join } from "node:path";
import { isolatedGitEnvironment, spawnGit } from "./lib/git.mjs";

/** Local forge transport shared by session and exported-instance fixtures. */
export function installTargetPublicationFixture(base, env, repositories) {
  const bin = join(base, "forge-bin");
  mkdirSync(bin);
  const gitAdapter = join(bin, "git-remote-url.mjs");
  const realGit = spawnSync("sh", ["-c", "command -v git"], {
    encoding: "utf8",
  }).stdout.trim();
  const log = join(base, "forge-calls.jsonl"),
    body = join(base, "forge-body.md"),
    state = join(base, "forge-state.json");
  // The forge rewrite lives in the isolated home's global file, which every
  // Git from the declared floor up reads; the home is the fixture's own.
  const isolation = isolatedGitEnvironment(base);
  const global = isolation.GIT_CONFIG_GLOBAL;
  writeFileSync(
    global,
    repositories
      .map(({ url, origin }) => `[url "${origin}"]\n\tinsteadOf = ${url}\n`)
      .join(""),
  );
  writeFileSync(
    gitAdapter,
    `#!${process.execPath}
import { spawnSync } from 'node:child_process';
const original = process.argv.slice(2), args = [...original];
let root;
if (args[0] === '-C') { root = args[1]; args.splice(0, 2); }
while (args[0] === '-c') args.splice(0, 2);
if (root && args[0] === 'remote' && args[1] === 'get-url') {
  const key = args.includes('--push') ? 'remote.origin.pushurl' : 'remote.origin.url';
  let result = spawnSync(${JSON.stringify(realGit)}, ['-C', root, 'config', '--get-all', key], { encoding: 'utf8' });
  if (result.status && key.endsWith('pushurl')) result = spawnSync(${JSON.stringify(realGit)}, ['-C', root, 'config', '--get-all', 'remote.origin.url'], { encoding: 'utf8' });
  process.stdout.write(result.stdout); process.exit(result.status ?? 1);
}
const result = spawnSync(${JSON.stringify(realGit)}, original, { stdio: 'inherit' }); process.exit(result.status ?? 1);
`,
  );
  // Local Git commands use the native process; only canonical remote-URL
  // observations need the fixture's transport adapter.
  const shellQuote = (value) => "'" + value.replaceAll("'", "'\\''") + "'";
  writeFileSync(
    join(bin, "git"),
    `#!/bin/sh
is_remote_url() {
  [ "$#" -ge 2 ] && [ "$1" = '-C' ] || return 1
  shift 2
  while [ "$#" -ge 2 ] && [ "$1" = '-c' ]; do shift 2; done
  [ "$#" -ge 2 ] && [ "$1" = 'remote' ] && [ "$2" = 'get-url' ]
}
if is_remote_url "$@"; then
  exec ${shellQuote(process.execPath)} ${shellQuote(gitAdapter)} "$@"
fi
exec ${shellQuote(realGit)} "$@"
`,
  );
  writeFileSync(
    join(bin, "gh"),
    `#!${process.execPath}
import { appendFileSync, copyFileSync, existsSync, readFileSync, writeFileSync } from 'node:fs';
const args = process.argv.slice(2);
appendFileSync(${JSON.stringify(log)}, JSON.stringify(args) + '\\n');
if (process.env.GH_REPO || process.env.GH_HOST) process.exit(65);
if (args[0] === '--version' || args[0] === 'auth') process.exit(0);
// The forge's state: one pull request and the releases, as the kit's draft,
// reuse and target-release routes read them back (WO-221).
const statePath = ${JSON.stringify(state)};
const read = () => existsSync(statePath) ? JSON.parse(readFileSync(statePath, 'utf8')) : { pulls: {}, releases: {} };
const save = (value) => writeFileSync(statePath, JSON.stringify(value));
const flag = (name) => args.includes(name) ? args[args.indexOf(name) + 1] : undefined;
if (args[0] === 'pr' && args[1] === 'create') {
  copyFileSync(flag('--body-file'), ${JSON.stringify(body)});
  const forge = read();
  const number = 7 + Object.keys(forge.pulls).length;
  forge.pulls[number] = { number, draft: args.includes('--draft'), head: flag('--head'), base: flag('--base'), title: flag('--title'), body: readFileSync(flag('--body-file'), 'utf8'), ready: !args.includes('--draft') };
  save(forge);
  console.log('https://' + flag('--repo') + '/pull/' + number); process.exit(0);
}
if (args[0] === 'pr' && args[1] === 'view') {
  const pull = Object.values(read().pulls).find(p => p.head === args[2]);
  if (!pull) process.exit(1);
  const { runGit } = await import(${JSON.stringify(new URL("./lib/git.mjs", import.meta.url).href)});
  const headRefOid = runGit(process.cwd(), ['rev-parse', 'refs/remotes/origin/' + pull.head]);
  console.log(JSON.stringify({ state:'OPEN', headRefOid, headRefName: pull.head, baseRefName: pull.base, url: 'https://' + flag('--repo') + '/pull/' + pull.number }));
  process.exit(0);
}
if (args[0] === 'pr' && (args[1] === 'edit' || args[1] === 'ready')) {
  const forge = read();
  const pull = forge.pulls[args[2]];
  if (!pull) { console.error('no pull request ' + args[2]); process.exit(1); }
  if (args[1] === 'edit') {
    if (flag('--title') !== undefined) pull.title = flag('--title');
    if (flag('--body-file') !== undefined) { pull.body = readFileSync(flag('--body-file'), 'utf8'); copyFileSync(flag('--body-file'), ${JSON.stringify(body)}); }
  } else { pull.draft = false; pull.ready = true; }
  save(forge);
  console.log('https://' + flag('--repo') + '/pull/' + pull.number); process.exit(0);
}
if (args[0] === 'release' && args[1] === 'view') {
  const release = read().releases[args[2]];
  if (!release) { console.error('release not found'); process.exit(1); }
  console.log(JSON.stringify({ body: release.body, name: release.name, isDraft: false, isPrerelease: false, assets: [] })); process.exit(0);
}
if (args[0] === 'release' && args[1] === 'create') {
  const forge = read();
  forge.releases[args[2]] = { name: flag('--title'), body: readFileSync(flag('--notes-file'), 'utf8'), repo: flag('--repo') };
  save(forge);
  console.log('https://' + flag('--repo') + '/releases/tag/' + args[2]); process.exit(0);
}
process.exit(64);
`,
  );
  for (const name of ["git", "gh"]) chmodSync(join(bin, name), 0o755);
  Object.assign(env, { PATH: `${bin}:${env.PATH}`, ...isolation });
  return { log, body, bin, state, gitAdapter };
}

export const publicationVocabulary = {
  types: [
    "build",
    "chore",
    "ci",
    "docs",
    "feat",
    "fix",
    "perf",
    "refactor",
    "revert",
    "style",
    "test",
  ],
  reviewTerms: ["DotLn", "launchpad", "gem", "gems", "mask", "masks"],
};
export const publicationGrant = {
  grantId: "operator.target-publish",
  version: 1,
  grantedBy: "operator",
  repo: "target",
  effects: ["repo.push", "pr.open"],
  operations: ["repo.push", "pr.open"],
  reason: "Operator grant for synthetic fixture publication",
};

/** The launchpad's own publication: an origin on a host no network reaches,
 * rewritten by the fixture environment to a local bare repository that counts
 * the pushes it receives, and a gh double whose create and lookup a case can
 * script. Its Git adapter reports the configured URL, as a real GitHub origin
 * would, so the repository preflight runs unchanged. */
export function installLaunchpadForge(base, env, url) {
  const bare = join(base, "origin.git");
  const initialized = spawnGit(
    ["init", "--quiet", "--bare", "--initial-branch=main", bare],
    { encoding: "utf8" },
  );
  if (initialized.status !== 0) throw new Error(initialized.stderr);
  const pushes = join(base, "origin-pushes.log");
  mkdirSync(join(bare, "hooks"), { recursive: true });
  const receive = join(bare, "hooks/pre-receive");
  writeFileSync(receive, `#!/bin/sh\ncat >> '${pushes}'\n`);
  chmodSync(receive, 0o755);
  const forge = installTargetPublicationFixture(base, env, [
    { url, origin: bare },
  ]);
  const script = join(base, "gh-script.json");
  writeFileSync(script, "{}\n");
  writeFileSync(
    join(forge.bin, "gh"),
    `#!${process.execPath}
import { appendFileSync, copyFileSync, readFileSync } from 'node:fs';
const args = process.argv.slice(2);
appendFileSync(${JSON.stringify(forge.log)}, JSON.stringify(args) + '\\n');
if (process.env.GH_REPO || process.env.GH_HOST) process.exit(65);
const scripted = JSON.parse(readFileSync(${JSON.stringify(script)}, 'utf8'));
if (args[0] === '--version') process.exit(scripted.noGh ? 127 : 0);
if (args[0] === 'auth') process.exit(0);
const flag = (name) => args[args.indexOf(name) + 1];
if (args[0] === 'pr' && args[1] === 'create') {
  if (scripted.createFails) { console.error('a pull request already exists'); process.exit(1); }
  copyFileSync(flag('--body-file'), ${JSON.stringify(forge.body)});
  console.log('https://' + flag('--repo') + '/pull/7'); process.exit(0);
}
if (args[0] === 'pr' && args[1] === 'view') {
  if (!scripted.view) { console.error('no pull requests found'); process.exit(1); }
  console.log(JSON.stringify(scripted.view)); process.exit(0);
}
process.exit(64);
`,
  );
  return {
    ...forge,
    bare,
    /** What the gh double does next: createFails, view, noGh. */
    script: (value) => writeFileSync(script, `${JSON.stringify(value)}\n`),
    /** The ref updates the bare repository has received, one per line. */
    pushes: () =>
      existsSync(pushes)
        ? readFileSync(pushes, "utf8").trim().split("\n").filter(Boolean)
        : [],
    /** The gh calls that reached past the preflight. */
    calls: () =>
      existsSync(forge.log)
        ? readFileSync(forge.log, "utf8")
            .trim()
            .split("\n")
            .map((line) => JSON.parse(line))
            .filter((args) => args[0] === "pr")
        : [],
  };
}
