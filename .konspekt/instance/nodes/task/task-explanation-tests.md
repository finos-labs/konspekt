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
updatedAt: 2027-01-02T18:33:47Z
```
# Task: Define which tests of an explanation count

Define which tests of a stated reason count, what each can establish, and how to
record the outcome. [[concept-result-explanation]] requires a stated test and
names none.

**Recommended tests.** Remove a source and rerun, and change the input and query
again. Neither needs the model's weights.

| Test | Can show | Cannot show | Needs |
|---|---|---|---|
| Remove a source and rerun | The output depends on that source | That an unchanged output means the source was unused: if two sources each suffice, removing either changes nothing | Repeated runs; also remove sources in groups |
| Change the input and query again | Local behaviour, directly | Why the model behaves that way | Many queries; about 20,000 in the paper's 10-feature example |
| SHAP or Integrated Gradients | Contribution relative to a baseline | The direction or presence of a local effect, in general | A stated baseline |
| Intervene inside the model | A mechanism consistent with the behaviour | That it is the only one | Model weights, a restricted mapping, unseen test cases |
| Formal bound | Guaranteed performance | Reasons for a single output | Small models, so far |
| Ask the model | What it claims | What caused the output | One of the tests above |

Related requirements: NIST AI 600-1, MS-2.9-001 (explanation methods applied and
documented, such as counterfactual prompts and occlusion); OCC Bulletin 2026-54
section 2.13 (repeated testing preferred to a single successful run).

**Open.** How many reruns to require, and how to record the outcome.

Decomposes [[investigation-genai-interpretability]].
