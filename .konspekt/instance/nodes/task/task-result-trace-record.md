```yaml
id: task-result-trace-record
type: task
title: Optional record of what produced a result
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
# Task: Optional record of what produced a result

An optional record of what produced a result: prompt, retrieved sources and
their ranking scores, tool calls and settings. Serves
[[concept-result-traceability]].

**Requirements to meet.** OCC Bulletin 2026-54 section 2.14 (records sufficient to
reconstruct a material decision, including inputs, outputs, context, retrieved
sources, tool calls, approvals and overrides); EU AI Act Article 12 (automatic
event logs) and Article 26 (logs kept for at least six months
unless other law provides otherwise; financial institutions keep them as part of
their documentation under EU financial services law).

**Design constraints.** `spec/personas/engineer/SPEC.md` stores command text and
deliberately excludes output. Prompts, sources and logs can hold sensitive data,
so the design considers storing a hash and a location in place of the content.

**Open.** Whether this is a persona layer or part of core.

Decomposes [[investigation-genai-interpretability]].
