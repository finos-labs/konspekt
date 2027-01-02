#!/usr/bin/env node
// konspekt binding audit — detect unbound work
//
// `binding: required` (spec/architecture/BINDING.md) requires every conversation
// to resolve to an entity. Completeness is enforced at extraction; nothing else
// detects a lapse, because lib/validate.mjs sees only files that exist and an
// uncaptured conversation produces none (nw-binding-enforcement-gap). This tool
// gives that requirement a detection surface at the commit boundary: every
// non-bookkeeping commit since the baseline must be bound — referenced by a row
// in the engineer layer's changed-code log (changes/changed.md, "| entity |
// commit | file |"). A commit that changed surfaces outside .konspekt/instance/
// but binds to no entity is unbound work.
//
// Detection, not a persist gate: it reports after the fact and never blocks a
// save (BINDING.md; task-binding-gap-audit).
//
// Bookkeeping (skipped): a commit whose files all fall under bookkeeping paths.
// In the standard's repository (this file at tools/) that is .konspekt/instance/
// only: its .claude/ and .github/ are source it edits. In an adopter (this file
// at .konspekt/lib/, installed by the conformance component) it also covers the
// paths the setup kit installs and regenerates — .konspekt/, .claude/hooks/,
// .claude/skills/, .claude/settings.json, .github/workflows/konspekt-*,
// .githooks/pre-push — so a
// commit that only installs or updates the kit is not reported as unbound work.
// The "bookkeeping" array of .konspekt/binding-audit.json adds path prefixes.
// Everything else is product/standard work that must bind. Merge commits are
// skipped; the merged branch commits carry the binding.
//
// Squash and rebase merges (nw-landed-commit-recorded). Those put commits on the
// default branch that the changed-code log never named: a squash commit, or the
// replayed commits of a rebase. The derived review-unit log
// (changes/review-units.md) records, per bound commit, the `landed` commit that
// carries its change, so a commit that is the landed commit of a row whose
// commit is bound counts as bound, to that commit's entities. The acceptance
// check uses the bound commit's author time when the clone has it, else the
// landed commit's own. Until the review-unit log is regenerated after such a
// merge, its commit is reported as unbound: the same staleness the log has.
//
// Acceptance before work (spec/architecture/REVIEW.md § Acceptance before work):
// when the instance sets `basis: accepted`, a second check runs over the same
// commits. For each bound commit it reads the transition log and requires that
// every entity the commit is bound to was `accepted` at the commit's author
// time. A commit bound to an entity that was proposed at that time is reported
// and fails the audit. The start of this check is the "basisBaseline" field of
// .konspekt/binding-audit.json when present, otherwise the binding baseline, so
// an instance can adopt `basis: accepted` without failing on earlier commits.
//
// Where it runs: here as tools/binding-audit.mjs, and in an adopter repo as
// .konspekt/lib/binding-audit.mjs (installed by the conformance component). The
// repo root is found by walking up from the script to the first directory that
// holds .konspekt/instance/, so both locations work unchanged.
//
// When it skips (exit 0): the instance is not `binding: required`, or it has no
// changed-code log (changes/changed.md, seeded by the engineer persona layer).
// Without that log no commit can be bound, so auditing would fail every commit
// of an instance that does not record changed code.
//
// Usage:
//   node tools/binding-audit.mjs [--since <ref>] [--head <ref>]
//                                [--basis proposed|accepted] [--basis-since <ref>]
//   node tools/binding-audit.mjs --bound-between <base> <head>
//                  lists the bound commits in base..head (see below) and exits
//   --basis        overrides the `basis` field of project.md for this run
//   --basis-since  overrides "basisBaseline"
// Baseline resolution: --since, else $KONSPEKT_AUDIT_SINCE, else the "baseline"
// field of .konspekt/binding-audit.json, else the commit that added
// .konspekt/instance/project.md (the adoption commit). Commits at or before the
// baseline are the pre-enforcement backlog and are not audited.

import { readFileSync, existsSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { join, dirname, relative, sep } from "node:path";
import { fileURLToPath } from "node:url";

function findRepoRoot(start) {
  for (let d = start; ; d = dirname(d)) {
    if (existsSync(join(d, ".konspekt", "instance"))) return d;
    if (dirname(d) === d) return null;
  }
}
const REPO_ROOT = findRepoRoot(dirname(fileURLToPath(import.meta.url)));
if (!REPO_ROOT) {
  console.error("binding-audit: no .konspekt/instance/ found above this script.");
  process.exit(2);
}
const CONFIG = join(REPO_ROOT, ".konspekt", "binding-audit.json");
const CHANGED_LOG = join(REPO_ROOT, ".konspekt", "instance", "changes", "changed.md");
const PROJECT_FILE = join(REPO_ROOT, ".konspekt", "instance", "project.md");
const TRANSITION_LOG = join(REPO_ROOT, ".konspekt", "instance", "transitions", "transitions.md");
const REVIEW_UNIT_LOG = join(REPO_ROOT, ".konspekt", "instance", "changes", "review-units.md");
const INSTANCE_PREFIX = ".konspekt/instance/";
// Adopter mode: this script was installed into the adopter's .konspekt/lib/.
const ADOPTER = relative(REPO_ROOT, dirname(fileURLToPath(import.meta.url))).split(sep).join("/") === ".konspekt/lib";
const KIT_PREFIXES = [".konspekt/", ".claude/hooks/", ".claude/skills/", ".claude/settings.json", ".github/workflows/konspekt-", ".githooks/pre-push"];
const bookkeeping = ADOPTER ? [...KIT_PREFIXES] : [INSTANCE_PREFIX];

function git(args) { return execFileSync("git", args, { cwd: REPO_ROOT, encoding: "utf8" }); }
function gitQuiet(args) { return execFileSync("git", args, { cwd: REPO_ROOT, encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] }); }
function arg(name) { const i = process.argv.indexOf(name); return i >= 0 ? process.argv[i + 1] : null; }

// ----- baseline + allowlist -----
let baseline = arg("--since") || process.env.KONSPEKT_AUDIT_SINCE || null;
const allow = new Set();
let basisBaseline = arg("--basis-since") || null;
if (existsSync(CONFIG)) {
  const cfg = JSON.parse(readFileSync(CONFIG, "utf8"));
  if (!baseline) baseline = cfg.baseline || null;
  if (!basisBaseline) basisBaseline = cfg.basisBaseline || null;
  for (const c of cfg.allow || []) allow.add(c);
  for (const b of cfg.bookkeeping || []) bookkeeping.push(b);
}
// ----- --bound-between <base> <head>: the push hooks' direct-push warning -----
// Prints "<sha> <subject>" for each non-merge commit in base..head that the
// changed-code log at <head> binds, and nothing else; exit 0. A push that lands
// such commits on the default branch outside a pull request leaves the
// review-unit log without their `direct` rows until it is regenerated
// (task-direct-push-warning). Silent when the instance is not `binding:
// required` or has no changed-code log; exit 2 when git cannot list the range.
{
  const i = process.argv.indexOf("--bound-between");
  if (i >= 0) {
    const [base, tip] = [process.argv[i + 1], process.argv[i + 2]];
    if (!base || !tip) { console.error("binding-audit: --bound-between needs <base> <head>."); process.exit(2); }
    const at = (rel) => { try { return gitQuiet(["show", `${tip}:${rel}`]); } catch { return null; } };
    const project = at(".konspekt/instance/project.md") ?? "";
    if (((project.match(/^binding:[ \t]*([A-Za-z]+)[ \t]*$/m) || [])[1] || "optional") !== "required") process.exit(0);
    const log = at(".konspekt/instance/changes/changed.md");
    if (log === null) process.exit(0);
    const tokens = [];
    for (const line of log.split("\n")) {
      const cells = line.trim().startsWith("|") ? line.trim().split("|").slice(1, -1).map((c) => c.trim()) : [];
      if (cells.length >= 3 && cells[0] !== "entity" && !/^-+$/.test(cells[0]) && cells[1]) tokens.push(cells[1]);
    }
    let range;
    try { range = gitQuiet(["rev-list", "--no-merges", `${base}..${tip}`]).trim(); }
    catch { console.error(`binding-audit: cannot list ${base}..${tip}.`); process.exit(2); }
    for (const sha of range ? range.split("\n").reverse() : []) {
      if (tokens.some((c) => sha.startsWith(c) || c.startsWith(sha))) {
        console.log(`${sha.slice(0, 10)} ${git(["log", "-1", "--format=%s", sha]).trim()}`);
      }
    }
    process.exit(0);
  }
}

// ----- applicability -----
const projectText = existsSync(PROJECT_FILE) ? readFileSync(PROJECT_FILE, "utf8") : "";
const bindingPolicy = (projectText.match(/^binding:[ \t]*([A-Za-z]+)[ \t]*$/m) || [])[1] || "optional";
if (bindingPolicy !== "required") {
  console.log(`binding-audit: skipped — project.md has binding: ${bindingPolicy}; the audit applies to binding: required.`);
  process.exit(0);
}
if (!existsSync(CHANGED_LOG)) {
  console.log("binding-audit: skipped — no changed-code log at .konspekt/instance/changes/changed.md (activate the engineer persona layer to record one).");
  process.exit(0);
}

// With no configured baseline, start after the adoption commit: the first
// commit that added project.md. Nothing before it could have been bound.
if (!baseline) {
  try {
    const added = git(["log", "--diff-filter=A", "--format=%H", "--", ".konspekt/instance/project.md"]).trim().split("\n").filter(Boolean);
    baseline = added.length ? added[added.length - 1] : null;
  } catch { baseline = null; }
  if (!baseline) {
    console.log("binding-audit: skipped — .konspekt/instance/project.md is not committed yet, so there is no history to audit.");
    process.exit(0);
  }
}
if (!baseline) {
  console.error("binding-audit: no baseline. Set --since <ref>, $KONSPEKT_AUDIT_SINCE, or the \"baseline\" field of .konspekt/binding-audit.json.");
  process.exit(2);
}
const head = arg("--head") || "HEAD";

// ----- commit tokens the changed-code log binds -----
const boundCommits = new Set();
const boundEntities = new Map(); // commit token -> Set of entity ids bound to it
if (existsSync(CHANGED_LOG)) {
  for (const line of readFileSync(CHANGED_LOG, "utf8").split("\n")) {
    const t = line.trim();
    if (!t.startsWith("|")) continue;
    const cells = t.split("|").slice(1, -1).map((c) => c.trim());
    if (cells.length < 3 || cells[0] === "entity" || /^-+$/.test(cells[0])) continue;
    if (cells[1]) {
      boundCommits.add(cells[1]);
      if (!boundEntities.has(cells[1])) boundEntities.set(cells[1], new Set());
      boundEntities.get(cells[1]).add(cells[0]);
    }
  }
}
// landed commit -> Set of bound tokens it carries, from the review-unit log.
const landedFrom = new Map();
if (existsSync(REVIEW_UNIT_LOG)) {
  for (const line of readFileSync(REVIEW_UNIT_LOG, "utf8").split("\n")) {
    const t = line.trim();
    if (!t.startsWith("|")) continue;
    const cells = t.split("|").slice(1, -1).map((c) => c.trim());
    if (cells.length < 6 || cells[0] === "review unit" || /^-+$/.test(cells[0])) continue;
    const [, , , token, , landed] = cells;
    if (!landed || !token || !boundCommits.has(token)) continue;
    if (!landedFrom.has(landed)) landedFrom.set(landed, new Set());
    landedFrom.get(landed).add(token);
  }
}
const matchesToken = (sha, c) => c && (sha.startsWith(c) || c.startsWith(sha));
const tokensFor = (sha) => {
  const out = new Set([...boundCommits].filter((c) => matchesToken(sha, c)));
  for (const [landed, toks] of landedFrom) if (matchesToken(sha, landed)) for (const tk of toks) out.add(tk);
  return out;
};
const isBound = (sha) => tokensFor(sha).size > 0;
const isAllowed = (sha) => allow.has(sha) || [...allow].some((a) => a && sha.startsWith(a));

// ----- walk baseline..head -----
let out;
try { out = git(["rev-list", "--no-merges", `${baseline}..${head}`]).trim(); }
catch {
  console.error(`binding-audit: cannot list ${baseline}..${head}. Needs full history — in CI use actions/checkout with fetch-depth: 0.`);
  process.exit(2);
}
const commits = out ? out.split("\n") : [];

const unbound = [];
for (const sha of commits) {
  if (isAllowed(sha)) continue;
  const files = git(["diff-tree", "--no-commit-id", "--name-only", "-r", sha]).split("\n").map((s) => s.trim()).filter(Boolean);
  if (!files.length) continue;
  const touchesProduct = files.some((f) => !bookkeeping.some((b) => f.startsWith(b)));
  if (!touchesProduct) continue; // bookkeeping only
  if (!isBound(sha)) {
    const subject = git(["log", "-1", "--format=%s", sha]).trim();
    unbound.push({ sha: sha.slice(0, 10), subject });
  }
}

if (unbound.length) {
  console.error(`binding-audit: ${unbound.length} unbound commit(s) since ${baseline.slice(0, 10)} — changed surfaces outside the instance, bound to no entity:`);
  for (const u of unbound) console.error(`  ${u.sha}  ${u.subject}`);
  console.error(`\nUnder binding: required, bind each to an entity: add a "| <entity-id> | <commit> | <file> |" row to`);
  console.error(`.konspekt/instance/changes/changed.md (spec/architecture/BINDING.md). If a commit is genuinely exempt, list its SHA in .konspekt/binding-audit.json "allow".`);
  process.exit(1);
}
console.log(`binding-audit: clean — every non-bookkeeping commit since ${baseline.slice(0, 10)} is bound to an entity.`);

// ----- acceptance before work -----
let basis = arg("--basis");
if (!basis && existsSync(PROJECT_FILE)) {
  const m = readFileSync(PROJECT_FILE, "utf8").match(/^basis:[ \t]*([A-Za-z]+)[ \t]*$/m);
  basis = m ? m[1] : null;
}
if (basis === "accepted") {
  if (!existsSync(TRANSITION_LOG)) {
    console.error("binding-audit: basis is accepted but the instance has no transitions/transitions.md, so the order of acceptance and binding cannot be audited.");
    process.exit(1);
  }
  // Review history per entity id, in file order: [{ ms, to }].
  const history = new Map();
  for (const line of readFileSync(TRANSITION_LOG, "utf8").split("\n")) {
    const t = line.trim();
    if (!t.startsWith("|")) continue;
    const cells = t.split("|").slice(1, -1).map((s) => s.trim());
    if (cells.length < 5 || cells[0] === "ref" || /^-+$/.test(cells[0])) continue;
    const [ref, field, , to, timestamp] = cells;
    if (field !== "review" || ref.startsWith("edge:")) continue;
    const id = ref.slice(ref.indexOf(":") + 1);
    if (!history.has(id)) history.set(id, []);
    history.get(id).push({ ms: Date.parse(timestamp), to });
  }
  const reviewAt = (id, ms) => {
    let state = null;
    for (const h of history.get(id) || []) if (!Number.isNaN(h.ms) && h.ms <= ms) state = h.to;
    return state;
  };
  const from = basisBaseline || baseline;
  const short = (r) => (/^[0-9a-f]{40}$/.test(r) ? r.slice(0, 10) : r);
  let list;
  try { list = git(["rev-list", "--no-merges", `${from}..${head}`]).trim(); }
  catch {
    console.error(`binding-audit: cannot list ${from}..${head} for the acceptance-before-work check.`);
    process.exit(2);
  }
  const early = [];
  for (const sha of list ? list.split("\n") : []) {
    if (isAllowed(sha)) continue;
    for (const token of tokensFor(sha)) {
      // The bound commit's author time; a landed commit stands in when the clone
      // no longer holds the bound one (a squashed or rebased branch).
      let when;
      try { when = gitQuiet(["log", "-1", "--format=%aI", token]).trim(); }
      catch { when = git(["log", "-1", "--format=%aI", sha]).trim(); }
      const ms = Date.parse(when);
      for (const id of boundEntities.get(token) || []) {
        const state = reviewAt(id, ms);
        if (state !== "accepted") early.push({ sha: sha.slice(0, 10), id, when, state: state || "not recorded" });
      }
    }
  }
  if (early.length) {
    console.error(`binding-audit: ${early.length} binding(s) since ${short(from)} to an entity that was not accepted when the commit was authored:`);
    for (const e of early) console.error(`  ${e.sha}  ${e.id}  review was ${e.state} at ${e.when}`);
    console.error(`\nUnder basis: accepted, an acceptor accepts an entity before work is bound to it (spec/architecture/REVIEW.md).`);
    process.exit(1);
  }
  console.log(`binding-audit: clean — every bound commit since ${short(from)} was authored after its entity was accepted.`);
}
