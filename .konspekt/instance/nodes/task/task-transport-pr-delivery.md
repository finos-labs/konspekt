```yaml
id: task-transport-pr-delivery
type: task
title: Say in the transport spec that a project may deliver accepted state through a pull request
status: resolved
summary:
  origin: machine
  pinned: false
  updatedAt: 2026-12-22T17:19:00Z
review: accepted
provenance:
  sourceRef: ni:///sha-256;edhjY9UgROevD83G8JSSjDeXj7YU1um2x5b9s2SvFR8
  conversationId: review-units-workflow-run
  timestamp: 2026-12-22T17:07:00Z
  confidence: 0.8
createdAt: 2026-12-22T17:07:00Z
updatedAt: 2026-12-22T17:19:00Z
```
# Task: Say in the transport spec that a project may deliver accepted state through a pull request

`spec/architecture/TRANSPORT.md` says the reference flow uses no pull requests.
An adopter whose `main` is protected cannot follow that, and this project now
cannot either ([[nw-persist-through-pull-request]]). Add a consequence allowing a
pull request for delivery only, and a matching sentence in `WHITEPAPER.md`, which
repeats the rule. The reference flow stays as it is.

**Done when.** Both documents have the text and the conformance checks pass.
