# Governance standards crosswalk

Maps external governance standards to konspekt's three concepts for a generative
AI result, and to the tasks that serve them. Tracked by
`task-standards-crosswalk`.

The concepts are defined in the instance, and this page does not redefine them:

- [Traceability](../.konspekt/instance/concepts/concept-result-traceability.md): how the result was produced.
- [Explanation](../.konspekt/instance/concepts/concept-result-explanation.md): why it was chosen.
- [Fit](../.konspekt/instance/concepts/concept-result-fit.md): whether it meets the criteria stated for it.

Their parent is [interpretability](../.konspekt/instance/concepts/concept-interpretability.md).

**What this table does not claim.** These standards apply to institutions and to
the AI systems they use. Konspekt can supply evidence towards them. Using konspekt
does not make anyone compliant, and this page is not legal advice.

**How the sources were checked.** Requirements are paraphrased from extracts of the
linked pages, not from a full reading of each document. The withdrawal of the CFPB
circulars, and the absence of the US request for information, come from secondary
sources. The placement of a requirement under a concept is this project's
inference. Check the linked source before relying on a row.

## Status

| Standard | Jurisdiction | Legal status | Covers generative AI? | Checked |
|---|---|---|---|---|
| [OCC Bulletin 2026-54](https://occ.treas.gov/news-issuances/bulletins/2026/bulletin-2026-54.html) and its [framework](https://occ.treas.gov/news-issuances/news-releases/2026/nr-occ-2026-97a.pdf), 4 November 2026 | US | Resource for examiners. Sets no supervisory expectations for banks. | Yes, directly. The OCC's term is "super intelligence". | 2027-01-02 |
| [SR 26-2 / OCC Bulletin 2026-13](https://www.occ.treas.gov/news-issuances/bulletins/2026/bulletin-2026-13a.pdf), 17 April 2026. Replaced SR 11-7. | US | Non-binding guidance | No. Footnote 3 excludes generative and agentic AI. | 2027-01-02 |
| [Regulation B, 12 CFR 1002.9](https://www.law.cornell.edu/cfr/text/12/1002.9) | US | Binding | Does not mention it. Applies to the credit decision. CFPB Circulars 2022-03 and 2023-03, which discussed algorithms, were withdrawn on 12 May 2025. | 2027-01-02 |
| [NIST AI RMF 1.0](https://airc.nist.gov/airmf-resources/airmf/5-sec-core/), 2023 | US | Voluntary. Under revision. | Yes, as AI in general | 2027-01-02 |
| [NIST AI 600-1](https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.600-1.pdf), generative AI profile, July 2024 | US | Voluntary | Yes, directly | 2027-01-02 |
| EU AI Act, Articles [12](https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-12), [13](https://artificialintelligenceact.eu/article/13/), [14](https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-14), [26](https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-26) | EU | Binding. Applies from 2 December 2027 (Annex III systems) and 2 August 2028 (Annex I systems). | Only where the system is high-risk | 2027-01-02 |
| EU AI Act, [Article 86](https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-86) | EU | Binding. See Open questions for its date. | Only for decisions based on Annex III high-risk systems | 2027-01-02 |
| [PRA SS1/23](https://www.bankofengland.co.uk/-/media/boe/files/prudential-regulation/supervisory-statement/2026/liaf0126app5.pdf), as amended April 2026 | UK | Supervisory expectations | Not named. Scope is all models of firms with internal model approval for capital. | 2027-01-02 |
| [ISO/IEC TS 6254:2025](https://www.iso.org/standard/82148.html) | International | Industry technical specification | Not read: the text is paid | Not checked |

## Traceability

| Source | Requirement | Served by |
|---|---|---|
| OCC 2026-54, 2.14 | Records allow a material decision to be reconstructed: inputs, outputs, context, retrieved sources, tool calls, approvals, overrides and actions. Changes to model, prompt, data, tools and permissions are logged. | `task-result-trace-record`, `task-provenance-model-field` |
| EU AI Act, Art. 12 | The system can record events automatically over its lifetime. | `task-result-trace-record` |
| EU AI Act, Art. 26(6) | Deployers keep those logs for at least six months unless other law provides otherwise. Financial institutions keep them as part of their documentation under EU financial services law. | `task-result-trace-record` |
| NIST AI 600-1, GV-1.6-003 | The inventory records data provenance, underlying models, versions and access modes. | `task-provenance-model-field` |
| PRA SS1/23, 3.5(a) | Documentation lets an independent expert understand the model and replicate its results. | `task-result-trace-record` |

**Recorded by konspekt (2027-01-02):** content-addressed source excerpts, executed commands,
changed files, and the transition log.
**Not recorded:** the model that proposed each atom, the full prompt, retrieved
sources, and tool calls.

## Explanation

| Source | Requirement | Served by |
|---|---|---|
| Regulation B, 1002.9(a)(2) and (b)(2) | A notice of adverse action gives the reasons or the right to request them. The reasons are specific and state the principal ones. Citing internal policy or a failed score is insufficient. | `task-rationale-origin`, `task-explanation-tests` |
| EU AI Act, Art. 86 | An affected person can obtain a clear and meaningful explanation of the AI system's role in the decision and of the decision's main elements. | `task-rationale-origin`, `task-accountability-report` |
| EU AI Act, Art. 13 | The system is transparent enough for deployers to interpret its output and use it appropriately. | `task-rationale-origin` |
| OCC 2026-54, 2.5 | Explainability tools may identify factors associated with an output. They do not reveal the system's reasoning. | `task-rationale-origin`, `task-explanation-tests` |
| NIST AI RMF, MEASURE 2.9 | The model is explained, validated and documented, and its output is interpreted in context. | `task-explanation-tests` |
| NIST AI 600-1, MS-2.9-001 | Explanation methods are applied and documented, such as counterfactual prompts, occlusion and gradient-based attribution. | `task-explanation-tests` |

**Recorded by konspekt (2027-01-02):** the rationale as written.
**Not recorded:** whether a human or a model stated it, and whether it was tested.

Inference: Regulation B is the strictest of these, because it asks for the
principal reasons for the action taken. A model's stated reason for its own output
is weak evidence of them.

## Fit

| Source | Requirement | Served by |
|---|---|---|
| NIST AI 600-1, GV-1.3-002 | Minimum performance thresholds are set and reviewed in go/no-go approval. | `task-acceptance-criteria` |
| NIST AI 600-1, MS-2.5-003 | Sources and citations in generated output are reviewed and verified. | `task-review-excerpt-support` |
| OCC 2026-54, 2.13 | Testing prefers repeated runs and consistency thresholds to a single successful run. | `task-acceptance-criteria` |
| PRA SS1/23, 2.3(c)(vi) and 4.4(a) | Firms set thresholds for acceptable performance, and monitoring follows the criteria used in development. | `task-acceptance-criteria` |

**Recorded by konspekt (2027-01-02):** who accepted an atom, and when.
**Not recorded:** the criteria the acceptance was judged against.

## Human oversight

Applies to all three concepts.

| Source | Requirement | Served by |
|---|---|---|
| EU AI Act, Art. 14 | Overseers can interpret, override and stop the system, and are aware of the tendency to over-rely on it. | `task-acceptance-criteria` |
| EU AI Act, Art. 26(2) | Oversight is assigned to people with the competence, training and authority for it. | None: this is for the institution to manage |
| OCC 2026-54, 2.3 | Approval is more than nominal. Bulk approval can cause alert fatigue. Overrides are logged and reviewed. | `task-acceptance-criteria` |
| PRA SS1/23, 4.4(c)(iii) | Overrides are analysed. | `task-acceptance-criteria` |

**Recorded by konspekt (2027-01-02):** only a principal with an accept grant can accept, and every
change of review state is logged.
**Not recorded:** what the reviewer checked. Konspekt reviews proposals in batches, so
the OCC's point about bulk approval applies to it directly.

## Terms that differ

"Interpretability" and "explainability" have different official meanings, recorded
in [nw-interpretability-no-canonical-definition](../.konspekt/instance/noteworthy/nw-interpretability-no-canonical-definition.md).

| Term | NIST AI RMF | PRA SS1/23 | Konspekt |
|---|---|---|---|
| Interpretability | The meaning of an output, given the system's designed purpose | How easily one can predict what a model will do | [concept-interpretability](../.konspekt/instance/concepts/concept-interpretability.md) |
| Explainability | The mechanisms underlying a system's operation | How well a model's workings can be understood in non-technical terms | Alias of [concept-result-explanation](../.konspekt/instance/concepts/concept-result-explanation.md) |

## Open questions

- **Date of EU Article 86.** Article 113 does not name it, which points to the
  general date of 2 August 2026. The high-risk classification it depends on applies
  from 2 December 2027. Commentators differ, so this needs counsel.
- **US request for information.** The OCC, Federal Reserve and FDIC said in April
  2026 that they would issue one on banks' use of AI. Sources from late 2026 had
  not seen it published.
- **Not yet covered.** GDPR, Singapore's guidance, and the text of ISO/IEC TS 6254.

## Maintenance

When a row is rechecked, update its date in the Status table. Recheck a standard
when it is amended, and before quoting this page outside the project.
