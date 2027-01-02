#!/usr/bin/env node
// Tests for tools/kit-upgrade.mjs and the kit stamp setup/init.mjs writes
// (task-kit-self-upgrade).
//
// Each run builds an "upstream" git repository from a copy of this checkout's
// kit sources (setup/, lib/, tools/, .claude/, .githooks/, spec/personas/) and
// an adopter scaffolded from it with --full, whose .konspekt/kit.json follows
// that upstream by local path. The cases then change the upstream and run the
// adopter's installed .konspekt/lib/kit-upgrade.mjs, with the cache in a
// throwaway directory.
//
// Run:  node test/kit-upgrade.test.mjs   (exit 0 = pass, 1 = fail)

import { mkdtempSync, cpSync, rmSync, readFileSync, writeFileSync, appendFileSync, existsSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { execFileSync, spawnSync } from "node:child_process";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO = join(HERE, "..");
const work = mkdtempSync(join(tmpdir(), "konspekt-kit-"));
const UP = join(work, "upstream");
const AD = join(work, "adopter");
const CACHE = join(work, "cache");
const GIT_ENV = {
  ...process.env,
  GIT_AUTHOR_NAME: "t", GIT_AUTHOR_EMAIL: "t@example.com",
  GIT_COMMITTER_NAME: "t", GIT_COMMITTER_EMAIL: "t@example.com",
  GIT_CONFIG_NOSYSTEM: "1", HOME: work, KONSPEKT_CACHE: CACHE,
};
delete GIT_ENV.KONSPEKT_KIT_UPGRADE;
const git = (cwd, ...a) => execFileSync("git", a, { cwd, env: GIT_ENV, encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] }).trim();
const upstreamUrl = UP.split("\\").join("/");

const failures = [];
let passed = 0;
function check(name, cond, detail = "") {
  if (cond) passed++;
  else failures.push(`${name}${detail ? `\n    ${detail}` : ""}`);
}

function upgrade(...flags) {
  const r = spawnSync("node", [join(AD, ".konspekt/lib/kit-upgrade.mjs"), ...flags], { cwd: AD, env: GIT_ENV, encoding: "utf8" });
  return { code: r.status, out: (r.stdout || "").trim(), err: (r.stderr || "").trim() };
}
function upstreamCommit(rel, edit, msg) {
  const p = join(UP, rel);
  writeFileSync(p, edit(existsSync(p) ? readFileSync(p, "utf8") : ""));
  git(UP, "add", "-A");
  git(UP, "commit", "-q", "-m", msg);
  return git(UP, "rev-parse", "HEAD");
}
const adopterHead = () => git(AD, "rev-parse", "HEAD");
const kitJson = () => JSON.parse(readFileSync(join(AD, ".konspekt/kit.json"), "utf8"));
const same = (a, b) => readFileSync(a, "utf8").replace(/\r\n/g, "\n") === readFileSync(b, "utf8").replace(/\r\n/g, "\n");

try {
  // ----- fixture -----
  for (const d of ["setup", "lib", "tools", ".claude", ".githooks", "spec/personas"]) {
    cpSync(join(REPO, d), join(UP, d), { recursive: true, filter: (s) => !/[\\/]\.binding([\\/]|$)/.test(s) && !/settings\.local\.json$/.test(s) });
  }
  git(work, "init", "-q", "-b", "main", UP);
  git(UP, "add", "-A");
  git(UP, "commit", "-q", "-m", "upstream kit");
  let up = git(UP, "rev-parse", "HEAD");

  git(work, "init", "-q", "-b", "main", AD);
  execFileSync("node", [join(UP, "setup/init.mjs"), "--full", "--persona", "engineer", "--upstream", upstreamUrl],
    { cwd: AD, env: GIT_ENV, stdio: "pipe" });
  git(AD, "add", "-A");
  git(AD, "commit", "-q", "-m", "adopt konspekt");

  // ----- the stamp -----
  let kit = kitJson();
  check("stamp: upstream and channel", kit.upstream === upstreamUrl && kit.channel === "main", JSON.stringify(kit).slice(0, 200));
  check("stamp: commit is the upstream head", kit.commit === up, `${kit.commit} vs ${up}`);
  check("stamp: components", JSON.stringify(kit.components) === JSON.stringify(["claude-code", "conformance", "notify"]), String(kit.components));
  check("stamp: records the kit-upgrade script", typeof kit.files[".konspekt/lib/kit-upgrade.mjs"] === "string");
  check("stamp: no seed or merged file recorded", !kit.files[".konspekt/notify.yml"] && !kit.files[".claude/settings.json"]);
  check("stamp: seed templates recorded", !!kit.templates["OPERATING.md"] && !!kit.templates["AGENTS-stanza.md"]);
  check("stamp: settings.json wires the SessionStart adapter",
    readFileSync(join(AD, ".claude/settings.json"), "utf8").includes(".claude/hooks/kit-upgrade.sh"));

  // ----- current -----
  let h = adopterHead();
  let r = upgrade();
  check("current: says so", /current/.test(r.out) && r.code === 0, r.out);
  check("current: no commit", adopterHead() === h);
  r = upgrade("--hook");
  check("current: --hook prints nothing", r.out === "" && r.code === 0, r.out);

  // ----- upstream moved without touching the kit -----
  up = upstreamCommit("README.md", () => "upstream readme\n", "docs only");
  r = upgrade();
  check("non-kit change: reported as no kit change", /changed no kit file/.test(r.out), r.out);
  check("non-kit change: no commit", adopterHead() === h);

  // ----- a kit file changed upstream -----
  up = upstreamCommit("tools/binding-audit.mjs", (t) => t + "// upstream change 1\n", "kit change");
  r = upgrade();
  check("kit change: reports the upgrade", /upgraded to/.test(r.out) && r.code === 0, r.out + r.err);
  check("kit change: one new commit", git(AD, "rev-list", "--count", `${h}..HEAD`) === "1");
  const subject = git(AD, "log", "-1", "--format=%s");
  const body = git(AD, "log", "-1", "--format=%B");
  check("kit change: subject", subject === `konspekt(kit): upgrade to ${up.slice(0, 12)}`, subject);
  check("kit change: signed off", /Signed-off-by: t <t@example.com>/.test(body), body);
  check("kit change: file replaced", same(join(AD, ".konspekt/lib/binding-audit.mjs"), join(UP, "tools/binding-audit.mjs")));
  check("kit change: stamp moved to the upstream head", kitJson().commit === up);
  check("kit change: commit touches only kit paths",
    git(AD, "diff-tree", "--no-commit-id", "--name-only", "-r", "HEAD").split("\n").every((f) => f.startsWith(".konspekt/") && !f.startsWith(".konspekt/instance/")),
    git(AD, "diff-tree", "--no-commit-id", "--name-only", "-r", "HEAD"));
  check("kit change: working tree clean", git(AD, "status", "--porcelain", "--untracked-files=no") === "");

  // The binding audit treats the upgrade commit as bookkeeping, in a
  // binding: required instance with a changed-code log.
  const project = readFileSync(join(AD, ".konspekt/instance/project.md"), "utf8");
  check("fixture: binding required with a changed-code log",
    /^binding:\s*required/m.test(project) && existsSync(join(AD, ".konspekt/instance/changes/changed.md")));
  const audit = spawnSync("node", [join(AD, ".konspekt/lib/binding-audit.mjs")], { cwd: AD, env: GIT_ENV, encoding: "utf8" });
  check("binding: audit passes the upgrade commit", audit.status === 0, (audit.stdout || "") + (audit.stderr || ""));

  // ----- already current after the upgrade -----
  h = adopterHead();
  r = upgrade();
  check("after upgrade: current", /current/.test(r.out) && adopterHead() === h, r.out);

  // ----- --check reports and writes nothing -----
  up = upstreamCommit("lib/authority.mjs", (t) => t + "// upstream change 2\n", "kit change 2");
  r = upgrade("--check");
  check("--check: exit 1 when behind", r.code === 1, `${r.code} ${r.out}`);
  check("--check: lists the file", /update \.konspekt\/lib\/authority\.mjs/.test(r.out), r.out);
  check("--check: no commit and no write", adopterHead() === h && !same(join(AD, ".konspekt/lib/authority.mjs"), join(UP, "lib/authority.mjs")));

  // ----- uncommitted change to a kit file blocks the apply -----
  appendFileSync(join(AD, ".konspekt/lib/authority.mjs"), "// local, uncommitted\n");
  r = upgrade("--hook");
  let msg = {};
  try { msg = JSON.parse(r.out); } catch { /* reported below */ }
  check("dirty: --hook prints JSON", typeof msg.systemMessage === "string", JSON.stringify(r));
  check("dirty: not applied, names the file", /not applied/.test(msg.systemMessage || "") && /authority\.mjs/.test(msg.systemMessage || ""), msg.systemMessage);
  check("dirty: additionalContext carries the same text", msg.hookSpecificOutput?.additionalContext === msg.systemMessage);
  check("dirty: no commit, local edit intact", adopterHead() === h && readFileSync(join(AD, ".konspekt/lib/authority.mjs"), "utf8").includes("local, uncommitted"));
  git(AD, "checkout", "--", ".konspekt/lib/authority.mjs");

  // ----- a committed local edit is kept -----
  appendFileSync(join(AD, ".konspekt/lib/validate.mjs"), "// local customization\n");
  git(AD, "commit", "-q", "-am", "customize validate");
  up = upstreamCommit("lib/validate.mjs", (t) => t + "// upstream change 3\n", "kit change 3");
  h = adopterHead();
  r = upgrade();
  check("local edit: upgrade still applied", /upgraded to/.test(r.out), r.out);
  check("local edit: other file updated", same(join(AD, ".konspekt/lib/authority.mjs"), join(UP, "lib/authority.mjs")));
  const v = readFileSync(join(AD, ".konspekt/lib/validate.mjs"), "utf8");
  check("local edit: kept", v.includes("local customization") && !v.includes("upstream change 3"));
  check("local edit: reported", /Kept, edited in this repo/.test(r.out) && /validate\.mjs/.test(r.out), r.out);
  check("local edit: still detected next run",
    (() => { upstreamCommit("README.md", () => "again\n", "docs"); const x = upgrade(); return /validate\.mjs/.test(x.out); })());

  // ----- a seed template changed upstream -----
  const opBefore = readFileSync(join(AD, ".konspekt/OPERATING.md"), "utf8");
  up = upstreamCommit("setup/templates/OPERATING.md", (t) => t + "\nUpstream seed addition.\n", "seed change");
  h = adopterHead();
  r = upgrade();
  check("seed: reported", /OPERATING\.md/.test(r.out) && /never overwritten/.test(r.out), r.out);
  check("seed: OPERATING.md untouched", readFileSync(join(AD, ".konspekt/OPERATING.md"), "utf8") === opBefore);
  check("seed: recorded in the commit message", /OPERATING\.md/.test(git(AD, "log", "-1", "--format=%B")) && adopterHead() !== h);
  r = upgrade();
  check("seed: reported once", !/OPERATING\.md/.test(r.out), r.out);

  // ----- mode: check -----
  let k = kitJson();
  k.mode = "check";
  writeFileSync(join(AD, ".konspekt/kit.json"), JSON.stringify(k, null, 2) + "\n");
  git(AD, "commit", "-q", "-am", "kit: check only");
  up = upstreamCommit("tools/review-units.mjs", (t) => t + "// upstream change 4\n", "kit change 4");
  h = adopterHead();
  r = upgrade();
  check("mode check: reports, exit 0, no commit", /behind/.test(r.out) && r.code === 0 && adopterHead() === h, r.out);
  k.mode = "apply";
  writeFileSync(join(AD, ".konspekt/kit.json"), JSON.stringify(k, null, 2) + "\n");
  git(AD, "commit", "-q", "-am", "kit: apply");

  // ----- the SessionStart adapter -----
  h = adopterHead();
  const hook = spawnSync("bash", [join(AD, ".claude/hooks/kit-upgrade.sh")], { cwd: work, env: { ...GIT_ENV, CLAUDE_PROJECT_DIR: AD }, encoding: "utf8" });
  let hm = {};
  try { hm = JSON.parse((hook.stdout || "").trim()); } catch { /* reported below */ }
  check("adapter: exit 0 with JSON", hook.status === 0 && /upgraded to/.test(hm.systemMessage || ""), (hook.stdout || "") + (hook.stderr || ""));
  check("adapter: applied", adopterHead() !== h && same(join(AD, ".konspekt/lib/review-units.mjs"), join(UP, "tools/review-units.mjs")));
  const hookQuiet = spawnSync("bash", [join(AD, ".claude/hooks/kit-upgrade.sh")], { cwd: work, env: { ...GIT_ENV, CLAUDE_PROJECT_DIR: AD }, encoding: "utf8" });
  check("adapter: silent when current", hookQuiet.status === 0 && (hookQuiet.stdout || "").trim() === "", hookQuiet.stdout);
  const noScript = spawnSync("bash", [join(AD, ".claude/hooks/kit-upgrade.sh")], { cwd: work, env: { ...GIT_ENV, CLAUDE_PROJECT_DIR: work }, encoding: "utf8" });
  check("adapter: silent without the script", noScript.status === 0 && (noScript.stdout || "").trim() === "");

  // ----- offline -----
  k = kitJson();
  const realUpstream = k.upstream;
  k.upstream = join(work, "nowhere").split("\\").join("/");
  writeFileSync(join(AD, ".konspekt/kit.json"), JSON.stringify(k, null, 2) + "\n");
  r = upgrade("--hook");
  check("offline: --hook silent, exit 0", r.out === "" && r.code === 0, r.out);
  r = upgrade();
  check("offline: plain run says skipped", /unreachable/.test(r.out) && r.code === 0, r.out);
  k.upstream = realUpstream;
  writeFileSync(join(AD, ".konspekt/kit.json"), JSON.stringify(k, null, 2) + "\n");

  // ----- off -----
  up = upstreamCommit("tools/review-units.mjs", (t) => t + "// upstream change 5\n", "kit change 5");
  const off = spawnSync("node", [join(AD, ".konspekt/lib/kit-upgrade.mjs")], { cwd: AD, env: { ...GIT_ENV, KONSPEKT_KIT_UPGRADE: "off" }, encoding: "utf8" });
  check("off: env disables it", off.status === 0 && (off.stdout || "").trim() === "", off.stdout);

  // ----- no kit.json -----
  rmSync(join(AD, ".konspekt/kit.json"));
  r = upgrade();
  check("no stamp: explains how to get one", /no \.konspekt\/kit\.json/.test(r.out) && r.code === 0, r.out);
  r = upgrade("--hook");
  check("no stamp: --hook silent", r.out === "", r.out);
  git(AD, "checkout", "--", ".konspekt/kit.json");

  // ----- inside konspekt itself -----
  const self = spawnSync("node", [join(REPO, "tools/kit-upgrade.mjs")], { cwd: REPO, env: GIT_ENV, encoding: "utf8" });
  check("konspekt itself: silent, exit 0", self.status === 0 && (self.stdout || "").trim() === "", self.stdout);
} catch (e) {
  failures.push(`threw: ${e.stack || e}\n${e.stderr || ""}`);
} finally {
  rmSync(work, { recursive: true, force: true });
}

if (failures.length) {
  console.error(`kit-upgrade: ${failures.length} failure(s), ${passed} passed`);
  for (const f of failures) console.error(`  FAIL ${f}`);
  process.exit(1);
}
console.log(`kit-upgrade: ${passed} checks passed`);
