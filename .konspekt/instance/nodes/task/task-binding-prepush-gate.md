```yaml
id: task-binding-prepush-gate
type: task
title: Run the binding audit before push so a work commit never leaves without its bind row
status: resolved
summary:
  origin: machine
  pinned: false
  updatedAt: 2026-12-20T20:42:51Z
review: accepted
provenance:
  sourceRef: ni:///sha-256;PCmDSJPvaDc2ZuNAswHPGwxKjx0BvDs87lqE5ws_SuA
  conversationId: webmobile-seed-principal
  timestamp: 2026-12-20T20:42:51Z
  confidence: 0.8
createdAt: 2026-12-20T20:42:51Z
updatedAt: 2027-01-01T23:44:38Z
```
# Task: Run the binding audit before push so a work commit never leaves without its bind row

`changes/changed.md` binds work by commit SHA, and a commit cannot contain its
own SHA, so every work commit is followed by a bind commit. `tools/binding-audit.mjs`
runs in CI on every pull request and every push to main, so any push whose last
work commit is not yet followed by its bind row fails (observed on PR #131,
2026-12-20). `.konspekt/OPERATING.md` § Binding commits to the graph says to
write the row "in the same persist as the code or immediately after"; the first
half cannot be done with a SHA key.

## Change

- A Claude Code `PreToolUse` hook on Bash `git push` runs
  `tools/binding-audit.mjs` and denies the push on exit 1. It is versioned in
  `.claude/settings.json`, so it is active in CLI and cloud sessions.
- A git `pre-push` hook for human pushes, enabled through `core.hooksPath`.
- A seed line in `setup/WEBMOBILE_SEED.md` requiring connector pushes to send
  the bind row in the same batch as the work.
- OPERATING.md says the row comes in the next commit, pushed together with the
  work.

The data model is unchanged: `changed.md` stays the hand-written binding record.

## Success

An agent session cannot push a lone work commit, and a test covers the hook's
deny path the way `test/require-binding-hook.test.mjs` covers the binding hook.

Decomposes [[goal-accountability]]. Related to [[task-binding-gap-audit]].
