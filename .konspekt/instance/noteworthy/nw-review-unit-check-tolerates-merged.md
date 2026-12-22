```yaml
id: nw-review-unit-check-tolerates-merged
kind: decision
review: accepted
provenance:
  sourceRef: ni:///sha-256;C0WZtfpOiWISFA5PPSTPdTcZ4V090BRYFcP_T7mtv1Q
  conversationId: review-units-workflow-run
  timestamp: 2026-12-22T17:29:00Z
  confidence: 0.8
createdAt: 2026-12-22T17:29:00Z
updatedAt: 2026-12-22T17:29:00Z
```
# The review-unit check accepts a row behind only by a merge

The check accepts a row still marked `open` after its pull request merges with a
merge commit. The row catches up the next time the log is regenerated, normally
in the next pull request with tracked work. No workflow writes the log, and no
log-only pull request is needed.

Supersedes [[nw-review-unit-regeneration-manual]].
