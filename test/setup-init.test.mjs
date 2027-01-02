#!/usr/bin/env node
// Smoke test for setup/init.mjs — the adopter scaffolder (task-adoption-path).
//
// Scope: scaffold a fresh instance into a throwaway directory and check that
// every expected file lands in the right place, then check that a second
// scaffold into the same directory refuses. A second block covers
// --vendor-persona: that it makes the installed checker resolve a persona layer
// (instead of degrading to core-only) and that --check reports drift against the
// standard when a vendored file is edited.
//
// Run:  node test/setup-init.test.mjs   (exit 0 = pass, 1 = fail)

import { mkdtempSync, existsSync, rmSync, appendFileSync, readFileSync, writeFileSync, statSync, mkdirSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, dirname } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { execFileSync } from "node:child_process";

const HERE = dirname(fileURLToPath(import.meta.url));
const INIT = join(HERE, "..", "setup", "init.mjs");
const { loadInstance } = await import(pathToFileURL(join(HERE, "..", "lib", "conformance.mjs")));

// Every path a default (no-arg) scaffold must create, relative to the repo root
// it runs in. Mirrors the put()/appendStanza() calls in setup/init.mjs.
const EXPECTED = [
  ".konspekt/instance/project.md",
  ".konspekt/instance/edges/edges.md",
  ".konspekt/instance/transitions/transitions.md",
  ".konspekt/instance/sources/README.md",
  ".konspekt/instance/nodes/.gitkeep",
  ".konspekt/instance/concepts/.gitkeep",
  ".konspekt/instance/noteworthy/.gitkeep",
  ".konspekt/instance/artifacts/.gitkeep",
  ".konspekt/instance/waypoints/.gitkeep",
  ".konspekt/OPERATING.md",
  ".konspekt/NOTES.md",
  "AGENTS.md",
  "CLAUDE.md",
  "GEMINI.md",
  ".gitignore",
  ".gitattributes",
];

const failures = [];
const tmp = mkdtempSync(join(tmpdir(), "konspekt-setup-"));
const tmp2 = mkdtempSync(join(tmpdir(), "konspekt-persona-"));
const tmp3 = mkdtempSync(join(tmpdir(), "konspekt-audit-"));
const tmp4 = mkdtempSync(join(tmpdir(), "konspekt-missing-"));
const tmp5 = mkdtempSync(join(tmpdir(), "konspekt-store-"));
const tmp6 = mkdtempSync(join(tmpdir(), "konspekt-prepush-"));
const tmp7 = mkdtempSync(join(tmpdir(), "konspekt-prepush-kept-"));
const tmp8 = mkdtempSync(join(tmpdir(), "konspekt-rules-"));

try {
  // First scaffold must succeed (exit 0).
  try {
    execFileSync("node", [INIT, "--name", "Test Project", "--goal", "a test goal"],
      { cwd: tmp, stdio: "pipe" });
  } catch (e) {
    failures.push(`scaffold exited non-zero: ${e.status}\n${e.stderr || e.stdout || ""}`);
  }

  // Every expected file is present in the right place.
  for (const rel of EXPECTED) {
    if (!existsSync(join(tmp, rel))) failures.push(`missing: ${rel}`);
  }

  // .gitignore names the generated Konspektor page exactly once.
  const ignored = readFileSync(join(tmp, ".gitignore"), "utf8").split(/\r?\n/)
    .filter((l) => l.trim() === ".konspekt/konspektor.html");
  if (ignored.length !== 1) failures.push(`.gitignore should list .konspekt/konspektor.html once, has ${ignored.length}`);

  // The scaffolded instance ships an empty transition log and is conformant: the
  // file exists (so it is not "no-transition-log"), it holds no rows, and a fresh
  // instance with no atoms raises no transition errors (task-transition-log-writers).
  try {
    const r = loadInstance(join(tmp, ".konspekt", "instance"), {});
    const errs = r.problems.filter((p) => p.severity === "error" && p.code.includes("transition"));
    if (errs.length) failures.push(`scaffolded log is not conformant: ${errs.map((p) => p.code).join(", ")}`);
    if (r.meta.counts.transitions !== 0) failures.push(`scaffolded log should start empty, has ${r.meta.counts.transitions} rows`);
  } catch (e) {
    failures.push(`could not load scaffolded instance: ${e.message}`);
  }

  // The seed carries the policy fields the shipped Claude Code hooks read, and
  // OPERATING.md carries the section those hooks cite by name. Without them the
  // hooks point at a section that does not exist and the basis check is inert.
  const projectMd = readFileSync(join(tmp, ".konspekt", "instance", "project.md"), "utf8");
  if (!/^binding: required$/m.test(projectMd)) failures.push("project.md seed lacks `binding: required`");
  if (!/^basis: proposed$/m.test(projectMd)) failures.push("project.md seed lacks `basis: proposed`");
  if (!/^references: ni$/m.test(projectMd)) failures.push("project.md seed lacks `references: ni`");
  // Without --repo-url there is no store block (wp-init-store-block-opt-in).
  if (/^store:/m.test(projectMd)) failures.push("project.md seed has a store block without --repo-url");
  if ((projectMd.match(/^locators:/gm) || []).length !== 1) failures.push("project.md seed lacks one `locators:` key");
  const operatingMd = readFileSync(join(tmp, ".konspekt", "OPERATING.md"), "utf8");
  if (!operatingMd.includes("## Conversation binding")) failures.push("OPERATING.md seed lacks § Conversation binding");
  // The conformance component ships the binding audit and the review-unit tool;
  // the seed says when to run each (task-conformance-ships-review-units).
  for (const h of ["## Binding commits to the graph", "## Review units"]) {
    if (!operatingMd.includes(h)) failures.push(`OPERATING.md seed lacks § ${h.slice(3)}`);
  }
  if (!operatingMd.includes("When to regenerate")) failures.push("OPERATING.md seed does not say when to regenerate the review-unit log");
  const agentsMd = readFileSync(join(tmp, "AGENTS.md"), "utf8");
  if (!agentsMd.includes("The first user-facing reply is the binding ask")) {
    failures.push("AGENTS.md seed does not make the first reply the binding ask");
  }
  // No persona layer, no persona logs.
  if (existsSync(join(tmp, ".konspekt", "instance", "changes"))) failures.push("changes/ seeded without a persona layer");

  // A second scaffold into the same directory must refuse (non-zero exit),
  // rather than clobber the instance that is already there.
  let refused = false;
  try {
    execFileSync("node", [INIT], { cwd: tmp, stdio: "pipe" });
  } catch {
    refused = true;
  }
  if (!refused) failures.push("second scaffold did not refuse an existing instance");

  // --vendor-persona: the installed checker must resolve the layer only once its
  // registry is vendored. Run the adopter's OWN checker (.konspekt/lib/), whose
  // spec root is .konspekt/spec/personas/ — the source checker always resolves
  // against konspekt's spec, so it cannot witness vendoring.
  const checkerJson = (dir) => {
    const out = execFileSync("node", [join(dir, ".konspekt", "lib", "validate.mjs"), "--json"],
      { cwd: dir, encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] });
    return JSON.parse(out);
  };
  try {
    execFileSync("node", [INIT, "--name", "Persona", "--goal", "g", "--persona", "engineer"],
      { cwd: tmp2, stdio: "pipe" });
    execFileSync("node", [INIT, "--add", "conformance", "--force"], { cwd: tmp2, stdio: "pipe" });

    // The engineer brief tells the agent to append to these logs; they are
    // seeded empty so the first append finds the file.
    for (const f of ["changes/changed.md", "commands/executed.md"]) {
      if (!existsSync(join(tmp2, ".konspekt", "instance", f))) failures.push(`engineer scaffold did not seed ${f}`);
    }

    // Before vendoring: engineer is activated but unresolved — core-only.
    const before = checkerJson(tmp2);
    if (before.meta.personas.includes("engineer")) {
      failures.push("engineer resolved before its registry was vendored");
    }
    if (!before.problems.some((p) => p.code === "persona-not-loaded")) {
      failures.push("expected persona-not-loaded info before vendoring");
    }

    // Vendor it; the three layer files must land.
    execFileSync("node", [INIT, "--vendor-persona", "engineer"], { cwd: tmp2, stdio: "pipe" });
    for (const f of ["registry.mjs", "SPEC.md", "AGENTS.md"]) {
      if (!existsSync(join(tmp2, ".konspekt", "spec", "personas", "engineer", f))) {
        failures.push(`vendor-persona did not write engineer/${f}`);
      }
    }

    // After vendoring: the checker resolves the layer, no persona-not-loaded,
    // and the seeded empty logs raise no errors.
    const after = checkerJson(tmp2);
    const afterErrs = after.problems.filter((p) => p.severity === "error");
    if (afterErrs.length) failures.push(`engineer scaffold not conformant: ${afterErrs.map((p) => p.code).join(", ")}`);
    if (!after.meta.personas.includes("engineer")) {
      failures.push("engineer not resolved after vendoring its registry");
    }
    if (after.problems.some((p) => p.code === "persona-not-loaded")) {
      failures.push("persona-not-loaded still present after vendoring");
    }

    // Editing a vendored file is drift against the standard: --check must fail.
    appendFileSync(join(tmp2, ".konspekt", "spec", "personas", "engineer", "registry.mjs"),
      "\n// local edit\n");
    let drifted = false;
    try {
      execFileSync("node", [INIT, "--check"], { cwd: tmp2, stdio: "pipe" });
    } catch {
      drifted = true;
    }
    if (!drifted) failures.push("--check did not report drift on an edited vendored persona file");
  } catch (e) {
    failures.push(`vendor-persona block threw: ${e.message}\n${e.stderr || e.stdout || ""}`);
  }

  // --check notes an OPERATING.md seeded before a section was added, without
  // failing on it (OPERATING.md is host policy the adopter owns).
  const om = join(tmp, ".konspekt", "OPERATING.md");
  const omText = readFileSync(om, "utf8");
  writeFileSync(om, omText.replace(/^## Review units$/m, "## Pull requests"));
  let opOut = "";
  try {
    opOut = execFileSync("node", [INIT, "--check"], { cwd: tmp, encoding: "utf8", stdio: "pipe" });
  } catch (e) {
    failures.push(`--check failed on an OPERATING.md missing a section:
${e.stdout || ""}`);
  }
  if (!/NOTE {3}\.konspekt\/OPERATING\.md/.test(opOut) || !/§ Review units/.test(opOut)) {
    failures.push(`--check did not note the missing § Review units:
${opOut}`);
  }
  if (/§ Binding commits to the graph/.test(opOut)) failures.push("--check noted a section OPERATING.md has");
  writeFileSync(om, omText);

  // --check reports a project.md that predates the seeded policy fields (an
  // instance scaffolded before binding/basis were written) and fails.
  const pm = join(tmp, ".konspekt", "instance", "project.md");
  writeFileSync(pm, readFileSync(pm, "utf8").replace(/^binding:.*\n/m, "").replace(/^basis:.*\n/m, ""));
  let policyOut = "";
  let policyFailed = false;
  try {
    policyOut = execFileSync("node", [INIT, "--check"], { cwd: tmp, encoding: "utf8", stdio: "pipe" });
  } catch (e) {
    policyFailed = true;
    policyOut = String(e.stdout || "");
  }
  if (!policyFailed) failures.push("--check did not fail on a project.md without binding/basis");
  if (!/no `binding:` field/.test(policyOut) || !/no `basis:` field/.test(policyOut)) {
    failures.push(`--check did not name both missing policy fields:\n${policyOut}`);
  }

  // The conformance component ships the binding audit; it runs from the
  // adopter's .konspekt/lib/ with no configuration. Unbound work after the
  // adoption commit fails it; a changed-code row binding that work passes it.
  try {
    const git = (...a) => execFileSync("git", a, { cwd: tmp3, stdio: "pipe", encoding: "utf8",
      env: { ...process.env, GIT_AUTHOR_NAME: "t", GIT_AUTHOR_EMAIL: "t@t", GIT_COMMITTER_NAME: "t", GIT_COMMITTER_EMAIL: "t@t" } });
    execFileSync("node", [INIT, "--name", "Audit", "--goal", "g", "--persona", "engineer"], { cwd: tmp3, stdio: "pipe" });
    execFileSync("node", [INIT, "--add", "conformance"], { cwd: tmp3, stdio: "pipe" });

    // --check ignores line endings: a projected file whose line endings differ
    // from its template's (CRLF under core.autocrlf=true, or LF where the
    // template checkout is CRLF) matches; a content edit still drifts
    // (task-init-check-line-endings).
    const projected = join(tmp3, ".konspekt", "lib", "validate.mjs");
    const orig = readFileSync(projected, "utf8");
    const flipped = orig.includes("\r\n") ? orig.replace(/\r\n/g, "\n") : orig.replace(/\n/g, "\r\n");
    const runCheck = () => {
      try { execFileSync("node", [INIT, "--check", "conformance"], { cwd: tmp3, stdio: "pipe" }); return 0; }
      catch (e) { return e.status; }
    };
    writeFileSync(projected, flipped);
    if (runCheck() !== 0) failures.push("--check reported drift for a projected file that differs only in line endings");
    writeFileSync(projected, flipped + "// local edit");
    if (runCheck() !== 1) failures.push("--check did not report drift for an edited projected file");
    writeFileSync(projected, orig);
    const audit = join(tmp3, ".konspekt", "lib", "binding-audit.mjs");
    if (!existsSync(audit)) throw new Error("conformance did not install .konspekt/lib/binding-audit.mjs");
    if (!existsSync(join(tmp3, ".konspekt", "lib", "review-units.mjs"))) {
      throw new Error("conformance did not install .konspekt/lib/review-units.mjs");
    }
    const runAudit = () => {
      try { execFileSync("node", [audit], { cwd: tmp3, stdio: "pipe" }); return 0; }
      catch (e) { return e.status; }
    };

    if (runAudit() !== 0) failures.push("audit did not skip before anything was committed");
    git("init", "-q");
    git("add", ".");
    git("commit", "-q", "-m", "adopt konspekt");
    writeFileSync(join(tmp3, "app.txt"), "work\n");
    git("add", "app.txt");
    git("commit", "-q", "-m", "task-x: work");
    if (runAudit() !== 1) failures.push("audit did not fail on an unbound commit after adoption");

    const sha = git("rev-parse", "HEAD").trim();
    appendFileSync(join(tmp3, ".konspekt", "instance", "changes", "changed.md"),
      `| task-x | ${sha} | app.txt | 2026-01-01T00:00:00Z |\n`);
    git("add", ".");
    git("commit", "-q", "-m", "task-x: changed-code rows");
    if (runAudit() !== 0) failures.push("audit did not pass once the commit was bound");

    // A commit that only installs or updates kit files is bookkeeping in an
    // adopter repo, not unbound work.
    execFileSync("node", [INIT, "--add", "claude-code"], { cwd: tmp3, stdio: "pipe" });
    git("add", ".");
    git("commit", "-q", "-m", "install claude-code component");
    if (runAudit() !== 0) failures.push("audit reported a kit-only commit as unbound");
  } catch (e) {
    failures.push(`binding-audit block threw: ${e.message}\n${e.stderr || e.stdout || ""}`);
  }

  // An adopter that installed conformance before the manifest gained a file
  // (lib/locator-reach.mjs, imported by validate.mjs) lacks that file. --check
  // must report it as missing and fail; --add without --force must install it
  // and leave an existing, customized file as the adopter wrote it.
  try {
    execFileSync("node", [INIT, "--name", "Missing", "--goal", "g"], { cwd: tmp4, stdio: "pipe" });
    execFileSync("node", [INIT, "--add", "conformance"], { cwd: tmp4, stdio: "pipe" });
    const reach = join(tmp4, ".konspekt", "lib", "locator-reach.mjs");
    const wf = join(tmp4, ".github", "workflows", "konspekt-conformance.yml");
    rmSync(reach);
    writeFileSync(wf, readFileSync(wf, "utf8") + "# adopter customization\n");

    let out = "";
    let failed = false;
    try {
      out = execFileSync("node", [INIT, "--check", "conformance"], { cwd: tmp4, encoding: "utf8", stdio: "pipe" });
    } catch (e) {
      failed = true;
      out = String(e.stdout || "");
    }
    if (!failed) failures.push("--check did not fail when an installed component lacks a listed file");
    if (!/MISSING \.konspekt\/lib\/locator-reach\.mjs/.test(out)) {
      failures.push(`--check did not name the missing locator-reach.mjs:\n${out}`);
    }

    execFileSync("node", [INIT, "--add", "conformance"], { cwd: tmp4, stdio: "pipe" });
    if (!existsSync(reach)) failures.push("--add conformance did not install the missing locator-reach.mjs");
    if (!readFileSync(wf, "utf8").endsWith("# adopter customization\n")) {
      failures.push("--add conformance without --force overwrote a customized workflow");
    }
    // With the file restored, the installed checker starts and reads the instance.
    execFileSync("node", [join(tmp4, ".konspekt", "lib", "validate.mjs"), "--no-check-locators", "--quiet"],
      { cwd: tmp4, stdio: "pipe" });
  } catch (e) {
    failures.push(`missing-file block threw: ${e.message}\n${e.stderr || e.stdout || ""}`);
  }

  // --repo-url / --ref write one git store block whose templates point at the
  // repository and branch given, and the checker accepts it.
  try {
    execFileSync("git", ["init", "-q"], { cwd: tmp5, stdio: "pipe" });
    execFileSync("node", [INIT, "--name", "Store", "--goal", "g", "--repo-url", "https://github.com/example/t/", "--ref", "dev"],
      { cwd: tmp5, stdio: "pipe" });
    const pm = readFileSync(join(tmp5, ".konspekt", "instance", "project.md"), "utf8");
    const base = "https://github.com/example/t/blob/{ref}/.konspekt/instance";
    if ((pm.match(/^store:/gm) || []).length !== 1) failures.push(`--repo-url did not write one store block:\n${pm}`);
    if (!/^  ref: dev$/m.test(pm)) failures.push("--ref did not set store.ref");
    if (!pm.includes(`    source: ${base}/sources/sha-256/{hex}.md`)) failures.push(`store.resolve.source is not ${base}/sources/sha-256/{hex}.md:\n${pm}`);
    if (!pm.includes(`    entity: ${base}/{path}`)) failures.push("store.resolve.entity does not use {path}");
    if ((pm.match(/^locators:/gm) || []).length !== 1) failures.push("--repo-url scaffold does not have one `locators:` key");
    if (existsSync(join(tmp5, ".konspekt", "instance", "sources", "sha-256"))) failures.push("scaffold created an empty sources/sha-256/");
    const errs = loadInstance(join(tmp5, ".konspekt", "instance"), {}).problems.filter((p) => p.severity === "error");
    if (errs.length) failures.push(`--repo-url scaffold not conformant: ${errs.map((p) => p.code).join(", ")}`);
  } catch (e) {
    failures.push(`store-block block threw: ${e.message}\n${e.stderr || e.stdout || ""}`);
  }
  // The conformance component ships .githooks/pre-push and points the clone's
  // git at it when that disables no existing hook (task-binding-prepush-gate).
  // The pre-push hook then refuses a lone work commit and passes it once the
  // bind commit follows; the kit-install commit itself is bookkeeping.
  try {
    const env = { ...process.env, GIT_AUTHOR_NAME: "t", GIT_AUTHOR_EMAIL: "t@t", GIT_COMMITTER_NAME: "t", GIT_COMMITTER_EMAIL: "t@t" };
    const gitIn = (dir) => (...a) => execFileSync("git", a, { cwd: dir, stdio: "pipe", encoding: "utf8", env });
    const git = gitIn(tmp6);
    git("init", "-q", "-b", "main");
    execFileSync("node", [INIT, "--name", "Push", "--goal", "g", "--persona", "engineer"], { cwd: tmp6, stdio: "pipe" });
    git("add", "."); git("commit", "-q", "-m", "adopt konspekt");
    execFileSync("node", [INIT, "--add", "conformance"], { cwd: tmp6, stdio: "pipe" });
    const hook = join(tmp6, ".githooks", "pre-push");
    if (!existsSync(hook)) throw new Error("conformance did not install .githooks/pre-push");
    if (process.platform !== "win32" && !(statSync(hook).mode & 0o100)) failures.push(".githooks/pre-push is not executable");
    let hp = ""; try { hp = git("config", "--get", "core.hooksPath").trim(); } catch { /* unset */ }
    if (hp !== ".githooks") failures.push(`conformance did not set core.hooksPath (got "${hp}")`);
    git("add", "."); git("commit", "-q", "-m", "install conformance component");
    const audit = join(tmp6, ".konspekt", "lib", "binding-audit.mjs");
    const runAudit = () => { try { execFileSync("node", [audit], { cwd: tmp6, stdio: "pipe" }); return 0; } catch (e) { return e.status; } };
    if (runAudit() !== 0) failures.push("audit reported the .githooks/pre-push install commit as unbound");

    const remote = join(tmp6, "..", `${tmp6.split(/[\\/]/).pop()}-remote.git`);
    execFileSync("git", ["init", "-q", "--bare", remote], { stdio: "pipe", env });
    git("remote", "add", "origin", remote);
    writeFileSync(join(tmp6, "app.txt"), "work\n");
    git("add", "app.txt"); git("commit", "-q", "-m", "task-x: work");
    let refused = false;
    try { git("push", "-q", "origin", "main"); } catch { refused = true; }
    if (!refused) failures.push("pre-push did not refuse a lone work commit");
    const sha = git("rev-parse", "HEAD").trim();
    appendFileSync(join(tmp6, ".konspekt", "instance", "changes", "changed.md"), `| task-x | ${sha} | app.txt | 2026-01-01T00:00:00Z |\n`);
    git("add", "."); git("commit", "-q", "-m", "task-x: changed-code row");
    try { git("push", "-q", "origin", "main"); } catch (e) { failures.push(`pre-push refused a bound push: ${e.stderr || e.message}`); }
    rmSync(remote, { recursive: true, force: true });

    // An active hook in .git/hooks would be disabled by core.hooksPath, so the
    // installer leaves the setting alone and prints the command.
    const git7 = gitIn(tmp7);
    git7("init", "-q", "-b", "main");
    const gitHooks = join(tmp7, ".git", "hooks");
    mkdirSync(gitHooks, { recursive: true });
    writeFileSync(join(gitHooks, "pre-commit"), "#!/bin/sh\nexit 0\n");
    execFileSync("node", [INIT, "--name", "Kept", "--goal", "g", "--persona", "engineer"], { cwd: tmp7, stdio: "pipe" });
    const out = execFileSync("node", [INIT, "--add", "conformance"], { cwd: tmp7, stdio: "pipe", encoding: "utf8" });
    let hp7 = ""; try { hp7 = git7("config", "--get", "core.hooksPath").trim(); } catch { /* unset */ }
    if (hp7) failures.push(`conformance set core.hooksPath over an active .git/hooks hook (got "${hp7}")`);
    if (!/git config core\.hooksPath \.githooks/.test(out)) failures.push("conformance did not print the core.hooksPath command when it left git alone");
  } catch (e) {
    failures.push(`pre-push block threw: ${e.message}\n${e.stderr || e.stdout || ""}`);
  }

  // Line-ending and ignore rules (task-setup-ships-line-ending-rules): the
  // scaffold writes them, --check fails on a missing one, --sync-managed adds
  // it back without touching the adopter's lines, and --add claude-code seeds a
  // missing checkpoint log.
  try {
    execFileSync("node", [INIT, "--name", "Rules", "--goal", "g"], { cwd: tmp8, stdio: "pipe" });
    const ga = readFileSync(join(tmp8, ".gitattributes"), "utf8");
    const gi = readFileSync(join(tmp8, ".gitignore"), "utf8");
    for (const rule of ["/.konspekt/instance/**/*.md text eol=lf", "/.claude/hooks/** text eol=lf", "/.githooks/** text eol=lf"]) {
      if (!ga.includes(rule)) failures.push(`scaffold .gitattributes lacks "${rule}"`);
    }
    if (!/^\.claude\/\.binding\/$/m.test(gi)) failures.push("scaffold .gitignore lacks .claude/.binding/");
    execFileSync("node", [INIT, "--add", "conformance"], { cwd: tmp8, stdio: "pipe" });
    writeFileSync(join(tmp8, ".gitattributes"), "*.png binary\n" + ga.replace("/.claude/hooks/** text eol=lf\n", ""));
    let failed = false, out = "";
    try { out = execFileSync("node", [INIT, "--check"], { cwd: tmp8, stdio: "pipe", encoding: "utf8" }); }
    catch (e) { failed = true; out = String(e.stdout || ""); }
    if (!failed || !/RULE {3}\.gitattributes/.test(out) || !/\/\.claude\/hooks\/\*\* text eol=lf/.test(out)) {
      failures.push(`--check did not fail on a missing .gitattributes rule:\n${out}`);
    }
    execFileSync("node", [INIT, "--sync-managed"], { cwd: tmp8, stdio: "pipe" });
    const ga2 = readFileSync(join(tmp8, ".gitattributes"), "utf8");
    if (!ga2.includes("/.claude/hooks/** text eol=lf") || !ga2.startsWith("*.png binary")) {
      failures.push(`--sync-managed did not restore the rule and keep the adopter's line:\n${ga2}`);
    }
    try { execFileSync("node", [INIT, "--check"], { cwd: tmp8, stdio: "pipe" }); }
    catch (e) { failures.push(`--check still fails after --sync-managed:\n${e.stdout || ""}`); }
    rmSync(join(tmp8, ".konspekt", "instance", "checkpoints"), { recursive: true, force: true });
    rmSync(join(tmp8, ".konspekt", "instance", "transitions"), { recursive: true, force: true });
    execFileSync("node", [INIT, "--add", "claude-code"], { cwd: tmp8, stdio: "pipe" });
    execFileSync("node", [INIT, "--sync-managed"], { cwd: tmp8, stdio: "pipe" });
    if (!existsSync(join(tmp8, ".konspekt", "instance", "checkpoints", "checkpoints.md"))) {
      failures.push("--add claude-code did not seed a missing checkpoints/checkpoints.md");
    }
    // An empty transition log on a populated instance fails the checker, so a
    // missing one is never seeded on an existing instance.
    if (existsSync(join(tmp8, ".konspekt", "instance", "transitions", "transitions.md"))) {
      failures.push("an existing instance was given a transitions/transitions.md");
    }
  } catch (e) {
    failures.push(`rules block threw: ${e.message}\n${e.stderr || e.stdout || ""}`);
  }
} finally {
  rmSync(tmp8, { recursive: true, force: true });
  rmSync(tmp, { recursive: true, force: true });
  rmSync(tmp2, { recursive: true, force: true });
  rmSync(tmp3, { recursive: true, force: true });
  rmSync(tmp4, { recursive: true, force: true });
  rmSync(tmp5, { recursive: true, force: true });
  rmSync(tmp6, { recursive: true, force: true });
  rmSync(tmp7, { recursive: true, force: true });
}

if (failures.length) {
  console.error(`FAIL setup/init.mjs smoke test (${failures.length}):`);
  for (const f of failures) console.error("  - " + f);
  process.exit(1);
}
console.log(`ok setup/init.mjs — scaffolds ${EXPECTED.length} files in place, refuses to clobber, vendors persona layers, reports missing policy fields, ships a working binding audit and pre-push hook, reports files missing from an installed component, writes a store block only for --repo-url, and ships the line-ending and ignore rules`);
