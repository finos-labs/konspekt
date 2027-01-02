```yaml
id: task-setup-ships-line-ending-rules
type: task
title: Make setup/init.mjs ship the line-ending and ignore rules an adopter's konspekt files need
status: resolved
summary:
  origin: machine
  pinned: false
  updatedAt: 2027-01-01T23:47:05Z
review: accepted
provenance:
  sourceRef: ni:///sha-256;3MqLzdfm1X8VRHOgx4KmDfVOuZUx91QBA52lz9Lx2jo
  conversationId: grok-build-interop-2
  timestamp: 2027-01-01T23:47:05Z
  confidence: 0.75
createdAt: 2027-01-01T23:47:05Z
updatedAt: 2027-01-02T18:42:39Z
```
# Task: Make setup/init.mjs ship the line-ending and ignore rules an adopter's konspekt files need

**Observed (code_tracer upgrade, 2027-01-01, denisurusov/code_tracer#5).**
`setup/init.mjs` and the component manifests write no `.gitattributes`, and
the `.gitignore` block it appends lists only `.konspekt/konspektor.html`.
konspekt's own repository pins `.konspekt/instance/**/*.md` and
`.claude/hooks/**` to LF and ignores `.claude/.binding/`; an adopter gets none
of these.

**Consequences observed in code_tracer.**
1. The instance files were checked out with CRLF (84 files `i/lf w/crlf`), so
   source bytes no longer hashed to their SHA-1 names and
   `tools/migrate-ni.mjs` reported 57 references as naming no source file.
2. Without an LF rule, a CRLF checkout of the hook scripts makes
   `set -o pipefail` fail; Grok Build then fails the hook open and the binding
   gate allows the edit (the case `task-grok-build-interop` fixed in konspekt
   with its own `.gitattributes`).
3. The per-session binding markers under `.claude/.binding/` are untracked
   files an adopter can commit by accident.
4. `checkpoints/checkpoints.md` and `transitions/transitions.md` are seeded
   only when the instance is scaffolded, not when `--add claude-code` runs on
   an existing instance, so an upgraded adopter has no checkpoint log.

All four were fixed by hand in code_tracer.

**Done when.** `init.mjs` (scaffold and `--add claude-code`) appends
missing LF rules for `.konspekt/instance/**/*.md` and `.claude/hooks/**` to
`.gitattributes` and `.claude/.binding/` to `.gitignore`, without touching
an adopter's existing lines; `--add claude-code` seeds a missing
`checkpoints/checkpoints.md`; `--check` reports a missing rule; and
`test/setup-init.test.mjs` covers each.

**Outcome** (2027-01-02, #154, with [[task-kit-upgrade-covers-every-surface]]).
The scaffold and `init.mjs --sync-managed` write the LF rules and the ignore
lines as a marked block in `.gitattributes` and `.gitignore`, keeping the
adopter's lines; `--check` fails on a missing rule; `--add claude-code` and
`--sync-managed` seed a missing `checkpoints/checkpoints.md`. Item 4's
transition log is deliberately not seeded on an existing instance: an empty
`transitions/transitions.md` on a populated instance makes the checker require
a birth transition for every entity (316 `transition-missing` errors in a
rehearsal on code_tracer), while an absent log reads as not yet adopted.

Decomposes [[goal-portability]]. Related to [[task-grok-build-interop]].
