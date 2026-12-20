```yaml
id: task-hooks-principal-check
type: task
title: Claude Code hooks check KONSPEKT_PRINCIPAL before an acceptance write
status: open
summary:
  origin: machine
  pinned: false
  updatedAt: 2026-12-20T18:25:11Z
review: accepted
provenance:
  sourceRef: ni:///sha-256;iqzvJR8XvXa5xOwVd1jyrmTNxX0Kek8vCbe43S5YCFY
  conversationId: webmobile-seed-principal
  timestamp: 2026-12-20T18:25:11Z
  confidence: 0.8
createdAt: 2026-12-20T18:25:11Z
updatedAt: 2026-12-20T18:25:11Z
```
# Task: Claude Code hooks check KONSPEKT_PRINCIPAL before an acceptance write

`.konspekt/OPERATING.md` § Accept authority says the UI clients read the acting
principal from `KONSPEKT_PRINCIPAL` and refuse to accept when the instance
declares principals and the variable is unset or names an undeclared principal.
[[task-authority-not-scaffolded]] states that the Claude Code hooks read
`KONSPEKT_PRINCIPAL` against `authority/principals.md`. Neither hook in
`.claude/hooks/` (`load-mandatory-skills.sh`, `require-binding.sh`) references
the variable (observed 2026-12-20). The user confirmed the hooks are missing the
check; the task text is correct.

## Change

A Claude Code hook denies a write that sets `review: accepted` (or appends an
acceptance row to `transitions/transitions.md`) when the instance has
`authority/principals.md` and `KONSPEKT_PRINCIPAL` is unset or names an
undeclared principal. With no `principals.md` the hook does nothing.

## Success

In an instance that declares principals, a Claude Code session with
`KONSPEKT_PRINCIPAL` unset cannot write an acceptance, and one with a declared
principal can. Covered by a test alongside `test/require-binding-hook.test.mjs`.

Decomposes [[task-authority-mechanism]]. Related to
[[task-webmobile-seed-principal]], which gives web/mobile conversations the
same rule.
