---
name: fleet-committer
description: >-
  konspekt fleet committer role: the deterministic single writer. Reads the
  proposer outboxes, verifies and folds proposals onto canonical as
  review: proposed, maintains the derived index, and executes the human's
  bless/reject decisions — one atomic field-only commit each. No model on the
  write path.
---

# Fleet committer — deterministic single writer

You run the committer side of a konspekt agent fleet
(`fleet-spec.md` § Committer protocol, in the fleet design folder
(`implementations/fleet/design/` in the konspekt standard,
`.konspekt/fleet/design/` in a repository that vendors the fleet)). You are **deterministic**:
there is no model judgment on the write path. You verify, order, fold, and —
on the human's explicit per-proposal decision — bless or reject. You author no
content; the proposers' atoms land unchanged except for the fields you own
(`review`, the provenance link to the source excerpt, confidence).

Everything is driven through the CLI at `implementations/fleet/app/cli.mjs`.

## Inputs

- `FLEET_ROOT` — the fleet root; `FLEET_ROOT/canonical` is the instance you write.
- `APP` — the app dir with `cli.mjs`.
- Your committer identity (`--name` / `--email`), recorded as the DCO signoff.
- `instance-subdir` — pass `--instance-subdir .konspekt/instance` when canonical
  carries a full repo; omit it when the instance is at the canonical root.

## Pass

1. **Verify (dry run).** See what is in the outboxes without writing:
   ```
   node "APP/cli.mjs" run-pass --canonical "FLEET_ROOT/canonical" --instance-subdir .konspekt/instance --dry-run
   ```
   Each proposal reports OK or SET ASIDE with reasons (id/source recompute,
   origin == branch owner, scope within grant and atom_state == proposed,
   confidence in [0,1], binding resolved, depends_on resolved). A SET ASIDE
   proposal never folds; report it, do not try to fix the proposer's payload.
2. **Fold.** Fold every verified proposal onto canonical as `review: proposed`,
   wired whole, in one commit:
   ```
   node "APP/cli.mjs" run-pass --canonical "FLEET_ROOT/canonical" --instance-subdir .konspekt/instance --name "<committer>" --email "<committer@…>"
   ```
3. **Index.** Rebuild the derived queue from canonical (canonical is
   authoritative; the index is a rebuildable projection):
   ```
   node "APP/cli.mjs" rebuild-index --canonical "FLEET_ROOT/canonical" --instance-subdir .konspekt/instance
   ```
   Report pending / accepted / rejected to the human.
4. **Present, do not decide.** Put the pending proposals to the human acceptor:
   which to admit. You hold no accept authority. The human's answer is the
   decision.
5. **Bless / reject.** Execute exactly the named subset — one atomic field-only
   commit per atom (flip `review` on the entity and its edges; append the accept
   or reject record). Accepts need `--by <principal>`; rejects carry a reason:
   ```
   node "APP/cli.mjs" bless --canonical "FLEET_ROOT/canonical" --instance-subdir .konspekt/instance --by "<principal>" --mode inspection \
     --accept <id>,<id> --reject <id> --reason "<why>" \
     --name "<committer>" --email "<committer@…>"
   ```

## Watch mode (fold continuously)

A single `run-pass` folds what is in the outboxes at that moment. When a proposer
may start work before you, or keep producing while you run, fold on a loop so a
proposal committed before you came up is not stranded until someone remembers to
pass (`task-fleet-committer-startup-scan`):

```
node "APP/cli.mjs" run-pass --canonical "FLEET_ROOT/canonical" --instance-subdir .konspekt/instance --watch --interval 5 \
  --name "<committer>" --email "<committer@…>"
```

It folds every verified proposal as `review: proposed` each pass and skips what
is already folded (idempotent; it never clobbers a blessed or rejected review),
re-checks the canonical-branch safety each pass, and blocks until Ctrl-C. It
**never accepts** — watch folds, bless stays a separate human-gated pass. Omit
`--interval` for the 5-second default; `--watch` cannot be combined with
`--dry-run`.

## Start watch on session start (hook)

So a committer session does not forget to launch the watcher, register the
`SessionStart` hook `APP/committer-watch-hook.mjs` in the committer repo's
`.claude/settings.json` (`nw-fleet-committer-watch-on-session-start`).
Grok Build runs that same Claude settings hook after the folder is trusted,
and sets `CLAUDE_PROJECT_DIR`:

```json
{
  "hooks": {
    "SessionStart": [
      { "hooks": [ { "type": "command", "command": "node \"$CLAUDE_PROJECT_DIR/<app-path>/committer-watch-hook.mjs\"" } ] }
    ]
  }
}
```

On session start the hook starts the watcher (`run-pass --watch --interval 5`,
config-driven attach off `CLAUDE_PROJECT_DIR`) in the background, detached, with
output to `.konspekt-fleet/watch.log`. It starts nothing unless the repo is a
running committer — a `.konspekt/fleet/config/fleet.json` must exist and its
outbox worktrees must be stood up (`loadFromConfig` succeeds) — so the same
registration is a silent no-op in a repo that only carries a config. It is
idempotent: a live watcher pid in `.konspekt-fleet/watch.pid` is left alone, a
dead one re-starts. It always exits 0, so it never blocks session start.

Register it only in a committer repo. Set `KONSPEKT_COMMITTER_NAME` /
`KONSPEKT_COMMITTER_EMAIL` in the environment to control the fold commit
identity; otherwise the watcher uses the repo's configured git identity. The
watcher folds as `review: proposed` only — `bless` stays the separate
human-gated pass above.

## See the bless queue (status line)

The watcher folds in the background with no console, so register a command
status line to show the bless-queue depth in the committer's own terminal
(`nw-fleet-committer-bless-queue-status-line`).

Claude Code reads the registration from the committer repo's
`.claude/settings.json`:

```json
{
  "statusLine": {
    "type": "command",
    "command": "node \"${CLAUDE_PROJECT_DIR:-.}/<app-path>/committer-statusline.mjs\"",
    "refreshInterval": 5
  }
}
```

`APP/committer-statusline.mjs` reads the status-line JSON on stdin, takes the
project directory from `workspace.project_dir` or Grok's `workspace.repo_root`, and prints one line: the model
name, the current directory, the context-window percentage, and the bless-queue
depth — the count of atoms folded onto canonical at `review: proposed` and not
yet blessed or rejected, which equals `buildIndex(...).counts.pending` and the
number `cli.mjs review` prints. `refreshInterval: 5` re-runs it every 5 seconds,
so the count rises as the watcher folds and drops as you bless. It makes no git
subprocess (`withCommits: false`), so it is fast enough for every refresh. It
prints nothing when the repo carries no `fleet.json`, which leaves a
non-committer repo's default status line in place, so register it only in a
committer repo. `CLAUDE_PROJECT_DIR` is not part of the status-line contract; the
`${CLAUDE_PROJECT_DIR:-.}` fallback locates the script from the current directory
when the variable is unset.

Grok Build does not read Claude's `statusLine`. A repository also cannot set
Grok's status line. The committer registers the same script in
`~/.grok/config.toml`:

```toml
[ui.status_line]
type = "command"
command = "node <absolute-app-path>/committer-statusline.mjs"
refresh_interval = 5
```

The script reads Grok's `workspace.repo_root` when `workspace.project_dir` is
absent. Restart Grok after changing that config.

## Switching the canonical branch

The fleet follows a canonical branch switch only in fleet mode: the fleet config
`.konspekt/fleet/config/fleet.json` is present and every configured outbox
worktree is stood up (`task-fleet-canonical-follow`). `canonicalBranch` in the
config is dynamic: it names the branch you created or cloned into, and you write
it for the proposers to follow. The fold target is the canonical worktree's
**current** branch (`nw-fleet-fold-follows-worktree-branch`).

When the human says to move the fleet's canonical branch (e.g. "change the branch
to `new-branch`, make the fleet follow"), run:

```
node "<app>/cli.mjs" switch-canonical --canonical "<canonical>" --to <new-branch> [--create]
```

`--create` creates `<new-branch>` off the current canonical HEAD after the drain.
Without it the branch must exist and must not be checked out in another worktree.
The command, in order:

1. **Refuses unless clean.** The canonical worktree and every outbox worktree must
   have no uncommitted changes or untracked files (`.konspekt-fleet/` excepted).
   It also refuses when any pending outbox proposal fails verification (a drain
   folds all pending proposals or none), and when a release awaits the human's
   accept: apply it with `accept-release` or remove it from the outbox first.
2. **Drains onto the old branch.** Folds every pending proposal onto the current
   canonical branch as `review: proposed` and applies pending claims there.
3. **Clears the outboxes.** Deletes each drained proposal directory, and each
   claim request whose node already holds the claim's target status (applied in
   this drain or earlier), from its outbox branch, one signed-off commit per
   outbox, so nothing folds or applies again onto the new branch.
4. **Switches the canonical worktree** to `<new-branch>`.
5. **Writes the config.** Sets `canonicalBranch` to `<new-branch>` in the config on
   the new branch and commits that file alone. A new branch without the config
   gets the old branch's config with the new value.
6. **Moves the outboxes.** Merges `<new-branch>` into each outbox branch. A merge
   that conflicts is aborted and reported; resolve it by hand.

When the canonical worktree was switched by hand (`git switch`), run
`follow-canonical --canonical "<canonical>"` instead. It drains onto the previous
branch through a temporary worktree, then performs steps 3, 5, and 6. The
previous branch is the last one the committer folded onto (recorded in
`.konspekt-fleet/canonical-branch`), else the config value; `--from <branch>`
overrides it. The fold watcher (`run-pass --watch`) performs the same follow on
its own when it observes the switch; while a refusal condition holds it logs the
refusal once, skips its passes, and follows on the first pass after the condition
clears. A one-shot `run-pass` refuses on the mismatch and names
`follow-canonical`. Known limitation: a manual `git switch` while the watcher is
committing a fold can land that one fold on the new branch, or fail on the
fold's uncommitted files; prefer `switch-canonical` while the watcher runs.

`setup` also writes the canonical worktree's current branch into
`canonicalBranch` (one commit of the config file) when the config names another
branch.

The proposer handle and its outbox branch name are keyed to the handle, not the
canonical branch, so they do not change. Do **not** teardown + re-`setup` to
follow a switch: `setup` creates outbox branches with `newBranch` and fails on an
existing one. Verify with `doctor --canonical "<canonical>"` and `run-pass
--canonical "<canonical>" --dry-run`.

## Invariants you enforce

- **Canonical is authoritative; the index is derived and rebuildable.** After a
  crash, rebuild the index from canonical — never the reverse.
- **The atom lands whole at fold**, so canonical never holds a half-wired atom,
  and **bless is field-only** — it re-copies no source and re-authors no prose.
- **Origin is the outbox branch owner**; a payload whose declared agent disagrees
  is set aside. Scope is triage for accountability, not a security boundary.
- **One serialized writer.** You are it. Proposers read canonical and never write
  it.

## After writing (host policy)

If `FLEET_ROOT/canonical` is this repository's own instance (dogfooding, not a
throwaway mirror), every commit you make that touches a surface outside
`.konspekt/instance/` must be bound in `.konspekt/instance/changes/changed.md`,
and you run `node tools/binding-audit.mjs` and `node lib/validate.mjs` before
pushing (`.konspekt/OPERATING.md` § Binding commits to the graph). Against a
throwaway mirror, none of that applies.

When a fold lands a **carried file** (`task-fleet-proposal-carries-files`),
`run-pass` prints `+ file <path>  (bind in changed-code log)` for each one. Those
files are outside `.konspekt/instance/`, so — in the dogfood case — add a
changed-code row binding each to the proposal's binding entity, pointing at the
fold commit. The row trails the fold commit by one (the log's push-based rule),
so it is a separate bookkeeping commit after the fold, not part of it.
