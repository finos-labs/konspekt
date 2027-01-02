#!/usr/bin/env node
// konspekt kit upgrade — detect and apply upstream kit changes at session open
//
// An adopter gets the kit (the checker, the binding audit, hooks, skills,
// workflows, and its parts of AGENTS.md, OPERATING.md, settings.json,
// .gitattributes and .gitignore) from konspekt's setup/init.mjs. This script
// keeps all of it current without anyone revendoring by hand
// (task-kit-self-upgrade, task-kit-upgrade-covers-every-surface). It needs Node
// and git and nothing from any agent tool: AGENTS.md § Session open tells every
// agent to run it, and a tool with session hooks may run it from one
// (.claude/hooks/kit-upgrade.sh for Claude Code and Grok Build).
//
// What it does, in order:
//   1. Reads .konspekt/kit.json, written by init.mjs: the upstream repository,
//      its channel (a branch), the commit the kit came from, the installed
//      components and a hash of each installed file.
//   2. `git ls-remote` on the channel. When the head is the kit's commit (and
//      the managed surfaces have been synced once), the kit is current.
//   3. Brings a shallow, sparse copy of the upstream kit in a user-level cache
//      ($KONSPEKT_CACHE, else ~/.konspekt/cache) to that head, with LF line
//      endings whatever the local git config.
//   4. Stages the committed (HEAD) versions of this repository's kit-related
//      files in a scratch directory and runs the cached init.mjs there: each
//      installed component with --add --force, then --sync-managed. The
//      difference between the stage and HEAD is the upgrade. Deciding it in a
//      scratch copy means init.mjs alone defines how each surface is updated,
//      and uncommitted work in this repository plays no part in the decision.
//   5. Writes that difference into this repository and commits it on the
//      current branch, signed off, as "konspekt(kit): upgrade to <sha>". It
//      does not push.
//
// What it leaves alone: a kit file whose committed content differs from the
// hash recorded in kit.json was edited here, so it keeps that content and is
// reported. Text outside the konspekt markers of a shared file is never changed
// (setup/kit-surfaces.mjs). When a file the upgrade would write has
// uncommitted changes, or a merge, rebase or cherry-pick is in progress, or HEAD
// is detached, it reports the update and changes nothing.
//
// It never fails a session: every git or network failure ends the run with exit
// 0, silently under --hook and --quiet. Each network step has a timeout
// ($KONSPEKT_KIT_TIMEOUT seconds for the clone or fetch, default 60; ls-remote
// 10). A repository whose kit was found current for an upstream head is not
// staged again for that head (the cache remembers it). It does nothing in the
// konspekt repository itself, where the kit is source. It is off when
// $KONSPEKT_KIT_UPGRADE is "off" or kit.json has "mode": "off"; "mode":
// "check" reports and never applies.
//
// Usage:
//   node .konspekt/lib/kit-upgrade.mjs [--check] [--hook] [--quiet]
//   --check  report what would change; write nothing; exit 1 when behind
//   --hook   print one JSON object for a session-start hook (systemMessage and
//            additionalContext), and only when there is something to say
//   --quiet  print nothing when the kit is current or the check was skipped

import {
  existsSync, readFileSync, writeFileSync, mkdirSync, rmSync, statSync, readdirSync, mkdtempSync,
} from "node:fs";
import { execFileSync, spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import { homedir, tmpdir } from "node:os";
import { join, dirname, relative, sep } from "node:path";
import { fileURLToPath } from "node:url";

const argv = process.argv.slice(2);
const CHECK = argv.includes("--check");
const HOOK = argv.includes("--hook");
const QUIET = HOOK || argv.includes("--quiet");
const KIT_FILE = ".konspekt/kit.json";
const SPARSE = ["setup", "lib", "tools", ".claude", ".githooks", "spec/personas"];
const FETCH_TIMEOUT = (Number(process.env.KONSPEKT_KIT_TIMEOUT) || 60) * 1000;
const LS_TIMEOUT = Math.min(10000, FETCH_TIMEOUT);

// Git never prompts here: a credential dialog at session open would hang it.
const GIT_ENV = { ...process.env, GIT_TERMINAL_PROMPT: "0", GCM_INTERACTIVE: "never" };

const lf = (s) => s.replace(/\r\n/g, "\n");
const textHash = (s) => createHash("sha256").update(lf(s)).digest("hex");
const short = (sha) => (sha || "").slice(0, 12);

function git(args, opts = {}) {
  return execFileSync("git", args, {
    encoding: "utf8", stdio: ["ignore", "pipe", "pipe"], env: GIT_ENV, maxBuffer: 64 * 1024 * 1024, ...opts,
  }).trim();
}

// ----- output -----
function say(lines, { always = false } = {}) {
  const text = lines.filter((l) => l !== null && l !== undefined).join("\n");
  if (!text) return;
  if (HOOK) {
    if (!always) return;
    console.log(JSON.stringify({
      systemMessage: text,
      hookSpecificOutput: { hookEventName: "SessionStart", additionalContext: text },
    }));
    return;
  }
  if (QUIET && !always) return;
  console.log(text);
}
function done(code = 0) { process.exit(code); }

// ----- where we are -----
function findRepoRoot(start) {
  let d = start;
  for (;;) {
    if (existsSync(join(d, ".konspekt", "instance"))) return d;
    const up = dirname(d);
    if (up === d) return null;
    d = up;
  }
}
const root = findRepoRoot(dirname(fileURLToPath(import.meta.url))) || findRepoRoot(process.cwd());
if (!root) done(0);
// The konspekt repository is the kit's source, not an adopter of it.
if (existsSync(join(root, "setup", "components", "conformance", "manifest.yml"))) done(0);
if ((process.env.KONSPEKT_KIT_UPGRADE || "").toLowerCase() === "off") done(0);

const kitPath = join(root, KIT_FILE);
if (!existsSync(kitPath)) {
  say([
    "konspekt kit: no .konspekt/kit.json, so the kit cannot follow upstream. Reinstall it once from a",
    "konspekt clone (node <konspekt>/setup/init.mjs --add <component> --force for each installed",
    "component); every install writes kit.json.",
  ]);
  done(0);
}
let kit;
try { kit = JSON.parse(readFileSync(kitPath, "utf8")); } catch {
  say(["konspekt kit: .konspekt/kit.json is not valid JSON; check skipped."]);
  done(0);
}
const mode = kit.mode || "apply";
if (mode === "off") done(0);
const upstream = kit.upstream;
const channel = kit.channel || "main";
if (!upstream || !Array.isArray(kit.components) || !kit.components.length) {
  say(["konspekt kit: .konspekt/kit.json names no upstream or no components; check skipped."]);
  done(0);
}

// ----- 1. upstream head -----
let head;
try {
  const out = git(["ls-remote", upstream, `refs/heads/${channel}`], { timeout: LS_TIMEOUT });
  head = out.split(/\s+/)[0];
} catch { head = null; }
if (!head) {
  say([`konspekt kit: ${upstream} (${channel}) unreachable; check skipped.`]);
  done(0);
}
if (head === kit.commit && kit.managed) {
  say([`konspekt kit: current (${short(head)}).`]);
  done(0);
}

// ----- 2. the cached upstream copy -----
const cacheRoot = process.env.KONSPEKT_CACHE || join(homedir() || tmpdir(), ".konspekt", "cache");
const slug = upstream.replace(/^[a-z+]+:\/\//i, "").replace(/[^A-Za-z0-9._-]+/g, "_") + "@" + channel.replace(/[^A-Za-z0-9._-]+/g, "_");
const cache = join(cacheRoot, slug);
const lock = cache + ".lock";

// What an earlier run found: repository root -> the upstream head and HEAD
// commit it found the kit current for. A run for the same pair stops early.
const checkedFile = join(cacheRoot, "checked.json");
const headCommit = (() => { try { return git(["rev-parse", "HEAD"], { cwd: root }); } catch { return null; } })();
const checkedKey = root.split(sep).join("/");
function readChecked() { try { return JSON.parse(readFileSync(checkedFile, "utf8")); } catch { return {}; } }
function markChecked() {
  if (!headCommit) return;
  const all = readChecked();
  all[checkedKey] = { head, commit: headCommit };
  try { mkdirSync(cacheRoot, { recursive: true }); writeFileSync(checkedFile, JSON.stringify(all, null, 2) + "\n"); } catch { /* best effort */ }
}
{
  const c = readChecked()[checkedKey];
  if (c && c.head === head && c.commit === headCommit && !CHECK) {
    say([`konspekt kit: current (${short(kit.commit)}; upstream ${short(head)} changes nothing here).`]);
    done(0);
  }
}

function takeLock() {
  mkdirSync(cacheRoot, { recursive: true });
  try { mkdirSync(lock); return true; } catch {
    // Another session is refreshing this cache. A lock older than ten minutes
    // belongs to a run that died; take it over.
    try {
      if (Date.now() - statSync(lock).mtimeMs > 10 * 60 * 1000) {
        rmSync(lock, { recursive: true, force: true });
        mkdirSync(lock);
        return true;
      }
    } catch { /* fall through */ }
    return false;
  }
}

// The cache is checked out with LF endings whatever core.autocrlf says, so the
// files init.mjs copies from it are byte-identical to upstream's (a CRLF hook
// script fails under bash).
function freshClone() {
  rmSync(cache, { recursive: true, force: true });
  git(["-c", "core.autocrlf=false", "-c", "core.eol=lf", "clone", "--quiet",
    "--config", "core.autocrlf=false", "--config", "core.eol=lf",
    "--depth", "1", "--branch", channel, "--single-branch", "--filter=blob:none", "--sparse", upstream, cache],
  { timeout: FETCH_TIMEOUT });
  git(["-C", cache, "sparse-checkout", "set", ...SPARSE], { timeout: FETCH_TIMEOUT });
}

function syncCache() {
  if (existsSync(join(cache, ".git"))) {
    try {
      if (git(["-C", cache, "config", "core.autocrlf"]) !== "false") throw new Error("older cache");
      if (git(["-C", cache, "rev-parse", "HEAD"]) === head) return;
      git(["-C", cache, "fetch", "--quiet", "--depth", "1", "origin", channel], { timeout: FETCH_TIMEOUT });
      git(["-C", cache, "reset", "--quiet", "--hard", "FETCH_HEAD"], { timeout: FETCH_TIMEOUT });
      return;
    } catch { /* a damaged or older cache: clone again */ }
  }
  freshClone();
}

if (!takeLock()) done(0);
let cachedHead;
try {
  syncCache();
  cachedHead = git(["-C", cache, "rev-parse", "HEAD"]);
} catch {
  rmSync(lock, { recursive: true, force: true });
  say([`konspekt kit: could not fetch ${upstream} (${channel}); check skipped.`]);
  done(0);
}
const cacheInit = join(cache, "setup", "init.mjs");
let stage = null;

// ----- staging -----

// HEAD paths the kit may read or write: everything under .konspekt/ except the
// instance (of which init.mjs reads project.md and seeds missing logs), the
// .claude/ hooks, skills and settings, git hooks, workflows, and the shared
// files at the root.
const ROOT_FILES = new Set([
  "AGENTS.md", "CLAUDE.md", "GEMINI.md", ".gitattributes", ".gitignore",
  ".github/copilot-instructions.md", ".windsurfrules", ".cursor/rules/konspekt.mdc",
]);
const INSTANCE_FILES = new Set([
  ".konspekt/instance/project.md",
  ".konspekt/instance/checkpoints/checkpoints.md",
  ".konspekt/instance/transitions/transitions.md",
]);
function isKitPath(p) {
  if (ROOT_FILES.has(p) || INSTANCE_FILES.has(p)) return true;
  if (p.startsWith(".konspekt/")) return !p.startsWith(".konspekt/instance/");
  return p.startsWith(".claude/hooks/") || p.startsWith(".claude/skills/") || p === ".claude/settings.json"
    || p.startsWith(".githooks/") || p.startsWith(".github/workflows/");
}

// { path -> committed text } for the kit paths at HEAD, read in one git call.
function committedKitFiles() {
  const names = git(["ls-tree", "-r", "-z", "--name-only", "HEAD"], { cwd: root }).split("\0").filter((p) => p && isKitPath(p));
  const out = new Map();
  if (!names.length) return out;
  const r = spawnSync("git", ["cat-file", "--batch"], {
    cwd: root, env: GIT_ENV, input: names.map((n) => `HEAD:${n}`).join("\n") + "\n", maxBuffer: 256 * 1024 * 1024,
  });
  if (r.status !== 0) throw new Error("git cat-file failed");
  const buf = r.stdout;
  let pos = 0;
  for (const name of names) {
    const nl = buf.indexOf(0x0a, pos);
    const header = buf.slice(pos, nl).toString("utf8").split(" ");
    pos = nl + 1;
    if (header[1] !== "blob") continue; // a submodule or a missing entry
    const size = Number(header[2]);
    out.set(name, buf.slice(pos, pos + size).toString("utf8"));
    pos += size + 1;
  }
  return out;
}

function walk(dir, base = dir, out = []) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p, base, out);
    else out.push(relative(base, p).split(sep).join("/"));
  }
  return out;
}

function initIn(dir, args) {
  return execFileSync("node", [cacheInit, ...args], { cwd: dir, encoding: "utf8", stdio: ["ignore", "pipe", "pipe"], env: GIT_ENV });
}

function run() {
  if (!existsSync(cacheInit)) {
    say([`konspekt kit: ${upstream} (${channel}) has no setup/init.mjs; check skipped.`]);
    return;
  }
  if (!headCommit) { say(["konspekt kit: no commits yet; check skipped."]); return; }

  // ----- 3. the upgrade, decided in a scratch copy of HEAD -----
  const before = committedKitFiles();
  if (!before.has(".konspekt/instance/project.md")) {
    say(["konspekt kit: .konspekt/instance/project.md is not committed; check skipped."]);
    return;
  }
  stage = mkdtempSync(join(cacheRoot, "stage-"));
  for (const [p, text] of before) {
    mkdirSync(dirname(join(stage, p)), { recursive: true });
    writeFileSync(join(stage, p), text);
  }
  const components = [];
  const gone = [];
  for (const id of kit.components) {
    let manifest;
    try { manifest = JSON.parse(initIn(stage, ["--manifest-json", id])); } catch {
      say([`konspekt kit: could not read component "${id}" from the upstream copy; check skipped.`]);
      return;
    }
    if (manifest.missing) gone.push(id); else components.push(id);
  }
  const notes = [];
  try {
    for (const id of components) initIn(stage, ["--add", id, "--force", "--no-git-config", "--upstream", upstream, "--channel", channel]);
    const out = initIn(stage, ["--sync-managed", "--upstream", upstream, "--channel", channel]);
    for (const l of out.split("\n")) if (/^NOTE\s/.test(l)) notes.push(l.replace(/^NOTE\s+/, ""));
  } catch (e) {
    say(["konspekt kit: the upstream installer failed in a scratch copy; nothing changed here.", String(e.stderr || e.message).trim()], { always: true });
    return;
  }

  // Files edited here keep their committed content.
  const kept = [];
  for (const [p, recorded] of Object.entries(kit.files || {})) {
    if (!before.has(p)) continue;
    const mine = before.get(p);
    if (textHash(mine) === recorded) continue;
    const staged = existsSync(join(stage, p)) ? readFileSync(join(stage, p), "utf8") : null;
    if (staged !== null && lf(staged) === lf(mine)) continue;
    writeFileSync(join(stage, p), mine);
    kept.push(p);
  }

  const after = new Set(walk(stage));
  const add = [], update = [], remove = [];
  for (const p of after) {
    const text = readFileSync(join(stage, p), "utf8");
    if (!before.has(p)) add.push(p);
    else if (lf(before.get(p)) !== lf(text)) update.push(p);
  }
  for (const p of before.keys()) if (!after.has(p)) remove.push(p);
  // A kit.json that changed only in its commit field is no upgrade on its own.
  const updated = update.filter((p) => p !== KIT_FILE);
  const real = [...add, ...updated, ...remove];
  const managedFirst = !kit.managed;

  const keptLines = kept.length ? ["Kept, edited in this repository (merge upstream's change by hand):", ...kept.map((k) => `- ${k}`)] : [];
  const noteLines = notes.length ? ["Notes:", ...notes.map((n) => `- ${n}`)] : [];
  const goneLines = gone.length ? [`Components no longer upstream (left installed): ${gone.join(", ")}`] : [];

  if (!real.length && !managedFirst) {
    say([`konspekt kit: current (${short(kit.commit)}; upstream ${short(cachedHead)} changes nothing here).`, ...keptLines]);
    markChecked();
    return;
  }

  const list = [...updated.map((p) => `- update ${p}`), ...add.map((p) => `- add ${p}`), ...remove.map((p) => `- remove ${p}`)];
  const summary = `${updated.length} file(s) to update, ${add.length} to add, ${remove.length} to remove`;
  if (CHECK || mode === "check") {
    say([
      `konspekt kit: behind ${upstream} (${channel}) at ${short(cachedHead)}: ${summary}.`,
      ...list, ...keptLines, ...noteLines, ...goneLines,
      "Apply with:  node .konspekt/lib/kit-upgrade.mjs",
    ], { always: true });
    if (CHECK) process.exitCode = 1; // exit after the lock is released
    return;
  }

  // ----- 4. apply -----
  const repo = (args, opts) => git(args, { cwd: root, ...opts });
  const blocked = (why) => {
    say([
      `konspekt kit: update available (${short(cachedHead)}: ${summary}), not applied: ${why}.`,
      "Resolve that, then run:  node .konspekt/lib/kit-upgrade.mjs",
    ], { always: true });
  };
  try { repo(["symbolic-ref", "-q", "HEAD"]); } catch { blocked("HEAD is detached"); return; }
  for (const marker of ["MERGE_HEAD", "CHERRY_PICK_HEAD", "REVERT_HEAD", "rebase-merge", "rebase-apply"]) {
    const p = repo(["rev-parse", "--git-path", marker]);
    if (existsSync(join(root, p)) || existsSync(p)) { blocked(`a ${marker.replace(/_HEAD$/, "").toLowerCase()} is in progress`); return; }
  }
  const paths = [...add, ...update, ...remove];
  // A path with uncommitted changes blocks the apply only when its working
  // content differs from what the upgrade writes there (an untracked file that
  // already holds the upgraded content, for example one an earlier installer
  // left, is no conflict).
  const wanted = (p) => (remove.includes(p) ? null : readFileSync(join(stage, p), "utf8"));
  const working = (p) => (existsSync(join(root, p)) ? readFileSync(join(root, p), "utf8") : null);
  // -z output, untrimmed: each entry is "XY <path>\0" (a rename adds its source
  // as a second entry, which the filter below reads like any other path).
  const status = execFileSync("git", ["status", "--porcelain", "-z", "--untracked-files=all", "--", ...paths],
    { cwd: root, encoding: "utf8", stdio: ["ignore", "pipe", "pipe"], env: GIT_ENV });
  const dirty = status.split("\0").filter((e) => e.length > 3).map((e) => e.slice(3)).filter((p) => paths.includes(p)).filter((p) => {
    const w = working(p), t = wanted(p);
    return !(w === t || (w !== null && t !== null && lf(w) === lf(t)));
  });
  if (dirty.length) {
    blocked(`files it would write have uncommitted changes (${dirty.join(", ")})`);
    return;
  }

  for (const p of [...add, ...update]) {
    mkdirSync(dirname(join(root, p)), { recursive: true });
    writeFileSync(join(root, p), readFileSync(join(stage, p)));
  }
  for (const p of remove) rmSync(join(root, p), { force: true });
  try {
    repo(["add", "-A", "--", ...paths]);
    // New hook scripts get the execute bit in git (Windows cannot set it on
    // disk).
    const exec = add.filter((p) => /^\.githooks\/|^\.claude\/hooks\/.*\.sh$/.test(p));
    if (exec.length) repo(["update-index", "--chmod=+x", "--", ...exec]);
    const msg = [
      `konspekt(kit): upgrade to ${short(cachedHead)}`,
      "",
      `Upstream ${upstream} (${channel}) at ${cachedHead}, applied by`,
      ".konspekt/lib/kit-upgrade.mjs (task-kit-self-upgrade in konspekt).",
      "",
      ...list,
      ...(managedFirst ? ["- mark the konspekt parts of shared files for later upgrades"] : []),
      ...(keptLines.length ? ["", ...keptLines] : []),
      ...(noteLines.length ? ["", ...noteLines] : []),
      ...(goneLines.length ? ["", ...goneLines] : []),
    ].join("\n") + "\n";
    const msgFile = join(stage, ".commit-message");
    writeFileSync(msgFile, msg);
    repo(["commit", "-s", "-q", "-F", msgFile, "--", ...paths]);
  } catch (e) {
    say([
      "konspekt kit: the upgrade is in the working tree but the commit failed; review and commit it by hand.",
      String(e.stderr || e.message).trim(),
    ], { always: true });
    return;
  }
  markChecked();
  const sha = repo(["rev-parse", "--short=10", "HEAD"]);
  say([
    `konspekt kit: upgraded to ${short(cachedHead)} in commit ${sha} (${updated.length} updated, ${add.length} added, ${remove.length} removed; not pushed).`,
    ...keptLines, ...noteLines, ...goneLines,
  ], { always: true });
}

// Last, so every declaration above is initialized before it runs.
try {
  run();
} finally {
  if (stage) rmSync(stage, { recursive: true, force: true });
  rmSync(lock, { recursive: true, force: true });
}
