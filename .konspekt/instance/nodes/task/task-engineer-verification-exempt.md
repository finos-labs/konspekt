```yaml
id: task-engineer-verification-exempt
type: task
title: Name verification runs in the engineer layer's command-provenance exemption
status: resolved
summary:
  origin: machine
  pinned: false
  updatedAt: 2026-12-20T18:31:31Z
review: accepted
provenance:
  sourceRef: ni:///sha-256;oKIlDsCRz_8jNs3nVAz2IuUaIWjSCxZDActX0n8Tspc
  conversationId: webmobile-seed-principal
  timestamp: 2026-12-20T18:31:31Z
  confidence: 0.8
createdAt: 2026-12-20T18:31:31Z
updatedAt: 2026-12-20T20:42:51Z
```
# Task: Name verification runs in the engineer layer's command-provenance exemption

`spec/personas/engineer/SPEC.md` § Scope of capture and
`spec/personas/engineer/AGENTS.md` § Executed-command provenance exempted only
konspekt-maintenance commands (git, hashing, the persisting push). Conformance
and verification runs over the instance were covered only by the sentence
"the target is the engineering/app-building work". Root `AGENTS.md` (linked as
`CLAUDE.md`) said the layer adds "`executed` edges", while the layer records
commands in the `commands/executed.md` log and not as edges.

## Change

Both persona files name conformance and verification runs over the instance
(`lib/validate.mjs`, `tools/binding-audit.mjs`, `tools/review-units.mjs`) as
exempt konspekt-maintenance commands. Runs that exercise the repository's own
code, such as the test suite, stay recorded: the user asked which scope was more
prudent, and the narrower exemption keeps test runs as evidence. Root
`AGENTS.md` names the `commands/executed.md` log.

## Success

Both persona files state the same exemption, root `AGENTS.md` matches the
brief, and `lib/validate.mjs` stays clean.

Decomposes [[goal-accountability]]. Links [[task-executed-provenance-serialization]].
