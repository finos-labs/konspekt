```yaml
id: task-review-units-check-tolerates-merged
type: task
title: Let the review-unit check pass when a row is behind only because its PR has since merged
status: resolved
summary:
  origin: machine
  pinned: false
  updatedAt: 2026-12-22T17:59:00Z
review: accepted
provenance:
  sourceRef: ni:///sha-256;C0WZtfpOiWISFA5PPSTPdTcZ4V090BRYFcP_T7mtv1Q
  conversationId: review-units-workflow-run
  timestamp: 2026-12-22T17:29:00Z
  confidence: 0.8
createdAt: 2026-12-22T17:29:00Z
updatedAt: 2026-12-22T17:59:00Z
```
# Task: Let the review-unit check pass when a row is behind only because its PR has since merged

`tools/review-units.mjs --check` compares the whole log and fails on any
difference. Make it pass, and list the rows that are behind, when every
difference is a row recorded as `open` whose pull request has since merged with a
merge commit.

**Still fails.** Missing or extra rows, pull requests closed without merging,
squash or rebase merges, and any other difference.

**Done when.** The tool does this, tests cover both the passing and failing
cases, and `OPERATING.md`, the adopter template and the workflow's comments
describe it.
