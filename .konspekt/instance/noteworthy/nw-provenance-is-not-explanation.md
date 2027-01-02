```yaml
id: nw-provenance-is-not-explanation
kind: fact
review: accepted
provenance:
  sourceRef: ni:///sha-256;FP2HWZtM13asgwXiR1Jcq6jlugQArYwRYxTNOcEoVh0
  conversationId: genai-interpretability
  timestamp: 2027-01-02T18:33:00Z
  confidence: 0.85
createdAt: 2027-01-02T18:33:47Z
updatedAt: 2027-01-02T18:33:47Z
```
# Noteworthy: Provenance does not explain why a model produced a result

Konspekt provenance establishes what was proposed, from which text, and who
accepted it. It does not establish why the model produced it. A stated reason is a
claim until it passes a named test, and passing shows that the reason is consistent
with the behaviour, not that it is the only explanation.

**Basis.** Several circuits can reproduce one behaviour in small networks (Méloux
et al., arXiv:2502.20914). With an unrestricted mapping, any algorithm can be
aligned with any network that solves the task, under stated assumptions (Sutter et
al., arXiv:2507.08802). Complete and linear attribution methods, such as SHAP and
Integrated Gradients, can do no better than random guessing at inferring local
behaviour in the worst case (Bilodeau et al., arXiv:2212.11870).

**How far checked.** The papers were read through extracts. The attribution result
was re-derived and confirmed on a constructed example. The central step of the
causal-abstraction proof was confirmed on an untrained network; the full proof was
not checked. The circuit result is an empirical count on small networks, and its
authors leave open whether it holds for large language models.

The tests are listed in [[task-explanation-tests]]. Notes
[[investigation-genai-interpretability]].
