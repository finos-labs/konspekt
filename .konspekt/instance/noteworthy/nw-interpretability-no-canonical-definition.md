```yaml
id: nw-interpretability-no-canonical-definition
kind: fact
review: accepted
provenance:
  sourceRef: ni:///sha-256;jM4_PHGwfYUTknEInCtfcldkIl8K5mcyVMRR_wjcS5A
  conversationId: genai-interpretability
  timestamp: 2027-01-02T16:26:00Z
  confidence: 0.85
createdAt: 2027-01-02T16:26:41Z
updatedAt: 2027-01-02T17:10:13Z
```
# Noteworthy: Interpretability has no canonical definition

Checked on 2027-01-02. Research papers and standards bodies define the term
differently, and the definitions disagree about what is being defined: a
person's understanding, the meaning of an output, or the match between an
explanation and the network's computation.

| Published definition | Closest konspekt concept |
|---|---|
| NIST AI RMF 1.0 (2023), *explainability*: the mechanisms underlying a system's operation | [[concept-result-explanation]] |
| Palumbo et al. (arXiv:2407.13594); Ayonrinde and Jaburi (arXiv:2505.00808) | [[concept-result-explanation]], for the model's own choices only |
| NIST AI RMF 1.0, *interpretability*: the meaning of output, given its designed purpose | [[concept-result-fit]], partly: the meaning is needed before the match can be judged |
| PRA SS1/23 (UK, as amended April 2026), *explainability*: how well a model's workings can be understood in non-technical terms (footnote 11) | [[concept-result-explanation]], for the model as a whole |
| PRA SS1/23, *interpretability*: how easily one can predict what a model will do (footnote 10) | None: it describes a model's predictability, not a single result |
| Doshi-Velez and Kim (arXiv:1702.08608): understandable to a human | None: it applies to all three |
| Barbiero et al. (arXiv:2601.12913): symmetries | None: it describes how a model is designed |

None of these defines [[concept-result-traceability]].

NIST and the PRA give "interpretability" different official meanings, and
[[concept-interpretability]] is a third.

Not checked: ISO/IEC TS 6254:2025, whose definitions are in the paid text.

Notes [[investigation-genai-interpretability]].
