# konspekt — engineer persona layer (operating brief)

Loaded when an instance activates this layer (`personas: [engineer]` in
`.konspekt/instance/project.md`). This is the operating counterpart to
`./SPEC.md` (normative vocabulary) and `./registry.mjs` (machine-readable
vocabulary): what the maintainer *does* while the layer is active. It does not
change the core operating loop — propose on your own judgment as
`review: proposed`, and never originate an acceptance.

The layer adds three constructs to app-building work. Use them as follows.

## ASR — architecturally significant requirement

When a durable, load-bearing architectural constraint crystallizes, propose it
as a **Concept** with `subtype: asr`. Its prose is the definition body. Its
significance is carried by a `drives` edge to each ADR the requirement shapes,
never a stored flag. In v1, `drives` originates only from an ASR.

An architectural force is an ASR only when it will drive ADRs through `drives`. A
limit that merely bounds the work, with no ADR to shape, is a core `constraint`
Noteworthy; do not record the same force as both.

## ADR — architecture decision record

When an architectural decision is made, propose it as a **Waypoint** of
`kind: decision` with `subtype: adr`. The decision statement is the description
body; there is no new prose field. Context is the inbound `drives` edges from
the ASRs that forced it; consequences are outbound edges to the entities it
touches; status rides the core `review` state plus `supersedes` for replacement
— reuse the existing supersedes / companion-atom pattern and add no ADR-specific
states.

Propose an ADR together with its inbound `drives` edges, in the same write. A
`marks` edge to the task that made the decision records where it was made, not
why; it does not replace a `drives` edge. Before proposing the ADR, find the
ASRs that forced it among the instance's `subtype: asr` concepts:

- If one or more fit, propose a `drives` edge from each.
- If none fits and the force is architectural, propose the ASR in the same
  write.
- If no architectural force stands behind the decision (tooling, environment,
  test setup), record it as a `kind: decision` waypoint without `subtype: adr`.

The checker reports a proposed ADR with no inbound `drives` edge as an error
(`subtype-missing-inbound-proposed`), so the conformance workflow fails before
the proposal can merge. An ASR written after the ADR it drives, to supply a
missing context, says so in a closing note of its body, so a reader can tell it
from a requirement stated before the decision.

## Executed-command provenance

Record **every bash command you execute** as content-addressed provenance,
mirroring `sources/`:

- Store the command text alone (no output) at `commands/sha-256/<hex>.md`, where
  the filename is the hex SHA-256 of the file's bytes, and reference it as
  `ni:///sha-256;<base64url>`; the channel is append-only.
- Append one row `| <entity-id> | <reference> |` to the executed log
  `commands/executed.md` per execution. The entity is the ADR when the command
  carried out that decision, otherwise the active task node; any entity type is
  allowed. A command run twice is one file and two rows.
- Row order is execution order: the log has no timestamp column, and the
  execution timeline is the log read top to bottom. "The commands for entity X"
  is a filter over the `entity` column, never a stored list. Commands are not
  recorded as edges (`./SPEC.md` § The executed log).

**Exempt konspekt-maintenance commands** — git, hashing, the push that
persists the ledger itself, and conformance and verification runs over the
instance (`lib/validate.mjs`, `tools/binding-audit.mjs`,
`tools/review-units.mjs`, `tools/roadmap.mjs`). A run that exercises the repository's own code, such
as its test suite, is engineering work and is recorded. Recording those would make persisting a command
itself a command, without end. Scope is bash only; MCP tool calls are out of
scope. The target is engineering / app-building work, not konspekt upkeep.

This exemption is about the **command-provenance channel only**. It never exempts
*work* from binding. Under `binding: required` (`spec/architecture/BINDING.md`)
every substantive deliverable — code, docs, presentation, releases, announcements
— must still resolve to an entity, and every non-bookkeeping commit must carry a
changed-code row that binds it. Do not read "a maintenance command is exempt from
command-provenance" as "this kind of work need not be captured." The forcing
function is `konspekt-atom-readiness`; the detection surface is the binding
audit (`tools/binding-audit.mjs` in the standard's repository,
`.konspekt/lib/binding-audit.mjs` in a repository that installed the
`conformance` component).

## Changed-code rows and acceptance before work

After each non-bookkeeping commit, append one row per changed file to
`changes/changed.md`: `| <entity-id> | <commit> | <file> | <timestamp> |`, where
`timestamp` is the ISO 8601 time you write the row.

Do not write rows to `changes/review-units.md` by hand. That table links bound
commits to pull requests and is derived by `tools/review-units.mjs` from the
forge (`SPEC.md` § Review units); run the tool where the host's operating policy
says to.

Read the `basis` field of `.konspekt/instance/project.md`. When it is
`accepted` (`spec/architecture/REVIEW.md` § Acceptance before work):

- Before you edit a file outside `.konspekt/instance/`, run a command for the
  task, or write a changed-code row, read the bound entity's `review`. If it is
  not `accepted`, stop. Print the entity's text to the human and request its
  acceptance.
- An instruction to start work is not an acceptance. Do not write
  `review: accepted` on the entity because you were told to begin.
- Before you set a node to `resolved`, check that each decision attached to it
  is `accepted`. Request acceptance of any that is not.

## Boundaries

- Everything here still lands `review: proposed`; the human accepts. The layer
  extends the vocabulary and the maintainer's attention, not the review gate.
- Core enums are not grown with layer values: `adr` is a `subtype` on a
  `decision` waypoint, not a new waypoint kind. Normative detail is in
  `./SPEC.md`; the checker loads `./registry.mjs` only when this layer is active.
