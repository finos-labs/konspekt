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
// nothing when it allows the call.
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

function repo({ bound, withAudit = true }) {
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
  mkdirSync(join(dir, "src"), { recursive: true });
  writeFileSync(join(dir, "src", "a.js"), "export const a = 1;\n");
  git("add", "-A"); git("commit", "-q", "-m", "task-a: add a");
  if (bound) {
    const sha = git("rev-parse", "HEAD");
    appendFileSync(join(instance, "changes", "changed.md"), `| task-a | ${sha} | src/a.js | 2026-12-20T00:00:00Z |\n`);
    git("add", "-A"); git("commit", "-q", "-m", "bind");
  }
  return dir;
}

function run(dir, { tool = "Bash", command }) {
  const payload = JSON.stringify({ session_id: "s", tool_name: tool, tool_input: { command } });
  const r = spawnSync("bash", [HOOK], { input: payload, encoding: "utf8", env: { ...GIT_ENV, CLAUDE_PROJECT_DIR: dir } });
  if (r.status !== 0) return `exit ${r.status}: ${r.stderr}`;
  return /"permissionDecision"\s*:\s*"deny"/.test(r.stdout) ? "deny" : "allow";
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
];

const failures = [];
for (const [name, setup, call, want] of CASES) {
  const dir = repo(setup);
  let got;
  try { got = run(dir, call); } finally { rmSync(dir, { recursive: true, force: true }); }
  const ok = got === want;
  if (!ok) failures.push(`${name}: wanted ${want}, got ${got}`);
  console.log(`${ok ? "ok  " : "FAIL"}  ${name}`);
}
if (failures.length) {
  console.error(`\n${failures.length} failure(s):\n  ` + failures.join("\n  "));
  process.exit(1);
}
console.log(`\n${CASES.length} case(s) passed.`);
