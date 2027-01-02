---
title: Konspekt Agent Instructions
status: Seed
scope: Agent behavior inside this repository
updated: 2026-06-22
---

# Konspekt Agent Instructions

## 1. Mandatory Skills

All agents MUST load the `empirical-epistemology` skill immediately.

All agents MUST load `ontology-perspective-discipline` before editing
documentation or skills.

All agents maintaining the konspekt instance MUST load `konspekt-atom-readiness`
— it forces the propose half of the operating loop: detect crystallized atoms,
venture specific sync proposals, never self-accept.

When `.konspekt/instance/project.md` activates a persona layer (`personas:`),
that layer's operating brief `spec/personas/<layer>/AGENTS.md` is also mandatory
at session start; the `load-mandatory-skills` hook injects it alongside the
skills above. For the active `engineer` layer this adds the ASR and ADR
constructs and the executed-command provenance obligation (`commands/` files plus
rows in the `commands/executed.md` log). The core forcing function stays persona-agnostic by design, so
these layer duties are surfaced here rather than inside `konspekt-atom-readiness`.

The canonical skill directory is:

```text
.claude/skills/
```

`CLAUDE.md` is a compatibility link to this file.

## 1a. Session open

Grok Build loads this file at session start. It does not deliver
`SessionStart` hook `additionalContext`, so the binding ask cannot rest on
`.claude/hooks/load-mandatory-skills.sh` alone.

Before the first user-facing reply:

0. If `.konspekt/lib/kit-upgrade.mjs` exists (in an adopter repository; the
   konspekt repository has none), run `node .konspekt/lib/kit-upgrade.mjs`
   and pass any output on to the human. It applies konspekt kit updates as one
   commit, needs only Node and git, and never blocks the session
   (`setup/README.md` § Keeping the kit current).
1. Load the mandatory skills in §1.
2. Read `.konspekt/OPERATING.md`.
3. Read `.konspekt/instance/`.
4. If `.konspekt/instance/checkpoints/checkpoints.md` has rows, read the last
   row and its `sources/` excerpt.
5. Make that first reply the binding ask. Offer the last checkpoint's entity
   as the default when a checkpoint exists. Do no task work until the human
   resolves the binding.

## 2. First Read Set

Before changing repository content, read:

1. `README.md`
2. the relevant file under `spec/`
3. the relevant file under `.konspekt/instance/`, when changing live project-state records

Do not rely on memory when the current repository can be inspected directly.

## 3. Repository Perspective

This repository owns the konspekt standard and its dogfooded project-state
instance.

Keep these surfaces distinct:

| Surface | Perspective |
|---------|-------------|
| `spec/` | Normative standard and architecture. |
| `setup/` | Adopter kit: scaffolder and seed templates for new adopter repos. |
| `distribution/` | Generated release projection of the outward-facing subset. Do not hand-edit; regenerate from root via `distribution/build/distribute.mjs`. |
| `.konspekt/` | konspekt umbrella: the portable instance plus this repo's operating envelope. |
| `.konspekt/instance/` | Live konspekt-format project state (the portable unit; `sources/` included). |
| `.claude/skills/` | Canonical skill directory. |
| `.claude/` | Claude Code harness surface (hooks, settings, skills). |

Do not let instance notes become the standard. Do not let the operating envelope
(`.konspekt/OPERATING.md`, `.konspekt/NOTES.md`) leak into the portable instance.
Do not hand-edit `distribution/`; it is derived from root.

## 4. Editing Discipline

- Preserve existing user changes.
- Keep edits scoped to the requested surface.
- Prefer observed evidence from files and command output over plausible prose.
- Record uncertainty instead of filling gaps with invented authority.
- Do not stage, commit, or push unless explicitly requested.
- Sign off every commit for the Developer Certificate of Origin: use
  `git commit -s`, so the commit carries a `Signed-off-by:` line matching its
  author (`CONTRIBUTING.md` § Developer Certificate of Origin). The FINOS DCO
  check on pull requests fails if any commit in the branch lacks it. Commit
  under the repository owner's configured git identity; an agent identity such
  as `noreply@anthropic.com` cannot make the DCO certification, and stays a
  `Co-Authored-By:` trailer. To fix a branch that already has unsigned commits,
  rebase it with `--signoff` (see `CONTRIBUTING.md` § How to Fix a Failing DCO
  Check).
