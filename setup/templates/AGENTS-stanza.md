## konspekt project state

This repo carries konspekt-format project state under `.konspekt/`. The data
model and transport are defined by the konspekt standard
(github.com/finos-labs/konspekt — `spec/data-model`, `spec/architecture`).

- Session open: if `.konspekt/lib/kit-upgrade.mjs` exists, first run
  `node .konspekt/lib/kit-upgrade.mjs` and pass any output on to the human. It
  applies konspekt kit updates as one commit and never blocks the session (see
  konspekt's `setup/README.md` § Keeping the kit current). Then load
  `.claude/skills/empirical-epistemology/SKILL.md`,
  `.claude/skills/ontology-perspective-discipline/SKILL.md`, and
  `.claude/skills/konspekt-atom-readiness/SKILL.md` when those files exist;
  read `.konspekt/OPERATING.md` and `.konspekt/instance/`; if
  `checkpoints/checkpoints.md` has rows, read the last row and its excerpt.
  The first user-facing reply is the binding ask. Offer the last checkpoint's
  entity as the default when a checkpoint exists. Do no task work until the
  human resolves the binding. Grok Build does not deliver SessionStart hook
  context, so this stanza is the open sequence on that tool.
- Read `.konspekt/instance/` before design or writing work; do not run from
  stale context.
- If `.konspekt/instance/project.md` lists `personas`, read
  `spec/personas/<name>/AGENTS.md` in the konspekt standard for each and operate
  under it — those layers add vocabulary and working rules on top of core (e.g.
  `personas: [engineer]` brings architecture records — ASR, ADR — and
  executed-command provenance).
- The maintainer never **originates** an acceptance. What it proposes on its own
  judgment is written `review: proposed` with a `provenance.confidence` score;
  it writes `review: accepted` only when transcribing an acceptance the human
  already gave.
- **Review does not block persist.** Proposals are persisted as `proposed` and
  reviewed in batch later — do not withhold them pending a blessing, and do not
  ask for acceptance in order to write them.
- If `.konspekt/instance/checkpoints/checkpoints.md` has rows, read the last row
  and its `sources/` excerpt at open: offer its entity as the default binding
  and list its open items. Write a checkpoint only when the human types
  `checkpoint`.
- Operating policy (the loop, triggers) is `.konspekt/OPERATING.md`.
- `note:` / `note "…"` appends to `.konspekt/NOTES.md` (human scratchpad); it is
  not a konspekt capture verb.
