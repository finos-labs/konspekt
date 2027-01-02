```yaml
id: task-rationale-origin
type: task
title: Mark who stated a rationale and whether it was tested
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
updatedAt: 2027-01-02T17:03:07Z
```
# Task: Mark who stated a rationale and whether it was tested

Mark each recorded rationale as stated by a human or by a model, and as tested or
untested. Today both are stored in the same way. Serves
[[concept-result-explanation]].

A model's stated reason for its own output is a claim. Related requirement: OCC
Bulletin 2026-54 section 2.5, which says explainability tools may identify
associated factors and do not reveal a system's reasoning.

Decomposes [[investigation-genai-interpretability]].
