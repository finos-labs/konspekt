#!/usr/bin/env node
// konspekt kit upgrade — detect and apply upstream kit changes at session open
//
// An adopter gets the kit (the checker, the binding audit, hooks, skills,
// workflows) from konspekt's setup/init.mjs. This script keeps that copy
// current without anyone revendoring by hand (task-kit-self-upgrade). It needs
// Node and git and nothing from any agent tool: AGENTS.md § Session open tells
// every agent to run it, and a tool with session hooks may run it from one
// (.claude/hooks/kit-upgrade.sh for Claude Code and Grok Build).
//
// What it does, in order:
//   1. Reads .konspekt/kit.json, written by init.mjs on every install: the
//      upstream repository, its channel (a branch), the commit the kit came
//      from, the installed components and a hash of each installed file.
//   2. `git ls-remote` on the channel. When the head is the kit's commit, the
//      kit is current and it stops.
//   3. Brings a shallow, sparse copy of the upstream kit in a user-level cache
//      ($KONSPEKT_CACHE, else ~/.konspekt/cache) to that head, and compares the
//      installed files with it by content. A konspekt commit that changes no
//      kit file changes nothing here.
//   4. When kit files changed, reinstalls the installed components with the
//      cached copy's own init.mjs and commits the result on the current branch,
//      signed off, as "konspekt(kit): upgrade to <sha>". It does not push.
//
// What it leaves alone: a kit file whose content differs from the hash recorded
// in kit.json was edited here, so it is restored after the reinstall and
// reported. Seed files (OPERATING.md, project.md, the AGENTS.md stanza) are
// never written; when their templates changed upstream, the commit message and
// the output name them for a human to merge. When a kit file has uncommitted
// changes, or a merge, rebase or cherry-pick is in progress, or HEAD is
// detached, it reports the update and changes nothing.
//
// It never fails a session: every git or network failure ends the run with exit
// 0, silently under --hook and --quiet. Each network step has a timeout
// ($KONSPEKT_KIT_TIMEOUT seconds for the clone or fetch, default 60; ls-remote
// 10). It does nothing in the konspekt repository itself, where the kit is
// source. It is off when $KONSPEKT_KIT_UPGRADE is "off" or kit.json has
// "mode": "off"; "mode": "check" reports and never applies.
//
// Usage:
//   node .konspekt/lib/kit-upgrade.mjs [--check] [--hook] [--quiet]
//   --check  report what would change; write nothing; exit 1 when behind
//   --hook   print one JSON object for a session-start hook (systemMessage and
//            additionalContext), and only when there is something to say
//   --quiet  print nothing when the kit is current or the check was skipped

import { existsSync, readFileSync, writeFileSync, mkdirSync, rmSync, statSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { homedir, tmpdir } from "node:os";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const argv = process.argv.slice(2);
const CHECK = argv.includes("--check");
const HOOK = argv.includes("--hook");
const QUIET = HOOK || argv.includes("--quiet");
const KIT_FILE = ".konspekt/kit.json";
const SEED_TEMPLATES = { "OPERATING.md": ".konspekt/OPERATING.md", "AGENTS-stanza.md": "AGENTS.md (the konspekt stanza)" };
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
    encoding: "utf8", stdio: ["ignore", "pipe", "pipe"], env: GIT_ENV, ...opts,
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
if (head === kit.commit) {
  say([`konspekt kit: current (${short(head)}).`]);
  done(0);
}

// ----- 2. the cached upstream copy -----
const cacheRoot = process.env.KONSPEKT_CACHE || join(homedir() || tmpdir(), ".konspekt", "cache");
const slug = upstream.replace(/^[a-z+]+:\/\//i, "").replace(/[^A-Za-z0-9._-]+/g, "_") + "@" + channel.replace(/[^A-Za-z0-9._-]+/g, "_");
const cache = join(cacheRoot, slug);
const lock = cache + ".lock";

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

function freshClone() {
  rmSync(cache, { recursive: true, force: true });
  git(["clone", "--quiet", "--depth", "1", "--branch", channel, "--single-branch",
    "--filter=blob:none", "--sparse", upstream, cache], { timeout: FETCH_TIMEOUT });
  git(["-C", cache, "sparse-checkout", "set", ...SPARSE], { timeout: FETCH_TIMEOUT });
}

function syncCache() {
  if (existsSync(join(cache, ".git"))) {
    try {
      if (git(["-C", cache, "rev-parse", "HEAD"]) === head) return;
      git(["-C", cache, "fetch", "--quiet", "--depth", "1", "origin", channel], { timeout: FETCH_TIMEOUT });
      git(["-C", cache, "reset", "--quiet", "--hard", "FETCH_HEAD"], { timeout: FETCH_TIMEOUT });
      return;
    } catch { /* a damaged cache: clone again */ }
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

try {
  run();
} finally {
  rmSync(lock, { recursive: true, force: true });
}

// A file's content at HEAD, or null when it is not committed (or no git).
function committed(rel) {
  try {
    return execFileSync("git", ["show", `HEAD:${rel}`], { cwd: root, encoding: "utf8", stdio: ["ignore", "pipe", "ignore"], env: GIT_ENV, maxBuffer: 64 * 1024 * 1024 });
  } catch { return null; }
}

function run() {
  if (!existsSync(cacheInit)) {
    say([`konspekt kit: ${upstream} (${channel}) has no setup/init.mjs; check skipped.`]);
    return;
  }

  // ----- 3. what would change -----
  const plan = { update: [], add: [], kept: [], merged: [], gone: [], paths: [KIT_FILE] };
  for (const id of kit.components) {
    let manifest;
    try {
      manifest = JSON.parse(execFileSync("node", [cacheInit, "--manifest-json", id], { cwd: root, encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] }));
    } catch {
      say([`konspekt kit: could not read component "${id}" from the upstream copy; check skipped.`]);
      return;
    }
    if (manifest.missing) { plan.gone.push(id); continue; }
    for (const f of manifest.files) {
      plan.paths.push(f.to);
      if (f.seed) continue;
      if (f.merge) { plan.merged.push(f.to); continue; }
      const target = join(root, f.to);
      const src = readFileSync(f.from, "utf8");
      if (!existsSync(target)) { plan.add.push(f.to); continue; }
      // Classify by the committed content: an uncommitted edit is not a local
      // customization, and the dirty check below stops the apply for it.
      const cur = committed(f.to) ?? readFileSync(target, "utf8");
      if (lf(cur) === lf(src)) continue;
      const recorded = kit.files && kit.files[f.to];
      if (recorded && recorded !== textHash(cur)) plan.kept.push({ to: f.to, text: cur });
      else plan.update.push(f.to);
    }
  }
  const components = kit.components.filter((id) => !plan.gone.includes(id));
  const seedNotes = [];
  for (const [tpl, where] of Object.entries(SEED_TEMPLATES)) {
    const p = join(cache, "setup", "templates", tpl);
    if (!existsSync(p)) continue;
    const recorded = kit.templates && kit.templates[tpl];
    if (recorded && recorded !== textHash(readFileSync(p, "utf8"))) seedNotes.push(`${where}: its template setup/templates/${tpl} changed upstream`);
  }
  const keptLines = plan.kept.length
    ? ["Kept, edited in this repo (upstream changed them too; merge by hand):", ...plan.kept.map((k) => `- ${k.to}`)]
    : [];
  const seedLines = seedNotes.length
    ? [`Seed files are never overwritten; compare them with konspekt ${short(cachedHead)}:`, ...seedNotes.map((n) => `- ${n}`)]
    : [];
  const goneLines = plan.gone.length ? [`Components no longer upstream (left installed): ${plan.gone.join(", ")}`] : [];

  const changes = plan.update.length + plan.add.length;
  if (!changes && !seedNotes.length) {
    say([`konspekt kit: current (${short(kit.commit)}; upstream ${short(cachedHead)} changed no kit file).`, ...keptLines]);
    return;
  }

  const summary = `${plan.update.length} file(s) to update, ${plan.add.length} to add`;
  if (CHECK || mode === "check") {
    say([
      `konspekt kit: behind ${upstream} (${channel}) at ${short(cachedHead)}: ${summary}.`,
      ...plan.update.map((p) => `- update ${p}`), ...plan.add.map((p) => `- add ${p}`),
      ...keptLines, ...seedLines, ...goneLines,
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
  try { repo(["rev-parse", "--git-dir"]); } catch { blocked("not a git checkout"); return; }
  try { repo(["symbolic-ref", "-q", "HEAD"]); } catch { blocked("HEAD is detached"); return; }
  for (const marker of ["MERGE_HEAD", "CHERRY_PICK_HEAD", "REVERT_HEAD", "rebase-merge", "rebase-apply"]) {
    const p = repo(["rev-parse", "--git-path", marker]);
    if (existsSync(join(root, p)) || existsSync(p)) { blocked(`a ${marker.replace(/_HEAD$/, "").toLowerCase()} is in progress`); return; }
  }
  const paths = [...new Set(plan.paths)];
  const dirty = repo(["status", "--porcelain", "--untracked-files=no", "--", ...paths]);
  if (dirty) {
    blocked(`kit files have uncommitted changes (${dirty.split("\n").map((l) => l.slice(3)).join(", ")})`);
    return;
  }

  for (const id of components) {
    try {
      execFileSync("node", [cacheInit, "--add", id, "--force", "--upstream", upstream, "--channel", channel],
        { cwd: root, encoding: "utf8", stdio: ["ignore", "pipe", "pipe"], env: GIT_ENV });
    } catch (e) {
      say([`konspekt kit: reinstalling "${id}" failed; the working tree may hold a partial upgrade.`, String(e.stderr || e.message).trim()], { always: true });
      return;
    }
  }
  for (const k of plan.kept) writeFileSync(join(root, k.to), k.text);
  // (k.text is the committed content, which the clean check made equal to the
  // working file.)

  const existing = paths.filter((p) => existsSync(join(root, p)));
  try {
    repo(["add", "--", ...existing]);
    let staged = "";
    try { repo(["diff", "--cached", "--quiet", "--", ...existing]); } catch { staged = "yes"; }
    if (!staged) {
      say([`konspekt kit: current (${short(cachedHead)}).`, ...keptLines]);
      return;
    }
    const changed = repo(["diff", "--cached", "--name-status", "--", ...existing]).split("\n").filter(Boolean);
    const msg = [
      `konspekt(kit): upgrade to ${short(cachedHead)}`,
      "",
      `Upstream ${upstream} (${channel}) at ${cachedHead}, applied by`,
      ".konspekt/lib/kit-upgrade.mjs (task-kit-self-upgrade in konspekt).",
      "",
      ...changed.map((l) => { const [st, ...rest] = l.split("\t"); return `- ${st === "A" ? "add" : "update"} ${rest.join(" ")}`; }),
      ...(keptLines.length ? ["", ...keptLines] : []),
      ...(seedLines.length ? ["", ...seedLines] : []),
      ...(goneLines.length ? ["", ...goneLines] : []),
    ].join("\n") + "\n";
    const msgFile = join(cacheRoot, `${slug}.msg`);
    writeFileSync(msgFile, msg);
    repo(["commit", "-s", "-q", "-F", msgFile, "--", ...existing]);
    rmSync(msgFile, { force: true });
  } catch (e) {
    say([
      "konspekt kit: the upgrade is in the working tree but the commit failed; review and commit it by hand.",
      String(e.stderr || e.message).trim(),
    ], { always: true });
    return;
  }
  const sha = repo(["rev-parse", "--short=10", "HEAD"]);
  say([
    `konspekt kit: upgraded to ${short(cachedHead)} in commit ${sha} (${plan.update.length} updated, ${plan.add.length} added; not pushed).`,
    ...keptLines, ...seedLines, ...goneLines,
  ], { always: true });
}
