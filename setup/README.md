# konspekt — setup

[konspekt](https://github.com/finos-labs/konspekt) is an open standard for a
portable, human-readable record of a project's evolving state across
generative-AI conversations and platforms. The standard is two specs:

- `spec/data-model/` — *what state is*: entities, the single edge table, derived
  views. The part a stranger implements against.
- `spec/architecture/` — *how state moves and stays true*: reconciliation,
  serialization, transport, review.

If that fits how you want to carry project state, this kit prepares your repo to
use it.

## What it sets up

A fully adopted **adopter** repo has four surfaces. The scaffolder writes the
base; the optional components — the Claude Code layer among them — add the rest.
The tree below is that adopter repo; konspekt's own `.konspekt/` carries extra
internal surfaces the kit never installs (see **konspekt's own repo differs** at
the end of this section).
Everything the adopter *runs* lives under `.konspekt/`; only the
agent-instruction files and the tool-fixed `.claude/` and `.github/` directories
sit outside it.

    .konspekt/                       # the konspekt umbrella: portable unit + envelope + tooling
    ├─ instance/                     # the portable konspekt instance (ports across platforms)
    │  ├─ project.md                 # root: goal + summary + policy (binding: required, basis: proposed)
    │  ├─ nodes/ concepts/ noteworthy/ artifacts/ waypoints/
    │  ├─ edges/edges.md             # the single edge table (starts empty)
    │  ├─ transitions/transitions.md # the status-transition log (starts empty)
    │  ├─ sources/                   # content-addressed provenance excerpts (+ README)
    │  └─ changes/ commands/         # persona provenance logs, seeded empty (only with --persona engineer)
    ├─ OPERATING.md                  # this project's operating policy (loop, triggers, binding)
    ├─ NOTES.md                      # human scratchpad (the `note:` convention)
    ├─ notify.yml                    # notify-component config seed (empty subscriptions)
    ├─ kit.json                      # kit stamp: upstream, commit, components, file hashes
    ├─ lib/                          # installed tooling: every script the adopter runs
    │  ├─ conformance.mjs validate.mjs load-personas.mjs authority.mjs  # the checker closure
    │  ├─ binding-audit.mjs                                             # flags commits bound to no entity
    │  ├─ review-units.mjs                                              # derives changes/review-units.md from the forge
    │  ├─ kit-upgrade.mjs                                               # applies upstream kit changes at session open
    │  └─ konspekt-notify.mjs                                           # the change notifier
    └─ spec/personas/<layer>/        # where the checker looks for a persona registry (optional; vendor with --vendor-persona)
    .claude/                         # Claude Code operating layer (paths fixed by Claude Code)
    ├─ settings.json                 # SessionStart + PreToolUse wiring (merged, never clobbered)
    ├─ hooks/
    │  ├─ kit-upgrade.sh             # runs .konspekt/lib/kit-upgrade.mjs at session start
    │  ├─ load-mandatory-skills.sh   # injects the required skills + OPERATING.md + the binding ask
    │  ├─ require-binding.sh         # blocks edits until the conversation is bound to an entity
    │  └─ require-bound-push.sh      # runs the binding audit before a git push
    └─ skills/<name>/SKILL.md        # the required skills (listed below)
    .github/workflows/               # CI workflows only (GitHub fixes this location)
    ├─ konspekt-conformance.yml      # runs the checker on every push/PR touching the instance
    ├─ konspekt-binding-audit.yml    # runs the binding audit on every push/PR
    └─ konspekt-notify.yml           # opens an issue when an entity changes review state
    AGENTS.md  CLAUDE.md  GEMINI.md  # agent-instruction files (stanza + pointers)
    .gitignore                       # gets .konspekt/konspektor.html (generated view) appended

**Installed tooling lives under `.konspekt/lib/`.** Every script the adopter
executes — the conformance checker's full import closure
(`conformance.mjs`, `validate.mjs`, `load-personas.mjs`, `authority.mjs`), the
binding audit (`binding-audit.mjs`), the review-unit tool (`review-units.mjs`),
the kit upgrade (`kit-upgrade.mjs`), and the change notifier
(`konspekt-notify.mjs`) — is installed there, so nothing an
adopter runs sits at the repo root or under `.github/`. `.github/` holds CI
workflows only, because GitHub fixes that path; the workflows invoke the scripts
by their `.konspekt/lib/` path. The checker resolves persona registries at
`.konspekt/lib/../spec/personas`, i.e. `.konspekt/spec/personas/<layer>/`. Those
registries are **not** auto-vendored: neither the scaffolder nor the
`conformance` component ships them. A layer named in `project.md` whose registry
is absent is non-fatal — `load-personas.mjs` skips it with a warning and the
checker applies core rules only for it. Vendoring a registry into the umbrella
is an explicit, opt-in step: `node setup/init.mjs --vendor-persona <layer>`
copies it from the standard into `.konspekt/spec/personas/<layer>/` (and
`--persona <layer> --vendor-persona` does it during scaffolding). It is kept
separate from scaffolding so adoption does not duplicate the standard's spec
into every repo unless asked, and `--check` then drift-checks the vendored copy
against the standard (`nw-component-ships-import-closure`).

This describes an *adopter* repo. konspekt's own repository is the exception on
both tooling surfaces, because it is the **source** the components project from.
The checker is edited at the repo root `lib/` — the one place `lib/` exists as
source, reached by `from: ../../../lib/…` — and the Claude Code layer is edited
at konspekt's own `.claude/`. konspekt therefore does not install the
`.konspekt/lib/` checker projection and does not regenerate its own
`.github/workflows/konspekt-conformance.yml`: its CI runs the root `lib/` checker
directly, which also keeps its root `spec/personas/` registries in reach. The
change notifier is different — its source is the `notify` component, not
konspekt's `lib/`, so even konspekt installs it to
`.konspekt/lib/konspekt-notify.mjs` like any adopter. Root `lib/` and `.claude/`
in konspekt are origin; `.konspekt/lib/` in an adopter is projection.

**The Claude Code layer is `.claude/`**, installed by
`node setup/init.mjs --add claude-code`. Claude Code fixes these paths, so they
sit outside `.konspekt/`. `settings.json` wires three hooks (merged into any
existing file, never overwritten — your own settings are preserved): a
**SessionStart** hook that injects the mandatory skills, the `OPERATING.md`
policy, and the unconditional
conversation-binding ask; a **PreToolUse** hook that refuses edits until the
conversation is bound to a graph entity; and a **PreToolUse** hook on Bash that
runs the binding audit before a `git push` and denies a push that would leave
unbound work. The skills ship under `.claude/skills/`:

- **Mandatory at session start (5):** `claude-mandatory-read`,
  `claude-precise-engineering-diction`, `empirical-epistemology`,
  `ontology-perspective-discipline`, `konspekt-atom-readiness`.
- **On demand (7):** `project-agent-common`, `proof-ledger-maintenance`,
  `documentation-maintenance`, `documentation-compaction`,
  `documentation-index-curation`, `documentation-test-repair`,
  `code-commentary-maintenance`.

The on-demand set ships too because the mandatory skills and the on-demand ones
reference each other; a partial set leaves dangling skill references. Claude
Code injects the SessionStart hook output. Grok Build runs the same hooks after
the folder is trusted (`/hooks-trust` or `--trust`) and reads the `AGENTS.md`
stanza for the binding ask, because it does not deliver SessionStart
`additionalContext`. Other tools get just the `AGENTS.md` stanza.

**Agent-instruction files** make any tool working in the repo read the instance
first and respect propose-accept. `AGENTS.md` carries the **konspekt stanza**
(created if absent) — the open cross-tool standard, read natively by Claude Code,
Cursor, Codex, Copilot, Grok, Windsurf, Zed, Aider, and others. `CLAUDE.md` and
`GEMINI.md` are written as thin **pointers** to it, for the tools that key off
their own filename; the stanza stays single-source in `AGENTS.md`. Pass
`--tool cursor|copilot|windsurf` (repeatable) for explicit per-tool files where a
team wants them — redundant with native `AGENTS.md` support, so off by default.

**`.gitignore`** gets `.konspekt/konspektor.html` appended (created if absent,
skipped if the line is already there), so the page the Konspektor viewer
generates is not committed.

**The four surfaces, by lifecycle:**

- **Portable unit** — `.konspekt/instance/`. What moves between platforms.
- **Local envelope** — `.konspekt/OPERATING.md`, `.konspekt/NOTES.md`,
  `.konspekt/notify.yml`. This repo's policy and config; not part of the contract
  a second tool conforms to.
- **Installed tooling** — `.konspekt/lib/` (the checker closure and the
  notifier). A projection of konspekt's own copies: regenerated with `--force`,
  verified with `--check`, never hand-edited. Persona registries under
  `.konspekt/spec/personas/` are **not** projected — they are vendored by an
  explicit step, if at all.
- **Harness** — `.claude/`, `.github/workflows/`. Tool-fixed locations for the
  Claude Code operating layer and CI, also installed as projections (`--force` /
  `--check`); the one exception is `.claude/settings.json`, which is merged into
  an existing file rather than projected, so `--check` leaves it alone.

The instance always lives at `.konspekt/instance`. That path is a constant of
this binding, not a setting: this script is what writes it, so a tool that
hardcodes it is conforming rather than assuming.

**konspekt's own repo differs.** The tree above is what an adopter gets.
konspekt's own `.konspekt/` additionally carries surfaces the kit neither
scaffolds nor installs into an adopter:

- `fleet/` and `agents/skills/` — the maintenance agent fleet and its
  vendor-neutral skills. konspekt-internal, tracked by `task-agent-fleet`; the
  kit installs the Claude Code skills to `.claude/skills/` (via the
  `claude-code` component) but never the fleet or the neutral `agents/skills/`
  source.
- `instance/authority/` — this instance's declared principals and grants
  (`principals.md`, `grants.md`). `init.mjs` does **not** seed these; an adopter
  that stays single-writer needs none, and one that adds a second acceptor
  writes its own tables (`spec/architecture/AUTHORITY.md`).
- `binding-audit.json` — the audit baseline and allowlist, written by hand only
  when an adopter starts the binding audit mid-history or exempts a commit.

None of these ship through `init.mjs` or a component today.

## Run it

From the root of the repo you want to adopt konspekt (needs Node 18+). Copy this
`setup/` folder into your repo, or clone konspekt and run it from there.

The scaffold-only command writes the base — the instance, the envelope, and the
agent-instruction files:

    node setup/init.mjs --name "My Project" --goal "what this project is for"

To get the **fully adopted repo pictured above** in one command — the base plus
every component (`.konspekt/lib/` tooling, the `.claude/` Claude Code layer, and
`.github/workflows/` CI) — add `--full`:

    node setup/init.mjs --name "My Project" --goal "what this project is for" --full

That single run produces the tree under **What it sets up**, surface for surface.
The one thing `--full` does not create is `.konspekt/spec/personas/<layer>/`: a
persona's registry is not vendored automatically (see the persona note above),
so a layer you activate degrades to core checking until you vendor its registry.

Add `--persona <layer>` (repeatable, or comma-separated) to activate a persona
layer — it writes a `personas: [...]` line into `project.md` and seeds the
provenance logs the layer's registry declares (for `engineer`:
`changes/changed.md` and `commands/executed.md`, as empty tables). The Claude
Code SessionStart hook injects the layer's operating brief from
`.konspekt/spec/personas/<layer>/AGENTS.md`, so vendor the layer
(`--vendor-persona`) if you use Claude Code; without it the hook warns that the
brief is missing.

Add `--repo-url https://github.com/<owner>/<repo>` to write a git `store` block
into `project.md`. Its `resolve` templates point at
`<repo-url>/blob/{ref}/<instance path>/…`, so a reader that has only a
`ni:///sha-256` reference can fetch the stored file
(`spec/architecture/STORAGE.md`). `--ref <branch>` names the branch, and
defaults to `main`. Without `--repo-url`, no `store` block is written, and
references resolve by the instance's directory layout. The URL is never read
from your git remote. `sources/sha-256/` and `commands/sha-256/` are created by
the first write to each.

`project.md` is seeded with `binding: required` (every conversation binds to an
entity; `optional` permits a recorded decline) and `basis: proposed` (work may
bind to a proposed entity; `accepted` requires acceptance first). The shipped
hooks read both fields, and `OPERATING.md` § Conversation binding and
§ Acceptance before work describe them.

Review what it wrote, then commit — `git add .` after `--full`, or the base
paths otherwise:

    git add . && git commit -m "adopt konspekt project state"

Or let the script do it — add `--push`. It is idempotent: it refuses to clobber
an existing `.konspekt/instance/`, skips an agent-file stanza already present,
and merges rather than overwrites an existing `.claude/settings.json`.

## Then what

1. Edit `.konspekt/instance/project.md` — set the goal and a one-line summary.
2. Point your AI assistant at the repo. At the start of a session it reads
   `.konspekt/instance/`; as durable atoms crystallize it **proposes** them
   (`review: proposed`); your commands accept and `persist` them.
3. The verbs (`pin`, `validate`, `resolve`, …) and the data model are in the
   konspekt spec. `.konspekt/OPERATING.md` is the policy you just adopted —
   edit it to taste; it is yours, not the standard's.

## Viewing an instance in your IDE

A konspekt instance is plain Markdown you can read in any editor. For a live,
navigable view there is a reference **IntelliJ IDEA plugin** that renders the
instance (Changes / Stats / Goals) in a tool window, in-process, and refreshes as
the instance changes. It is a reference implementation, not part of the standard.

Install the prebuilt zip from the latest release — no build required:
<https://github.com/finos-labs/konspekt/releases/latest> (Settings → Plugins → ⚙ →
*Install Plugin from Disk…*). It requires IntelliJ IDEA 2026.2 or newer. To build
it yourself, the source is at `implementations/intellij-plugin/app/` in the
konspekt repo (output:
`implementations/intellij-plugin/app/build/distributions/konspekt-intellij-<version>.zip`).

### VS Code: Konspektor mind map

**Konspektor** (`extensions/konspektor/` in the konspekt repo, contributed by
Jan Rock) is a read-only VS Code extension. It writes the instance as one
self-contained page, `.konspekt/konspektor.html`, and shows it as an expandable
mind map: goals and tasks along `decomposes` edges, with noteworthy items,
artifacts and waypoints under the node they attach to. It offers search,
filters by kind and review, transition history, and source excerpts checked
against their hashes. The panel follows the entity file open in the editor and
refreshes when files under `.konspekt/` change. It has no runtime dependencies
and requires VS Code 1.90 or newer.

Each Konspektor release (tag `konspektor-v<version>`) attaches
`konspektor-<version>.vsix` to its GitHub release at
<https://github.com/finos-labs/konspekt/releases>; install it with
`code --install-extension konspektor-<version>.vsix` or "Extensions: Install
from VSIX…". Without a release, from a clone of the konspekt repo, either run it
from source:

    code --extensionDevelopmentPath=<konspekt>/extensions/konspektor <your-repo>

or build and install a package (`npx` downloads `@vscode/vsce`):

    cd <konspekt>/extensions/konspektor
    npx --yes @vscode/vsce package
    code --install-extension konspektor-0.1.0.vsix

Then run **Konspektor: Open Mind Map** from the command palette. Without VS
Code, the CLI writes the same page:

    node <konspekt>/extensions/konspektor/bin/konspektor.js <your-repo>

The page is generated output. `setup/init.mjs` adds `.konspekt/konspektor.html`
to `.gitignore` when it scaffolds; in a repo adopted before that, add the line
yourself.

## Optional components

Scaffolding is create-or-refuse, so on its own it can never retrofit anything
onto an instance that already exists. Components are the second mode: add-ons
installed **into** a live `.konspekt/`.

    node setup/init.mjs --list                 # what's available
    node setup/init.mjs --add notify           # install one
    node setup/init.mjs --add notify --force   # regenerate after editing the component
    node setup/init.mjs --check                # report drift, write nothing

To install every component at adoption time instead of one at a time, scaffold
with `--full` (see **Run it**); the à la carte `--add` is for adding a component
to an instance that already exists.

Components are **not part of the standard**. A conformant instance with none of
them is complete, and the manual re-upload probe passes without them. Each lives
in `setup/components/<id>/` behind a `manifest.yml` declaring where its files go
and what the install needs.

Installed files are a **projection** of the component, never a tracking copy —
edit the component and re-run with `--force`; `--check` tells you when the two
have forked. The exception is a file marked `seed: true`, which is your config
and is written exactly once.

Run `init.mjs` from the root of the **target** repo. Component sources resolve
relative to the script, install targets relative to your working directory, so
installing into another project looks like:

    cd /path/to/other-repo
    node /path/to/konspekt/setup/init.mjs --add conformance

### Available

- **`notify`** *(github binding)* — watches the instance and opens a GitHub issue
  when an entity is accepted, proposed, or superseded. Subscriptions are empty
  after install, so nothing fires until you name someone in
  `.konspekt/notify.yml`. Delivery uses the built-in `GITHUB_TOKEN`; no secret,
  no SMTP, no external service.

  This component writes under `.github/workflows/`. GitHub Apps and MCP
  connectors need an explicit `workflows` scope to **push** such a file — the
  local write succeeds and the push is what gets rejected — so install it from a
  terminal rather than through a connector. `--add` warns before it writes.

- **`conformance`** *(github binding)* — runs the konspekt conformance checker on
  every push and pull request that touches the instance, and fails the build on
  errors. This is what turns "the instance drifted" from something noticed by
  hand a month later into something a commit cannot land without.

  It ships the checker with it: the full import closure — `conformance.mjs`,
  `validate.mjs`, `load-personas.mjs`, `locator-reach.mjs`, and `authority.mjs`
  — is installed under `.konspekt/lib/` as projections of konspekt's own copies,
  so a second repo needs nothing pre-vendored and `--check` catches it if a
  vendored copy is edited. The closure is all five because `validate.mjs`
  imports `load-personas.mjs` and `locator-reach.mjs`, and `conformance.mjs`
  imports `authority.mjs`; shipping fewer makes the installed checker crash on
  its first import with `ERR_MODULE_NOT_FOUND` before it reads a thing. When the
  manifest gains a file after you installed, `--check` reports it as `MISSING`,
  and `--add conformance` (without `--force`) installs it. Same `workflows`
  scope caveat as above.

  It also ships the **binding audit** (`.konspekt/lib/binding-audit.mjs` and
  `konspekt-binding-audit.yml`): every commit after the one that added
  `project.md` that changed files outside `.konspekt/instance/` must be bound to
  an entity by a row in `changes/changed.md`. A commit that only touches files
  the kit installs (`.konspekt/`, `.claude/hooks/`, `.claude/skills/`,
  `.claude/settings.json`, `.github/workflows/konspekt-*`) counts as
  bookkeeping and needs no row. It needs no configuration. It
  skips, and passes, unless `project.md` is `binding: required` and the instance
  has a changed-code log (seeded by `--persona engineer`). To start it later or
  exempt a commit, write `.konspekt/binding-audit.json`
  (`{"baseline": "<sha>", "allow": ["<sha>"]}`).

  It also ships the **review-unit tool** (`.konspekt/lib/review-units.mjs`),
  which writes `changes/review-units.md`: each bound commit's pull requests, a
  `direct` row for a commit pushed straight to the default branch, and the
  commit each one `landed` as after a squash or rebase merge
  (`spec/personas/engineer/SPEC.md` § Review units). The checker validates that
  log and the binding audit reads its landed commits. Run it from the
  repository root of a full clone, with the `gh` CLI signed in, after a pull
  request with bound commits opens, merges or closes and after bound work is
  pushed directly; commit its output. It is not run in CI by the component.

  `--check` also reports a `project.md` without `binding:` or `basis:` (an
  instance scaffolded before those fields were seeded) and fails; `--add`
  prints the same note. The scaffolder never edits an existing `project.md`, so
  add the two lines by hand.

  Fails on **errors only**. `edge-domain-range` and the status-vocabulary
  warnings are the open subject of `spec/architecture/SCHEMA-RECONCILIATION.md`,
  so gating on them would make the build permanently red over an undecided
  question. Add `--strict` to the workflow's validate step when that closes.

- **`claude-code`** *(Claude Code binding)* — installs the Claude Code operating
  layer described under **What it sets up**: the SessionStart and PreToolUse
  hooks and the twelve skills they depend on. `.claude/settings.json` is merged
  into any existing one — de-duped on the hook command, so a re-install with
  `--force` is idempotent — and never clobbers your own Claude Code settings;
  the hooks and skills are ordinary projections. Applies to Claude Code only;
  other tools read the `AGENTS.md` stanza instead. No `workflows` scope needed —
  it writes nothing under `.github/`. Grok Build runs the installed hooks from
  `.claude/settings.json` after folder trust.

### Checking an instance without installing anything

The checker takes an instance directory, so you can point konspekt's copy at any
instance — no install, no files added to the target repo:

    node lib/validate.mjs /path/to/other-repo/.konspekt/instance

Add `--json` for machine-readable output, `--slug-ok` for an instance that
predates the 2026-07-19 filename migration, `--quiet` for counts only.

## Keeping the kit current

Every install (`--add`, or `--full` on a scaffold) writes
`.konspekt/kit.json`. It records the repository and branch the kit follows
(`--upstream` and `--channel`; by default
`https://github.com/finos-labs/konspekt` and `main`), the konspekt commit the
kit came from, the installed components, and a hash of each installed file.

`.konspekt/lib/kit-upgrade.mjs` (installed by `conformance`) reads it at
session open and keeps the kit current:

1. It runs `git ls-remote` on the branch. If the branch head is the recorded
   commit, it stops.
2. Otherwise it brings a shallow, sparse copy of konspekt in
   `~/.konspekt/cache/` (`$KONSPEKT_CACHE` overrides) to that head, with LF
   line endings.
3. It decides the upgrade in a scratch copy of the committed kit files: it
   runs that copy's `init.mjs` there (`--add <component> --force` for each
   installed component, then `--sync-managed`) and compares the result with
   `HEAD`. It writes the difference and commits it on the current branch as
   `konspekt(kit): upgrade to <sha>`, signed off. It does not push. A konspekt
   commit that changes no kit file changes nothing here, and the cache
   remembers that, so the next session stops after step 1.

**What it keeps current.**

| Surface | How |
|---|---|
| Kit files (`.konspekt/lib/`, `.claude/hooks/`, `.claude/skills/`, `.githooks/`, `konspekt-*` workflows) | replaced; a file the kit no longer ships is removed |
| `.claude/settings.json` | konspekt's hook entries, matched by the hook script they run, are replaced, so a changed matcher or timeout arrives; a retired konspekt hook is removed; your own hooks and settings stay |
| The AGENTS.md stanza, and the pointer in CLAUDE.md, GEMINI.md and the other tool files | the block between `<!-- konspekt:begin stanza -->` (or `pointer`) and its end marker is replaced; the rest of the file stays |
| `.konspekt/OPERATING.md` | each section between `<!-- konspekt:begin operating:<id> -->` markers is replaced, a new seed section is added, a dropped one removed; unmarked sections are your policy and stay |
| `.gitattributes`, `.gitignore` | the block between `# konspekt:begin` and `# konspekt:end` is replaced; your other lines stay |
| Vendored persona layers (`.konspekt/spec/personas/`) | replaced, like kit files |
| Checkpoint log | a missing `checkpoints/checkpoints.md` is seeded; an existing one is never touched. The transition log is not seeded: an empty one on an instance with entities fails the checker |
| `project.md` | reported only: a field the seed has and the instance lacks is named in the output, because the value is your policy choice |

To keep your own version of a konspekt-maintained OPERATING.md section, delete
its two marker lines; the upgrade then leaves it alone and names it in its
output when it differs from the seed. A repository scaffolded before the markers
existed gets them in its first upgrade commit: a section whose text equals the
seed's is marked, one that differs is left unmarked as your policy. The same
sync runs by hand with `node setup/init.mjs --sync-managed`, and
`init.mjs --check` fails on a missing git rule and notes stale managed text.

**What it leaves alone.**
- **Local edits:** a committed kit file whose content differs from its
  recorded hash keeps that content, and the output names it. Text you add
  inside konspekt markers is replaced at the next upgrade.
- **Uncommitted work:** if a file the upgrade would write has uncommitted
  changes, a merge, rebase or cherry-pick is in progress, or HEAD is detached,
  it reports the update and changes nothing. Uncommitted changes to other files
  do not stop it and stay out of the commit.

It never stops a session from opening. Offline, or on any git failure, it ends
with exit 0. Each network step has a timeout (`$KONSPEKT_KIT_TIMEOUT` seconds
for the clone or fetch, default 60).

**Who runs it.** The AGENTS.md stanza tells every agent to run it first at
session open. Tools that run `.claude/settings.json` hooks (Claude Code, and
Grok Build in a trusted folder) also run it from the `claude-code`
component's SessionStart hook, `.claude/hooks/kit-upgrade.sh`. You can run it
yourself:

    node .konspekt/lib/kit-upgrade.mjs           # check and apply
    node .konspekt/lib/kit-upgrade.mjs --check   # report only; exit 1 when behind

**Turning it down.** Set `"mode": "check"` in `kit.json` to report without
applying, or `"mode": "off"` to stop it. `KONSPEKT_KIT_UPGRADE=off` turns it
off for one environment. The upgrade commit changes only kit paths, which the
binding audit counts as bookkeeping, so it needs no changed-code row.

**A repo installed before `kit.json` existed** has no stamp. Reinstall each
installed component once from a konspekt clone with `--add <component>
--force`; from then on the repo upgrades itself.

## Migrating an adopter instance to `ni:` references

An instance created before 2026-11-14 cites its source excerpts and executed
commands by git blob SHA-1. `tools/migrate-ni.mjs` moves it to
`ni:///sha-256;<base64url>` references in place. It copies each file to
`sha-256/<hex>.md` and keeps the SHA-1 file. It keeps every old reference,
under `provenance.deprecated` or in a `deprecated.md` map. It also rewrites the
table cells that cite a stored file (`spec/architecture/SERIALIZATION.md`
§ Migration). Run the steps below from the root of the adopter repo, with a
konspekt checkout on current `main` at `/path/to/konspekt`.

**1. Refresh the installed kit first.** The adopter's CI and local checks run
the copies installed under `.konspekt/lib/`, not konspekt's. A checker installed
before the `ni:` change reads SHA-1 references only. Refresh the kit before you
migrate, and push the refresh with the migration or before it.
`migrate-ni.mjs` runs the checker from the konspekt checkout, so its own final
check applies the current rules either way. Refresh every component you have
installed, and every persona layer under `.konspekt/spec/personas/`:

    node /path/to/konspekt/setup/init.mjs --add conformance --force
    node /path/to/konspekt/setup/init.mjs --add notify --force
    node /path/to/konspekt/setup/init.mjs --add claude-code --force
    node /path/to/konspekt/setup/init.mjs --vendor-persona engineer

Each of these changed for `ni:` references:
- `conformance`: the checker, which now includes `locator-reach.mjs`.
- `notify`: the notifier.
- `claude-code`: the resume hook and the atom-readiness skill.
- The engineer layer: its brief and registry.

**2. Keep deliberate customizations.** `--force` overwrites every file a
component lists. If you changed an installed file on purpose (for example, a
workflow that does not run on the push to `main`), review the refresh with
`git diff`. Then restore that file before committing:

    git restore .github/workflows/konspekt-conformance.yml

Port any change the refresh made to that file by hand if you want it.
`--check` keeps reporting a restored file as `DRIFT`, which is expected for a
deliberate customization. `--add <component>` without `--force` installs
only missing files and leaves existing ones unchanged. It is enough when a
component only gained a file, but it does not update files you already have.

**3. Check the kit.**

    node /path/to/konspekt/setup/init.mjs --check

Expect no `MISSING` lines, and `DRIFT` only for the files restored in step 2.

**4. Dry run, then migrate.**

    node /path/to/konspekt/tools/migrate-ni.mjs .konspekt/instance --dry-run
    node /path/to/konspekt/tools/migrate-ni.mjs .konspekt/instance \
        --repo-url https://github.com/<owner>/<repo> --ref <branch>

- `--repo-url` is the web address of the repository that holds the instance.
  With it, `project.md` gains a git `store` block whose `resolve` templates
  point at `<repo-url>/blob/{ref}/<instance path>/…`, plus an empty
  `locators.allow`. Without it, `project.md` is unchanged, and readers resolve
  references by the directory layout. A `project.md` that already has a
  `store:` line is left unchanged.
- `--ref` is the branch the `store` block names, which readers fetch content
  from. Pass the branch that holds the canonical instance. It defaults to
  `main`.

The script exits 1 in four cases:
- a file's bytes do not hash to its name;
- an entity's `sourceRef` names no stored file;
- the checker reports an error after the migration;
- the checker still finds a SHA-1 reference after the migration
  (`legacy-ref-in-ni-instance`), which means the migration missed it.

The migration also adds `references: ni` to `project.md`. From then on the
checker reports any SHA-1 reference added to the instance as an error. A new
instance from `setup/init.mjs` carries the same field.

It changes no file in a dry run. A blank line inside a table does not end the
table: the rows below it are migrated too.

**5. Verify.**

    git add -A .konspekt/instance
    node /path/to/konspekt/tools/migrate-ni.mjs .konspekt/instance \
        --repo-url https://github.com/<owner>/<repo> --ref <branch>
    git status --short .konspekt/instance      # expect nothing unstaged
    node .konspekt/lib/validate.mjs .konspekt/instance   # expect 0 errors
    node .konspekt/lib/binding-audit.mjs                 # expect clean

The second run must change no file. Then commit. A commit that touches only
`.konspekt/` and the files the kit installs counts as bookkeeping for the
binding audit and needs no changed-code row.

## Web & mobile

The steps above seed a **repo**. If your project lives in a platform-native
context slot instead — a Claude Project, a custom GPT, a Gemini Gem — there is no
working tree for an agent to discover. The instance still lives in a repo
(reached over a GitHub connector); what changes is how a conversation learns to
tend it.

`WEBMOBILE_SEED.md` is that bridge: a compact, paste-able instruction — the
slot-equivalent of the `AGENTS.md` stanza — that points the conversation at the
repo and tells it to operate the loop. It is a pointer, not a payload: the
knowledge stays in the repo; the seed only orients the conversation. Place it
once in your slot (the file carries the paste-in text and the connector
requirements), wire a GitHub connector, and the conversation is konspekt-enabled.

Note that a connector-driven adoption cannot **install** a component that writes
under `.github/workflows/`, for the scope reason above. It can still maintain the
component's templates under `setup/components/`, which is not a workflows path.
That is a property of the connector, not of konspekt: the instance is fully
functional without any component.

konspekt is open and impact-primary: adoption, even by copying, is the win.
