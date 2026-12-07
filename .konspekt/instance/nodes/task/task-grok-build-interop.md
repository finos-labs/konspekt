```yaml
id: task-grok-build-interop
type: task
title: Make konspekt adopter repos operate under Grok Build
status: open
summary:
  origin: machine
  pinned: false
  updatedAt: 2026-12-07T16:53:00Z
review: accepted
provenance:
  sourceRef: ni:///sha-256;bbwvwyq51T62kxP3EnCrSCYfGb_YN-Ln4oFYBFCn6q8
  conversationId: grok-build-interop
  timestamp: 2026-12-07T16:53:00Z
  confidence: 0.85
createdAt: 2026-12-07T16:53:00Z
updatedAt: 2026-12-07T16:53:00Z
```
# Task: Make konspekt adopter repos operate under Grok Build

Grok Build (xAI's terminal coding agent, open source as `xai-org/grok-build`)
running in a clone of an adopter repo. The test repo is
`denisurusov/cdm-collateral`.

**What Grok Build already reads.** `AGENTS.md` and `CLAUDE.md` at each
directory level; `.claude/skills/` as project skills; the hooks in
`.claude/settings.json`. It sets `CLAUDE_PROJECT_DIR` for every hook, maps the
`Write|Edit|MultiEdit|NotebookEdit` matcher to its own tool names, and honours
`hookSpecificOutput.permissionDecision: "deny"`. The hook payload carries
snake_case `session_id` and `tool_name` alongside its camelCase keys.

**What fails without an error.**
1. `require-binding.sh` receives `tool_name` as Grok's native name (`write`,
   `search_replace`, `hashline_edit`), so its `case Write|Edit|MultiEdit|NotebookEdit`
   falls through to `exit 0` and every edit is allowed. Some Grok edit tools
   put the path in `target_file`, so the `basis: accepted` path check also
   needs that field.
2. Grok ignores SessionStart hook output, so `load-mandatory-skills.sh` injects
   neither the mandatory skills, OPERATING.md, nor the last checkpoint. The
   binding ask and resume then rest on `AGENTS.md` alone.
3. The committer statusline and watcher are Claude Code only.

**Setup notes.** Project hooks run only after the folder is trusted
(`/hooks-trust` or `--trust`). Grok accepts Claude's `"onFailure": "block"` to
make a PreToolUse hook fail closed.

**Scope.** Grok Build in a repo checkout. Grok chat and Grok Bot through a
GitHub connector use the web/mobile seed and are outside this task.

**Done when.** On cdm-collateral under Grok Build, the first reply is the
binding ask offering the last checkpoint's entity; an edit outside
`.konspekt/instance/` before binding is denied; proposals stay `proposed`;
and a checkpoint written in Grok resumes in Claude Code on the same entity
with the same open items.

Decomposes [[goal-portability]].
