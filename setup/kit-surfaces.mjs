// konspekt kit surfaces — the text transforms setup/init.mjs applies to files an
// adopter shares with the kit (task-kit-upgrade-covers-every-surface).
//
// A projected kit file (a script, hook, skill, workflow) is replaced whole. The
// surfaces here are files the adopter also writes to, so the kit owns only part
// of each, and every function below changes that part and leaves the rest:
//
//   .claude/settings.json   the konspekt hook entries, identified by the hook
//                           script they run (mergeSettingsJson)
//   AGENTS.md, CLAUDE.md,   the konspekt stanza or pointer, between
//   GEMINI.md, ...          <!-- konspekt:begin <id> --> / <!-- konspekt:end <id> -->
//                           markers (syncMarkedBlock)
//   .konspekt/OPERATING.md  each section of the seed, between markers named by
//                           its heading; unmarked sections are host policy
//                           (markOperating, syncOperating)
//   .gitattributes,         the rules konspekt's files need, between
//   .gitignore              "# konspekt:begin" / "# konspekt:end" (syncLineBlock)
//   project.md              policy fields the seed has and the instance lacks,
//                           reported only (projectFieldGaps)
//
// Every function is pure (text in, text out) and idempotent: applying it to its
// own output changes nothing. Node built-ins only.

// ---------------------------------------------------------------------------
// .claude/settings.json
// ---------------------------------------------------------------------------

// The identity of a hook entry: the kit hook script its command runs
// (".claude/hooks/<name>"), else the whole command. Keying on the script lets an
// upstream change to the command's form (quoting, a `bash` prefix) replace the
// entry instead of adding a second one.
export function hookKey(command) {
  const m = String(command || "").match(/\.claude\/hooks\/([\w.-]+)/);
  return m ? `hooks/${m[1]}` : String(command || "");
}

// Merge the kit's settings.json into an adopter's. For each hook group the kit
// ships, the adopter's entries for the same hook scripts are replaced by the
// kit's group, so a changed matcher, timeout or status message reaches the
// adopter. A group holding only kit hooks is replaced in place; a group that
// also holds the adopter's own hooks keeps those, loses the kit hooks, and gets
// the kit's group inserted after it. Hooks whose key is in `retired` (kit hook
// scripts the kit no longer ships) are removed. Any other top-level key is
// copied only when absent, so the adopter's settings are never overwritten.
// targetText is "" when the adopter has no settings.json.
export function mergeSettingsJson(targetText, sourceText, retired = new Set()) {
  const target = targetText.trim() ? JSON.parse(targetText) : {};
  const source = JSON.parse(sourceText);
  target.hooks = target.hooks || {};
  const clone = (x) => JSON.parse(JSON.stringify(x));

  if (retired.size) {
    for (const event of Object.keys(target.hooks)) {
      const groups = target.hooks[event];
      for (const g of groups) g.hooks = (g.hooks || []).filter((h) => !retired.has(hookKey(h.command)));
      target.hooks[event] = groups.filter((g) => (g.hooks || []).length);
    }
  }

  for (const [event, groups] of Object.entries(source.hooks || {})) {
    const existing = target.hooks[event] || (target.hooks[event] = []);
    for (const g of groups) {
      const keys = new Set((g.hooks || []).map((h) => hookKey(h.command)));
      let placed = false;
      for (let i = 0; i < existing.length; i++) {
        const eg = existing[i];
        const hooks = eg.hooks || [];
        if (!hooks.some((h) => keys.has(hookKey(h.command)))) continue;
        const others = hooks.filter((h) => !keys.has(hookKey(h.command)));
        if (!others.length) {
          if (!placed) { existing[i] = clone(g); placed = true; }
          else { existing.splice(i, 1); i--; }
        } else {
          eg.hooks = others;
          if (!placed) { existing.splice(i + 1, 0, clone(g)); placed = true; i++; }
        }
      }
      if (!placed) existing.push(clone(g));
    }
  }
  for (const k of Object.keys(source)) {
    if (k !== "hooks" && !(k in target)) target[k] = source[k];
  }
  return JSON.stringify(target, null, 2) + "\n";
}

// ---------------------------------------------------------------------------
// Marked blocks in markdown (the AGENTS.md stanza and its pointers)
// ---------------------------------------------------------------------------

const lf = (s) => String(s).replace(/\r\n/g, "\n");
const esc = (s) => s.replace(/[.*+?^${}()|[\]\\/]/g, "\\$&");
export const beginMark = (id) => `<!-- konspekt:begin ${id} -->`;
export const endMark = (id) => `<!-- konspekt:end ${id} -->`;
const wrap = (id, body) => `${beginMark(id)}\n${lf(body).replace(/\s+$/, "")}\n${endMark(id)}\n`;

// Replace the block `id` in `current` with `body`. When the markers are absent
// and the file has the unmarked block (it starts at the line `heading` and runs
// to the next `#` or `##` heading, or the end), that block is replaced and
// marked: the one-time migration of a file scaffolded before markers existed.
// When neither is present the block is appended. `current` null means no file.
// Returns the new text; CRLF files stay CRLF.
export function syncMarkedBlock(current, id, body, heading) {
  const crlf = current !== null && /\r\n/.test(current);
  const out = (t) => (crlf ? t.replace(/\n/g, "\r\n") : t);
  const block = wrap(id, body);
  if (current === null || !current.trim()) return out(block);
  const text = lf(current);
  const marked = new RegExp(`${esc(beginMark(id))}\\n[\\s\\S]*?${esc(endMark(id))}\\n?`);
  if (marked.test(text)) return out(text.replace(marked, () => block));
  if (heading) {
    const lines = text.split("\n");
    const start = lines.findIndex((l) => l.trim() === heading);
    if (start >= 0) {
      let end = start + 1;
      while (end < lines.length && !/^#{1,2} \S/.test(lines[end])) end++;
      // The text before the heading is kept exactly, blank lines included.
      const before = start ? lines.slice(0, start).join("\n") + "\n" : "";
      const after = lines.slice(end).join("\n").replace(/^\n+/, "");
      return out(before + block + (after ? "\n" + after : ""));
    }
  }
  return out(text.replace(/\s*$/, "") + "\n\n" + block);
}

// ---------------------------------------------------------------------------
// .konspekt/OPERATING.md
// ---------------------------------------------------------------------------

const slug = (h) => h.replace(/^#+\s*/, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

// Split markdown into a preamble and its `## ` sections (heading line included).
function sections(text) {
  const lines = lf(text).split("\n");
  const out = { preamble: [], list: [] };
  let cur = null;
  for (const l of lines) {
    if (/^## \S/.test(l)) { cur = { heading: l.trim(), id: `operating:${slug(l)}`, lines: [l] }; out.list.push(cur); continue; }
    (cur ? cur.lines : out.preamble).push(l);
  }
  for (const s of out.list) s.body = s.lines.join("\n").replace(/\s+$/, "");
  return out;
}
const norm = (s) => lf(s).replace(/\s+/g, " ").trim();

// The OPERATING.md seed with each `## ` section between markers, for a new
// scaffold. The preamble (title and introduction) stays unmarked.
export function markOperating(template) {
  const t = sections(template);
  const pre = t.preamble.join("\n").replace(/\s+$/, "");
  return [pre, ...t.list.map((s) => wrap(s.id, s.body).replace(/\n$/, ""))].join("\n\n") + "\n";
}

// Bring an adopter's OPERATING.md up to the seed, section by section.
//   - A marked section is konspekt's: it is replaced by the seed's section of
//     the same id, or removed when the seed no longer has one.
//   - An unmarked section with a seed heading is marked when its text equals
//     the seed's (ignoring whitespace), so later seed changes reach it. When it
//     differs it is the adopter's policy: left as it is, and reported.
//   - A seed section the file lacks is inserted after the section before it in
//     the seed, else appended, between markers.
// Returns { text, notes }.
export function syncOperating(current, template) {
  const crlf = /\r\n/.test(current);
  const t = sections(template);
  const seed = new Map(t.list.map((s) => [s.id, s]));
  const notes = [];
  let text = lf(current);

  // 1. marked sections: replace or remove.
  const markedRe = /<!-- konspekt:begin (operating:[\w-]+) -->\n[\s\S]*?<!-- konspekt:end \1 -->\n?/g;
  const present = new Set();
  text = text.replace(markedRe, (m, id) => {
    present.add(id);
    const s = seed.get(id);
    if (!s) { notes.push(`removed § ${id.slice(10)}, which the seed no longer has`); return ""; }
    return wrap(id, s.body);
  });

  // 2. unmarked seed headings: mark when equal, report when not.
  const lines = text.split("\n");
  const outLines = [];
  let inMarked = false;
  for (let i = 0; i < lines.length; i++) {
    const l = lines[i];
    if (/^<!-- konspekt:begin operating:/.test(l)) inMarked = true;
    if (/^<!-- konspekt:end operating:/.test(l)) { inMarked = false; outLines.push(l); continue; }
    if (!inMarked && /^## \S/.test(l)) {
      const id = `operating:${slug(l)}`;
      const s = seed.get(id);
      if (s && !present.has(id)) {
        let j = i + 1;
        while (j < lines.length && !/^## \S/.test(lines[j]) && !/^<!-- konspekt:begin /.test(lines[j])) j++;
        const body = lines.slice(i, j).join("\n").replace(/\s+$/, "");
        present.add(id);
        if (norm(body) === norm(s.body)) {
          outLines.push(...wrap(id, s.body).replace(/\n$/, "").split("\n"), "");
          i = j - 1;
          continue;
        }
        notes.push(`§ ${l.slice(3).trim()} differs from the seed and is kept as this repository's policy (unmarked)`);
      }
    }
    outLines.push(l);
  }
  text = outLines.join("\n");

  // 3. seed sections the file lacks: insert after their predecessor.
  for (let k = 0; k < t.list.length; k++) {
    const s = t.list[k];
    if (present.has(s.id)) continue;
    let at = -1;
    for (let p = k - 1; p >= 0 && at < 0; p--) {
      const endTag = endMark(t.list[p].id);
      const idx = text.indexOf(endTag);
      if (idx >= 0) at = idx + endTag.length;
    }
    const block = wrap(s.id, s.body);
    if (at >= 0) text = text.slice(0, at) + "\n\n" + block.replace(/\n$/, "") + text.slice(at);
    else text = text.replace(/\s*$/, "") + "\n\n" + block;
    notes.push(`added § ${s.heading.slice(3)}`);
    present.add(s.id);
  }
  text = text.replace(/\n{3,}/g, "\n\n").replace(/\s*$/, "\n");
  return { text: crlf ? text.replace(/\n/g, "\r\n") : text, notes };
}

// ---------------------------------------------------------------------------
// .gitattributes / .gitignore
// ---------------------------------------------------------------------------

// The rules konspekt's files need in an adopter (task-setup-ships-line-ending-rules).
export const GIT_RULES = {
  ".gitattributes": {
    comment: "Rules konspekt's files need; maintained by the konspekt kit (node setup/init.mjs --sync-managed).",
    lines: [
      "# Instance markdown is content-addressed over its LF bytes; a CRLF checkout breaks the hashes.",
      "/.konspekt/instance/**/*.md text eol=lf",
      "# Hook scripts run under bash; a CRLF checkout breaks `set -o pipefail` and fails the hook open.",
      "/.claude/hooks/** text eol=lf",
      "/.githooks/** text eol=lf",
    ],
  },
  ".gitignore": {
    comment: "konspekt files that are not part of the record; maintained by the konspekt kit.",
    lines: [
      "# The Konspektor view, generated from the instance.",
      ".konspekt/konspektor.html",
      "# Per-session conversation-binding markers.",
      ".claude/.binding/",
    ],
  },
};
// Lines earlier kit versions wrote outside a marked block, removed when the
// block is first written so the rule is not listed twice.
const LEGACY = ["# konspekt: generated views (not part of the record)"];

// Replace the "# konspekt:begin" ... "# konspekt:end" block with `lines`. On the
// first write, lines outside the block that equal one of the block's rules (or
// an earlier kit's header) are removed; every other line is kept. `current`
// null means no file. Returns the new text.
export function syncLineBlock(current, { comment, lines }) {
  const crlf = current !== null && /\r\n/.test(current);
  const block = ["# konspekt:begin", `# ${comment}`, ...lines, "# konspekt:end"].join("\n") + "\n";
  let text = current === null ? "" : lf(current);
  const re = /^# konspekt:begin\n[\s\S]*?^# konspekt:end\n?/m;
  if (re.test(text)) text = text.replace(re, () => block);
  else {
    // A rule compares without a leading "/" (both forms match from the root).
    const key = (l) => l.trim().replace(/^\//, "");
    const managed = new Set(lines.filter((l) => !l.startsWith("#")).map(key));
    const legacy = new Set(LEGACY.map((l) => l.trim()));
    // Paragraphs (runs of lines between blank lines): one whose rules are all
    // managed goes whole, its comments with it; in any other, only the managed
    // rules go.
    const paras = text.split(/\n\s*\n/);
    const keptParas = [];
    for (const para of paras) {
      const ls = para.split("\n").filter((l) => !legacy.has(l.trim()));
      const rules = ls.filter((l) => l.trim() && !l.trim().startsWith("#"));
      if (rules.length && rules.every((l) => managed.has(key(l)))) continue;
      const rest = ls.filter((l) => !managed.has(key(l)));
      if (rest.some((l) => l.trim())) keptParas.push(rest.join("\n").replace(/^\n+|\s+$/g, ""));
    }
    const kept = keptParas.filter(Boolean).join("\n\n");
    text = (kept ? kept + "\n\n" : "") + block;
  }
  return crlf ? text.replace(/\n/g, "\r\n") : text;
}

// The rules of GIT_RULES[file] that `current` lacks anywhere (inside or outside
// a block). For --check.
export function missingRules(current, file) {
  const have = new Set(lf(current || "").split("\n").map((l) => l.trim()));
  return GIT_RULES[file].lines.filter((l) => !l.startsWith("#") && !have.has(l));
}

// ---------------------------------------------------------------------------
// project.md
// ---------------------------------------------------------------------------

// Top-level fields of the project.md seed the instance's project.md lacks.
// Reported only: they are the adopter's policy choices.
export function projectFieldGaps(projectText, templateText) {
  // Keys of the front-matter block only (placeholders such as {{STORE}} removed).
  const keys = (t) => {
    const m = lf(t).replace(/\{\{\w+\}\}/g, "").match(/```yaml\n([\s\S]*?)\n```/);
    return new Set((m ? m[1] : "").split("\n").map((l) => (l.match(/^([a-zA-Z]\w*):/) || [])[1]).filter(Boolean));
  };
  const have = keys(projectText);
  return [...keys(templateText)].filter((k) => !have.has(k));
}
