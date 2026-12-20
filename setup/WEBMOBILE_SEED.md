# konspekt — web/mobile seed

The repo-native adopter runs `init.mjs`, which writes a konspekt stanza into
`AGENTS.md` so any agent in the working tree discovers the instance and respects
propose-accept. On web and mobile there is no working tree to discover: the
conversation cannot read files it was not handed, cannot see its own
`conversationId`, and cannot auto-pick-up a skill. So the web/mobile equivalent
of the `AGENTS.md` stanza is this — a compact instruction the human places once
into the platform's persistent-context slot (a Claude Project's instructions, a
custom GPT's system prompt, a Gemini Gem), or, lacking a slot, into the first
message of a conversation.

It is a **pointer, not a payload**. It does not teach konspekt; it tells the
conversation to go read konspekt. The knowledge stays in the repos — the spec
and skills in the konspekt standard, the operating policy and instance in your
backend repo — and the seed only orients the conversation and grants intent.
That works because both repos are self-describing (spec, skills, operating
policy, and instance are all legible in place) and because a connector gives the
conversation a way to reach them.

## Place this in your slot

Replace `<owner>/<repo>` with your konspekt backend repo, then paste:

---

This conversation is konspekt-enabled. Two repositories are involved, and every
path below is read from a specific one — do not assume a single repo:

- **Your backend repo — `<owner>/<repo>`.** Holds this project's operating
  policy and live graph. It does not carry the spec or the skills unless you
  vendored them.
- **The konspekt standard — `finos-labs/konspekt`.** Holds the portable spec,
  the maintainer skills, and the persona layers.

Before acting, read the following (via the GitHub connector — or, if your session
has a container, by cloning each repo for a full local pass). Each entry names
the repository it lives in.

From the konspekt standard (`finos-labs/konspekt`):

- `.claude/skills/` — the maintainer skills, especially `konspekt-atom-readiness`
- `spec/data-model/` — the entities, review states, and edge kinds you propose against
- `spec/architecture/` — reconciliation, serialization, transport, review
- `spec/personas/` — optional layers; if your backend repo's
  `.konspekt/instance/project.md` lists `personas`, read
  `spec/personas/<name>/AGENTS.md` for each and operate under it (e.g. `engineer`
  brings ASR/ADR and executed-command provenance)

From your backend repo (`<owner>/<repo>`):

- `.konspekt/OPERATING.md` — this project's operating loop, trigger policy, and
  conversation-binding rule
- `.konspekt/instance/` — the live graph you maintain

Then treat this conversation as konspekt-enabled and operate the loop:

- **Bind before responding.** Your first reply in this conversation is the
  binding ask: ask me which entity this conversation attaches to — an existing
  entity (I give the id) or a new one (I name the type); propose `investigation`
  as the default for an exploratory start. Do no task work of any kind until I
  resolve it — no research, no answering the substance of my first prompt,
  however trivial or read-only it looks. "It's just a quick question" is not an
  exemption; the test is *before reacting to my first prompt*, not *before
  durable work*. The one exception: if my first message already names the binding
  ("bind to task-X, then …"), record it and proceed in the same turn. Honor the
  `binding:` policy in your backend repo's `.konspekt/instance/project.md`:
  `required` makes the ask unconditional and "none" is not a legal answer;
  `optional` lets me decline, recorded as a waypoint. On web/mobile there is no
  `SessionStart` hook and no `PreToolUse` gate — nothing enforces this but you,
  so issue the ask before anything else.
- **Resume from the last checkpoint.** If your backend repo has
  `.konspekt/instance/checkpoints/checkpoints.md`, read its last row and the
  `sources/` excerpt it names before the binding ask, and offer that row's entity
  as the default answer ("Last checkpoint was bound to X on <date> via <venue>,
  with N open items; bind to X, or name another?"). I still answer. Once bound,
  list the checkpoint's open items and pending proposals with the current review
  and status of each id they name.
- **Establish the acting principal.** If your backend repo has
  `.konspekt/instance/authority/principals.md`, the binding ask also asks which
  declared human principal I am, offering the last checkpoint row's `by` as the
  default. The conversation records its own agent principal id from the same
  file. It writes the human id as `by` on acceptance and checkpoint rows and the
  agent id on proposal rows (`spec/architecture/SERIALIZATION.md` §
  Transitions). Before any `sync` / `persist` it checks that the human principal
  holds a grant in force on the scope that applies (`spec/architecture/AUTHORITY.md`
  § Enforcement), and refuses if not. On web/mobile there is no
  `KONSPEKT_PRINCIPAL` variable, so the conversation is the accepting client and
  this check is its job. With no `principals.md`, skip this step.
- When I type **`checkpoint`**, write in one commit a `sources/` excerpt holding
  verbatim my command, the binding switches, the pending proposals, and the
  open-items list as last presented, plus one row in `checkpoints/checkpoints.md`
  (`spec/architecture/SERIALIZATION.md` § Checkpoints). Never checkpoint on your
  own.
- As durable atoms crystallize, **propose** them as `review: proposed`. Never self-accept.
- I accept and persist with `sync` / `persist`; the verbs (`pin`, `validate`,
  `resolve`, …) are defined in the spec.
- On acceptance, persist atomically via the GitHub connector, with
  content-addressed provenance: the verbatim source excerpt is stored at
  `sources/sha-256/<hex>.md`, where `<hex>` is the SHA-256 of its bytes, and
  the entity cites it as `sourceRef: ni:///sha-256;<base64url>`. If the
  instance has no `sources/deprecated.md` it is not yet migrated, and the
  legacy form applies: the git blob SHA as `sourceRef` and `contentHash`.
- **Bind work commits before CI sees them.** If your backend repo's
  `.konspekt/instance/changes/changed.md` exists and `project.md` sets
  `binding: required`, a commit that changes files outside
  `.konspekt/instance/` needs a row naming its SHA, and that row can only go in
  the next commit. Push the work commit and its bind commit to a branch, then
  open the pull request, so the pull request's first CI run sees both. With a
  container, run the repository's binding audit (`tools/binding-audit.mjs` or
  `.konspekt/lib/binding-audit.mjs`) before pushing. A push straight to the
  default branch, or to a branch with an open pull request, fails CI until the
  bind commit lands.

---

## Requirements & limits

- **A GitHub connector with access to both repos.** Read access to the konspekt
  standard (`finos-labs/konspekt`) for the spec and skills, plus read access to
  your backend repo, lets the conversation be context-aware and propose.
  Read-write access to your backend repo is needed for the full persist loop
  (writing entities, rewriting `edges/edges.md`, pushing a commit); the standard
  repo needs read access only.
- **Human-placed, once per project.** Auto-discovery does not happen on
  web/mobile — the seed must be pasted into the slot by a person. This is the
  transport-bound pickup constraint, not a defect of the seed.
- **A container is optional.** If the session exposes one, the maintainer can
  clone the repo and work against a real tree (one-pass reads, and SHA-256
  checks of excerpts computed on the actual bytes). It is an execution convenience, not the store: the
  durable instance always lives in the repo, and the seed always comes from
  outside.
