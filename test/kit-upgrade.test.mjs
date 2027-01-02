#!/usr/bin/env node
// Tests for tools/kit-upgrade.mjs and what setup/init.mjs records for it
// (task-kit-self-upgrade, task-kit-upgrade-covers-every-surface).
//
// Each run builds an "upstream" git repository from a copy of this checkout's
// kit sources (setup/, lib/, tools/, .claude/, .githooks/, spec/personas/) and
// an adopter scaffolded from it with --full --persona engineer
// --vendor-persona, whose .konspekt/kit.json follows that upstream by local
// path. The cases change the upstream, one surface at a time, and run the
// adopter's installed .konspekt/lib/kit-upgrade.mjs with the cache in a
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
  else failures.push(`${name}${detail ? `\n    ${String(detail).slice(0, 1500)}` : ""}`);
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
const adRead = (rel) => readFileSync(join(AD, rel), "utf8").replace(/\r\n/g, "\n");
const adWrite = (rel, text) => writeFileSync(join(AD, rel), text);
const adCommit = (msg) => { git(AD, "add", "-A"); git(AD, "commit", "-q", "-m", msg); };
const adopterHead = () => git(AD, "rev-parse", "HEAD");
const lastBody = () => git(AD, "log", "-1", "--format=%B");
const changedIn = (rev = "HEAD") => git(AD, "diff-tree", "--no-commit-id", "--name-only", "-r", rev).split("\n").filter(Boolean);
const kitJson = () => JSON.parse(adRead(".konspekt/kit.json"));
const same = (a, b) => readFileSync(a, "utf8").replace(/\r\n/g, "\n") === readFileSync(b, "utf8").replace(/\r\n/g, "\n");
const upgraded = (r) => /upgraded to/.test(r.out);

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
  adWrite("AGENTS.md", "# Adopter agents\n\nOur own instructions.\n");
  execFileSync("node", [join(UP, "setup/init.mjs"), "--full", "--persona", "engineer", "--vendor-persona", "--upstream", upstreamUrl],
    { cwd: AD, env: GIT_ENV, stdio: "pipe" });
  adCommit("adopt konspekt");

  // ----- the stamp and the scaffold -----
  let kit = kitJson();
  check("stamp: upstream and channel", kit.upstream === upstreamUrl && kit.channel === "main", JSON.stringify(kit).slice(0, 200));
  check("stamp: commit is the upstream head", kit.commit === up, `${kit.commit} vs ${up}`);
  check("stamp: components", JSON.stringify(kit.components) === JSON.stringify(["claude-code", "conformance", "notify"]), String(kit.components));
  check("stamp: records kit and persona files", !!kit.files[".konspekt/lib/kit-upgrade.mjs"] && !!kit.files[".konspekt/spec/personas/engineer/SPEC.md"]);
  check("stamp: no seed or merged file recorded", !kit.files[".konspekt/notify.yml"] && !kit.files[".claude/settings.json"]);
  check("stamp: a --full scaffold counts as synced", kit.managed === true);
  check("scaffold: stanza marked, own text kept", /Our own instructions\./.test(adRead("AGENTS.md")) && adRead("AGENTS.md").includes("<!-- konspekt:begin stanza -->"));
  check("scaffold: OPERATING.md sections marked", adRead(".konspekt/OPERATING.md").includes("<!-- konspekt:begin operating:review-units -->"));
  check("scaffold: git rules", /\/\.claude\/hooks\/\*\* text eol=lf/.test(adRead(".gitattributes")) && /\.claude\/\.binding\//.test(adRead(".gitignore")));

  // ----- current -----
  let h = adopterHead();
  let r = upgrade();
  check("current: says so", /current/.test(r.out) && r.code === 0, r.out + r.err);
  check("current: no commit", adopterHead() === h);
  r = upgrade("--hook");
  check("current: --hook prints nothing", r.out === "" && r.code === 0, r.out);

  // ----- upstream moved without touching the kit -----
  up = upstreamCommit("README.md", () => "upstream readme\n", "docs only");
  r = upgrade();
  check("non-kit change: no change here", /changes nothing here/.test(r.out) && adopterHead() === h, r.out + r.err);
  r = upgrade();
  check("non-kit change: remembered, not staged again", /changes nothing here/.test(r.out) && adopterHead() === h, r.out);

  // ----- a projected kit file changed upstream -----
  up = upstreamCommit("tools/binding-audit.mjs", (t) => t + "// upstream change 1\n", "kit change");
  r = upgrade();
  check("file: upgraded", upgraded(r) && r.code === 0, r.out + r.err);
  check("file: one new commit", git(AD, "rev-list", "--count", `${h}..HEAD`) === "1");
  check("file: subject", git(AD, "log", "-1", "--format=%s") === `konspekt(kit): upgrade to ${up.slice(0, 12)}`);
  check("file: signed off", /Signed-off-by: t <t@example.com>/.test(lastBody()), lastBody());
  check("file: replaced", same(join(AD, ".konspekt/lib/binding-audit.mjs"), join(UP, "tools/binding-audit.mjs")));
  check("file: stamp moved to the upstream head", kitJson().commit === up);
  check("file: commit holds the file and the stamp only",
    JSON.stringify(changedIn().sort()) === JSON.stringify([".konspekt/kit.json", ".konspekt/lib/binding-audit.mjs"]), changedIn().join(", "));
  check("file: working tree clean", git(AD, "status", "--porcelain", "--untracked-files=no") === "");
  const audit = spawnSync("node", [join(AD, ".konspekt/lib/binding-audit.mjs")], { cwd: AD, env: GIT_ENV, encoding: "utf8" });
  check("binding: instance is binding: required with a changed-code log",
    /^binding:\s*required/m.test(adRead(".konspekt/instance/project.md")) && existsSync(join(AD, ".konspekt/instance/changes/changed.md")));
  check("binding: audit passes the upgrade commit", audit.status === 0, (audit.stdout || "") + (audit.stderr || ""));
  h = adopterHead();
  r = upgrade();
  check("file: current afterwards", /current/.test(r.out) && adopterHead() === h, r.out);

  // ----- --check reports and writes nothing -----
  up = upstreamCommit("lib/authority.mjs", (t) => t + "// upstream change 2\n", "kit change 2");
  r = upgrade("--check");
  check("--check: exit 1, lists the file", r.code === 1 && /update \.konspekt\/lib\/authority\.mjs/.test(r.out), `${r.code} ${r.out}`);
  check("--check: no commit, no write", adopterHead() === h && !same(join(AD, ".konspekt/lib/authority.mjs"), join(UP, "lib/authority.mjs")));

  // ----- an uncommitted change to a file it would write blocks the apply -----
  appendFileSync(join(AD, ".konspekt/lib/authority.mjs"), "// local, uncommitted\n");
  r = upgrade("--hook");
  let msg = {};
  try { msg = JSON.parse(r.out); } catch { /* reported below */ }
  check("dirty: --hook prints JSON", typeof msg.systemMessage === "string", JSON.stringify(r));
  check("dirty: not applied, names the file", /not applied/.test(msg.systemMessage || "") && /authority\.mjs/.test(msg.systemMessage || ""), msg.systemMessage);
  check("dirty: additionalContext carries the same text", msg.hookSpecificOutput?.additionalContext === msg.systemMessage);
  check("dirty: no commit, local edit intact", adopterHead() === h && adRead(".konspekt/lib/authority.mjs").includes("local, uncommitted"));
  git(AD, "checkout", "--", ".konspekt/lib/authority.mjs");
  // Uncommitted work elsewhere does not block it.
  appendFileSync(join(AD, ".konspekt/instance/project.md"), "\nlocal note\n");
  r = upgrade();
  check("other dirt: applied anyway", upgraded(r), r.out + r.err);
  check("other dirt: left uncommitted and out of the commit",
    adRead(".konspekt/instance/project.md").includes("local note") && !changedIn().includes(".konspekt/instance/project.md"));
  git(AD, "checkout", "--", ".konspekt/instance/project.md");

  // ----- a committed local edit is kept -----
  appendFileSync(join(AD, ".konspekt/lib/validate.mjs"), "// local customization\n");
  adCommit("customize validate");
  up = upstreamCommit("lib/validate.mjs", (t) => t + "// upstream change 3\n", "kit change 3");
  r = upgrade();
  const v = adRead(".konspekt/lib/validate.mjs");
  check("local edit: kept and reported", v.includes("local customization") && !v.includes("upstream change 3") && /Kept, edited/.test(r.out) && /validate\.mjs/.test(r.out), r.out);
  up = upstreamCommit("tools/review-units.mjs", (t) => t + "// upstream change 3b\n", "kit change 3b");
  r = upgrade();
  check("local edit: still kept at the next upgrade", upgraded(r) && adRead(".konspekt/lib/validate.mjs").includes("local customization") && /validate\.mjs/.test(r.out), r.out);

  // ----- settings.json: a changed hook entry reaches the adopter -----
  const settings = JSON.parse(adRead(".claude/settings.json"));
  settings.hooks.PreToolUse.push({ matcher: "Bash", hooks: [{ type: "command", command: "echo adopter-own-hook" }] });
  settings.permissions = { allow: ["Bash(ls:*)"] };
  adWrite(".claude/settings.json", JSON.stringify(settings, null, 2) + "\n");
  adCommit("adopter settings");
  up = upstreamCommit(".claude/settings.json", (t) => t.replace("Bash|run_terminal_command|Shell", "Bash|run_terminal_command|Shell|NewShellTool"), "hook matcher change");
  r = upgrade();
  const s2 = JSON.parse(adRead(".claude/settings.json"));
  const pushGroups = s2.hooks.PreToolUse.filter((g) => g.hooks.some((x) => /require-bound-push/.test(x.command)));
  check("settings: upgraded", upgraded(r) && changedIn().includes(".claude/settings.json"), r.out + r.err);
  check("settings: matcher updated, not duplicated", pushGroups.length === 1 && /NewShellTool/.test(pushGroups[0].matcher), JSON.stringify(pushGroups));
  check("settings: adopter hook and keys kept",
    s2.hooks.PreToolUse.some((g) => g.hooks.some((x) => x.command === "echo adopter-own-hook")) && s2.permissions?.allow?.[0] === "Bash(ls:*)");

  // ----- the AGENTS.md stanza -----
  up = upstreamCommit("setup/templates/AGENTS-stanza.md", (t) => t.replace(/\s*$/, "\n- Upstream stanza addition.\n"), "stanza change");
  r = upgrade();
  check("stanza: updated inside the markers", upgraded(r) && /Upstream stanza addition\./.test(adRead("AGENTS.md")), r.out + r.err);
  check("stanza: own text kept", adRead("AGENTS.md").startsWith("# Adopter agents\n\nOur own instructions."), adRead("AGENTS.md").slice(0, 200));

  // ----- OPERATING.md sections -----
  // The adopter takes § Human vocabulary as its own policy: markers removed, text edited.
  let op = adRead(".konspekt/OPERATING.md")
    .replace("<!-- konspekt:begin operating:human-vocabulary -->\n", "")
    .replace("<!-- konspekt:end operating:human-vocabulary -->\n", "")
    .replace("## Human vocabulary\n", "## Human vocabulary\n\nOur own vocabulary rule.\n");
  adWrite(".konspekt/OPERATING.md", op);
  adCommit("own the vocabulary section");
  up = upstreamCommit("setup/templates/OPERATING.md",
    (t) => t.replace("## Review units\n", "## Review units\n\nUpstream review-units sentence.\n")
      .replace("## Human vocabulary\n", "## Human vocabulary\n\nUpstream vocabulary sentence.\n")
      .replace(/\s*$/, "\n\n## Upstream new section\n\nNew section body.\n"),
    "operating change");
  r = upgrade();
  op = adRead(".konspekt/OPERATING.md");
  check("operating: upgraded", upgraded(r), r.out + r.err);
  check("operating: marked section updated", op.includes("Upstream review-units sentence."));
  check("operating: adopter's section kept and reported",
    op.includes("Our own vocabulary rule.") && !op.includes("Upstream vocabulary sentence.") && /Human vocabulary differs from the seed/.test(r.out), r.out);
  check("operating: new section added with markers", op.includes("<!-- konspekt:begin operating:upstream-new-section -->") && op.includes("New section body."));

  // ----- git rules -----
  adWrite(".gitignore", adRead(".gitignore") + "\nnode_modules/\n");
  adCommit("own ignore line");
  up = upstreamCommit("setup/kit-surfaces.mjs", (t) => t.replace('".claude/.binding/",', '".claude/.binding/",\n      ".konspekt/cache-extra/",'), "git rule change");
  r = upgrade();
  check("git rules: block updated, own line kept",
    upgraded(r) && /\.konspekt\/cache-extra\//.test(adRead(".gitignore")) && /node_modules\//.test(adRead(".gitignore")), r.out + r.err + adRead(".gitignore"));

  // ----- vendored persona layer -----
  up = upstreamCommit("spec/personas/engineer/SPEC.md", (t) => t + "\nUpstream persona addition.\n", "persona change");
  r = upgrade();
  check("persona: layer updated", upgraded(r) && /Upstream persona addition\./.test(adRead(".konspekt/spec/personas/engineer/SPEC.md")), r.out + r.err);

  // ----- a file the kit no longer ships -----
  const manifest = "setup/components/conformance/manifest.yml";
  upstreamCommit("tools/extra-tool.mjs", () => "// extra\n", "extra tool");
  up = upstreamCommit(manifest, (t) => t.replace("  - from: ../../../tools/kit-upgrade.mjs\n", "  - from: ../../../tools/extra-tool.mjs\n    to: .konspekt/lib/extra-tool.mjs\n  - from: ../../../tools/kit-upgrade.mjs\n"), "ship extra");
  // An untracked file that already holds the upgraded content (an earlier
  // installer left it) does not block the upgrade.
  adWrite(".konspekt/lib/extra-tool.mjs", "// extra\n");
  r = upgrade();
  check("retire: new file added", upgraded(r) && existsSync(join(AD, ".konspekt/lib/extra-tool.mjs")), r.out + r.err);
  check("untracked identical file: committed, not a conflict", changedIn().includes(".konspekt/lib/extra-tool.mjs") && git(AD, "status", "--porcelain", "--", ".konspekt/lib/extra-tool.mjs") === "");
  up = upstreamCommit(manifest, (t) => t.replace("  - from: ../../../tools/extra-tool.mjs\n    to: .konspekt/lib/extra-tool.mjs\n", ""), "drop extra");
  r = upgrade();
  check("retire: dropped file removed", upgraded(r) && !existsSync(join(AD, ".konspekt/lib/extra-tool.mjs")) && /remove \.konspekt\/lib\/extra-tool\.mjs/.test(lastBody()), r.out + r.err);

  // ----- a missing instance log is seeded -----
  git(AD, "rm", "-q", ".konspekt/instance/checkpoints/checkpoints.md");
  git(AD, "commit", "-q", "-m", "drop checkpoint log");
  up = upstreamCommit("lib/authority.mjs", (t) => t + "// upstream change 4\n", "kit change 4");
  r = upgrade();
  check("logs: checkpoint log seeded", upgraded(r) && existsSync(join(AD, ".konspekt/instance/checkpoints/checkpoints.md")), r.out + r.err);

  // ----- a repository scaffolded before markers existed -----
  let agents = adRead("AGENTS.md").replace("<!-- konspekt:begin stanza -->\n", "").replace("<!-- konspekt:end stanza -->\n", "");
  adWrite("AGENTS.md", agents);
  adWrite(".konspekt/OPERATING.md", adRead(".konspekt/OPERATING.md").replace(/<!-- konspekt:(begin|end) operating:[\w-]+ -->\n/g, ""));
  const k0 = kitJson();
  delete k0.managed;
  adWrite(".konspekt/kit.json", JSON.stringify(k0, null, 2) + "\n");
  adCommit("simulate an unmarked adopter");
  h = adopterHead();
  r = upgrade();
  check("migration: committed without an upstream change", upgraded(r) && adopterHead() !== h, r.out + r.err);
  check("migration: stanza marked, text unchanged",
    adRead("AGENTS.md").includes("<!-- konspekt:begin stanza -->") && adRead("AGENTS.md").replace(/<!-- konspekt:(begin|end) stanza -->\n/g, "") === agents,
    JSON.stringify([adRead("AGENTS.md"), agents]));
  check("migration: equal sections marked, own section left unmarked",
    adRead(".konspekt/OPERATING.md").includes("<!-- konspekt:begin operating:review-units -->") && !adRead(".konspekt/OPERATING.md").includes("operating:human-vocabulary"));
  check("migration: stamp records the sync", kitJson().managed === true);
  h = adopterHead();
  r = upgrade();
  check("migration: current afterwards", /current/.test(r.out) && adopterHead() === h, r.out);

  // ----- mode: check -----
  let k = kitJson();
  k.mode = "check";
  adWrite(".konspekt/kit.json", JSON.stringify(k, null, 2) + "\n");
  adCommit("kit: check only");
  up = upstreamCommit("tools/review-units.mjs", (t) => t + "// upstream change 5\n", "kit change 5");
  h = adopterHead();
  r = upgrade();
  check("mode check: reports, exit 0, no commit", /behind/.test(r.out) && r.code === 0 && adopterHead() === h, r.out);
  k.mode = "apply";
  adWrite(".konspekt/kit.json", JSON.stringify(k, null, 2) + "\n");
  adCommit("kit: apply");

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
  adWrite(".konspekt/kit.json", JSON.stringify(k, null, 2) + "\n");
  r = upgrade("--hook");
  check("offline: --hook silent, exit 0", r.out === "" && r.code === 0, r.out);
  r = upgrade();
  check("offline: plain run says skipped", /unreachable/.test(r.out) && r.code === 0, r.out);
  k.upstream = realUpstream;
  adWrite(".konspekt/kit.json", JSON.stringify(k, null, 2) + "\n");

  // ----- off -----
  up = upstreamCommit("tools/review-units.mjs", (t) => t + "// upstream change 6\n", "kit change 6");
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
