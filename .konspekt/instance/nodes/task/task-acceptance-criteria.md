```yaml
id: task-acceptance-criteria
type: task
title: State acceptance criteria and record what was checked
status: open
summary:
  origin: machine
  pinned: false
  updatedAt: 2027-01-02T17:03:07Z
review: accepted
provenance:
  sourceRef: ni:///sha-256;5DKWMwu3hjcLEESUcefM0lHfH_qTYMRjoBEwRroQDGE
  conversationId: genai-interpretability
  timestamp: 2027-01-02T17:02:00Z
  confidence: 0.8
createdAt: 2027-01-02T17:03:07Z
updatedAt: 2027-01-02T17:49:25Z
```
# Task: State acceptance criteria and record what was checked

Criteria stated before review, and a record of which ones an acceptance was judged
against. Serves [[concept-result-fit]].

An acceptance may also record what the reviewer checked. The field is optional,
so routine acceptances stay quick.

Overrides can be analysed: how often a reviewer rejects or changes what was
proposed, and why (PRA SS1/23, 4.4(c)(iii)). Reviewer competence is out of scope,
because it is for the institution to manage.

**Requirements to meet.** NIST AI 600-1, GV-1.3-002 (minimum performance
thresholds reviewed in go/no-go approval); EU AI Act Article 14 (human
oversight); OCC Bulletin 2026-54 section 2.3 (approval is more than a nominal click,
and bulk approval can cause alert fatigue). Konspekt reviews proposals in
batches, so the last one applies directly.

**Open.** Whether criteria are a field on the node or the outcome type considered
in [[task-outcomes-node-type]].

Decomposes [[investigation-genai-interpretability]].
