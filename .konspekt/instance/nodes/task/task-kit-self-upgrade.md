```yaml
id: task-kit-self-upgrade
type: task
title: Let an adopter repository detect and apply konspekt kit updates at session open, on any agent tool
status: open
summary:
  origin: machine
  pinned: false
  updatedAt: 2027-01-02T16:39:09Z
review: accepted
provenance:
  sourceRef: ni:///sha-256;JAali7E4YbJSSnN2zYT3qU7PMqNazEA7Q0IsfOCafSg
  conversationId: grok-build-interop-2
  timestamp: 2027-01-02T16:39:09Z
  confidence: 0.75
createdAt: 2027-01-02T16:39:09Z
updatedAt: 2027-01-02T17:15:12Z
```
# Task: Let an adopter repository detect and apply konspekt kit updates at session open, on any agent tool

**Human direction** (2027-01-02): "I just don't feel like revendoring each repo
every time the core product changes. I'd rather have the repos to auto-discover
changes and auto-upgrade themselves"; then "have an operating hook that checks
against konspekt latest commit hash (or something) on session start"; decided:
"auto-apply, main ... make sure the solution is *not* claude-specific".

**The problem.** An adopter gets the kit from `setup/init.mjs --add
<component> --force`, run against a local konspekt clone. The adopter records
no upstream version, so it cannot tell it is behind, and every konspekt change
to a kit file (for example #147 and #148) needs someone to revendor each
adopter by hand.

**Change.**
- **Version stamp.** `init.mjs` writes `.konspekt/kit.json` in the adopter:
  the upstream URL (default `https://github.com/finos-labs/konspekt`), the
  channel (`main`), the upstream commit the kit was installed from, the
  installed components, and the hash of each installed file.
- **Check-and-upgrade script.** A Node script shipped by the conformance
  component (`.konspekt/lib/kit-upgrade.mjs`), with no dependency on any agent
  tool:
  1. `git ls-remote` the upstream channel; if the head equals the last checked
     head (cached), stop.
  2. Otherwise refresh a shallow, sparse copy of the upstream kit in a
     user-level cache (`~/.konspekt/cache/`) and compare the installed files
     with it by content, so a konspekt commit that changes no kit file reports
     nothing.
  3. If kit files changed upstream and the working tree is clean, reinstall the
     installed components, update `kit.json`, and commit the result on the
     current branch as `konspekt(kit): upgrade to <upstream sha>`, signed off.
     It does not push. With a dirty tree it reports and changes nothing.
  4. A file that differs from the hash recorded in `kit.json` was edited
     locally: it is reported and left in place.
  5. Seed files (`OPERATING.md`, `project.md`) are never overwritten; the
     script prints the template differences for a human to apply.
  6. The whole run is bounded (a few seconds) and exits silently on any network
     or git failure, so a session always opens. It does nothing inside the
     konspekt repository itself.
- **Triggers, all calling the same script.**
  - **AGENTS.md** § Session open (and `setup/templates/AGENTS-stanza.md`): the
    first step for any agent is to run the script and report its output. This
    is the trigger every tool reads (Codex, Gemini, Grok, Claude Code, others).
  - **Tool hooks where they exist**, as thin adapters: the claude-code
    component's SessionStart hook (also run by Grok Build). Its output goes to
    a channel the tool shows (a `systemMessage`, since Grok ignores
    SessionStart `additionalContext`).
  - A human can run it directly: `node .konspekt/lib/kit-upgrade.mjs`.
- **Binding.** `tools/binding-audit.mjs` counts a commit as bookkeeping when
  every file it changes outside `.konspekt/instance/` matches the upstream
  file at the commit named in the `kit.json` it writes, so an upgrade commit
  needs no changed-code row in any adopter.

**Done when.** The script detects and applies an upstream kit change in a
scratch adopter and stays silent when upstream moved without touching the kit;
it leaves a dirty tree, local edits and seed files alone; it exits silently
offline; the binding audit passes an upgrade commit without a row; AGENTS.md,
the stanza and the setup README describe it; tests cover these cases; and
`code_tracer` upgrades itself at its next session open.

**Trust decision** (2027-01-02, source ni:///sha-256;Cgm0VTvfbBraIbnYJIH1698126SYAFEOy3m13eYSpDg): the
upgrade runs code from upstream `main` in every adopter at session open, so
anyone who can push to konspekt `main` can change adopters. Asked whether that
trust level is acceptable, the human answered "yes". Per-repo `"mode": "check"`
remains the way to review upgrades first.

Decomposes [[goal-adoption]].
