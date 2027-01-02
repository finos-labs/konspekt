```yaml
id: task-kit-upgrade-covers-every-surface
type: task
title: Make the kit upgrade keep every konspekt surface that changes behavior current, including merged and seed files
status: resolved
summary:
  origin: machine
  pinned: false
  updatedAt: 2027-01-02T17:15:12Z
review: accepted
provenance:
  sourceRef: ni:///sha-256;Cgm0VTvfbBraIbnYJIH1698126SYAFEOy3m13eYSpDg
  conversationId: grok-build-interop-2
  timestamp: 2027-01-02T17:15:12Z
  confidence: 0.7
createdAt: 2027-01-02T17:15:12Z
updatedAt: 2027-01-02T18:42:39Z
```
# Task: Make the kit upgrade keep every konspekt surface that changes behavior current, including merged and seed files

Follows [[task-kit-self-upgrade]].

**Human direction** (2027-01-02): "we need to make sure everything that changes
behavior or a konspekt repo is up-to-date".

**The gap.** `.konspekt/lib/kit-upgrade.mjs` replaces the projected kit files
(scripts, hooks, skills, workflows). Several surfaces that change how an agent
or a check behaves in an adopter are outside it:
- **`.claude/settings.json` hook entries.** The merge adds a hook group only
  when its command is new. A changed matcher, timeout or status message on an
  existing konspekt hook never reaches an adopter; for example the Grok Build
  tool names added to the PreToolUse matchers in
  [[task-grok-build-interop]] (#146).
- **The AGENTS.md stanza.** Appended once at scaffold time; later changes to
  `setup/templates/AGENTS-stanza.md` (such as the kit-upgrade step itself) are
  only reported.
- **`.konspekt/OPERATING.md`.** Written once as a seed; new or changed
  sections are only reported (`init.mjs --check` notes missing headings by
  name; the upgrader notes a changed template).
- **Vendored persona layers** (`.konspekt/spec/personas/<layer>/`). Written by
  `--vendor-persona`; not recorded in `kit.json` and not upgraded.
- **`.gitattributes` and `.gitignore` rules** the konspekt files need
  ([[task-setup-ships-line-ending-rules]]); once shipped, later rule changes
  must reach adopters too.
- **`project.md` policy fields.** New seeded fields are reported as missing,
  not added.

**Change.** Each surface gets an update path the upgrader runs, or an explicit
decision that it stays adopter-owned:
- settings.json: konspekt-owned hook entries are identified (by hook command)
  and replaced with the upstream entry on upgrade; the adopter's own hooks and
  other settings are untouched.
- The AGENTS.md stanza: written between begin and end markers, and the block is
  replaced on upgrade; text outside the markers is untouched. A stanza without
  markers is migrated once.
- OPERATING.md: separate konspekt-maintained sections from host policy (for
  example marked sections replaced on upgrade, with host sections kept), so a
  behavior change in the seed reaches adopters without overwriting local
  policy.
- Persona layers: recorded in `kit.json` and upgraded like component files,
  with local edits kept.
- Git rules: managed blocks in `.gitattributes` and `.gitignore`, replaced
  on upgrade.
- project.md: report-only stays, since these fields are the adopter's policy
  choices; the upgrade commit message lists missing fields.

**Done when.** After an upstream change to any surface above, an adopter's next
session open brings it current in the upgrade commit, or names it in the
output when it is adopter-owned; local content outside konspekt-managed blocks
is never changed; tests cover each surface; and setup/README.md § Keeping the
kit current lists what is upgraded and what is only reported.

Decomposes [[goal-adoption]].
