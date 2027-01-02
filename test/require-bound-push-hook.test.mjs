#!/usr/bin/env node
// Test for .claude/hooks/require-bound-push.sh — the PreToolUse hook that runs
// the binding audit before a `git push` and denies the push when the audit
// reports unbound work (task-binding-prepush-gate).
//
// Each case builds a temporary git repository with a konspekt instance
// (binding: required, an empty changed-code log), a copy of
// tools/binding-audit.mjs, and one work commit outside the instance. The bind
// cases then commit a changed.md row naming that work commit. The hook signals
// a denial by printing a JSON object with permissionDecision "deny"; it prints
// nothing when it allows the call. A direct push that lands bound commits on
// the default branch prints a non-blocking {"systemMessage": ...} warning
// (task-direct-push-warning), reported here as "warn"; the pre-push cases run
// .githooks/pre-push with git's stdin line and report "warn" from its stderr.
//
// Run:  node test/require-bound-push-hook.test.mjs   (exit 0 = pass, 1 = fail)
// Requires bash, git and node on PATH.

import { mkdtempSync, mkdirSync, writeFileSync, appendFileSync, copyFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { spawnSync, execFileSync } from "node:child_process";

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = join(HERE, "..");
const HOOK = join(ROOT, ".claude", "hooks", "require-bound-push.sh");
const AUDIT = join(ROOT, "tools", "binding-audit.mjs");

const GIT_ENV = {
  ...process.env,
  GIT_AUTHOR_NAME: "t", GIT_AUTHOR_EMAIL: "t@example.com",
  GIT_COMMITTER_NAME: "t", GIT_COMMITTER_EMAIL: "t@example.com",
  GIT_CONFIG_NOSYSTEM: "1", HOME: tmpdir(),
};

// remoteAt: where refs/remotes/origin/main points — "adopt" (before the work
// commit), "work" (the work commit is already on the remote), "head", or null
// (no remote-tracking ref). branch: check out a new branch at the end.
function repo({ bound, withAudit = true, remoteAt = null, branch = null }) {
  const dir = mkdtempSync(join(tmpdir(), "konspekt-push-hook-"));
  const git = (...a) => execFileSync("git", a, { cwd: dir, env: GIT_ENV, encoding: "utf8" }).trim();
  git("init", "-q", "-b", "main");
  const instance = join(dir, ".konspekt", "instance");
  mkdirSync(join(instance, "changes"), { recursive: true });
  writeFileSync(join(instance, "project.md"), "```yaml\nid: project-t\ngoal: test\nbinding: required\n```\n# t\n");
  writeFileSync(join(instance, "changes", "changed.md"),
    "# Changed code\n\n| entity | commit | file | timestamp |\n|--------|--------|------|-----------|\n");
  if (withAudit) {
    mkdirSync(join(dir, "tools"), { recursive: true });
    copyFileSync(AUDIT, join(dir, "tools", "binding-audit.mjs"));
  }
  git("add", "-A"); git("commit", "-q", "-m", "adopt konspekt");
  const adopt = git("rev-parse", "HEAD");
  mkdirSync(join(dir, "src"), { recursive: true });
  writeFileSync(join(dir, "src", "a.js"), "export const a = 1;\n");
  git("add", "-A"); git("commit", "-q", "-m", "task-a: add a");
  if (bound) {
    const sha = git("rev-parse", "HEAD");
    appendFileSync(join(instance, "changes", "changed.md"), `| task-a | ${sha} | src/a.js | 2026-12-20T00:00:00Z |\n`);
    git("add", "-A"); git("commit", "-q", "-m", "bind");
  }
  const work = git("rev-parse", bound ? "HEAD~1" : "HEAD");
  if (remoteAt) {
    const at = { adopt, work, head: git("rev-parse", "HEAD") }[remoteAt];
    git("update-ref", "refs/remotes/origin/main", at);
    git("symbolic-ref", "refs/remotes/origin/HEAD", "refs/remotes/origin/main");
  }
  if (branch) git("checkout", "-q", "-b", branch);
  return dir;
}

function run(dir, { tool = "Bash", command }) {
  const payload = JSON.stringify({ session_id: "s", tool_name: tool, tool_input: { command } });
  const r = spawnSync("bash", [HOOK], { input: payload, encoding: "utf8", env: { ...GIT_ENV, CLAUDE_PROJECT_DIR: dir } });
  if (r.status !== 0) return `exit ${r.status}: ${r.stderr}`;
  if (/"permissionDecision"\s*:\s*"deny"/.test(r.stdout)) return "deny";
  if (!/"systemMessage"\s*:\s*"Direct push to the default branch with bound commits/.test(r.stdout)) return "allow";
  try { return /task-a: add a/.test(JSON.parse(r.stdout).systemMessage) ? "warn" : "warning without the commit"; }
  catch { return `warning is not valid JSON: ${r.stdout}`; }
}

// .githooks/pre-push: git runs it with the remote name and URL as arguments and
// one "<local ref> <local sha> <remote ref> <remote sha>" line per ref on stdin.
const PRE_PUSH = join(ROOT, ".githooks", "pre-push");
function prePush(dir, { remoteRef = "refs/heads/main", remoteSha = "adopt" }) {
  const git = (...a) => execFileSync("git", a, { cwd: dir, env: GIT_ENV, encoding: "utf8" }).trim();
  const zero = "0".repeat(40);
  const sha = { zero, adopt: git("rev-list", "--max-parents=0", "HEAD") }[remoteSha];
  const line = `refs/heads/main ${git("rev-parse", "HEAD")} ${remoteRef} ${sha}\n`;
  const r = spawnSync("bash", [PRE_PUSH, "origin", "https://example.invalid/r.git"], { cwd: dir, input: line, encoding: "utf8", env: GIT_ENV });
  if (r.status !== 0) return `exit ${r.status}: ${r.stderr}`;
  return /warning — direct push to main with bound commits/.test(r.stderr) ? "warn" : "allow";
}

const CASES = [
  ["unbound work commit, git push: denied", { bound: false }, { command: "git push -u origin main" }, "deny"],
  ["unbound, git with -c options before push: denied", { bound: false }, { command: "git -c push.negotiate=true push" }, "deny"],
  ["unbound, push after cd &&: denied", { bound: false }, { command: "cd repo && git push origin main" }, "deny"],
  ["bound work commit, git push: allowed", { bound: true }, { command: "git push -u origin main" }, "allow"],
  ["unbound, a command that is not a push: allowed", { bound: false }, { command: "git status" }, "allow"],
  ["unbound, git stash push: allowed", { bound: false }, { command: "git stash push" }, "allow"],
  ["unbound, a tool that is not Bash: allowed", { bound: false }, { tool: "Edit", command: "git push" }, "allow"],
  ["Grok run_terminal_command git push is audited", { bound: false }, { tool: "run_terminal_command", command: "git push" }, "deny"],
  ["unbound, no audit script in the repository: allowed", { bound: false, withAudit: false }, { command: "git push" }, "allow"],
  // task-direct-push-warning
  ["bound, git push origin main: warns, not denied", { bound: true, remoteAt: "adopt" }, { command: "git push origin main" }, "warn"],
  ["bound, git push on main with no refspec: warns", { bound: true, remoteAt: "adopt" }, { command: "git push" }, "warn"],
  ["bound, git push origin HEAD:main: warns", { bound: true, remoteAt: "adopt" }, { command: "git push origin HEAD:main" }, "warn"],
  ["bound, git -c options push origin main: warns", { bound: true, remoteAt: "adopt" }, { command: "git -c credential.helper= push origin main" }, "warn"],
  ["bound, push after cd &&: warns", { bound: true, remoteAt: "adopt" }, { command: "cd repo && git push origin main && echo done" }, "warn"],
  ["bound, push to a feature branch: no warning", { bound: true, remoteAt: "adopt" }, { command: "git push -u origin feature" }, "allow"],
  ["bound, on a feature branch, git push: no warning", { bound: true, remoteAt: "adopt", branch: "feature" }, { command: "git push" }, "allow"],
  ["bound, only the bind commit is new: no warning", { bound: true, remoteAt: "work" }, { command: "git push origin main" }, "allow"],
  ["bound, nothing new on main: no warning", { bound: true, remoteAt: "head" }, { command: "git push origin main" }, "allow"],
  ["bound, no remote-tracking ref: no warning", { bound: true }, { command: "git push origin main" }, "allow"],
];

const PRE_PUSH_CASES = [
  ["pre-push: bound commits to main: warns, exit 0", { bound: true, remoteAt: "adopt" }, {}, "warn"],
  ["pre-push: new main branch on the remote: warns from origin/main", { bound: true, remoteAt: "adopt" }, { remoteSha: "zero" }, "warn"],
  ["pre-push: bound commits to another branch: no warning", { bound: true, remoteAt: "adopt" }, { remoteRef: "refs/heads/feature" }, "allow"],
  ["pre-push: only the bind commit is new: no warning", { bound: true, remoteAt: "work" }, { remoteSha: "zero" }, "allow"],
];

const failures = [];
for (const [name, setup, call, want, runner] of [
  ...CASES.map((c) => [...c, run]),
  ...PRE_PUSH_CASES.map((c) => [...c, prePush]),
]) {
  const dir = repo(setup);
  let got;
  try { got = runner(dir, call); } finally { rmSync(dir, { recursive: true, force: true }); }
  const ok = got === want;
  if (!ok) failures.push(`${name}: wanted ${want}, got ${got}`);
  console.log(`${ok ? "ok  " : "FAIL"}  ${name}`);
}
if (failures.length) {
  console.error(`\n${failures.length} failure(s):\n  ` + failures.join("\n  "));
  process.exit(1);
}
console.log(`\n${CASES.length + PRE_PUSH_CASES.length} case(s) passed.`);
