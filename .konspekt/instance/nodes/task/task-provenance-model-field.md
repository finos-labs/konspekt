```yaml
id: task-provenance-model-field
type: task
title: Add an optional model field to Provenance
status: open
summary:
  origin: machine
  pinned: false
  updatedAt: 2027-01-02T15:23:22Z
review: accepted
provenance:
  sourceRef: ni:///sha-256;s7zzo_ZC0qZHqhi54y0r7HITcdY4YDsYH13xkpjRuug
  conversationId: genai-interpretability
  timestamp: 2027-01-02T15:22:00Z
  confidence: 0.85
createdAt: 2027-01-02T15:23:22Z
updatedAt: 2027-01-02T15:23:22Z
```
# Task: Add an optional model field to Provenance

`Provenance` (`spec/data-model/schema.ts`) does not record which LLM proposed an
atom. Only rows in `checkpoints/checkpoints.md` name the model, so atoms cannot
be analysed by the model that proposed them.

**Change.** An optional `model` field on `Provenance`, naming the LLM that
proposed the atom.

Decomposes [[investigation-genai-interpretability]].
