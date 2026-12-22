```yaml
id: nw-persist-through-pull-request
kind: decision
review: accepted
provenance:
  sourceRef: ni:///sha-256;7Y563lmjRv3ALr1XiFMKQ2xtIpzqYGPSwu5ub3Wixaw
  conversationId: review-units-workflow-run
  timestamp: 2026-12-22T16:13:00Z
  confidence: 0.8
createdAt: 2026-12-22T16:13:00Z
updatedAt: 2026-12-22T16:13:00Z
```
# The maintainer's changes reach `main` through a pull request

In this instance, every push the LLM maintainer makes goes to a branch and
reaches `main` through a pull request, including changes that touch only
`.konspekt/instance/**`. The branch rules on `main` require a pull request and
the DCO check, and they apply to instance changes too.

Acceptance still happens in the conversation, before persist. The pull request
carries accepted state to `main`; it is not where state is accepted.

This is host policy for this instance, recorded in `.konspekt/OPERATING.md`. The
reference flow in `spec/architecture/TRANSPORT.md`, which writes to `main`
without pull requests, is unchanged.
