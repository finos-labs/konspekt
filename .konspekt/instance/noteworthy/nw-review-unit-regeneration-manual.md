```yaml
id: nw-review-unit-regeneration-manual
kind: decision
review: accepted
provenance:
  sourceRef: ni:///sha-256;XVhA5ZXGY3JYXCuhx19XJAMLEgolRp0JsC7JFyWHeMA
  conversationId: review-units-workflow-run
  timestamp: 2026-12-22T14:49:00Z
  confidence: 0.8
createdAt: 2026-12-22T14:49:00Z
updatedAt: 2026-12-22T14:49:00Z
```
# Review-unit log regeneration stays manual for now

After a pull request with bound commits merges, a person or their agent runs
`node tools/review-units.mjs` and commits the result. No workflow writes the log.

The log is derived, so automating it would not weaken propose-accept. The
obstacle is write access: `main` requires a pull request and the DCO check.
Committing from a workflow would need a standing credential allowed to bypass
those rules, and opening a follow-up pull request would add a second merge for
each real one. Both cost more than the one command they save. The single failed
run after a merge serves as the reminder.

Revisit when either happens:

- Squash or rebase merges come into use, since a stale log then makes
  `tools/binding-audit.mjs` report the landed commit as unbound.
- More people start merging pull requests, which makes the manual step easier to
  miss.
