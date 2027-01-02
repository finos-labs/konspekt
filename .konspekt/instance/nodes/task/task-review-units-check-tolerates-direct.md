```yaml
id: task-review-units-check-tolerates-direct
type: task
title: Let the review-unit check pass when the only difference is a missing direct row for a commit just pushed to main
status: resolved
summary:
  origin: machine
  pinned: false
  updatedAt: 2027-01-02T00:02:38Z
review: accepted
provenance:
  sourceRef: ni:///sha-256;VZcDvJT9yAZDT1r5OJ6t0_ic947X9YGgKFA4wNYRxhk
  conversationId: grok-build-interop-2
  timestamp: 2027-01-02T00:02:38Z
  confidence: 0.8
createdAt: 2027-01-02T00:02:38Z
updatedAt: 2027-01-02T14:59:06Z
```
# Task: Let the review-unit check pass when the only difference is a missing direct row for a commit just pushed to main

Follows [[task-review-units-check-tolerates-merged]].

**Observed.** On 2027-01-01 the bound work commit `35da253` (a `ROADMAP.md`
regeneration) and its bind commit `dccb7f9` were pushed straight to `main`.
The `konspekt review units` run for that push (actions run 53218530558)
failed: `review-units --check` reported the log stale. The commit that
regenerated the log (`d37a58e`) passed 20 seconds later.

**Cause.** A bound commit on the default branch that no pull request contains
gets a `state: direct` row ([[nw-direct-commits-recorded]]).
`tools/review-units.mjs` derives that row from `origin/main`, so it can be
written only after the push that lands the commit. The check on that push
always finds the row missing. `task-review-units-check-tolerates-merged`
listed "Missing or extra rows" under **Still fails**, so this case fails once
on every direct push of bound work.

**Change.** `--check` passes, and lists the affected commits, when every
difference is a missing `direct` row: a bound commit reachable from the
default branch and contained in no pull request.

**Still fails.** A missing row for a commit that a pull request contains, extra
rows, pull requests closed without merging, squash or rebase merges, and every
other difference.

**Done when.** The tool does this, `test/review-units.test.mjs` covers the
passing and failing cases, and `OPERATING.md` § Review units, the adopter
template and the workflow's comments describe it.

Decomposes [[goal-accountability]].
