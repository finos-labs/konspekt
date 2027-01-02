```yaml
id: task-explanation-tests
type: task
title: Define which tests of an explanation count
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
# Task: Define which tests of an explanation count

Define which tests of a stated reason count, what each can establish, and how to
record the outcome. [[concept-result-explanation]] requires a stated test and
names none.

**Candidates.** Removing a source and rerunning; counterfactual prompts and
occlusion (NIST AI 600-1, MS-2.9-001); intervening inside the model; a formal
performance bound. OCC Bulletin 2026-54 section 2.13 prefers repeated testing to a
single successful run.

**Waits on** the research on the mathematics of interpretability in
[[investigation-genai-interpretability]].

Decomposes [[investigation-genai-interpretability]].
