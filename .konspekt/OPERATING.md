---
title: konspekt operating policy (this instance)
status: Seed
scope: How THIS repository's konspekt instance is operated. Host policy, not standard.
updated: 2026-09-26
---

# Operating policy — konspekt dogfood instance

This file is the **operating envelope** for the konspekt instance under
`.konspekt/instance/`. It is deliberately *not* part of the portable standard:
the spec (`/spec`) defines the data model and the transport contract; *when* and
*how this particular project* runs a maintenance pass is host policy and lives
here. A second platform that adopts this instance carries `.konspekt/instance/`
and re-establishes its own envelope — it does not inherit this file's choices.

## The portable unit vs. the envelope

- `.konspekt/instance/` — the portable konspekt instance. Self-contained,
  `sources/` included. This is what transport reads/writes and what ports across
  platforms.
- `.konspekt/OPERATING.md`, `.konspekt/NOTES.md` — repo-local envelope. Not part
  of the contract a second implementer conforms to.

## Operating loop

This instance runs the **synchronous-review** posture defined in
`/spec/architecture/TRANSPORT.md`:

- **load** at session start — read `.konspekt/instance/` before any design or
  writing work, so the session never runs from stale context.
- **bind** at session start — after load, before durable work, establish the
  conversation's active entity (see Conversation binding below).
- the maintainer **proposes** extractions into the working copy (`sync`); it
  never originates an acceptance (anything it proposes on its own judgment is
  `review: proposed`).
- a human-issued verb **carries its own acceptance** (`review: accepted`);
  acceptance happens in the conversation, before persist.
- **persist** writes the working copy back to the store (GitHub `main`) through
  a branch and a pull request, for instance-only changes too, because the branch
  rules on `main` require a pull request and the DCO check. Acceptance has already
  happened in the conversation; the pull request carries accepted state to `main`
  and is not where state is accepted (`nw-persist-through-pull-request`).

The store only ever sees `read` and `write`. `load` / `sync` / `persist` /
`sync_persist` are orchestration above the store, identical on every binding.

## Conversation binding

This instance realizes the provenance-completeness invariant
(`/spec/architecture/BINDING.md`). The invariant is spec; the behavior below is
host policy and lives here.

- **Bind before responding — the first-turn gate.** The binding ask is the
  maintainer's *first* user-facing action in a conversation. After `load`, the
  maintainer asks the human directly whether this conversation attaches to an
  existing entity (give the id) or creates a new one (name the type). For an
  exploratory start where the type is not yet clear, the maintainer proposes
  `investigation` as the default, refinable to a `goal` later. The ask is
  unconditional. Until the human resolves the binding, the maintainer does no
  task work of any kind — no edits, no research, no answering the substance of
  the first prompt — regardless of how trivial, read-only, or non-durable that
  prompt appears. The test is *before reacting to the first prompt*, not *before
  durable work*: "it's just a quick edit / just a question" is not an exemption.
  The one exception: the human's first prompt itself supplies the binding (e.g.
  "bind to task-X, then …"), in which case the maintainer records it and proceeds
  in the same turn. The earlier "before durable work" phrasing was too weak — it
  invited the classify-as-trivial lapse recorded in
  `nw-binding-enforcement-gap`; the enforceable line is the first response, not a
  judgment about durability.
- **One active entity, switchable.** A conversation has one active entity at a
  time. When the topic moves to a different entity, the maintainer *proposes* a
  switch and the human confirms; each span of provenance attaches to the entity
  active during it, and the switch is recorded so the seams stay auditable.
- **This instance's policy is `binding: required`** (set in
  `instance/project.md`). There is no legal unbound state: every conversation
  must resolve to an entity, so "none / not this one" is not an accepted answer
  here. (An instance set to `binding: optional` would instead allow a decline,
  recorded as a `waypoint` so the absence stays on the record.)
- **Retroactive binding** is allowed in the working copy — a span may be bound
  once its significance is clear — but never after `persist`.

Recorded in the instance as `task-conversation-binding` and the five
`nw-binding-*` decisions; marked by `wp-conversation-binding`.

## Checkpoint and resume

The record format and the verbs are spec (`/spec/architecture/TRANSPORT.md`
§ Checkpoint and resume, `/spec/architecture/SERIALIZATION.md` § Checkpoints).
This section is how this instance uses them.

- **`checkpoint` is manual.** The human types `checkpoint` when leaving a
  conversation they expect to continue: the next day, on another LLM, or through
  another venue. The maintainer does not suggest or issue one on its own.
- **What the maintainer writes.** In one persist: a `sources/` excerpt holding,
  verbatim, the `checkpoint` command, each binding switch made in the
  conversation, each proposal discussed and not persisted, and the open-items
  list as last presented; one row in
  `.konspekt/instance/checkpoints/checkpoints.md` naming the active entity, the
  excerpt's `ni:///sha-256;<base64url>` reference (the excerpt is stored at
  `sources/sha-256/<hex>.md`), the venue (`claude.ai-web`, `claude-mobile`,
  `claude-code-cli`, `intellij`, …), the model id, and `by: denisurusov`. It then
  shows the row and the excerpt path. A checkpoint touches only
  `.konspekt/instance/**`, so it is bookkeeping and needs no changed-code row.
- **`resume` at open.** After `load`, if the log has rows, the binding ask
  becomes: "Last checkpoint (date, venue, model) was bound to `<entity>`, with N
  open items. Bind to `<entity>`, or name another?" After the human answers, the
  maintainer lists the checkpoint's open items and pending proposals, giving the
  current `review` and `status` of each id they name, and marks any id that has
  since been accepted, rejected, or resolved. The human may also type `resume`
  mid-conversation to get the same list. The binding gate is unchanged: the
  checkpoint supplies a default answer, and the human still gives the answer.
- **Pending proposals do not carry over as proposals.** The maintainer proposes
  each one again if it still applies after resume.

Recorded in the instance as `task-session-checkpoint`.

## Accept authority

This instance runs **single-individual** accept authority: one human is the sole
maintainer and the only holder of accept authority. That human proposes (with
the LLM maintainer) and accepts; accepted state reaches `main` through a pull
request, as the operating loop above describes. The scope is one human being a sole
contributor to a project. This is the simplest shape in the accept-authority
coupling recorded as `nw-roadmap-generation-coupled-to-authority`, and it is why
`ROADMAP.md` automation may use the simplest trigger (see Roadmap regeneration
below).

The standard defines how an instance declares who may accept
(`spec/architecture/AUTHORITY.md`), and this instance declares it in
`.konspekt/instance/authority/`. `principals.md` lists one human principal,
who holds the `grantor` role, and one agent principal. `grants.md` holds one
grant: the human principal on the entire graph. The agent principal holds no
grant, so it proposes and never accepts. A second adopter copies
`.konspekt/instance/` and writes its own two tables.

A client that writes an acceptance acts as a declared principal. Both UI
clients — the implementation-zero server and the IntelliJ plugin — read the
principal id from the `KONSPEKT_PRINCIPAL` environment variable, record it in
the transition row's `by` column, and refuse to accept when the instance
declares principals and the variable is unset or names an undeclared principal.
Full grant-scope enforcement at write time lives in the implementation-zero
server; the plugin enforces the declared-principal rule and relies on
`lib/conformance.mjs` (`acceptance-without-grant`) to catch a missing grant on
persist.

Adding a second acceptor is one new row in `grants.md`, issued by the grantor.
Signed acceptance and the rule for changing grantors are tracked by
`task-signed-accepts` and `task-persona-change-gate`. Recorded in the instance
as `nw-instance-single-individual-authority` and `task-authority-mechanism`.

## Acceptance before work

`project.md` sets `basis: accepted` (since 2026-10-07): work may be bound only
to an accepted entity (`spec/architecture/REVIEW.md` § Acceptance before work).
The instance adopted this after the entities that had bound commits and were
still `proposed`, and the decisions attached to resolved nodes that were still
`proposed`, were accepted; the move is recorded by `task-acceptance-before-work`
(now resolved). The twelve commits authored before adoption, under the earlier
`basis: proposed`, are the pre-adoption backlog: `basisBaseline` in
`.konspekt/binding-audit.json` starts the acceptance-ordering check at the
authority-and-basis merge (`486785c`), so they are not audited for ordering.

Under `basis: accepted`, three checks apply: `lib/validate.mjs` reports work
bound to an entity that is not accepted, `tools/binding-audit.mjs` reports a
commit authored (after `basisBaseline`) before its entity was accepted, and
`.claude/hooks/require-binding.sh` denies an edit outside
`.konspekt/instance/` while the bound entity is not accepted.

## Binding commits to the graph

`binding: required` extends past the conversation to the commit. Every commit
that changes a surface **outside** `.konspekt/instance/` — product or standard
code, docs, or a generated projection like `ROADMAP.md` — is work and must bind
to the active entity through a row in the engineer changed-code log
`.konspekt/instance/changes/changed.md` (`| entity | commit | file |
timestamp |`). A row names its commit by SHA, and a commit cannot contain its
own SHA, so the row goes in the **next commit**, and the work commit and its
bind commit are pushed together; the log trails commits by at most one. A push
made between the two leaves unbound work on the remote, and CI fails it. A
commit touching only `.konspekt/instance/**` (the instance and its logs) is
bookkeeping and needs no row.

Before `push`, run `node tools/binding-audit.mjs`; it is also a CI gate. Two
hooks run it for you (`task-binding-prepush-gate`). In Claude Code,
`.claude/hooks/require-bound-push.sh` runs it before a Bash `git push` and denies
the push on unbound work. For pushes made by hand, `.githooks/pre-push` audits
each pushed ref; enable it once per clone with
`git config core.hooksPath .githooks`. When a push lands bound commits on `main`
outside a pull request, both hooks allow it and warn that the review-unit log
will lack those commits' `direct` rows until `node tools/review-units.mjs` is
rerun after the push: a non-lethal binding break, which `review-units --check`
tolerates (`task-direct-push-warning`). A push through the GitHub connector from a
web or mobile conversation passes neither hook: push the work commit and its
bind commit to a branch before opening the pull request, so the pull request's
first CI run sees both (`setup/WEBMOBILE_SEED.md`). Under
`basis: accepted` it enforces two rules: the bound entity must be accepted, and
the commit must be authored after that acceptance — so accept the entity before
committing work against it. A commit that is genuinely not graph-bound work
(rare) is listed by SHA in `.konspekt/binding-audit.json` "allow" rather than
given a row.

Recorded in the instance as `task-binding-gap-audit` and
`nw-binding-enforcement-gap`.

## Review units

`.konspekt/instance/changes/review-units.md` links the commits bound in the
changed-code log to the pull requests that contain them
(`spec/personas/engineer/SPEC.md` § Review units). It is written by
`tools/review-units.mjs`, never by hand; the tool reads GitHub through the `gh`
CLI, over GraphQL, falling back with a notice to the REST API where GraphQL is
unavailable (as in a Claude Code cloud session). `--api rest` or `--api graphql`
forces one path.

**When to run.** After a pull request with bound commits is opened, closed
without merging, or merged by squash or rebase, and after bound work is pushed
straight to `main`, which adds a `direct` row per commit
(`nw-direct-commits-recorded`). Run it after the push, so the commits are on `origin/main`. The output touches only
`.konspekt/instance/**`, so it is bookkeeping and needs no changed-code row.
`node lib/validate.mjs` warns `review-unit-missing` for each bound commit the log
does not list yet.

**Squash and rebase merges.** Each row records the `landed` commit on `main`
that carries the bound commit's change (`nw-landed-commit-recorded`), and
`tools/binding-audit.mjs` counts it as bound. After a squash or rebase merge the
audit reports the new commit as unbound until the log is regenerated and
committed; regenerate right after the merge. The tool reads `git` history and
patch-ids, fetching `refs/pull/<n>/head` when a merged pull request's original
commits are missing, so run it from a full clone.

```
node tools/review-units.mjs           # rewrite changes/review-units.md
node tools/review-units.mjs --check   # exit 1 if the file is stale (one exception, below)
node tools/review-units.mjs --report  # print entity -> pull requests
```

`--check` reads the forge as well, so unlike the roadmap check it is not a pure
function of the repository: it reports stale when a pull request changed state
since the last run. Two changes pass. The first is a row still `open` whose pull
request has since merged with a merge commit
(`nw-review-unit-check-tolerates-merged`). The second is a missing `direct` row
for a bound commit pushed to `main` outside any pull request: the tool derives
that row from `origin/main`, so the push that lands the commit cannot carry it
(`task-review-units-check-tolerates-direct`). The check lists both kinds of row,
and the next regeneration updates them, so neither needs a log-only pull request.
`.github/workflows/konspekt-review-units.yml` runs it on pushes to `main` that
touch `changes/` and on demand, with no schedule, so a stale log is reported
once and not again each day (`investigation-review-units-stale-after-merge`). It
reports and never writes, so a failure means "regenerate and commit the log".

Recorded in the instance as `task-review-unit-log` and
`nw-task-pr-map-derivable`.

## Human vocabulary

Not duplicated here — single source of truth:

- Authority verbs (`pin`, `validate`, `refute`, `resolve`, `abandon`, `lift`):
  `/spec/data-model/SPEC.md` § Human vocabulary (v1).
- Orchestration verbs (`load`, `sync`, `persist`, `sync_persist`):
  `/spec/architecture/TRANSPORT.md` § The orchestration verbs map onto read/write.
- Context carry-over verbs (`checkpoint`, `resume`):
  `/spec/architecture/TRANSPORT.md` § Checkpoint and resume, and Checkpoint and
  resume above.
- `note:` / `note "…"` is **not** a konspekt capture verb — it appends to
  `.konspekt/NOTES.md` (human scratchpad), never reconciled into the graph.

## Triggers — how the loop fires

Settled: the loop fires on **two events**, not on a cadence (no clock, turn, or
session rhythm — "session" has no portable meaning across LLM vendors, and
per-turn firing is pure noise).

1. **Atom-ready (LLM-ventured).** The maintainer watches the thread and, when it
   judges that a durable atom has crystallized — a decision landed, a concept got
   named, a task changed status — it *ventures* the extraction as a proposal
   (`sync` into the working copy, always `review: proposed`). It never accepts
   its own ventures. Readiness is judged against the node types
   (`goal | investigation | experiment | topic | task | note`, plus concepts,
   noteworthy, artifacts); workable but explicitly imperfect.
2. **Human manual command.** `sync` / `persist` / `sync_persist` and the
   authority verbs (`pin`, `validate`, `refute`, `resolve`, `abandon`, `lift`).
   The deterministic, authoritative side — it accepts and it writes durably.
   Human authority carries acceptance.

Alongside these, **binding** fires at conversation open and on topic change: the
maintainer establishes the active entity at the start (Conversation binding
above) and *proposes* an active-entity switch when the topic moves to a different
entity. This is a proposal like any venture — the human confirms — and does not
add a cadence.

The two events map onto the propose/persist split: the LLM drives **proposing**
on judgment; the human drives **accepting and persisting** on command. The
propose-accept separation stays intact — ventures are candidates; the command is
what makes anything durable.

**Readiness bar.** "Venture when an atom is ready" must bias toward *holding*
until something has settled, not narrating every exchange — otherwise it decays
back into the per-turn noise excluded above. Hold by default; venture on
crystallization.

Recorded in the instance as `wp-triggers` / `nw-triggers-event-not-cadence`.

## Roadmap regeneration

`ROADMAP.md` at the repository root is a generated projection of the instance
graph, not a hand-maintained file. `tools/roadmap.mjs` reads `loadInstance()`
from `lib/conformance.mjs`, walks `decomposes` edges from each goal to its tasks,
and buckets those tasks into a now / next / later / shipped horizon. The file
carries an AUTOGENERATED banner and a `contentHash`; do not edit it by hand. The
design is recorded in `task-roadmap-generator` and
`nw-roadmap-generation-coupled-to-authority`.

**When to regenerate.** Run the generator after a graph change that the roadmap
projects: a goal or task added, retitled, re-parented through a `decomposes`
edge, or moved between horizon buckets. The bucket mapping is defined in
`tools/roadmap.mjs` (`bucketOf`) and is authoritative there; the fields it reads
are each task's `status` and `review`, so a status transition (for example
`open` → `active` → `resolved`) or a `review` flip (`proposed` → `accepted`)
changes the output. Regeneration is manual and is the responsibility of whoever
accepts the graph change; an automated trigger is deferred to
`task-roadmap-generation-workflow`, whose shape depends on this instance's
accept-authority model.

**How to run it.** From the repository root:

```
node tools/roadmap.mjs          # regenerate ROADMAP.md; prints the path and contentHash
node tools/roadmap.mjs --check  # regenerate in memory, diff the committed file; exit 1 if stale
```

The generator is a pure function of `.konspekt/instance/` — no wall-clock time
or source commit is baked in — so re-running over an unchanged instance produces
a byte-identical file. It accepts optional positional arguments
`[instanceDir] [outFile]` (defaults: `.konspekt/instance` and `ROADMAP.md`) and
honors `KONSPEKT_FILENAME_RULE` (default `strict`).

**Freshness gate.** `--check` only reads and regenerates; it needs no write
permission. It exits non-zero when the committed `ROADMAP.md` differs from the
current graph or is missing. It is currently run by hand — as of this writing no
workflow under `.github/workflows/` invokes it (CI wiring is part of the deferred
`task-roadmap-generation-workflow`). Run `--check` before committing a graph
change so a stale `ROADMAP.md` does not reach `main`.

**Poster.** The roadmap poster under `docs/visuals/posters/` still holds
hand-entered counts and is not yet generated from the graph; regenerating it
under the same discipline is tracked by `task-roadmap-poster-generated` and is
not yet implemented.

## Agent-skill mirror

The vendor-neutral agent skills live under `.konspekt/agents/skills/<name>/SKILL.md`
(part of the repo-local envelope, beside this file), so another vendor's tooling
can discover them under `.konspekt/` rather than `.claude/`
(`task-vendor-neutral-interop`, `nw-fleet-config-on-canonical`). Claude Code only
auto-loads skills from `.claude/skills/`, so each neutral skill is **mirrored**
there by `tools/sync-agents.mjs`, which writes `.claude/skills/<name>/SKILL.md`
with an AUTOGENERATED banner. The neutral file is the single source of truth; the
`.claude/` copy is a generated adapter — do not edit it by hand.

As of this writing the five fleet skills (`fleet-committer`,
`fleet-proposer-common`, `fleet-presentation-writer`, `fleet-spec-writer`,
`fleet-skill-builder`) are the neutral content; the other `.claude/skills/`
entries are not yet migrated. The binding gate and operating hooks under
`.claude/` are a separate follow-up move.

```
node tools/sync-agents.mjs          # refresh the .claude/skills mirror
node tools/sync-agents.mjs --check  # verify; exit 1 if any mirror is stale
```

**Freshness gate.** Run `--check` before committing a change to a neutral skill
so a stale mirror does not reach `main`. It is run by hand today, like the
roadmap `--check`; no workflow invokes it yet.
