#!/usr/bin/env node
/**
 * konspekt setup — scaffold konspekt project state into the current repo, and
 * install optional components into an instance that already exists.
 *
 * Run from the root of the repo you want to adopt konspekt (Node 18+):
 *
 *   node setup/init.mjs [--name "Project Name"] [--goal "one-line goal"]
 *                       [--repo-url <https://host/owner/repo> [--ref <branch>]] [--push]
 *       Scaffold a new instance. Refuses to clobber an existing one.
 *       --repo-url writes a git `store` block into project.md.
 *
 *   node setup/init.mjs --list
 *       List available components.
 *
 *   node setup/init.mjs --add <component> [--force] [--push]
 *       Install a component into an existing instance.
 *
 *   node setup/init.mjs --check [<component>]
 *       Report drift between installed files and their component templates,
 *       and files an installed component lists but lacks. Writes nothing.
 *       Exit 1 if anything has drifted or is missing.
 *
 *   node setup/init.mjs --sync-managed
 *       Bring the surfaces an adopter shares with the kit up to date: the
 *       AGENTS.md stanza and its pointers, the marked sections of OPERATING.md,
 *       the konspekt blocks of .gitattributes and .gitignore, vendored persona
 *       layers, and a missing checkpoint log (setup/kit-surfaces.mjs). Reports
 *       project.md fields the seed has and the instance lacks.
 *
 *   node setup/init.mjs --manifest-json <component>
 *       Print a component's file list as JSON, with each source resolved to an
 *       absolute path. Read by .konspekt/lib/kit-upgrade.mjs.
 *
 * Every install (--add, and --full on a scaffold) writes .konspekt/kit.json in
 * the adopter: the upstream repository and channel the kit follows (--upstream,
 * --channel; default https://github.com/finos-labs/konspekt, main), the
 * konspekt commit this script ran from, the installed components, and a hash of
 * each installed file. .konspekt/lib/kit-upgrade.mjs reads it to detect and
 * apply upstream kit changes at session open (task-kit-self-upgrade).
 *
 * Scaffolding creates a `.konspekt/` umbrella — a minimal konspekt instance
 * plus an operating envelope — and writes agent instruction files: the konspekt
 * stanza in AGENTS.md (the cross-tool standard) plus CLAUDE.md and GEMINI.md
 * pointers to it. --tool adds explicit per-tool files (cursor/copilot/windsurf).
 * It appends generated-view paths (.konspekt/konspektor.html) to .gitignore
 * when they are missing.
 *
 * Components are the second mode, and the reason it exists: scaffolding is
 * create-or-refuse, so it cannot retrofit anything onto a live instance
 * (concept-instance-upgradeability). Installed component files are a
 * projection of setup/components/<id>/, never a tracking copy — edit the
 * component and re-run with --force. The one exception is a file marked
 * `seed: true` in the manifest, which is the adopter's config and is written
 * once.
 *
 * Component sources resolve relative to THIS SCRIPT; install targets resolve
 * relative to the CURRENT WORKING DIRECTORY. So installing into a second repo
 * is: cd /path/to/other-repo && node /path/to/konspekt/setup/init.mjs --add X
 *
 * Zero dependencies. The konspekt standard:
 * https://github.com/finos-labs/konspekt (spec/data-model, spec/architecture).
 */
import {
  existsSync, mkdirSync, writeFileSync, readFileSync, readdirSync, statSync, chmodSync, rmSync,
} from "node:fs";
import { dirname, join, basename, relative, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { execSync, execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import {
  mergeSettingsJson, hookKey, syncMarkedBlock, markOperating, syncOperating,
  GIT_RULES, syncLineBlock, missingRules, projectFieldGaps,
} from "./kit-surfaces.mjs";

const HERE = dirname(fileURLToPath(import.meta.url));
const TPL = join(HERE, "templates");
const COMPONENTS = join(HERE, "components");
// The standard's persona layers live at the repo root, beside setup/. Vendoring
// copies a layer FROM here INTO an adopter's .konspekt/spec/personas/<layer>/,
// where the checker resolves registries (nw-component-ships-import-closure).
const SPEC_PERSONAS = join(HERE, "..", "spec", "personas");

// The instance lives at `.konspekt/instance`. This is a constant of the
// filesystem binding, not a configurable: this script is what writes it, so
// every consumer that hardcodes it is conforming rather than assuming.
const INSTANCE = ".konspekt/instance";

const args = process.argv.slice(2);
const has = (f) => args.includes(f);
const opt = (f, d) => {
  const i = args.indexOf(f);
  return i >= 0 && args[i + 1] && !args[i + 1].startsWith("--") ? args[i + 1] : d;
};

const root = process.cwd();

// True when this script runs inside the konspekt repo itself (setup/ is at the
// repo root, so HERE/.. is that root). konspekt is the SOURCE the components
// project from, not an adopter of them.
const isSelf = resolve(join(HERE, "..")) === resolve(root);

if (has("--help") || has("-h")) {
  console.log(
    [
      "konspekt setup",
      "",
      "  node setup/init.mjs [--name NAME] [--goal GOAL] [--persona LAYER] [--tool T]",
      "                      [--repo-url URL [--ref BRANCH]] [--full] [--push]",
      "      Scaffold a new .konspekt/ instance into the current repo.",
      "      --full also installs every component in the same run, producing",
      "      the fully adopted repo pictured in setup/README.md.",
      "      --persona activates a konspekt persona layer (repeatable),",
      "      e.g. --persona engineer. Add --vendor-persona to also copy the",
      "      layer's registry into .konspekt/spec/personas/ so the checker",
      "      resolves it instead of degrading to core-only.",
      "      --tool writes an explicit per-tool pointer file (repeatable):",
      "      cursor, copilot, windsurf. AGENTS.md + CLAUDE.md + GEMINI.md",
      "      are always written; most agents read AGENTS.md natively.",
      "      --repo-url https://host/owner/repo writes a git `store` block into",
      "      project.md whose templates point at that repository; --ref names",
      "      the branch (default main). Without --repo-url, references resolve",
      "      by the instance's directory layout.",
      "",
      "  node setup/init.mjs --list",
      "      List available components.",
      "",
      "  node setup/init.mjs --add <component> [--force] [--push]",
      "      Install a component into an existing instance.",
      "",
      "  node setup/init.mjs --vendor-persona <layer> [--push]",
      "      Copy a persona layer's registry from the standard into an existing",
      "      instance's .konspekt/spec/personas/<layer>/ (repeatable / comma list).",
      "",
      "  node setup/init.mjs --check [<component>]",
      "      Report drift between installed files and component templates,",
      "      and files an installed component lists but lacks.",
      "",
      "  node setup/init.mjs --sync-managed",
      "      Update the konspekt parts of AGENTS.md, CLAUDE.md, GEMINI.md,",
      "      OPERATING.md, .gitattributes and .gitignore, vendored persona",
      "      layers and a missing checkpoint log; report missing project.md fields.",
      "",
      "  node setup/init.mjs --manifest-json <component>",
      "      Print a component's file list as JSON (sources as absolute paths).",
      "",
      "  --upstream URL / --channel BRANCH (with --add or --full) set the",
      "  repository and branch recorded in .konspekt/kit.json, which",
      "  .konspekt/lib/kit-upgrade.mjs follows. Defaults: the existing kit.json,",
      "  else https://github.com/finos-labs/konspekt and main.",
      "",
      "  Targets resolve relative to the current directory, so run this from",
      "  the root of the repo you are installing into.",
    ].join("\n")
  );
  process.exit(0);
}

// ---------------------------------------------------------------------------
// Manifest reading
//
// Deliberately not a YAML parser, for the same reason the notifier's
// front-matter reader is not one: it handles exactly the shapes the manifest
// format allows and fails loudly on anything else, rather than dragging in a
// dependency to be liberal about input we control.
// ---------------------------------------------------------------------------

function parseManifest(text) {
  const lines = text.replace(/\r\n/g, "\n").split("\n");
  const m = { files: [] };
  for (let i = 0; i < lines.length; i++) {
    const raw = lines[i];
    if (!raw.trim() || raw.trimStart().startsWith("#")) continue;

    // `needs:` is a bare list of repo-relative paths a component calls at
    // runtime but does not ship. Distinct from `requires:`, which names
    // install-time permissions. No shipped component uses it: `conformance`
    // was the candidate and instead ships the checker as a projection, because
    // a hand-vendored copy is the drift it exists to catch. Kept because the
    // case is real for a component that must call something it cannot own —
    // if nothing uses it by the third component, delete it.
    if (/^needs:\s*$/.test(raw)) {
      m.needs = [];
      for (i++; i < lines.length; i++) {
        const l = lines[i];
        if (!l.trim() || l.trimStart().startsWith("#")) continue;
        if (/^\S/.test(l)) { i--; break; }
        const item = l.match(/^\s*-\s+(.+)$/);
        if (item) m.needs.push(item[1].trim());
      }
      continue;
    }

    if (/^files:\s*$/.test(raw)) {
      for (i++; i < lines.length; i++) {
        const l = lines[i];
        if (!l.trim() || l.trimStart().startsWith("#")) continue;
        if (/^\S/.test(l)) { i--; break; }
        const item = l.match(/^\s*-\s+from:\s*(.+)$/);
        if (item) { m.files.push({ from: item[1].trim() }); continue; }
        const kv = l.match(/^\s+(\w+):\s*(.+)$/);
        if (kv && m.files.length) {
          const v = kv[2].trim();
          m.files[m.files.length - 1][kv[1]] = v === "true" ? true : v === "false" ? false : v;
        }
      }
      continue;
    }

    const block = raw.match(/^(\w+):\s*\|\s*$/);
    if (block) {
      const buf = [];
      for (i++; i < lines.length; i++) {
        const l = lines[i];
        if (l.trim() && /^\S/.test(l)) { i--; break; }
        buf.push(l.replace(/^ {2}/, ""));
      }
      m[block[1]] = buf.join("\n").replace(/\s+$/, "");
      continue;
    }

    const flow = raw.match(/^(\w+):\s*\[(.*)\]\s*$/);
    if (flow) {
      m[flow[1]] = flow[2].split(",").map((x) => x.trim()).filter(Boolean);
      continue;
    }

    const kv = raw.match(/^(\w+):\s*(.+)$/);
    if (kv) {
      // Folded continuation: subsequent indented, non-list lines join with a space.
      let val = kv[2].trim();
      while (i + 1 < lines.length && /^\s+\S/.test(lines[i + 1]) && !/^\s*-\s/.test(lines[i + 1])) {
        val += " " + lines[++i].trim();
      }
      m[kv[1]] = val;
    }
  }
  return m;
}

function listComponents() {
  if (!existsSync(COMPONENTS)) return [];
  return readdirSync(COMPONENTS)
    .filter((d) => statSync(join(COMPONENTS, d)).isDirectory())
    .filter((d) => existsSync(join(COMPONENTS, d, "manifest.yml")))
    .sort();
}

function loadComponent(id) {
  const dir = join(COMPONENTS, id);
  const mf = join(dir, "manifest.yml");
  if (!existsSync(mf)) {
    console.error(`Unknown component "${id}". Available: ${listComponents().join(", ") || "(none)"}`);
    process.exit(1);
  }
  const m = parseManifest(readFileSync(mf, "utf8"));
  if (!m.files.length) {
    console.error(`Component "${id}" declares no files.`);
    process.exit(1);
  }
  return { ...m, id, dir };
}

// Install one component's files into `root`. Shared by --add and the scaffold
// --full path. Returns { wrote, m }. Hard errors (no instance, missing
// `needs`) exit the process. `quiet` suppresses the component's own "Next:"
// epilogue, for the batch (--full) case where one combined epilogue is printed.
function installComponent(id, { force = false, quiet = false } = {}) {
  const m = loadComponent(id);

  // A component needs an instance to attach to.
  if (!existsSync(join(root, INSTANCE))) {
    console.error(`No konspekt instance at ${INSTANCE}/.`);
    console.error("Scaffold one first:  node setup/init.mjs");
    process.exit(1);
  }

  // Runtime prerequisites a component calls but does not ship. Refuse rather
  // than install something that cannot run.
  if (m.needs && m.needs.length) {
    const missing = m.needs.filter((rel) => !existsSync(join(root, rel)));
    if (missing.length) {
      console.error(`Component "${id}" needs files this repo does not have:`);
      for (const rel of missing) console.error(`  ${rel}`);
      console.error("");
      console.error("Vendor them alongside setup/ and try again.");
      process.exit(1);
    }
  }

  const writes = [];
  const skips = [];
  for (const f of m.files) {
    const exists = existsSync(join(root, f.to));
    // Merge files are never skipped: the merge is non-destructive and
    // idempotent, so it runs whether or not the target already exists.
    if (f.merge) { writes.push(f); continue; }
    if (exists && f.seed) { skips.push([f.to, "seed file, kept as-is"]); continue; }
    if (exists && !force) { skips.push([f.to, "already installed, use --force to regenerate"]); continue; }
    writes.push(f);
  }

  if (m.requires && m.requires.includes("workflows")) {
    console.log(
      [
        "Note: this component writes under .github/workflows/.",
        "GitHub Apps and MCP connectors need an explicit `workflows` scope to PUSH",
        "such a file — the local write succeeds and the push is what gets rejected.",
        "If you are driving konspekt through a connector, run this from a terminal.",
        "",
      ].join("\n")
    );
  }

  console.log(`Installing component "${id}" into ${root}\n`);
  for (const f of writes) {
    const p = join(root, f.to);
    mkdirSync(dirname(p), { recursive: true });
    const src = readFileSync(join(m.dir, f.from), "utf8");
    if (f.merge === "json") {
      const existed = existsSync(p);
      writeFileSync(p, mergeSettingsJson(existed ? readFileSync(p, "utf8") : "", src, retiredHookKeys(m)));
      console.log(existed ? "  ~" : "  +", f.to, existed ? "(merged)" : "");
    } else {
      writeFileSync(p, src);
      // `mode:` keeps a file executable where the platform needs it (a git
      // hook does not run on Linux or macOS without the execute bit).
      if (f.mode) { try { chmodSync(p, parseInt(String(f.mode), 8)); } catch { /* best effort */ } }
      console.log("  +", f.to);
    }
  }
  for (const [path, why] of skips) console.log("  =", path, `(${why})`);
  if (m.gitHooksPath && !has("--no-git-config")) configureHooksPath(m.gitHooksPath);
  // The claude-code hooks read the checkpoint log; an instance scaffolded
  // before it was seeded gets it here
  // (task-setup-ships-line-ending-rules).
  if (id === "claude-code") seedInstanceLogs();

  if (!writes.length) {
    console.log("\nNothing to do.");
    return { wrote: false, m };
  }

  if (m.next && !quiet) {
    console.log("\nNext:");
    for (const line of m.next.split("\n")) console.log("  " + line);
  }
  return { wrote: true, m };
}

// Point this clone's git at a component's versioned hook directory
// (`gitHooksPath:` in the manifest; task-binding-prepush-gate). core.hooksPath
// replaces .git/hooks rather than adding to it, so the installer sets it only
// when that loses nothing: core.hooksPath is unset and .git/hooks holds no
// active hook (anything but *.sample). Otherwise it leaves git alone and
// prints the command. The setting is per clone; every other clone runs the
// command once.
function configureHooksPath(dir) {
  const run = (cmd) => execSync(cmd, { cwd: root, encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }).trim();
  const manual = `git config core.hooksPath ${dir}`;
  try { run("git rev-parse --git-dir"); } catch {
    console.log(`\nNot a git checkout: after \`git init\`, enable the ${dir}/ hooks with:  ${manual}`);
    return;
  }
  let current = "";
  try { current = run("git config --get core.hooksPath"); } catch { /* unset */ }
  if (current === dir) { console.log(`\ngit core.hooksPath is already ${dir}.`); return; }
  if (current) {
    console.log(`\ngit core.hooksPath is ${current}, so the ${dir}/ hooks will not run. Left unchanged.`);
    console.log(`Copy ${dir}/pre-push into ${current}/, or run:  ${manual}`);
    return;
  }
  let active = [];
  try {
    const hooks = resolve(root, run("git rev-parse --git-path hooks"));
    if (existsSync(hooks)) active = readdirSync(hooks).filter((n) => !n.endsWith(".sample"));
  } catch { /* no hooks dir */ }
  if (active.length) {
    console.log(`\n.git/hooks has active hooks (${active.join(", ")}); setting core.hooksPath would disable them. Left unchanged.`);
    console.log(`Move them into ${dir}/ and run:  ${manual}`);
    return;
  }
  try {
    run(`git config core.hooksPath ${dir}`);
    console.log(`\nSet git core.hooksPath to ${dir} for this clone. Every other clone runs:  ${manual}`);
  } catch {
    console.log(`\nCould not set core.hooksPath. Run:  ${manual}`);
  }
}

// Kit hook scripts an earlier install recorded in .konspekt/kit.json that this
// component no longer ships: their settings.json entries are removed by the
// merge (task-kit-upgrade-covers-every-surface).
function retiredHookKeys(m) {
  const prev = readKit();
  const shipped = new Set(m.files.map((f) => f.to).filter((t) => t.startsWith(".claude/hooks/")).map(hookKey));
  return new Set(Object.keys(prev.files || {}).filter((t) => t.startsWith(".claude/hooks/")).map(hookKey).filter((k) => !shipped.has(k)));
}

// Seed the checkpoint log a scaffold writes when it is missing. Never
// overwrites: it is the instance's record. The transition log is NOT seeded
// here: an empty transition log on an instance that already has entities makes
// the checker require a birth transition for each (transition-missing), while
// an absent log is read as not yet adopted.
function seedInstanceLogs() {
  if (!existsSync(join(root, INSTANCE))) return [];
  const added = [];
  for (const [rel, t] of [["checkpoints/checkpoints.md", "checkpoints.md"]]) {
    const p = join(root, INSTANCE, rel);
    if (existsSync(p)) continue;
    mkdirSync(dirname(p), { recursive: true });
    writeFileSync(p, readFileSync(join(TPL, t), "utf8").replaceAll("{{TS}}", new Date().toISOString().replace(/\.\d{3}Z$/, "Z")));
    console.log("  +", `${INSTANCE}/${rel}`);
    added.push(rel);
  }
  return added;
}

// ---------------------------------------------------------------------------
// Kit stamp (.konspekt/kit.json; task-kit-self-upgrade)
//
// Records what the kit installed, so .konspekt/lib/kit-upgrade.mjs can tell an
// upstream change (replace the file) from a local edit (keep it and report it).
// A file's hash is over its text with CRLF folded to LF, so a checkout with
// core.autocrlf=true does not read as an edit. The hash recorded for a file is
// the hash of the template when the installed file matches it, else the hash
// recorded before (the kit did not write the file this time), else none.
// Merged and seed files are not recorded: the adopter owns their content, and
// the kit's part of a shared file is updated between markers instead
// (setup/kit-surfaces.mjs). Vendored persona files are recorded like component
// files.
// ---------------------------------------------------------------------------

const KIT_FILE = ".konspekt/kit.json";
const DEFAULT_UPSTREAM = "https://github.com/finos-labs/konspekt";
const textHash = (s) => createHash("sha256").update(s.replace(/\r\n/g, "\n")).digest("hex");

function readKit() {
  const p = join(root, KIT_FILE);
  if (!existsSync(p)) return {};
  try { return JSON.parse(readFileSync(p, "utf8")); } catch { return {}; }
}

// Vendored persona files in the adopter, with their sources in the standard.
function personaFiles() {
  const dir = join(root, ".konspekt/spec/personas");
  if (!existsSync(dir)) return [];
  const out = [];
  for (const layer of readdirSync(dir)) {
    if (!statSync(join(dir, layer)).isDirectory()) continue;
    for (const name of readdirSync(join(dir, layer))) {
      const src = join(SPEC_PERSONAS, layer, name);
      if (existsSync(src) && statSync(src).isFile()) out.push({ to: `.konspekt/spec/personas/${layer}/${name}`, src });
    }
  }
  return out;
}

// Records what the kit installed. Also removes files an earlier install
// recorded that no installed component ships any more, when they are unedited
// (content still matches the recorded hash); an edited one is kept and
// reported. { managed: true } records that --sync-managed ran.
function writeKitStamp(ids, { managed = false } = {}) {
  if (isSelf) return;
  const p = join(root, KIT_FILE);
  const prev = readKit();
  const components = [...new Set([...(prev.components || []), ...ids])]
    .filter((id) => existsSync(join(COMPONENTS, id, "manifest.yml")))
    .sort();
  const files = {};
  for (const id of components) {
    const m = loadComponent(id);
    for (const f of m.files) {
      if (f.seed || f.merge) continue;
      const target = join(root, f.to);
      if (!existsSync(target)) continue;
      const src = readFileSync(join(m.dir, f.from), "utf8");
      if (sameText(src, readFileSync(target, "utf8"))) files[f.to] = textHash(src);
      else if (prev.files && prev.files[f.to]) files[f.to] = prev.files[f.to];
    }
  }
  const universe = new Set(components.flatMap((id) => loadComponent(id).files.map((f) => f.to)));
  for (const { to, src } of personaFiles()) {
    universe.add(to);
    const text = readFileSync(src, "utf8");
    if (sameText(text, readFileSync(join(root, to), "utf8"))) files[to] = textHash(text);
    else if (prev.files && prev.files[to]) files[to] = prev.files[to];
  }
  for (const [to, hash] of Object.entries(prev.files || {})) {
    if (universe.has(to) || to.startsWith(".konspekt/spec/personas/")) continue;
    const t = join(root, to);
    if (!existsSync(t)) continue;
    if (textHash(readFileSync(t, "utf8")) === hash) {
      rmSync(t, { force: true });
      console.log("  -", to, "(no longer part of the kit)");
    } else {
      console.log("NOTE  ", to, "is no longer part of the kit but was edited here; kept");
    }
  }
  let commit = null;
  try {
    commit = execFileSync("git", ["rev-parse", "HEAD"], { cwd: join(HERE, ".."), encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }).trim() || null;
  } catch { /* the kit is not a git checkout */ }
  const stamp = {
    upstream: opt("--upstream", null) || prev.upstream || DEFAULT_UPSTREAM,
    channel: opt("--channel", null) || prev.channel || "main",
    mode: prev.mode || "apply",
    managed: managed || prev.managed || undefined,
    commit,
    components,
    files,
  };
  mkdirSync(dirname(p), { recursive: true });
  writeFileSync(p, JSON.stringify(stamp, null, 2) + "\n");
  console.log(`  ~ ${KIT_FILE} (kit stamp: ${commit ? commit.slice(0, 12) : "no commit"})`);
}

// A persona layer is vendorable when the standard ships it with a registry —
// that is what the checker loads; the SPEC.md / AGENTS.md beside it are the
// layer's operating docs the agent reads, carried along for completeness.
function availablePersonas() {
  if (!existsSync(SPEC_PERSONAS)) return [];
  return readdirSync(SPEC_PERSONAS)
    .filter((d) => {
      const p = join(SPEC_PERSONAS, d);
      return statSync(p).isDirectory() && existsSync(join(p, "registry.mjs"));
    })
    .sort();
}

// Copy a persona layer from the standard into the adopter's umbrella at
// .konspekt/spec/personas/<layer>/, the one place the checker looks. This is an
// explicit, opt-in projection of the standard's spec (not auto-vendored at
// scaffold time), so a repo that wants its persona layer *resolved* — rather
// than degrading to core-only with a warning — asks for it with one command.
// Like any projection it overwrites: a local edit here is drift --check reports
// against the standard. Returns the number of files written.
function vendorPersona(layer, { quiet = false } = {}) {
  const srcDir = join(SPEC_PERSONAS, layer);
  if (!existsSync(srcDir) || !statSync(srcDir).isDirectory()) {
    console.error(`Unknown persona layer "${layer}". Available: ${availablePersonas().join(", ") || "(none)"}`);
    process.exit(1);
  }
  const relDir = `.konspekt/spec/personas/${layer}`;
  const targetDir = join(root, relDir);
  mkdirSync(targetDir, { recursive: true });
  if (!quiet) console.log(`Vendoring persona layer "${layer}" into ${relDir}/`);
  let wrote = 0;
  for (const name of readdirSync(srcDir)) {
    const sp = join(srcDir, name);
    if (!statSync(sp).isFile()) continue;
    const tp = join(targetDir, name);
    const existed = existsSync(tp);
    writeFileSync(tp, readFileSync(sp, "utf8"));
    if (!quiet) console.log(existed ? "  ~" : "  +", `${relDir}/${name}`);
    wrote++;
  }
  return wrote;
}

// Layers requested with --vendor-persona (repeatable / comma list). A bare
// --vendor-persona carries no layer and defers to the --persona set (scaffold
// path); a standalone call must name at least one.
const vendorArgs = args.flatMap((a, i) =>
  a === "--vendor-persona" && args[i + 1] && !args[i + 1].startsWith("--")
    ? args[i + 1].split(",").map((x) => x.trim()).filter(Boolean)
    : []
);

// ---------------------------------------------------------------------------
// --list
// ---------------------------------------------------------------------------

// ---------------------------------------------------------------------------
// Managed surfaces (setup/kit-surfaces.mjs; task-kit-upgrade-covers-every-surface)
//
// The files an adopter shares with the kit, each with its current text and the
// text --sync-managed writes. Pure: reads, computes, writes nothing. --check
// reports the ones that differ; --sync-managed writes them.
// ---------------------------------------------------------------------------

const STANZA_HEADING = "## konspekt project state";
const POINTER_FILES = ["CLAUDE.md", "GEMINI.md", ".github/copilot-instructions.md", ".windsurfrules"];

function managedSurfaces() {
  const read = (rel) => (existsSync(join(root, rel)) ? readFileSync(join(root, rel), "utf8") : null);
  const tplText = (f) => readFileSync(join(TPL, f), "utf8");
  const out = [];
  const add = (rel, label, current, next, notes = []) => out.push({ rel, label, current, next, notes });

  const agents = read("AGENTS.md");
  add("AGENTS.md", "konspekt stanza", agents, syncMarkedBlock(agents, "stanza", tplText("AGENTS-stanza.md"), STANZA_HEADING));
  for (const rel of POINTER_FILES) {
    const cur = read(rel);
    // A pointer file is the kit's only when it carries the stanza heading or
    // its markers; any other file of that name is the adopter's.
    if (cur === null || !(cur.includes(STANZA_HEADING) || cur.includes("konspekt:begin pointer"))) continue;
    add(rel, "konspekt pointer", cur, syncMarkedBlock(cur, "pointer", tplText("POINTER-stanza.md"), STANZA_HEADING));
  }
  const cursor = read(".cursor/rules/konspekt.mdc");
  if (cursor !== null) add(".cursor/rules/konspekt.mdc", "konspekt rule", cursor, tplText("cursor-rule.mdc"));

  const op = read(".konspekt/OPERATING.md");
  if (op === null) add(".konspekt/OPERATING.md", "operating policy", null, markOperating(tplText("OPERATING.md")));
  else {
    const r = syncOperating(op, tplText("OPERATING.md"));
    add(".konspekt/OPERATING.md", "konspekt sections", op, r.text, r.notes);
  }
  for (const rel of Object.keys(GIT_RULES)) {
    const cur = read(rel);
    add(rel, "konspekt rules", cur, syncLineBlock(cur, GIT_RULES[rel]));
  }
  return out;
}

const changedSurface = (x) => x.current === null || x.current.replace(/\r\n/g, "\n") !== x.next.replace(/\r\n/g, "\n");

// ---------------------------------------------------------------------------
// --sync-managed
// ---------------------------------------------------------------------------

if (has("--sync-managed")) {
  if (isSelf) { console.log("konspekt is the kit's source; --sync-managed does nothing here."); process.exit(0); }
  if (!existsSync(join(root, INSTANCE))) {
    console.error(`No konspekt instance at ${INSTANCE}/.`);
    process.exit(1);
  }
  console.log(`Syncing the konspekt surfaces of ${root}\n`);
  for (const x of managedSurfaces()) {
    if (changedSurface(x)) {
      mkdirSync(dirname(join(root, x.rel)), { recursive: true });
      writeFileSync(join(root, x.rel), x.next);
      console.log(x.current === null ? "  +" : "  ~", x.rel, `(${x.label})`);
    }
    for (const n of x.notes) console.log(`NOTE   ${x.rel}: ${n}`);
  }
  const personas = join(root, ".konspekt/spec/personas");
  if (existsSync(personas)) {
    for (const layer of readdirSync(personas)) {
      if (statSync(join(personas, layer)).isDirectory() && existsSync(join(SPEC_PERSONAS, layer))) vendorPersona(layer, { quiet: true });
    }
  }
  seedInstanceLogs();
  const projectPath = join(root, INSTANCE, "project.md");
  if (existsSync(projectPath)) {
    const gaps = projectFieldGaps(readFileSync(projectPath, "utf8"), readFileSync(join(TPL, "project.md"), "utf8"));
    if (gaps.length) console.log(`NOTE   ${INSTANCE}/project.md: lacks the seed's field(s) ${gaps.join(", ")}; these are policy choices, so add them by hand`);
  }
  writeKitStamp([], { managed: true });
  process.exit(0);
}

// ---------------------------------------------------------------------------
// --manifest-json <component>: the component's files, for kit-upgrade.mjs
// ---------------------------------------------------------------------------

if (has("--manifest-json")) {
  const id = opt("--manifest-json", null);
  if (!id) { console.error("--manifest-json needs a component id."); process.exit(1); }
  if (!existsSync(join(COMPONENTS, id, "manifest.yml"))) {
    console.log(JSON.stringify({ id, missing: true }));
    process.exit(0);
  }
  const m = loadComponent(id);
  console.log(JSON.stringify({
    id,
    files: m.files.map((f) => ({ ...f, from: join(m.dir, f.from) })),
  }));
  process.exit(0);
}

if (has("--list")) {
  const ids = listComponents();
  if (!ids.length) {
    console.log("No components available.");
    process.exit(0);
  }
  console.log("Available components:\n");
  for (const id of ids) {
    const m = loadComponent(id);
    console.log(`  ${id}${m.binding ? `  [${m.binding} binding]` : ""}`);
    if (m.title) console.log(`    ${m.title}`);
    if (m.summary) console.log(`    ${m.summary}`);
    if (m.requires) console.log(`    requires: ${m.requires.join(", ")}`);
    if (m.needs) console.log(`    needs: ${m.needs.join(", ")}`);
    console.log("");
  }
  console.log("Install with:  node setup/init.mjs --add <component>");
  const layers = availablePersonas();
  if (layers.length) {
    console.log(`\nPersona layers:  ${layers.join(", ")}`);
    console.log("Vendor with:  node setup/init.mjs --vendor-persona <layer>");
  }
  process.exit(0);
}

// Policy fields an instance scaffolded before they were seeded may lack. The
// shipped Claude Code hooks and the binding audit read both, so a missing one
// means the hooks fall back to a default the adopter never chose. Returns one
// message per missing field; empty when there is no instance or nothing is
// missing. The scaffolder never edits an existing project.md, so this reports
// and the adopter adds the lines.
function projectPolicyGaps() {
  const p = join(root, INSTANCE, "project.md");
  if (!existsSync(p)) return [];
  const text = readFileSync(p, "utf8");
  const gaps = [];
  if (!/^binding:[ \t]*\S/m.test(text)) {
    gaps.push("no `binding:` field — the Claude Code hooks enforce `required`; add `binding: required` (or `optional`)");
  }
  if (!/^basis:[ \t]*\S/m.test(text)) {
    gaps.push("no `basis:` field — reads as `proposed`; add `basis: proposed` (or `accepted`)");
  }
  return gaps;
}

// Sections of the OPERATING.md seed that an adopter's .konspekt/OPERATING.md
// lacks. The scaffolder writes OPERATING.md once and never rewrites it, so an
// adopter seeded before a section was added (for example § Binding commits to
// the graph and § Review units, which say when to run the conformance tools)
// never receives it. Compared by `## ` heading text. Returns the missing
// headings; empty when there is no OPERATING.md. This is a note, not a failure:
// OPERATING.md is host policy, and an adopter may drop a section on purpose.
function operatingGaps() {
  const p = join(root, ".konspekt", "OPERATING.md");
  if (!existsSync(p)) return [];
  const headings = (t) => new Set(t.split(/\r?\n/).filter((l) => /^## \S/.test(l)).map((l) => l.trim()));
  const have = headings(readFileSync(p, "utf8"));
  return [...headings(readFileSync(join(TPL, "OPERATING.md"), "utf8"))].filter((h) => !have.has(h));
}

function printOperatingGaps(gaps) {
  if (!gaps.length) return;
  console.log("NOTE   .konspekt/OPERATING.md");
  console.log(`       lacks ${gaps.length} section(s) of the current seed: ${gaps.map((h) => "§ " + h.slice(3)).join(", ")}`);
  console.log("       The scaffolder never rewrites OPERATING.md; copy the sections from konspekt's setup/templates/OPERATING.md.");
}

// ---------------------------------------------------------------------------
// --check
// ---------------------------------------------------------------------------

// A projected file and its template are the same when they differ only in line
// endings. A checkout with core.autocrlf=true has CRLF working files while the
// templates are read as committed, so a byte comparison reported drift for
// files whose content matched (task-init-check-line-endings).
function sameText(a, b) { return a.replace(/\r\n/g, "\n") === b.replace(/\r\n/g, "\n"); }

if (has("--check")) {
  const only = opt("--check", null);
  const ids = only ? [only] : listComponents();
  // True when --check runs inside the konspekt repo itself (setup/ is at the
  // repo root, so HERE/.. is that root). konspekt is the SOURCE the components
  // project from, not an adopter of them, so a file marked
  // `sourceRepoKeepsOwn` is hand-maintained here and legitimately differs from
  // the adopter template — skip it to avoid a false drift.
  let drifted = 0;
  let missing = 0;
  let checked = 0;
  for (const id of ids) {
    const m = loadComponent(id);
    // The projected files of this component: those --check compares
    // byte-for-byte with their templates.
    const projected = m.files.filter((f) =>
      !f.seed &&                             // config, expected to differ
      !f.merge &&                            // merged into the adopter's file, expected to differ
      !(isSelf && f.sourceRepoKeepsOwn));    // konspekt's own source, not a projection
    // A component counts as installed when any of its projected files exists.
    // Then a projected file that is absent is reported: a manifest that gained
    // a file after the adopter installed (lib/locator-reach.mjs, imported by
    // validate.mjs) otherwise goes unnoticed until the checker fails on import.
    // A component with none of its files present is simply not installed.
    const installed = projected.some((f) => existsSync(join(root, f.to)));
    for (const f of projected) {
      const target = join(root, f.to);
      if (!existsSync(target)) {
        if (installed) {
          console.log(`MISSING ${f.to}`);
          console.log(`       listed by component "${id}"; install with --add ${id}`);
          missing++;
        }
        continue;
      }
      checked++;
      if (!sameText(readFileSync(join(m.dir, f.from), "utf8"), readFileSync(target, "utf8"))) {
        console.log(`DRIFT  ${f.to}`);
        console.log(`       differs from ${relative(root, join(m.dir, f.from)) || f.from}`);
        drifted++;
      }
    }
  }

  // Vendored persona layers are projections of the standard's spec/personas/,
  // so check each adopter file against its source the same way. Only on a full
  // --check (a component-scoped check stays scoped); skipped in konspekt itself,
  // which has no .konspekt/spec/personas/ (its checker reads root spec/ direct).
  const adopterPersonas = join(root, ".konspekt/spec/personas");
  if (!only && existsSync(adopterPersonas)) {
    for (const layer of readdirSync(adopterPersonas)) {
      const tdir = join(adopterPersonas, layer);
      if (!statSync(tdir).isDirectory()) continue;
      const sdir = join(SPEC_PERSONAS, layer);
      for (const name of readdirSync(tdir)) {
        const tp = join(tdir, name);
        if (!statSync(tp).isFile()) continue;
        checked++;
        const rel = `.konspekt/spec/personas/${layer}/${name}`;
        const sp = join(sdir, name);
        if (!existsSync(sp)) {
          console.log(`DRIFT  ${rel}`);
          console.log(`       no counterpart in the standard's spec/personas/${layer}/`);
          drifted++;
          continue;
        }
        if (!sameText(readFileSync(sp, "utf8"), readFileSync(tp, "utf8"))) {
          console.log(`DRIFT  ${rel}`);
          console.log(`       differs from the standard's spec/personas/${layer}/${name}`);
          drifted++;
        }
      }
    }
  }

  // Missing policy fields fail a full --check like drift does: both leave the
  // installed hooks acting on something other than what the adopter set.
  const gaps = only ? [] : projectPolicyGaps();
  for (const g of gaps) {
    console.log(`POLICY ${INSTANCE}/project.md`);
    console.log(`       ${g}`);
  }
  if (!only) printOperatingGaps(operatingGaps());

  // Git rules konspekt's files need (task-setup-ships-line-ending-rules): a
  // missing one fails, like drift, because it breaks content hashes or hooks.
  // Stale managed text is a note: --sync-managed brings it current.
  let ruleGaps = 0;
  if (!only && !isSelf && existsSync(join(root, INSTANCE))) {
    for (const rel of Object.keys(GIT_RULES)) {
      const p = join(root, rel);
      for (const r of missingRules(existsSync(p) ? readFileSync(p, "utf8") : "", rel)) {
        console.log(`RULE   ${rel}`);
        console.log(`       lacks ${r}`);
        ruleGaps++;
      }
    }
    const stale = managedSurfaces().filter((x) => x.current !== null && changedSurface(x) && !Object.keys(GIT_RULES).includes(x.rel));
    for (const x of stale) {
      console.log(`NOTE   ${x.rel}`);
      console.log(`       its ${x.label} differ from the kit; update with:  node setup/init.mjs --sync-managed`);
    }
  }
  if (ruleGaps) {
    console.log(`\n${ruleGaps} rule(s) missing. Add them with:  node setup/init.mjs --sync-managed`);
    process.exit(1);
  }

  if (!checked && !missing) {
    console.log("Nothing installed to check.");
    process.exit(gaps.length ? 1 : 0);
  }
  if (gaps.length && !drifted && !missing) {
    console.log(`\n${gaps.length} policy field(s) missing from ${INSTANCE}/project.md.`);
    process.exit(1);
  }
  if (drifted || missing) {
    console.log("");
    if (missing) {
      console.log(`${missing} file(s) missing from installed components.`);
      console.log("Install them with:  node setup/init.mjs --add <component>");
      console.log("    (without --force this adds missing files and leaves existing ones as they are)");
    }
    if (drifted) {
      console.log(`${drifted} of ${checked} installed file(s) drifted.`);
      console.log("Regenerate with:  node setup/init.mjs --add <component> --force");
      console.log("    (persona file:  node setup/init.mjs --vendor-persona <layer>)");
    }
    process.exit(1);
  }
  console.log(`${checked} installed file(s) match their component templates.`);
  process.exit(0);
}

// ---------------------------------------------------------------------------
// --add
// ---------------------------------------------------------------------------

if (has("--add")) {
  const id = opt("--add", null);
  if (!id) {
    console.error("--add needs a component id. See: node setup/init.mjs --list");
    process.exit(1);
  }
  const { wrote, m } = installComponent(id, { force: has("--force") });
  writeKitStamp([id]);
  const gaps = projectPolicyGaps();
  if (gaps.length) {
    console.log(`\nNote: ${INSTANCE}/project.md predates the seeded policy fields:`);
    for (const g of gaps) console.log(`  - ${g}`);
    console.log("  konspekt's setup/templates/OPERATING.md § Conversation binding and § Acceptance before work describe them.");
  }
  const opGaps = operatingGaps();
  if (opGaps.length) {
    console.log("");
    printOperatingGaps(opGaps);
  }
  if (!wrote) process.exit(0);

  if (has("--push")) {
    console.log("\nPushing...");
    const paths = [...m.files.map((f) => f.to), ...(isSelf ? [] : [KIT_FILE])].join(" ");
    try {
      execSync(`git add ${paths}`, { cwd: root, stdio: "inherit" });
      execSync(`git commit -m "install konspekt component: ${id}"`, { cwd: root, stdio: "inherit" });
      execSync("git push", { cwd: root, stdio: "inherit" });
      console.log("Pushed.");
    } catch {
      console.error("git step failed — the files are on disk; commit manually.");
      if (m.requires && m.requires.includes("workflows")) {
        console.error("If the push was rejected, check that your credential holds the `workflows` scope.");
      }
      process.exit(1);
    }
  }
  process.exit(0);
}

// ---------------------------------------------------------------------------
// --vendor-persona, standalone (instance already exists)
//
// Mirrors --add: retrofit a persona registry onto a live instance. When the
// instance does NOT yet exist this falls through to the scaffold path, where
// --vendor-persona runs after scaffolding (and a bare flag vendors the
// --persona layers). So a standalone call is distinguished by the instance
// already being present, and it must name the layer(s) explicitly.
// ---------------------------------------------------------------------------

if (has("--vendor-persona") && existsSync(join(root, INSTANCE))) {
  if (!vendorArgs.length) {
    console.error("--vendor-persona needs a layer id, e.g. --vendor-persona engineer");
    console.error(`Available: ${availablePersonas().join(", ") || "(none)"}`);
    process.exit(1);
  }
  let total = 0;
  for (const layer of vendorArgs) total += vendorPersona(layer);
  // Vendored persona files are kit files: record them when the repo has a stamp.
  if (existsSync(join(root, KIT_FILE))) writeKitStamp([]);
  console.log(`\n${total} file(s) vendored. The checker now resolves: ${vendorArgs.join(", ")}.`);
  if (has("--push")) {
    console.log("\nPushing...");
    try {
      execSync("git add .konspekt/spec/personas", { cwd: root, stdio: "inherit" });
      execSync(`git commit -m "vendor konspekt persona layer(s): ${vendorArgs.join(", ")}"`, { cwd: root, stdio: "inherit" });
      execSync("git push", { cwd: root, stdio: "inherit" });
      console.log("Pushed.");
    } catch {
      console.error("git step failed — the files are on disk; commit manually.");
      process.exit(1);
    }
  }
  process.exit(0);
}

// ---------------------------------------------------------------------------
// Default: scaffold a new instance
// ---------------------------------------------------------------------------

const name = opt("--name", basename(root));
const slug =
  name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "") || "project";
const goal = opt("--goal", "ONE-LINE GOAL \u2014 replace with what this project is trying to achieve.");
// --persona is repeatable and also accepts a comma list: --persona engineer
const personas = args.flatMap((a, i) =>
  a === "--persona" && args[i + 1] && !args[i + 1].startsWith("--")
    ? args[i + 1].split(",").map((x) => x.trim()).filter(Boolean)
    : []
);
const personasLine = personas.length
  ? `personas: [${personas.join(", ")}]`
  : "# personas: []   # optional persona layers, e.g. [engineer] \u2014 see spec/personas/";
// --tool writes an explicit per-tool pointer file (repeatable / comma list).
// AGENTS.md + CLAUDE.md + GEMINI.md are always written; these are extras for
// teams that want a native file per tool even though each reads AGENTS.md.
const tools = args.flatMap((a, i) =>
  a === "--tool" && args[i + 1] && !args[i + 1].startsWith("--")
    ? args[i + 1].split(",").map((x) => x.trim().toLowerCase()).filter(Boolean)
    : []
);
const ts = new Date().toISOString().replace(/\.\d{3}Z$/, "Z");

// --repo-url / --ref write a git `store` block into project.md, with the same
// meaning as in tools/migrate-ni.mjs (wp-init-store-block-opt-in). Without
// --repo-url no block is written and readers resolve references by the layout
// convention (spec/architecture/STORAGE.md). The URL is never read from the git
// remote: a remote can name an SSH or internal host the adopter did not choose
// to publish.
const repoUrl = opt("--repo-url", null);
const storeRef = opt("--ref", "main");
if (has("--repo-url") && !repoUrl) {
  console.error("--repo-url needs a value, e.g. --repo-url https://github.com/<owner>/<repo>");
  process.exit(1);
}
function storeBlock() {
  if (!repoUrl) return "";
  // The instance path is relative to the repository root, which is the git
  // top level when root is inside a checkout.
  let instPath = INSTANCE;
  try {
    const top = execSync("git rev-parse --show-toplevel", { cwd: root, encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }).trim();
    instPath = relative(top, join(root, INSTANCE)).split("\\").join("/");
  } catch { /* not a git checkout: keep the default path */ }
  const base = `${repoUrl.replace(/\/+$/, "")}/blob/{ref}/${instPath}`;
  return [
    "store:",
    "  kind: git",
    `  ref: ${storeRef}`,
    "  resolve:",
    `    source: ${base}/sources/sha-256/{hex}.md`,
    `    command: ${base}/commands/sha-256/{hex}.md`,
    `    entity: ${base}/{path}`,
    `    edges: ${base}/edges/edges.md`,
    `    checkpoints: ${base}/checkpoints/checkpoints.md`,
    "",
  ].join("\n");
}
const store = storeBlock();

if (existsSync(join(root, INSTANCE))) {
  console.error(`Refusing to overwrite existing ${INSTANCE}/. Remove it or edit by hand.`);
  console.error("To add an optional component to it instead:  node setup/init.mjs --list");
  process.exit(1);
}

const fill = (s) =>
  s.replaceAll("{{NAME}}", name).replaceAll("{{SLUG}}", slug).replaceAll("{{GOAL}}", goal).replaceAll("{{TS}}", ts).replaceAll("{{PERSONAS}}", personasLine).replaceAll("{{STORE}}", store);
const tpl = (f) => fill(readFileSync(join(TPL, f), "utf8"));
const put = (rel, content) => {
  const p = join(root, rel);
  mkdirSync(dirname(p), { recursive: true });
  writeFileSync(p, content);
  console.log("  +", rel);
};

console.log(`Scaffolding konspekt into ${root}\n`);
if (personas.length) console.log(`  persona layer(s): ${personas.join(", ")}\n`);

put(`${INSTANCE}/project.md`, tpl("project.md"));
put(`${INSTANCE}/edges/edges.md`, tpl("edges.md"));
put(`${INSTANCE}/transitions/transitions.md`, tpl("transitions.md"));
put(`${INSTANCE}/checkpoints/checkpoints.md`, tpl("checkpoints.md"));
put(`${INSTANCE}/sources/README.md`, tpl("sources-README.md"));
for (const d of ["nodes", "concepts", "noteworthy", "artifacts", "waypoints"]) {
  put(`${INSTANCE}/${d}/.gitkeep`, "");
}
// An activated persona layer's operating brief names the provenance logs its
// registry declares (the engineer layer: changes/changed.md and
// commands/executed.md). Seed each as an empty table so the brief's first
// "append a row" finds the file instead of a missing path. A layer with no
// registry in the standard seeds nothing here.
const LOG_TEMPLATES = { changeLog: "changes-changed.md", commandLog: "commands-executed.md" };
for (const layer of personas) {
  const reg = join(SPEC_PERSONAS, layer, "registry.mjs");
  if (!existsSync(reg)) continue;
  const mod = (await import(pathToFileURL(reg).href)).default || {};
  for (const [key, file] of Object.entries(LOG_TEMPLATES)) {
    const rel = mod[key]?.file && `${INSTANCE}/${mod[key].file}`;
    if (rel && !existsSync(join(root, rel))) put(rel, tpl(file));
  }
}
put(".konspekt/OPERATING.md", markOperating(tpl("OPERATING.md")));
put(".konspekt/NOTES.md", tpl("NOTES.md"));

// Agent instruction files. AGENTS.md carries the konspekt stanza and is the
// cross-tool open standard (read natively by Claude Code, Cursor, Codex,
// Copilot, Grok, Windsurf, Zed, Aider, and others). CLAUDE.md and GEMINI.md are
// thin pointers to it, for the tools that key off their own filename; the stanza
// stays single-source in AGENTS.md. --tool adds explicit per-tool files.
const stanza = tpl("AGENTS-stanza.md");
const pointer = tpl("POINTER-stanza.md");
const MARKER = "## konspekt project state";

// The stanza and pointers are written between konspekt markers
// (setup/kit-surfaces.mjs), so --sync-managed can replace them later without
// touching the rest of the file. A file that already has the stanza unmarked
// gets it replaced and marked.
const appendStanza = (rel, body, label) => {
  const p = join(root, rel);
  const id = label === "konspekt stanza" ? "stanza" : "pointer";
  const cur = existsSync(p) ? readFileSync(p, "utf8") : null;
  mkdirSync(dirname(p), { recursive: true });
  writeFileSync(p, syncMarkedBlock(cur, id, body, MARKER));
  console.log(cur === null ? "  +" : "  ~", rel, cur === null ? "" : `(${label})`);
};

appendStanza("AGENTS.md", stanza, "konspekt stanza");
appendStanza("CLAUDE.md", pointer, "konspekt pointer");
appendStanza("GEMINI.md", pointer, "konspekt pointer");

// The rules konspekt's files need: LF for instance markdown and hook scripts
// (.gitattributes), and the generated Konspektor view and per-session binding
// markers kept out of the record (.gitignore). Each is one marked block; the
// adopter's other lines are kept (task-setup-ships-line-ending-rules).
for (const rel of Object.keys(GIT_RULES)) {
  const p = join(root, rel);
  const cur = existsSync(p) ? readFileSync(p, "utf8") : null;
  writeFileSync(p, syncLineBlock(cur, GIT_RULES[rel]));
  console.log(cur === null ? "  +" : "  ~", rel, cur === null ? "" : "(konspekt rules)");
}

for (const t of tools) {
  if (t === "cursor") {
    const cp = join(root, ".cursor/rules/konspekt.mdc");
    if (existsSync(cp)) {
      console.log("  = .cursor/rules/konspekt.mdc already present (skipped)");
    } else {
      mkdirSync(dirname(cp), { recursive: true });
      writeFileSync(cp, tpl("cursor-rule.mdc"));
      console.log("  + .cursor/rules/konspekt.mdc");
    }
  } else if (t === "copilot") {
    appendStanza(".github/copilot-instructions.md", pointer, "konspekt pointer");
  } else if (t === "windsurf") {
    appendStanza(".windsurfrules", pointer, "konspekt pointer");
  } else {
    console.log(`  ! unknown --tool "${t}" (known: cursor, copilot, windsurf)`);
  }
}

// --full installs every available component in the same run, so a single
// command produces the fully adopted repo that setup/README.md pictures:
// instance + envelope + installed tooling (.konspekt/lib/) + harness
// (.claude/, .github/workflows/). Components stay individually installable with
// --add; --full is the batch for adoption and for testing the README tree.
// (It does not auto-vendor persona registries into
// .konspekt/spec/personas/<layer>/; that stays an explicit opt-in via
// --vendor-persona, handled just below.)
const full = has("--full");
if (full) {
  const comps = listComponents();
  console.log(`\nInstalling all components (--full): ${comps.join(", ")}\n`);
  for (const id of comps) installComponent(id, { quiet: true });
  // A scaffold writes every shared surface marked, so they count as synced.
  writeKitStamp(comps, { managed: true });
}

// --vendor-persona on a scaffold run copies the named layers' registries into
// the umbrella so the checker resolves them. A bare flag vendors whatever
// --persona activated; explicit args override. This is the only path that
// writes .konspekt/spec/personas/<layer>/ — never automatic, always asked for.
if (has("--vendor-persona")) {
  const layers = vendorArgs.length ? vendorArgs : personas;
  if (!layers.length) {
    console.log("\n  ! --vendor-persona given with no layer and no --persona to defer to (skipped)");
  } else {
    console.log("");
    for (const layer of layers) vendorPersona(layer);
    if (existsSync(join(root, KIT_FILE))) writeKitStamp([]);
  }
}

console.log("\nDone. Next:");
console.log(`  1. Edit ${INSTANCE}/project.md \u2014 set the goal and summary.`);
console.log("  2. Review .konspekt/OPERATING.md \u2014 the operating policy you just adopted.");
if (full) {
  console.log("  3. Commit:  git add . && git commit -m 'adopt konspekt'");
} else {
  console.log("  3. Commit:  git add .konspekt AGENTS.md CLAUDE.md GEMINI.md .gitignore .gitattributes && git commit -m 'adopt konspekt'");
  const comps = listComponents();
  if (comps.length) {
    console.log(`  4. Optional add-ons: node setup/init.mjs --list  (${comps.join(", ")})`);
    console.log("     or re-run with --full to install them all at once.");
  }
}

if (has("--push")) {
  console.log("\nPushing...");
  try {
    if (full) {
      // --full touched .konspekt, .claude and .github \u2014 stage the lot.
      execSync("git add .", { cwd: root, stdio: "inherit" });
    } else {
      const agentFiles = ["AGENTS.md", "CLAUDE.md", "GEMINI.md", ".gitignore",
        ".github/copilot-instructions.md", ".windsurfrules", ".cursor/rules/konspekt.mdc"]
        .filter((f) => existsSync(join(root, f)));
      execSync(`git add .konspekt .gitattributes ${agentFiles.join(" ")}`, { cwd: root, stdio: "inherit" });
    }
    execSync('git commit -m "adopt konspekt project state"', { cwd: root, stdio: "inherit" });
    execSync("git push", { cwd: root, stdio: "inherit" });
    console.log("Pushed.");
  } catch {
    console.error("git step failed \u2014 the scaffold is on disk; commit manually.");
    process.exit(1);
  }
}
