```yaml
id: task-direct-push-warning
type: task
title: Warn, without blocking, when a push lands bound commits directly on the default branch
status: resolved
summary:
  origin: machine
  pinned: false
  updatedAt: 2027-01-02T14:55:08Z
review: accepted
provenance:
  sourceRef: ni:///sha-256;xrhdJ9VSyX22rPug4Iy2-NJqtAhrvjPDzJSQiUkWidA
  conversationId: grok-build-interop-2
  timestamp: 2027-01-02T14:55:08Z
  confidence: 0.8
createdAt: 2027-01-02T14:55:08Z
updatedAt: 2027-01-02T16:06:51Z
```
# Task: Warn, without blocking, when a push lands bound commits directly on the default branch

Follows [[task-review-units-check-tolerates-direct]].

**Human direction** (2027-01-02): "give a warning when pushing directly to main
that this will create a non-lethal binding break".

**The break.** A bound commit pushed to the default branch outside any pull
request gets a `direct` row in `changes/review-units.md` that
`tools/review-units.mjs` can derive only after the push. Until the log is
regenerated, the log lacks that row. `--check` tolerates this since
`task-review-units-check-tolerates-direct`, so CI passes, but the log is
behind until someone regenerates it.

**Change.** When a push targets the default branch and carries commits bound
in `changes/changed.md` that are not yet on the remote default branch, the
push is allowed and a warning names those commits, says the review-unit log will
lack their `direct` rows, and says to run `node tools/review-units.mjs` after
the push and commit the result. The warning is shown by:
- `.claude/hooks/require-bound-push.sh`, as a non-blocking message to the
  session (the push still runs);
- `.githooks/pre-push`, on stderr, with exit 0.

A push to any other branch, or a push to the default branch whose new commits
are all bookkeeping under `.konspekt/instance/`, prints no warning. The
existing deny on unbound work is unchanged.

**Done when.** Both hooks warn in that case and stay silent otherwise;
`test/require-bound-push-hook.test.mjs` covers the warning, the silent cases,
and that the push is not denied; `OPERATING.md` § Binding commits to the graph
and the adopter template describe the warning.

Decomposes [[goal-accountability]].
