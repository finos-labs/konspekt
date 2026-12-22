```yaml
id: investigation-review-units-stale-after-merge
type: investigation
title: Why the review units workflow fails after each PR merge, and whether to change that
status: resolved
summary:
  origin: machine
  pinned: false
  updatedAt: 2026-12-22T14:49:00Z
review: accepted
provenance:
  sourceRef: ni:///sha-256;0Noa6lgXrUoAtKrG2Y3EriPK59CKRB6kltAUq0yQo90
  conversationId: review-units-workflow-run
  timestamp: 2026-12-22T14:34:00Z
  confidence: 0.8
createdAt: 2026-12-22T14:34:00Z
updatedAt: 2026-12-22T14:49:00Z
```
# Investigation: Why the review units workflow fails after each PR merge, and whether to change that

**Question.** Why does `.github/workflows/konspekt-review-units.yml` fail after
a pull request is merged, and should the workflow or the check change?

**Cause.** A review-unit log committed inside a pull request records that pull
request as `open`. Merging it makes the log stale, and
`tools/review-units.mjs --check` exits 1 until the log is regenerated. After
#137 merged (2026-12-21T03:02:46Z, `2a330de`), the log still listed `bb847ed`
under #137 as `open`. The push run failed, and so did the daily runs on
2026-12-21 and 2026-12-22.

**Human direction** (2026-12-22): "I don't want this to run continuously;
one-time failure is enough". Applied by removing the daily schedule: the check
runs on pushes to `main` that touch `changes/`, and on demand. A stale log is
reported by the run for the push, and not again each day.

**Consequence.** A pull request with bound commits that is closed without
merging changes state with no push to `main`, so it is not reported until the
next push that touches `changes/` or a manual run.

**Settled: regeneration stays manual** (2026-12-22):
[[nw-review-unit-regeneration-manual]].
