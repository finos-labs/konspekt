#!/usr/bin/env node
// Unit tests for setup/kit-surfaces.mjs — the transforms setup/init.mjs applies
// to files an adopter shares with the kit (task-kit-upgrade-covers-every-surface,
// task-setup-ships-line-ending-rules). Every transform must change only the
// kit's part of a file and be idempotent.
//
// Run:  node test/kit-surfaces.test.mjs   (exit 0 = pass, 1 = fail)

import { readFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const S = await import(pathToFileURL(join(HERE, "..", "setup", "kit-surfaces.mjs")).href);
const TPL = (f) => readFileSync(join(HERE, "..", "setup", "templates", f), "utf8");

const failures = [];
let passed = 0;
function check(name, cond, detail = "") {
  if (cond) passed++;
  else failures.push(`${name}${detail ? `\n    ${String(detail).slice(0, 800)}` : ""}`);
}

// ----- hookKey -----
check("hookKey: script path", S.hookKey('bash "$CLAUDE_PROJECT_DIR/.claude/hooks/require-binding.sh"') === "hooks/require-binding.sh");
check("hookKey: command form does not matter",
  S.hookKey('"$CLAUDE_PROJECT_DIR/.claude/hooks/x.sh"') === S.hookKey('bash "$CLAUDE_PROJECT_DIR/.claude/hooks/x.sh"'));
check("hookKey: other commands keyed whole", S.hookKey("echo hi") === "echo hi");

// ----- mergeSettingsJson -----
const kitSettings = {
  hooks: {
    SessionStart: [{ hooks: [{ type: "command", command: 'bash "$CLAUDE_PROJECT_DIR/.claude/hooks/a.sh"', timeout: 20 }] }],
    PreToolUse: [{ matcher: "Write|Edit|NewTool", hooks: [{ type: "command", command: 'bash "$CLAUDE_PROJECT_DIR/.claude/hooks/b.sh"' }] }],
  },
  env: { KIT: "1" },
};
{
  const out = JSON.parse(S.mergeSettingsJson("", JSON.stringify(kitSettings)));
  check("settings: empty target gets the kit's", out.hooks.PreToolUse[0].matcher === "Write|Edit|NewTool" && out.env.KIT === "1");
}
{
  const adopter = {
    hooks: {
      PreToolUse: [
        { matcher: "Write|Edit", hooks: [{ type: "command", command: '"$CLAUDE_PROJECT_DIR/.claude/hooks/b.sh"' }] },
        { matcher: "Bash", hooks: [{ type: "command", command: "echo mine" }] },
      ],
    },
    env: { KIT: "adopter value" },
    permissions: { allow: ["x"] },
  };
  const once = S.mergeSettingsJson(JSON.stringify(adopter), JSON.stringify(kitSettings));
  const out = JSON.parse(once);
  const b = out.hooks.PreToolUse.filter((g) => g.hooks.some((h) => /b\.sh/.test(h.command)));
  check("settings: changed kit entry replaced in place", b.length === 1 && b[0].matcher === "Write|Edit|NewTool" && out.hooks.PreToolUse.indexOf(b[0]) === 0, once);
  check("settings: adopter's hook group kept", out.hooks.PreToolUse.some((g) => g.hooks.some((h) => h.command === "echo mine")));
  check("settings: adopter's values kept", out.env.KIT === "adopter value" && out.permissions.allow[0] === "x");
  check("settings: idempotent", S.mergeSettingsJson(once, JSON.stringify(kitSettings)) === once);
}
{
  // A group shared by a kit hook and an adopter hook: the adopter hook stays.
  const adopter = { hooks: { PreToolUse: [{ matcher: "Write", hooks: [
    { type: "command", command: 'bash "$CLAUDE_PROJECT_DIR/.claude/hooks/b.sh"' },
    { type: "command", command: "echo mine" },
  ] }] } };
  const out = JSON.parse(S.mergeSettingsJson(JSON.stringify(adopter), JSON.stringify(kitSettings)));
  const groups = out.hooks.PreToolUse;
  check("settings: shared group keeps the adopter hook under its matcher",
    groups[0].matcher === "Write" && groups[0].hooks.length === 1 && groups[0].hooks[0].command === "echo mine", JSON.stringify(groups));
  check("settings: kit group inserted after it", groups[1]?.matcher === "Write|Edit|NewTool");
}
{
  const adopter = { hooks: { PreToolUse: [
    { matcher: "Bash", hooks: [{ type: "command", command: 'bash "$CLAUDE_PROJECT_DIR/.claude/hooks/old.sh"' }] },
    { matcher: "Bash", hooks: [{ type: "command", command: "echo mine" }] },
  ] } };
  const out = JSON.parse(S.mergeSettingsJson(JSON.stringify(adopter), JSON.stringify(kitSettings), new Set(["hooks/old.sh"])));
  check("settings: retired kit hook removed", !JSON.stringify(out).includes("old.sh") && JSON.stringify(out).includes("echo mine"));
}

// ----- syncMarkedBlock -----
const stanza = TPL("AGENTS-stanza.md");
const H = "## konspekt project state";
{
  const fresh = S.syncMarkedBlock(null, "stanza", stanza, H);
  check("block: new file is the marked block", fresh.startsWith("<!-- konspekt:begin stanza -->\n## konspekt project state") && fresh.trimEnd().endsWith("<!-- konspekt:end stanza -->"));
  check("block: idempotent", S.syncMarkedBlock(fresh, "stanza", stanza, H) === fresh);
  const own = "# Ours\n\nKeep me.\n\n" + fresh + "\n## After\n\nKeep me too.\n";
  const next = S.syncMarkedBlock(own, "stanza", "## konspekt project state\n\nNew body.\n", H);
  check("block: replaced between markers, rest kept",
    next.startsWith("# Ours\n\nKeep me.\n\n<!-- konspekt:begin stanza -->\n## konspekt project state\n\nNew body.\n<!-- konspekt:end stanza -->\n") && next.endsWith("## After\n\nKeep me too.\n"), next);
  const unmarked = "# Ours\n\nKeep me.\n\n" + stanza + "\n## After\n\nKeep me too.\n";
  const migrated = S.syncMarkedBlock(unmarked, "stanza", stanza, H);
  check("block: unmarked stanza migrated without changing text",
    migrated.replace(/<!-- konspekt:(begin|end) stanza -->\n/g, "") === unmarked, JSON.stringify([migrated, unmarked]));
  check("block: migration keeps what follows", migrated.endsWith("## After\n\nKeep me too.\n") && migrated.startsWith("# Ours\n\nKeep me.\n\n<!-- konspekt:begin stanza -->"), migrated);
  check("block: appended when absent", S.syncMarkedBlock("# Ours\n", "stanza", stanza, H).startsWith("# Ours\n\n<!-- konspekt:begin stanza -->"));
  const crlf = S.syncMarkedBlock(own.replace(/\n/g, "\r\n"), "stanza", "## konspekt project state\n\nNew body.\n", H);
  check("block: a CRLF file stays CRLF", crlf.includes("\r\n") && !/[^\r]\n/.test(crlf));
}

// ----- OPERATING.md -----
const op = TPL("OPERATING.md");
{
  const marked = S.markOperating(op);
  const r0 = S.syncOperating(marked, op);
  check("operating: a marked seed is already in sync", r0.text === marked && r0.notes.length === 0, r0.notes.join("; "));
  check("operating: every section marked", (marked.match(/<!-- konspekt:begin operating:/g) || []).length === (op.match(/^## /gm) || []).length);
  const unmarked = S.syncOperating(op, op);
  check("operating: an unmarked copy of the seed gets marked, same text",
    unmarked.text.replace(/<!-- konspekt:(begin|end) operating:[\w-]+ -->\n/g, "").replace(/\s+/g, " ") === op.replace(/\s+/g, " "));
  check("operating: migration is idempotent", S.syncOperating(unmarked.text, op).text === unmarked.text);

  const seed2 = op.replace("## Review units\n", "## Review units\n\nNew sentence.\n").replace(/\s*$/, "\n\n## Brand new\n\nBody.\n");
  const custom = marked
    .replace("<!-- konspekt:begin operating:human-vocabulary -->\n", "").replace("<!-- konspekt:end operating:human-vocabulary -->\n", "")
    .replace("## Human vocabulary\n", "## Human vocabulary\n\nOurs.\n") + "\n## Our own section\n\nHost policy.\n";
  const r = S.syncOperating(custom, seed2);
  check("operating: marked section updated", r.text.includes("New sentence."));
  check("operating: own version of a seed section kept and noted", r.text.includes("Ours.") && r.notes.some((n) => /Human vocabulary differs/.test(n)), r.notes.join("; "));
  check("operating: host section kept", r.text.includes("## Our own section\n\nHost policy."));
  check("operating: new seed section added", r.text.includes("<!-- konspekt:begin operating:brand-new -->") && r.notes.some((n) => /added § Brand new/.test(n)));
  const seed3 = op.replace(/## Human vocabulary[\s\S]*$/, "");
  const r3 = S.syncOperating(marked, seed3);
  check("operating: section dropped from the seed is removed", !r3.text.includes("operating:human-vocabulary") && r3.notes.some((n) => /removed/.test(n)));
}

// ----- git rules -----
{
  const ga = S.GIT_RULES[".gitattributes"];
  const fresh = S.syncLineBlock(null, ga);
  check("rules: new file is the block", fresh.startsWith("# konspekt:begin\n") && fresh.endsWith("# konspekt:end\n"));
  check("rules: idempotent", S.syncLineBlock(fresh, ga) === fresh);
  const existing = "*.png binary\n\n# our LF rule for instance files\n.konspekt/instance/**/*.md text eol=lf\n\n# mixed\n/.claude/hooks/** text eol=lf\n*.sh text eol=lf\n";
  const once = S.syncLineBlock(existing, ga);
  check("rules: adopter rules kept", once.includes("*.png binary") && once.includes("*.sh text eol=lf"), once);
  check("rules: paragraph of managed rules removed with its comment", !once.includes("our LF rule"), once);
  check("rules: managed rule not listed twice", (once.match(/\.claude\/hooks\/\*\* text eol=lf/g) || []).length === 1, once);
  check("rules: migration idempotent", S.syncLineBlock(once, ga) === once);
  const gi = S.syncLineBlock("# konspekt: generated views (not part of the record)\n.konspekt/konspektor.html\n\nnode_modules/\n", S.GIT_RULES[".gitignore"]);
  check("rules: earlier kit block replaced", !gi.includes("generated views (not part") && (gi.match(/konspektor\.html/g) || []).length === 1 && gi.includes("node_modules/"), gi);
  check("rules: missingRules", S.missingRules("/.claude/hooks/** text eol=lf\n", ".gitattributes").length === 2
    && S.missingRules(fresh, ".gitattributes").length === 0);
}

// ----- project.md -----
{
  const tpl = TPL("project.md");
  const full = tpl.replace("{{STORE}}", "").replace(/\{\{\w+\}\}/g, "x");
  check("project: no gaps for a full seed", S.projectFieldGaps(full, tpl).length === 0, S.projectFieldGaps(full, tpl).join(","));
  const gaps = S.projectFieldGaps(full.replace(/^basis:.*\n/m, "").replace(/^references:.*\n/m, ""), tpl);
  check("project: missing fields named", gaps.includes("basis") && gaps.includes("references") && gaps.length === 2, gaps.join(","));
}

if (failures.length) {
  console.error(`kit-surfaces: ${failures.length} failure(s), ${passed} passed`);
  for (const f of failures) console.error(`  FAIL ${f}`);
  process.exit(1);
}
console.log(`kit-surfaces: ${passed} checks passed`);
