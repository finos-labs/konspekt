# Transitions

Append-only log of every `review` and `status` assignment in this instance, for
entities and edges, one row per assignment in the order written
(`spec/architecture/SERIALIZATION.md` § Transitions). `ref` is `type:id` or
`edge:<id>`. An empty `from` marks a birth row. `source`, when present, is the
`sources/` excerpt holding the human acceptance or authority verb. `by`, when
present, is the principal in `authority/principals.md` that wrote the value.

Backfill note: rows timestamped before 2026-10-04 reconstruct this instance's
history from the store's commit log. Each has the author time of the commit
that wrote the value, so all backfilled rows use one timestamp source. None has
a `source`, because the accepting exchanges were not captured. Fourteen edge ids
that appear in history and no longer exist are omitted. Rows from 2026-10-04 on
are recorded live.

Backfill note for `by`: the column was added on 2026-10-07. On every row before
that date that sets `review` to `accepted`, `by` names the one human who held
accept authority in this instance (`nw-instance-single-individual-authority`).
Rows before that date that write any other value have no `by`, because the
proposing agent was not recorded.

| ref | field | from | to | timestamp | source | by |
|-----|-------|------|----|-----------|--------|----|
| artifact:artifact-repo | review |  | accepted | 2026-06-21T12:50:45Z |  | denisurusov |
| artifact:artifact-schema | review |  | proposed | 2026-06-21T12:50:45Z |  |  |
| artifact:artifact-spec | review |  | accepted | 2026-06-21T12:50:45Z |  | denisurusov |
| concept:concept-connective-tissue | review |  | accepted | 2026-06-21T12:50:45Z |  | denisurusov |
| concept:concept-externalized-state | review |  | accepted | 2026-06-21T12:50:45Z |  | denisurusov |
| concept:concept-goals-convergence | review |  | accepted | 2026-06-21T12:50:45Z |  | denisurusov |
| concept:concept-legible-over-defensible | review |  | accepted | 2026-06-21T12:50:45Z |  | denisurusov |
| concept:concept-need-not-mechanic | review |  | accepted | 2026-06-21T12:50:45Z |  | denisurusov |
| concept:concept-second-implementer-gap | review |  | accepted | 2026-06-21T12:50:45Z |  | denisurusov |
| node:goal-follow-thread | review |  | accepted | 2026-06-21T12:50:45Z |  | denisurusov |
| node:goal-portability | review |  | accepted | 2026-06-21T12:50:45Z |  | denisurusov |
| node:investigation-competition | review |  | accepted | 2026-06-21T12:50:45Z |  | denisurusov |
| node:investigation-naming | review |  | accepted | 2026-06-21T12:50:45Z |  | denisurusov |
| node:investigation-repo-structure | review |  | accepted | 2026-06-21T12:50:45Z |  | denisurusov |
| node:investigation-validation | review |  | accepted | 2026-06-21T12:50:45Z |  | denisurusov |
| node:task-license | review |  | proposed | 2026-06-21T12:50:45Z |  |  |
| node:task-second-implementer | review |  | proposed | 2026-06-21T12:50:45Z |  |  |
| node:task-serialization-format | review |  | proposed | 2026-06-21T12:50:45Z |  |  |
| noteworthy:nw-copying-is-the-win | review |  | accepted | 2026-06-21T12:50:45Z |  | denisurusov |
| noteworthy:nw-hypotheses-not-proof | review |  | accepted | 2026-06-21T12:50:45Z |  | denisurusov |
| noteworthy:nw-platforms-absorb-capabilities | review |  | accepted | 2026-06-21T12:50:45Z |  | denisurusov |
| noteworthy:nw-validation-is-vocabulary | review |  | accepted | 2026-06-21T12:50:45Z |  | denisurusov |
| waypoint:wp-curated-goal | review |  | accepted | 2026-06-21T12:50:45Z |  | denisurusov |
| waypoint:wp-frame-goals | review |  | accepted | 2026-06-21T12:50:45Z |  | denisurusov |
| waypoint:wp-naming | review |  | accepted | 2026-06-21T12:50:45Z |  | denisurusov |
| waypoint:wp-openness | review |  | accepted | 2026-06-21T12:50:45Z |  | denisurusov |
| waypoint:wp-repo-structure | review |  | accepted | 2026-06-21T12:50:45Z |  | denisurusov |
| waypoint:wp-validation | review |  | accepted | 2026-06-21T12:50:45Z |  | denisurusov |
| node:task-realign-instance | review |  | proposed | 2026-06-21T13:29:06Z |  |  |
| node:task-realign-instance | status |  | open | 2026-06-21T13:29:06Z |  |  |
| node:task-reconcile-schema | review |  | accepted | 2026-06-21T13:29:06Z |  | denisurusov |
| node:task-reconcile-schema | status |  | resolved | 2026-06-21T13:29:06Z |  |  |
| artifact:artifact-serialization | review |  | accepted | 2026-06-21T13:43:36Z |  | denisurusov |
| edge:e-dec-follow-valid | review |  | accepted | 2026-06-21T13:43:36Z |  | denisurusov |
| edge:e-dec-port-comp | review |  | accepted | 2026-06-21T13:43:36Z |  | denisurusov |
| edge:e-dec-port-license | review |  | accepted | 2026-06-21T13:43:36Z |  | denisurusov |
| edge:e-dec-port-naming | review |  | accepted | 2026-06-21T13:43:36Z |  | denisurusov |
| edge:e-dec-port-repo | review |  | accepted | 2026-06-21T13:43:36Z |  | denisurusov |
| edge:e-dec-port-second | review |  | accepted | 2026-06-21T13:43:36Z |  | denisurusov |
| edge:e-dec-repo-realign | review |  | accepted | 2026-06-21T13:43:36Z |  | denisurusov |
| edge:e-dec-repo-reconcile | review |  | accepted | 2026-06-21T13:43:36Z |  | denisurusov |
| edge:e-dec-repo-serial | review |  | accepted | 2026-06-21T13:43:36Z |  | denisurusov |
| edge:e-mark-frame-follow | review |  | accepted | 2026-06-21T13:43:36Z |  | denisurusov |
| edge:e-mark-frame-port | review |  | accepted | 2026-06-21T13:43:36Z |  | denisurusov |
| edge:e-mark-naming | review |  | accepted | 2026-06-21T13:43:36Z |  | denisurusov |
| edge:e-mark-open | review |  | accepted | 2026-06-21T13:43:36Z |  | denisurusov |
| edge:e-mark-repo | review |  | accepted | 2026-06-21T13:43:36Z |  | denisurusov |
| edge:e-mark-valid | review |  | accepted | 2026-06-21T13:43:36Z |  | denisurusov |
| edge:e-men-comp-legible | review |  | accepted | 2026-06-21T13:43:36Z |  | denisurusov |
| edge:e-men-follow-conv | review |  | accepted | 2026-06-21T13:43:36Z |  | denisurusov |
| edge:e-men-follow-extstate | review |  | accepted | 2026-06-21T13:43:36Z |  | denisurusov |
| edge:e-men-port-conn | review |  | accepted | 2026-06-21T13:43:36Z |  | denisurusov |
| edge:e-men-port-conv | review |  | accepted | 2026-06-21T13:43:36Z |  | denisurusov |
| edge:e-men-port-legible | review |  | accepted | 2026-06-21T13:43:36Z |  | denisurusov |
| edge:e-men-second-gap | review |  | accepted | 2026-06-21T13:43:36Z |  | denisurusov |
| edge:e-men-valid-gap | review |  | accepted | 2026-06-21T13:43:36Z |  | denisurusov |
| edge:e-men-valid-need | review |  | accepted | 2026-06-21T13:43:36Z |  | denisurusov |
| edge:e-not-comp-absorb | review |  | accepted | 2026-06-21T13:43:36Z |  | denisurusov |
| edge:e-not-comp-copy | review |  | accepted | 2026-06-21T13:43:36Z |  | denisurusov |
| edge:e-not-valid-hyp | review |  | accepted | 2026-06-21T13:43:36Z |  | denisurusov |
| edge:e-not-valid-vocab | review |  | accepted | 2026-06-21T13:43:36Z |  | denisurusov |
| edge:e-prod-reconcile-schema | review |  | accepted | 2026-06-21T13:43:36Z |  | denisurusov |
| edge:e-prod-reconcile-spec | review |  | accepted | 2026-06-21T13:43:36Z |  | denisurusov |
| edge:e-prod-repo-repo | review |  | accepted | 2026-06-21T13:43:36Z |  | denisurusov |
| edge:e-prod-serial-serialization | review |  | accepted | 2026-06-21T13:43:36Z |  | denisurusov |
| edge:e-rel-conv-conn | review |  | accepted | 2026-06-21T13:43:36Z |  | denisurusov |
| edge:e-rel-conv-extstate | review |  | accepted | 2026-06-21T13:43:36Z |  | denisurusov |
| edge:e-rel-legible-gap | review |  | accepted | 2026-06-21T13:43:36Z |  | denisurusov |
| node:goal-follow-thread | status |  | active | 2026-06-21T13:43:36Z |  |  |
| node:goal-portability | status |  | active | 2026-06-21T13:43:36Z |  |  |
| node:investigation-competition | status |  | resolved | 2026-06-21T13:43:36Z |  |  |
| node:investigation-naming | status |  | resolved | 2026-06-21T13:43:36Z |  |  |
| node:investigation-repo-structure | status |  | active | 2026-06-21T13:43:36Z |  |  |
| node:investigation-validation | status |  | active | 2026-06-21T13:43:36Z |  |  |
| node:task-license | status |  | open | 2026-06-21T13:43:36Z |  |  |
| node:task-second-implementer | status |  | open | 2026-06-21T13:43:36Z |  |  |
| node:task-serialization-format | status |  | resolved | 2026-06-21T13:43:36Z |  |  |
| artifact:artifact-schema | review | proposed | accepted | 2026-06-21T13:43:36Z |  | denisurusov |
| node:task-license | review | proposed | accepted | 2026-06-21T13:43:36Z |  | denisurusov |
| node:task-realign-instance | review | proposed | accepted | 2026-06-21T13:43:36Z |  | denisurusov |
| node:task-realign-instance | status | open | resolved | 2026-06-21T13:43:36Z |  |  |
| node:task-second-implementer | review | proposed | accepted | 2026-06-21T13:43:36Z |  | denisurusov |
| node:task-serialization-format | review | proposed | accepted | 2026-06-21T13:43:36Z |  | denisurusov |
| edge:e-dec-curated-valid | review |  | accepted | 2026-06-21T14:05:42Z |  | denisurusov |
| edge:e-dec-repo-outcomes | review |  | accepted | 2026-06-21T14:05:42Z |  | denisurusov |
| edge:e-mark-curated | review |  | accepted | 2026-06-21T14:05:42Z |  | denisurusov |
| edge:e-men-curated-conv | review |  | accepted | 2026-06-21T14:05:42Z |  | denisurusov |
| edge:e-not-curated-assump | review |  | accepted | 2026-06-21T14:05:42Z |  | denisurusov |
| edge:e-not-outcomes-assump | review |  | accepted | 2026-06-21T14:05:42Z |  | denisurusov |
| edge:e-not-valid-curated | review |  | accepted | 2026-06-21T14:05:42Z |  | denisurusov |
| node:goal-curated-context | review |  | accepted | 2026-06-21T14:05:42Z |  | denisurusov |
| node:goal-curated-context | status |  | active | 2026-06-21T14:05:42Z |  |  |
| node:task-outcomes-node-type | review |  | accepted | 2026-06-21T14:05:42Z |  | denisurusov |
| node:task-outcomes-node-type | status |  | open | 2026-06-21T14:05:42Z |  |  |
| noteworthy:nw-curated-context-accuracy | review |  | accepted | 2026-06-21T14:05:42Z |  | denisurusov |
| noteworthy:nw-curated-context-accuracy | status |  | unvalidated | 2026-06-21T14:05:42Z |  |  |
| edge:e-dec-curated-oploop | review |  | accepted | 2026-06-21T14:44:47Z |  | denisurusov |
| edge:e-dec-follow-oploop | review |  | accepted | 2026-06-21T14:44:47Z |  | denisurusov |
| edge:e-dec-oploop-ingestion | review |  | accepted | 2026-06-21T14:44:47Z |  | denisurusov |
| edge:e-dec-oploop-reconcile | review |  | accepted | 2026-06-21T14:44:47Z |  | denisurusov |
| edge:e-dec-oploop-review | review |  | accepted | 2026-06-21T14:44:47Z |  | denisurusov |
| edge:e-dec-oploop-trigger | review |  | accepted | 2026-06-21T14:44:47Z |  | denisurusov |
| edge:e-prod-ingestion-spec | review |  | accepted | 2026-06-21T14:44:47Z |  | denisurusov |
| node:investigation-operating-loop | review |  | accepted | 2026-06-21T14:44:47Z |  | denisurusov |
| node:investigation-operating-loop | status |  | active | 2026-06-21T14:44:47Z |  |  |
| node:task-ingestion-mode | review |  | accepted | 2026-06-21T14:44:47Z |  | denisurusov |
| node:task-ingestion-mode | status |  | active | 2026-06-21T14:44:47Z |  |  |
| node:task-reconciliation | review |  | accepted | 2026-06-21T14:44:47Z |  | denisurusov |
| node:task-reconciliation | status |  | active | 2026-06-21T14:44:47Z |  |  |
| node:task-review-ergonomics | review |  | accepted | 2026-06-21T14:44:47Z |  | denisurusov |
| node:task-review-ergonomics | status |  | open | 2026-06-21T14:44:47Z |  |  |
| node:task-trigger-transport | review |  | accepted | 2026-06-21T14:44:47Z |  | denisurusov |
| node:task-trigger-transport | status |  | open | 2026-06-21T14:44:47Z |  |  |
| artifact:artifact-reconciliation | review |  | accepted | 2026-06-22T02:57:46Z |  | denisurusov |
| edge:e-prod-reconciliation-doc | review |  | accepted | 2026-06-22T02:57:46Z |  | denisurusov |
| node:task-reconciliation | status | active | resolved | 2026-06-22T02:57:46Z |  |  |
| artifact:artifact-transport | review |  | accepted | 2026-06-22T13:36:50Z |  | denisurusov |
| edge:e-prod-trigger-transport | review |  | accepted | 2026-06-22T13:36:50Z |  | denisurusov |
| node:task-trigger-transport | status | open | resolved | 2026-06-22T13:36:50Z |  |  |
| edge:e-mark-spec-split | review |  | accepted | 2026-06-22T13:42:21Z |  | denisurusov |
| edge:e-not-oploop-seam | review |  | accepted | 2026-06-22T13:42:21Z |  | denisurusov |
| edge:e-not-repo-seam | review |  | accepted | 2026-06-22T13:42:21Z |  | denisurusov |
| noteworthy:nw-spec-seam | review |  | accepted | 2026-06-22T13:42:21Z |  | denisurusov |
| waypoint:wp-spec-split | review |  | accepted | 2026-06-22T13:42:21Z |  | denisurusov |
| artifact:artifact-review | review |  | accepted | 2026-06-22T15:03:18Z |  | denisurusov |
| edge:e-prod-review-ergonomics | review |  | accepted | 2026-06-22T15:03:18Z |  | denisurusov |
| node:task-review-ergonomics | status | open | resolved | 2026-06-22T15:03:18Z |  |  |
| concept:concept-propose-accept-separation | review |  | accepted | 2026-06-22T15:32:52Z |  | denisurusov |
| concept:concept-transport-contract | review |  | accepted | 2026-06-22T15:32:52Z |  | denisurusov |
| edge:e-men-ingestion-sep | review |  | accepted | 2026-06-22T15:32:52Z |  | denisurusov |
| edge:e-men-port-contract | review |  | accepted | 2026-06-22T15:32:52Z |  | denisurusov |
| edge:e-men-reconcile-sep | review |  | accepted | 2026-06-22T15:32:52Z |  | denisurusov |
| edge:e-men-review-sep | review |  | accepted | 2026-06-22T15:32:52Z |  | denisurusov |
| edge:e-men-trigger-contract | review |  | accepted | 2026-06-22T15:32:52Z |  | denisurusov |
| edge:e-not-review-noblock | review |  | accepted | 2026-06-22T15:32:52Z |  | denisurusov |
| edge:e-not-review-triage | review |  | accepted | 2026-06-22T15:32:52Z |  | denisurusov |
| edge:e-not-trigger-probe | review |  | accepted | 2026-06-22T15:32:52Z |  | denisurusov |
| edge:e-rel-contract-legible | review |  | accepted | 2026-06-22T15:32:52Z |  | denisurusov |
| noteworthy:nw-confidence-triages-not-accepts | review |  | accepted | 2026-06-22T15:32:52Z |  | denisurusov |
| noteworthy:nw-manual-reupload-probe | review |  | accepted | 2026-06-22T15:32:52Z |  | denisurusov |
| noteworthy:nw-review-doesnt-block-persist | review |  | accepted | 2026-06-22T15:32:52Z |  | denisurusov |
| edge:e-not-ingestion-convid | review |  | accepted | 2026-06-22T17:03:50Z |  | denisurusov |
| noteworthy:nw-conversationid-host-injected | review |  | accepted | 2026-06-22T17:03:50Z |  | denisurusov |
| concept:concept-content-addressed-provenance | review |  | accepted | 2026-06-22T21:10:56Z |  | denisurusov |
| edge:e-dec-oploop-provenance | review |  | accepted | 2026-06-22T21:10:56Z |  | denisurusov |
| edge:e-mark-provenance | review |  | accepted | 2026-06-22T21:10:56Z |  | denisurusov |
| edge:e-men-provenance-caprov | review |  | accepted | 2026-06-22T21:10:56Z |  | denisurusov |
| edge:e-not-provenance-decision | review |  | accepted | 2026-06-22T21:10:56Z |  | denisurusov |
| edge:e-not-provenance-pushbased | review |  | accepted | 2026-06-22T21:10:56Z |  | denisurusov |
| edge:e-not-provenance-timestamp | review |  | accepted | 2026-06-22T21:10:56Z |  | denisurusov |
| edge:e-prod-provenance-reconciliation | review |  | accepted | 2026-06-22T21:10:56Z |  | denisurusov |
| edge:e-prod-provenance-schema | review |  | accepted | 2026-06-22T21:10:56Z |  | denisurusov |
| edge:e-prod-provenance-spec | review |  | accepted | 2026-06-22T21:10:56Z |  | denisurusov |
| edge:e-rel-caprov-contract | review |  | accepted | 2026-06-22T21:10:56Z |  | denisurusov |
| node:task-provenance-model | review |  | accepted | 2026-06-22T21:10:56Z |  | denisurusov |
| node:task-provenance-model | status |  | resolved | 2026-06-22T21:10:56Z |  |  |
| noteworthy:nw-provenance-content-addressed | review |  | accepted | 2026-06-22T21:10:56Z |  | denisurusov |
| noteworthy:nw-push-based-idempotence | review |  | accepted | 2026-06-22T21:10:56Z |  | denisurusov |
| noteworthy:nw-timestamp-source-time | review |  | accepted | 2026-06-22T21:10:56Z |  | denisurusov |
| noteworthy:nw-timestamp-source-time | status |  | active | 2026-06-22T21:10:56Z |  |  |
| waypoint:wp-provenance-model | review |  | accepted | 2026-06-22T21:10:56Z |  | denisurusov |
| edge:e-mark-triggers | review |  | accepted | 2026-06-23T02:27:36Z |  | denisurusov |
| edge:e-not-oploop-triggers | review |  | accepted | 2026-06-23T02:27:36Z |  | denisurusov |
| edge:e-not-trigger-triggers | review |  | accepted | 2026-06-23T02:27:36Z |  | denisurusov |
| noteworthy:nw-triggers-event-not-cadence | review |  | accepted | 2026-06-23T02:27:36Z |  | denisurusov |
| waypoint:wp-triggers | review |  | accepted | 2026-06-23T02:27:36Z |  | denisurusov |
| edge:e-mark-delref-oploop | review |  | accepted | 2026-06-23T02:48:46Z |  | denisurusov |
| edge:e-mark-delref-repo | review |  | accepted | 2026-06-23T02:48:46Z |  | denisurusov |
| waypoint:wp-delete-reference | review |  | accepted | 2026-06-23T02:48:46Z |  | denisurusov |
| artifact:artifact-atom-readiness-skill | review |  | accepted | 2026-06-23T21:57:24Z |  | denisurusov |
| artifact:artifact-setup | review |  | accepted | 2026-06-23T21:57:24Z |  | denisurusov |
| edge:e-dec-port-adoption | review |  | accepted | 2026-06-23T21:57:24Z |  | denisurusov |
| edge:e-mark-setupkit | review |  | accepted | 2026-06-23T21:57:24Z |  | denisurusov |
| edge:e-not-review-forced | review |  | accepted | 2026-06-23T21:57:24Z |  | denisurusov |
| edge:e-prod-adoption-setup | review |  | accepted | 2026-06-23T21:57:24Z |  | denisurusov |
| edge:e-prod-review-skill | review |  | accepted | 2026-06-23T21:57:24Z |  | denisurusov |
| node:task-adoption-path | review |  | accepted | 2026-06-23T21:57:24Z |  | denisurusov |
| node:task-adoption-path | status |  | active | 2026-06-23T21:57:24Z |  |  |
| noteworthy:nw-venturing-must-be-forced | review |  | accepted | 2026-06-23T21:57:24Z |  | denisurusov |
| waypoint:wp-setup-kit | review |  | accepted | 2026-06-23T21:57:24Z |  | denisurusov |
| artifact:artifact-distribution | review |  | accepted | 2026-06-23T22:35:01Z |  | denisurusov |
| edge:e-not-repo-derive | review |  | accepted | 2026-06-23T22:35:01Z |  | denisurusov |
| edge:e-prod-adoption-distribution | review |  | accepted | 2026-06-23T22:35:01Z |  | denisurusov |
| noteworthy:nw-derive-not-copy | review |  | accepted | 2026-06-23T22:35:01Z |  | denisurusov |
| node:task-central-service-binding | review |  | proposed | 2026-06-24T01:44:16Z |  |  |
| node:task-central-service-binding | status |  | open | 2026-06-24T01:44:16Z |  |  |
| noteworthy:nw-mcp-binding-needs-neutral-read | review |  | proposed | 2026-06-24T01:44:16Z |  |  |
| edge:e-dec-oploop-central | review |  | accepted | 2026-06-24T01:46:49Z |  | denisurusov |
| edge:e-men-central-contract | review |  | accepted | 2026-06-24T01:46:49Z |  | denisurusov |
| edge:e-not-central-neutral | review |  | accepted | 2026-06-24T01:46:49Z |  | denisurusov |
| node:task-central-service-binding | review | proposed | accepted | 2026-06-24T01:46:49Z |  | denisurusov |
| noteworthy:nw-mcp-binding-needs-neutral-read | review | proposed | accepted | 2026-06-24T01:46:49Z |  | denisurusov |
| edge:e-not-review-skillpickup | review |  | accepted | 2026-06-24T02:42:26Z |  | denisurusov |
| edge:e-not-trigger-skillpickup | review |  | accepted | 2026-06-24T02:42:26Z |  | denisurusov |
| noteworthy:nw-skill-pickup-transport-bound | review |  | accepted | 2026-06-24T02:42:26Z |  | denisurusov |
| noteworthy:nw-skill-pickup-transport-bound | status |  | active | 2026-06-24T02:42:26Z |  |  |
| artifact:artifact-webmobile-seed | review |  | accepted | 2026-06-24T11:29:40Z |  | denisurusov |
| noteworthy:nw-webmobile-seed-is-pointer-not-payload | review |  | accepted | 2026-06-24T11:29:40Z |  | denisurusov |
| edge:e-not-adoption-webmobile-seed | review |  | accepted | 2026-06-24T11:30:36Z |  | denisurusov |
| edge:e-prod-adoption-webmobile-seed | review |  | accepted | 2026-06-24T11:30:36Z |  | denisurusov |
| artifact:artifact-whitepaper | review |  | accepted | 2026-06-24T16:40:00Z |  | denisurusov |
| edge:e-not-adoption-whitepaper | review |  | accepted | 2026-06-24T16:40:00Z |  | denisurusov |
| edge:e-prod-adoption-whitepaper | review |  | accepted | 2026-06-24T16:40:00Z |  | denisurusov |
| noteworthy:nw-whitepaper-non-normative | review |  | accepted | 2026-06-24T16:40:00Z |  | denisurusov |
| concept:concept-konspekt-vs-memory-layer | review |  | accepted | 2026-06-27T13:19:02Z |  | denisurusov |
| edge:e-men-comp-memorylayer | review |  | accepted | 2026-06-27T13:19:02Z |  | denisurusov |
| edge:e-rel-memorylayer-legible | review |  | accepted | 2026-06-27T13:19:02Z |  | denisurusov |
| edge:e-rel-memorylayer-sep | review |  | accepted | 2026-06-27T13:19:02Z |  | denisurusov |
| concept:concept-two-pillars | review |  | accepted | 2026-06-27T13:44:23Z |  | denisurusov |
| edge:e-men-repo-twopillars | review |  | accepted | 2026-06-27T13:44:23Z |  | denisurusov |
| edge:e-rel-twopillars-legible | review |  | accepted | 2026-06-27T13:44:23Z |  | denisurusov |
| edge:e-rel-twopillars-sep | review |  | accepted | 2026-06-27T13:44:23Z |  | denisurusov |
| edge:e-not-reconcile-schemapractice | review |  | accepted | 2026-07-19T17:42:15Z |  | denisurusov |
| edge:e-not-second-schemapractice | review |  | accepted | 2026-07-19T17:42:15Z |  | denisurusov |
| edge:e-not-trigger-notifyconfig | review |  | accepted | 2026-07-19T17:42:15Z |  | denisurusov |
| edge:e-not-trigger-notifyevents | review |  | accepted | 2026-07-19T17:42:15Z |  | denisurusov |
| edge:e-not-trigger-notifypayload | review |  | accepted | 2026-07-19T17:42:15Z |  | denisurusov |
| noteworthy:nw-notification-payload-is-reference-only | review |  | accepted | 2026-07-19T17:42:15Z |  | denisurusov |
| noteworthy:nw-notification-payload-is-reference-only | status |  | active | 2026-07-19T17:42:15Z |  |  |
| noteworthy:nw-notify-events-are-creation-and-supersedes | review |  | accepted | 2026-07-19T17:42:15Z |  | denisurusov |
| noteworthy:nw-schema-behind-practice | review |  | accepted | 2026-07-19T17:42:15Z |  | denisurusov |
| noteworthy:nw-subscriptions-are-config-not-graph | review |  | accepted | 2026-07-19T17:42:15Z |  | denisurusov |
| noteworthy:nw-subscriptions-are-config-not-graph | status |  | active | 2026-07-19T17:42:15Z |  |  |
| edge:e-dec-repo-layout | review |  | accepted | 2026-07-19T17:51:13Z |  | denisurusov |
| edge:e-not-provenance-birthstate | review |  | accepted | 2026-07-19T17:51:13Z |  | denisurusov |
| edge:e-not-trigger-birthstate | review |  | accepted | 2026-07-19T17:51:13Z |  | denisurusov |
| edge:e-sup-birthstate-notifyevents | review |  | accepted | 2026-07-19T17:51:13Z |  | denisurusov |
| node:task-instance-layout-regularity | review |  | accepted | 2026-07-19T17:51:13Z |  | denisurusov |
| node:task-instance-layout-regularity | status |  | open | 2026-07-19T17:51:13Z |  |  |
| noteworthy:nw-state-written-at-birth-not-transitioned | review |  | accepted | 2026-07-19T17:51:13Z |  | denisurusov |
| noteworthy:nw-filename-id-rule-conflict | review |  | accepted | 2026-07-19T18:03:48Z |  | denisurusov |
| noteworthy:nw-konspekt-conforms-code-tracer-drifts | review |  | accepted | 2026-07-19T18:03:48Z |  | denisurusov |
| edge:e-not-realign-filenameid | review |  | accepted | 2026-07-19T18:04:43Z |  | denisurusov |
| edge:e-not-reconcile-census | review |  | accepted | 2026-07-19T18:04:43Z |  | denisurusov |
| edge:e-not-second-census | review |  | accepted | 2026-07-19T18:04:43Z |  | denisurusov |
| edge:e-not-serial-filenameid | review |  | accepted | 2026-07-19T18:04:43Z |  | denisurusov |
| edge:e-sup-census-schemapractice | review |  | accepted | 2026-07-19T18:04:43Z |  | denisurusov |
| noteworthy:nw-filename-id-resolved-by-rename | review |  | accepted | 2026-07-19T19:39:39Z |  | denisurusov |
| noteworthy:nw-rename-fires-as-creation | review |  | accepted | 2026-07-19T19:39:39Z |  | denisurusov |
| edge:e-not-realign-renamed | review |  | accepted | 2026-07-19T19:40:30Z |  | denisurusov |
| edge:e-not-serial-renamed | review |  | accepted | 2026-07-19T19:40:30Z |  | denisurusov |
| edge:e-not-trigger-renamecreation | review |  | accepted | 2026-07-19T19:40:30Z |  | denisurusov |
| edge:e-sup-renamed-filenameid | review |  | accepted | 2026-07-19T19:40:30Z |  | denisurusov |
| noteworthy:nw-notify-config-precedes-consumer | review |  | proposed | 2026-07-19T20:38:44Z |  |  |
| edge:e-not-trigger-notifyorder | review |  | proposed | 2026-07-19T20:46:04Z |  |  |
| noteworthy:nw-review-is-the-only-field-that-transitions | review |  | proposed | 2026-07-19T21:28:58Z |  |  |
| edge:e-not-trigger-reviewtransitions | review |  | proposed | 2026-07-19T21:29:58Z |  |  |
| noteworthy:nw-notify-config-precedes-consumer | review | proposed | accepted | 2026-07-19T21:46:01Z |  | denisurusov |
| noteworthy:nw-review-is-the-only-field-that-transitions | review | proposed | accepted | 2026-07-19T21:46:01Z |  | denisurusov |
| edge:e-not-trigger-notifyorder | review | proposed | accepted | 2026-07-19T21:47:52Z |  | denisurusov |
| edge:e-not-trigger-reviewtransitions | review | proposed | accepted | 2026-07-19T21:47:52Z |  | denisurusov |
| noteworthy:nw-delivery-channel-should-need-no-credential | review |  | proposed | 2026-07-19T22:54:19Z |  |  |
| edge:e-not-trigger-nocredential | review |  | proposed | 2026-07-19T22:55:14Z |  |  |
| noteworthy:nw-delivery-channel-should-need-no-credential | review | proposed | accepted | 2026-07-19T22:56:14Z |  | denisurusov |
| concept:concept-instance-upgradeability | review |  | accepted | 2026-07-20T00:47:47Z |  | denisurusov |
| node:task-portable-notifications | review |  | accepted | 2026-07-20T00:48:23Z |  | denisurusov |
| node:task-portable-notifications | status |  | open | 2026-07-20T00:48:23Z |  |  |
| edge:e-dec-oploop-notifications | review |  | accepted | 2026-07-20T00:49:33Z |  | denisurusov |
| edge:e-dec-port-notifications | review |  | accepted | 2026-07-20T00:49:33Z |  | denisurusov |
| edge:e-men-adoption-upgrade | review |  | accepted | 2026-07-20T00:49:33Z |  | denisurusov |
| edge:e-men-notifications-upgrade | review |  | accepted | 2026-07-20T00:49:33Z |  | denisurusov |
| edge:e-not-notifications-nocredential | review |  | accepted | 2026-07-20T00:49:33Z |  | denisurusov |
| edge:e-not-trigger-nocredential | review | proposed | accepted | 2026-07-20T00:49:33Z |  | denisurusov |
| edge:e-dec-adoption-notifications | review |  | accepted | 2026-07-20T12:52:08Z |  | denisurusov |
| edge:e-not-adoption-componentsnotstandard | review |  | proposed | 2026-07-20T12:52:08Z |  |  |
| edge:e-not-notifications-componentsnotstandard | review |  | proposed | 2026-07-20T12:52:08Z |  |  |
| noteworthy:nw-components-are-not-the-standard | review |  | proposed | 2026-07-20T12:52:08Z |  |  |
| noteworthy:nw-components-are-not-the-standard | status |  | active | 2026-07-20T12:52:08Z |  |  |
| artifact:artifact-schema-reconciliation | review |  | proposed | 2026-07-20T13:32:51Z |  |  |
| edge:e-not-notifications-statustransitions | review |  | proposed | 2026-07-20T13:32:51Z |  |  |
| edge:e-not-reconcile-statustransitions | review |  | proposed | 2026-07-20T13:32:51Z |  |  |
| edge:e-not-trigger-statustransitions | review |  | proposed | 2026-07-20T13:32:51Z |  |  |
| edge:e-prod-layout-schemarecon | review |  | proposed | 2026-07-20T13:32:51Z |  |  |
| edge:e-sup-statustransitions-birthstate | review |  | proposed | 2026-07-20T13:32:51Z |  |  |
| noteworthy:nw-node-status-does-transition | review |  | proposed | 2026-07-20T13:32:51Z |  |  |
| noteworthy:nw-payload-reference-only-admits-enums | review |  | proposed | 2026-07-20T13:41:44Z |  |  |
| edge:e-not-notifications-payloadenums | review |  | proposed | 2026-07-20T13:42:53Z |  |  |
| edge:e-not-trigger-payloadenums | review |  | proposed | 2026-07-20T13:42:53Z |  |  |
| edge:e-sup-payloadenums-payloadref | review |  | proposed | 2026-07-20T13:42:53Z |  |  |
| artifact:artifact-components | review |  | proposed | 2026-07-20T17:27:48Z |  |  |
| artifact:artifact-conformance-checker | review |  | proposed | 2026-07-20T17:27:48Z |  |  |
| waypoint:wp-conformance-checker | review |  | proposed | 2026-07-20T17:27:48Z |  |  |
| edge:e-mark-conformance-adoption | review |  | proposed | 2026-07-20T17:28:57Z |  |  |
| edge:e-mark-conformance-layout | review |  | proposed | 2026-07-20T17:28:57Z |  |  |
| edge:e-prod-adoption-components | review |  | proposed | 2026-07-20T17:28:57Z |  |  |
| edge:e-prod-adoption-conformance | review |  | proposed | 2026-07-20T17:28:57Z |  |  |
| edge:e-prod-layout-conformance | review |  | proposed | 2026-07-20T17:28:57Z |  |  |
| edge:e-prod-notifications-components | review |  | proposed | 2026-07-20T17:28:57Z |  |  |
| concept:concept-asr-persona-layering | review |  | accepted | 2026-08-01T22:06:00Z |  | denisurusov |
| edge:e-drv-asrlayering-adrengineer | review |  | accepted | 2026-08-01T22:06:00Z |  | denisurusov |
| waypoint:wp-adr-engineer-layer | review |  | accepted | 2026-08-01T22:06:00Z |  | denisurusov |
| edge:e-dec-collab-fleet | review |  | proposed | 2026-09-10T21:37:07Z |  |  |
| edge:e-dec-collab-multiauthor | review |  | proposed | 2026-09-10T21:37:07Z |  |  |
| edge:e-dec-obs-analytics | review |  | proposed | 2026-09-10T21:37:07Z |  |  |
| edge:e-dec-obs-monitoring | review |  | proposed | 2026-09-10T21:37:07Z |  |  |
| edge:e-dec-port-enterprise | review |  | proposed | 2026-09-10T21:37:07Z |  |  |
| edge:e-men-enterprise-caprov | review |  | proposed | 2026-09-10T21:37:07Z |  |  |
| edge:e-men-enterprise-contract | review |  | proposed | 2026-09-10T21:37:07Z |  |  |
| edge:e-men-fleet-sep | review |  | proposed | 2026-09-10T21:37:07Z |  |  |
| edge:e-men-multiauthor-sep | review |  | proposed | 2026-09-10T21:37:07Z |  |  |
| edge:e-not-enterprise-neutral | review |  | proposed | 2026-09-10T21:37:07Z |  |  |
| edge:e-not-enterprise-reupload | review |  | proposed | 2026-09-10T21:37:07Z |  |  |
| node:goal-collaboration | review |  | proposed | 2026-09-10T21:37:07Z |  |  |
| node:goal-collaboration | status |  | active | 2026-09-10T21:37:07Z |  |  |
| node:goal-observability | review |  | proposed | 2026-09-10T21:37:07Z |  |  |
| node:goal-observability | status |  | active | 2026-09-10T21:37:07Z |  |  |
| node:task-agent-fleet | review |  | proposed | 2026-09-10T21:37:07Z |  |  |
| node:task-agent-fleet | status |  | open | 2026-09-10T21:37:07Z |  |  |
| node:task-enterprise-persistence | review |  | proposed | 2026-09-10T21:37:07Z |  |  |
| node:task-enterprise-persistence | status |  | open | 2026-09-10T21:37:07Z |  |  |
| node:task-graph-analytics | review |  | proposed | 2026-09-10T21:37:07Z |  |  |
| node:task-graph-analytics | status |  | open | 2026-09-10T21:37:07Z |  |  |
| node:task-multi-author-review | review |  | proposed | 2026-09-10T21:37:07Z |  |  |
| node:task-multi-author-review | status |  | open | 2026-09-10T21:37:07Z |  |  |
| node:task-realtime-monitoring | review |  | proposed | 2026-09-10T21:37:07Z |  |  |
| node:task-realtime-monitoring | status |  | open | 2026-09-10T21:37:07Z |  |  |
| edge:e-dec-account-gate | review |  | proposed | 2026-09-10T21:37:25Z |  |  |
| edge:e-dec-account-report | review |  | proposed | 2026-09-10T21:37:25Z |  |  |
| edge:e-dec-account-signed | review |  | proposed | 2026-09-10T21:37:25Z |  |  |
| edge:e-men-report-caprov | review |  | proposed | 2026-09-10T21:37:25Z |  |  |
| edge:e-men-signed-sep | review |  | proposed | 2026-09-10T21:37:25Z |  |  |
| node:goal-accountability | review |  | proposed | 2026-09-10T21:37:25Z |  |  |
| node:goal-accountability | status |  | active | 2026-09-10T21:37:25Z |  |  |
| node:task-accountability-report | review |  | proposed | 2026-09-10T21:37:25Z |  |  |
| node:task-accountability-report | status |  | open | 2026-09-10T21:37:25Z |  |  |
| node:task-persona-change-gate | review |  | proposed | 2026-09-10T21:37:25Z |  |  |
| node:task-persona-change-gate | status |  | open | 2026-09-10T21:37:25Z |  |  |
| node:task-signed-accepts | review |  | proposed | 2026-09-10T21:37:25Z |  |  |
| node:task-signed-accepts | status |  | open | 2026-09-10T21:37:25Z |  |  |
| edge:e-not-provenance-checkerbytes | review |  | accepted | 2026-09-10T21:37:42Z |  | denisurusov |
| noteworthy:nw-checker-hashes-raw-disk-bytes | review |  | accepted | 2026-09-10T21:37:42Z |  | denisurusov |
| node:task-persona-change-gate | review | proposed | accepted | 2026-09-10T21:44:34Z |  | denisurusov |
| edge:e-dec-obs-roadmap-gen | review |  | proposed | 2026-09-10T23:07:16Z |  |  |
| edge:e-dec-obs-roadmap-poster | review |  | proposed | 2026-09-10T23:07:16Z |  |  |
| edge:e-dec-obs-roadmap-wf | review |  | proposed | 2026-09-10T23:07:16Z |  |  |
| edge:e-not-collab-issueintake | review |  | proposed | 2026-09-10T23:07:16Z |  |  |
| edge:e-not-poster-derive | review |  | proposed | 2026-09-10T23:07:16Z |  |  |
| edge:e-not-roadmap-gate-authority | review |  | proposed | 2026-09-10T23:07:16Z |  |  |
| edge:e-not-roadmap-wf-authority | review |  | proposed | 2026-09-10T23:07:16Z |  |  |
| node:task-roadmap-generation-workflow | review |  | proposed | 2026-09-10T23:07:16Z |  |  |
| node:task-roadmap-generation-workflow | status |  | open | 2026-09-10T23:07:16Z |  |  |
| node:task-roadmap-generator | review |  | proposed | 2026-09-10T23:07:16Z |  |  |
| node:task-roadmap-generator | status |  | open | 2026-09-10T23:07:16Z |  |  |
| node:task-roadmap-poster-generated | review |  | proposed | 2026-09-10T23:07:16Z |  |  |
| node:task-roadmap-poster-generated | status |  | open | 2026-09-10T23:07:16Z |  |  |
| noteworthy:nw-inbound-issue-needs-consensus-intake | review |  | proposed | 2026-09-10T23:07:16Z |  |  |
| noteworthy:nw-roadmap-generation-coupled-to-authority | review |  | proposed | 2026-09-10T23:07:16Z |  |  |
| edge:e-not-poster-derive | review | proposed | accepted | 2026-09-10T23:10:34Z |  | denisurusov |
| edge:e-not-roadmap-gate-authority | review | proposed | accepted | 2026-09-10T23:10:34Z |  | denisurusov |
| edge:e-not-roadmap-wf-authority | review | proposed | accepted | 2026-09-10T23:10:34Z |  | denisurusov |
| node:task-roadmap-generation-workflow | review | proposed | accepted | 2026-09-10T23:10:34Z |  | denisurusov |
| node:task-roadmap-generator | review | proposed | accepted | 2026-09-10T23:10:34Z |  | denisurusov |
| node:task-roadmap-poster-generated | review | proposed | accepted | 2026-09-10T23:10:34Z |  | denisurusov |
| noteworthy:nw-inbound-issue-needs-consensus-intake | review | proposed | accepted | 2026-09-10T23:10:34Z |  | denisurusov |
| noteworthy:nw-roadmap-generation-coupled-to-authority | review | proposed | accepted | 2026-09-10T23:10:34Z |  | denisurusov |
| node:task-roadmap-generator | status | open | resolved | 2026-09-10T23:16:04Z |  |  |
| node:goal-portability | review | accepted | proposed | 2026-09-11T02:07:43Z |  |  |
| edge:e-dec-account-authority | review |  | proposed | 2026-09-11T15:43:25Z |  |  |
| edge:e-not-authority-roadmapauth | review |  | proposed | 2026-09-11T15:43:25Z |  |  |
| edge:e-not-authority-single | review |  | proposed | 2026-09-11T15:43:25Z |  |  |
| node:task-authority-mechanism | review |  | accepted | 2026-09-11T15:43:25Z |  | denisurusov |
| node:task-authority-mechanism | status |  | open | 2026-09-11T15:43:25Z |  |  |
| noteworthy:nw-instance-single-individual-authority | review |  | accepted | 2026-09-11T15:43:25Z |  | denisurusov |
| artifact:artifact-roadmap-poster-generator | review |  | proposed | 2026-09-11T17:28:05Z |  |  |
| artifact:artifact-state-poster-generator | review |  | proposed | 2026-09-11T17:28:05Z |  |  |
| edge:e-prod-poster-roadmapgen | review |  | proposed | 2026-09-11T17:28:05Z |  |  |
| edge:e-prod-poster-stategen | review |  | proposed | 2026-09-11T17:28:05Z |  |  |
| node:goal-observability | review | proposed | accepted | 2026-09-11T17:28:05Z |  | denisurusov |
| node:goal-portability | review | proposed | accepted | 2026-09-11T17:28:05Z |  | denisurusov |
| node:task-roadmap-poster-generated | status | open | resolved | 2026-09-11T17:28:05Z |  |  |
| edge:e-not-adoption-carrier | review |  | proposed | 2026-09-11T19:13:03Z |  |  |
| edge:e-not-central-carrier | review |  | proposed | 2026-09-11T19:13:03Z |  |  |
| edge:e-not-ingestion-carrier | review |  | proposed | 2026-09-11T19:13:03Z |  |  |
| edge:e-not-portability-carrier | review |  | proposed | 2026-09-11T19:13:03Z |  |  |
| noteworthy:nw-convention-carrier | review |  | proposed | 2026-09-11T19:13:03Z |  |  |
| artifact:artifact-visual-explorer | review |  | accepted | 2026-09-12T02:44:39Z |  | denisurusov |
| edge:e-dec-usability-filters | review |  | accepted | 2026-09-12T02:44:39Z |  | denisurusov |
| edge:e-dec-usability-nav | review |  | accepted | 2026-09-12T02:44:39Z |  | denisurusov |
| edge:e-dec-usability-workthrough | review |  | accepted | 2026-09-12T02:44:39Z |  | denisurusov |
| edge:e-prod-filters-explorer | review |  | accepted | 2026-09-12T02:44:39Z |  | denisurusov |
| edge:e-prod-nav-explorer | review |  | accepted | 2026-09-12T02:44:39Z |  | denisurusov |
| node:goal-usability | review |  | accepted | 2026-09-12T02:44:39Z |  | denisurusov |
| node:goal-usability | status |  | active | 2026-09-12T02:44:39Z |  |  |
| node:task-goal-task-navigation | review |  | accepted | 2026-09-12T02:44:39Z |  | denisurusov |
| node:task-goal-task-navigation | status |  | open | 2026-09-12T02:44:39Z |  |  |
| node:task-task-workthrough-ui | review |  | accepted | 2026-09-12T02:44:39Z |  | denisurusov |
| node:task-task-workthrough-ui | status |  | open | 2026-09-12T02:44:39Z |  |  |
| node:task-visual-status-filters | review |  | accepted | 2026-09-12T02:44:39Z |  | denisurusov |
| node:task-visual-status-filters | status |  | open | 2026-09-12T02:44:39Z |  |  |
| edge:e-link-analytics-validation | review |  | proposed | 2026-09-12T13:43:30Z |  |  |
| edge:e-link-authority-gate | review |  | proposed | 2026-09-12T13:43:30Z |  |  |
| edge:e-link-authority-signed | review |  | proposed | 2026-09-12T13:43:30Z |  |  |
| edge:e-link-enterprise-central | review |  | proposed | 2026-09-12T13:43:30Z |  |  |
| edge:e-link-enterprise-provenance | review |  | proposed | 2026-09-12T13:43:30Z |  |  |
| edge:e-link-fleet-review | review |  | proposed | 2026-09-12T13:43:30Z |  |  |
| edge:e-link-monitoring-enterprise | review |  | proposed | 2026-09-12T13:43:30Z |  |  |
| edge:e-link-monitoring-notifications | review |  | proposed | 2026-09-12T13:43:30Z |  |  |
| edge:e-link-multiauthor-fleet | review |  | proposed | 2026-09-12T13:43:30Z |  |  |
| edge:e-link-multiauthor-review | review |  | proposed | 2026-09-12T13:43:30Z |  |  |
| edge:e-link-report-fleet | review |  | proposed | 2026-09-12T13:43:30Z |  |  |
| edge:e-link-report-observ | review |  | proposed | 2026-09-12T13:43:30Z |  |  |
| edge:e-link-signed-multiauthor | review |  | proposed | 2026-09-12T13:43:30Z |  |  |
| edge:e-mark-links-serial | review |  | proposed | 2026-09-12T13:43:30Z |  |  |
| waypoint:wp-links-edge-kind | review |  | proposed | 2026-09-12T13:43:30Z |  |  |
| node:task-license | status | open | resolved | 2026-09-13T03:51:14Z |  |  |
| concept:concept-companion-surface | review |  | proposed | 2026-09-14T14:45:04Z |  |  |
| node:task-atom-versioning-cas | review |  | proposed | 2026-09-14T14:45:04Z |  |  |
| node:task-atom-versioning-cas | status |  | open | 2026-09-14T14:45:04Z |  |  |
| node:task-konspekt-ui-app | review |  | proposed | 2026-09-14T14:45:04Z |  |  |
| node:task-konspekt-ui-app | status |  | open | 2026-09-14T14:45:04Z |  |  |
| node:task-mcp-app-surface | review |  | proposed | 2026-09-14T14:45:04Z |  |  |
| node:task-mcp-app-surface | status |  | open | 2026-09-14T14:45:04Z |  |  |
| noteworthy:nw-backend-is-mcp-client-on-web | review |  | proposed | 2026-09-14T14:45:04Z |  |  |
| noteworthy:nw-claude-mobile-not-a-target | review |  | proposed | 2026-09-14T14:45:04Z |  |  |
| noteworthy:nw-cursor-is-opaque-store-token | review |  | proposed | 2026-09-14T14:45:04Z |  |  |
| noteworthy:nw-db-backend-needs-append-only-record | review |  | proposed | 2026-09-14T14:45:04Z |  |  |
| noteworthy:nw-edge-table-contends-under-cas | review |  | proposed | 2026-09-14T14:45:04Z |  |  |
| noteworthy:nw-mongo-enterprise-postgres-oss | review |  | proposed | 2026-09-14T14:45:04Z |  |  |
| noteworthy:nw-multifile-push-clobbers-silently | review |  | proposed | 2026-09-14T14:45:04Z |  |  |
| noteworthy:nw-one-view-two-transports | review |  | proposed | 2026-09-14T14:45:04Z |  |  |
| noteworthy:nw-server-cannot-wake-a-session | review |  | proposed | 2026-09-14T14:45:04Z |  |  |
| noteworthy:nw-versioning-not-write-scope | review |  | proposed | 2026-09-14T14:45:04Z |  |  |
| edge:e-dec-collab-cas | review |  | proposed | 2026-09-14T14:48:07Z |  |  |
| edge:e-dec-usability-mcpapp | review |  | proposed | 2026-09-14T14:48:07Z |  |  |
| edge:e-dec-usability-uiapp | review |  | proposed | 2026-09-14T14:48:07Z |  |  |
| edge:e-link-cas-enterprise | review |  | proposed | 2026-09-14T14:48:07Z |  |  |
| edge:e-link-cas-multiauthor | review |  | proposed | 2026-09-14T14:48:07Z |  |  |
| edge:e-link-cas-reconciliation | review |  | proposed | 2026-09-14T14:48:07Z |  |  |
| edge:e-link-mcpapp-central | review |  | proposed | 2026-09-14T14:48:07Z |  |  |
| edge:e-link-uiapp-filters | review |  | proposed | 2026-09-14T14:48:07Z |  |  |
| edge:e-link-uiapp-mcpapp | review |  | proposed | 2026-09-14T14:48:07Z |  |  |
| edge:e-link-uiapp-nav | review |  | proposed | 2026-09-14T14:48:07Z |  |  |
| edge:e-link-uiapp-workthrough | review |  | proposed | 2026-09-14T14:48:07Z |  |  |
| edge:e-men-cas-sep | review |  | proposed | 2026-09-14T14:48:07Z |  |  |
| edge:e-men-mcpapp-companion | review |  | proposed | 2026-09-14T14:48:07Z |  |  |
| edge:e-men-mcpapp-contract | review |  | proposed | 2026-09-14T14:48:07Z |  |  |
| edge:e-men-uiapp-companion | review |  | proposed | 2026-09-14T14:48:07Z |  |  |
| edge:e-men-uiapp-sep | review |  | proposed | 2026-09-14T14:48:07Z |  |  |
| edge:e-not-cas-cursor | review |  | proposed | 2026-09-14T14:48:07Z |  |  |
| edge:e-not-cas-edgecontention | review |  | proposed | 2026-09-14T14:48:07Z |  |  |
| edge:e-not-cas-multifilepush | review |  | proposed | 2026-09-14T14:48:07Z |  |  |
| edge:e-not-cas-versioning | review |  | proposed | 2026-09-14T14:48:07Z |  |  |
| edge:e-not-enterprise-appendonly | review |  | proposed | 2026-09-14T14:48:07Z |  |  |
| edge:e-not-enterprise-backends | review |  | proposed | 2026-09-14T14:48:07Z |  |  |
| edge:e-not-mcpapp-backendclient | review |  | proposed | 2026-09-14T14:48:07Z |  |  |
| edge:e-not-mcpapp-nowake | review |  | proposed | 2026-09-14T14:48:07Z |  |  |
| edge:e-not-mcpapp-oneview | review |  | proposed | 2026-09-14T14:48:07Z |  |  |
| edge:e-not-provenance-appendonly | review |  | proposed | 2026-09-14T14:48:07Z |  |  |
| edge:e-not-trigger-nowake | review |  | proposed | 2026-09-14T14:48:07Z |  |  |
| edge:e-not-uiapp-mobile | review |  | proposed | 2026-09-14T14:48:07Z |  |  |
| edge:e-not-uiapp-oneview | review |  | proposed | 2026-09-14T14:48:07Z |  |  |
| edge:e-rel-companion-memorylayer | review |  | proposed | 2026-09-14T14:48:07Z |  |  |
| edge:e-not-mcpapp-cardv1 | review |  | proposed | 2026-09-14T21:28:31Z |  |  |
| noteworthy:nw-card-v1-is-last-ten-changed | review |  | proposed | 2026-09-14T21:28:31Z |  |  |
| edge:e-dec-usability-atomvocab | review |  | proposed | 2026-09-14T22:39:58Z |  |  |
| edge:e-link-atomvocab-reconcile | review |  | proposed | 2026-09-14T22:39:58Z |  |  |
| edge:e-link-atomvocab-serial | review |  | proposed | 2026-09-14T22:39:58Z |  |  |
| node:task-atom-vocabulary | review |  | proposed | 2026-09-14T22:39:58Z |  |  |
| node:task-atom-vocabulary | status |  | open | 2026-09-14T22:39:58Z |  |  |
| noteworthy:nw-poll-is-the-floor-push-is-optional | review |  | proposed | 2026-09-15T01:05:31Z |  |  |
| edge:e-not-cas-pollfloor | review |  | proposed | 2026-09-15T01:07:16Z |  |  |
| edge:e-not-enterprise-pollfloor | review |  | proposed | 2026-09-15T01:07:16Z |  |  |
| edge:e-not-trigger-pollfloor | review |  | proposed | 2026-09-15T01:07:16Z |  |  |
| edge:e-not-uiapp-pollfloor | review |  | proposed | 2026-09-15T01:07:16Z |  |  |
| artifact:artifact-ui-design | review |  | proposed | 2026-09-15T01:13:58Z |  |  |
| edge:e-prod-cas-uidesign | review |  | proposed | 2026-09-15T01:15:43Z |  |  |
| edge:e-prod-enterprise-uidesign | review |  | proposed | 2026-09-15T01:15:43Z |  |  |
| edge:e-prod-mcpapp-uidesign | review |  | proposed | 2026-09-15T01:15:43Z |  |  |
| edge:e-prod-uiapp-uidesign | review |  | proposed | 2026-09-15T01:15:43Z |  |  |
| artifact:artifact-implementation-zero-design | review |  | accepted | 2026-09-19T13:36:12Z |  | denisurusov |
| edge:e-dec-uiapp-implzero | review |  | proposed | 2026-09-19T13:36:12Z |  |  |
| edge:e-dec-uiapp-intellij | review |  | proposed | 2026-09-19T13:36:12Z |  |  |
| edge:e-link-implzero-intellij | review |  | accepted | 2026-09-19T13:36:12Z |  | denisurusov |
| edge:e-link-intellij-mcpapp | review |  | proposed | 2026-09-19T13:36:12Z |  |  |
| edge:e-not-implzero-electron | review |  | accepted | 2026-09-19T13:36:12Z |  | denisurusov |
| edge:e-not-implzero-impldir | review |  | accepted | 2026-09-19T13:36:12Z |  | denisurusov |
| edge:e-not-implzero-layering | review |  | accepted | 2026-09-19T13:36:12Z |  | denisurusov |
| edge:e-not-implzero-oneview | review |  | proposed | 2026-09-19T13:36:12Z |  |  |
| edge:e-not-implzero-pollfloor | review |  | proposed | 2026-09-19T13:36:12Z |  |  |
| edge:e-not-intellij-layering | review |  | accepted | 2026-09-19T13:36:12Z |  | denisurusov |
| edge:e-not-intellij-oneview | review |  | proposed | 2026-09-19T13:36:12Z |  |  |
| edge:e-not-repostructure-impldir | review |  | accepted | 2026-09-19T13:36:12Z |  | denisurusov |
| edge:e-not-uiapp-layering | review |  | proposed | 2026-09-19T13:36:12Z |  |  |
| edge:e-prod-implzero-design | review |  | accepted | 2026-09-19T13:36:12Z |  | denisurusov |
| node:task-implementation-zero | review |  | accepted | 2026-09-19T13:36:12Z |  | denisurusov |
| node:task-implementation-zero | status |  | open | 2026-09-19T13:36:12Z |  |  |
| node:task-intellij-plugin | review |  | accepted | 2026-09-19T13:36:12Z |  | denisurusov |
| node:task-intellij-plugin | status |  | open | 2026-09-19T13:36:12Z |  |  |
| noteworthy:nw-electron-shell | review |  | accepted | 2026-09-19T13:36:12Z |  | denisurusov |
| noteworthy:nw-implementation-layering | review |  | accepted | 2026-09-19T13:36:12Z |  | denisurusov |
| noteworthy:nw-implementations-directory | review |  | accepted | 2026-09-19T13:36:12Z |  | denisurusov |
| artifact:artifact-implementation-zero-app | review |  | accepted | 2026-09-19T14:48:00Z |  | denisurusov |
| edge:e-prod-analytics-app | review |  | proposed | 2026-09-19T14:48:00Z |  |  |
| edge:e-prod-implzero-app | review |  | accepted | 2026-09-19T14:48:00Z |  | denisurusov |
| edge:e-prod-nav-app | review |  | accepted | 2026-09-19T14:48:00Z |  | denisurusov |
| node:task-implementation-zero | status | open | active | 2026-09-19T14:48:00Z |  |  |
| concept:concept-view-no-fork | review |  | accepted | 2026-09-20T14:19:26Z |  | denisurusov |
| edge:e-drv-viewnofork-plugininprocess | review |  | accepted | 2026-09-20T14:19:26Z |  | denisurusov |
| edge:e-link-intellij-second | review |  | proposed | 2026-09-20T14:19:26Z |  |  |
| edge:e-mark-adrplugininprocess-intellij | review |  | accepted | 2026-09-20T14:19:26Z |  | denisurusov |
| edge:e-not-oploop-personabrief | review |  | proposed | 2026-09-20T14:19:26Z |  |  |
| noteworthy:nw-persona-brief-not-surfaced | review |  | proposed | 2026-09-20T14:19:26Z |  |  |
| waypoint:wp-adr-plugin-inprocess | review |  | accepted | 2026-09-20T14:19:26Z |  | denisurusov |
| concept:concept-record-all-executed | review |  | accepted | 2026-09-20T15:13:54Z |  | denisurusov |
| edge:e-dec-account-exectask | review |  | proposed | 2026-09-20T15:13:54Z |  |  |
| edge:e-drv-recordexec-adrlog | review |  | accepted | 2026-09-20T15:13:54Z |  | denisurusov |
| edge:e-mark-adrlog-exectask | review |  | accepted | 2026-09-20T15:13:54Z |  | denisurusov |
| node:task-executed-provenance-serialization | review |  | accepted | 2026-09-20T15:13:54Z |  | denisurusov |
| node:task-executed-provenance-serialization | status |  | resolved | 2026-09-20T15:13:54Z |  |  |
| waypoint:wp-adr-executed-log | review |  | accepted | 2026-09-20T15:13:54Z |  | denisurusov |
| concept:concept-surface-follows-data | review |  | proposed | 2026-09-20T16:28:18Z |  |  |
| edge:e-dec-intellij-popmode | review |  | proposed | 2026-09-20T16:28:18Z |  |  |
| edge:e-dec-usability-asradrui | review |  | proposed | 2026-09-20T16:28:18Z |  |  |
| edge:e-dec-usability-relcommands | review |  | proposed | 2026-09-20T16:28:18Z |  |  |
| edge:e-link-relcommands-execlog | review |  | proposed | 2026-09-20T16:28:18Z |  |  |
| edge:e-men-asradrui-nofork | review |  | proposed | 2026-09-20T16:28:18Z |  |  |
| edge:e-men-asradrui-surfacedata | review |  | proposed | 2026-09-20T16:28:18Z |  |  |
| edge:e-men-popmode-nofork | review |  | proposed | 2026-09-20T16:28:18Z |  |  |
| edge:e-men-relcommands-nofork | review |  | proposed | 2026-09-20T16:28:18Z |  |  |
| edge:e-men-relcommands-surfacedata | review |  | proposed | 2026-09-20T16:28:18Z |  |  |
| node:task-asr-adr-ui | review |  | proposed | 2026-09-20T16:28:18Z |  |  |
| node:task-asr-adr-ui | status |  | open | 2026-09-20T16:28:18Z |  |  |
| node:task-plugin-pop-mode | review |  | proposed | 2026-09-20T16:28:18Z |  |  |
| node:task-plugin-pop-mode | status |  | open | 2026-09-20T16:28:18Z |  |  |
| node:task-related-commands-view | review |  | proposed | 2026-09-20T16:28:18Z |  |  |
| node:task-related-commands-view | status |  | open | 2026-09-20T16:28:18Z |  |  |
| edge:e-dec-account-codechanges | review |  | proposed | 2026-09-20T17:31:21Z |  |  |
| edge:e-link-codechanges-execlog | review |  | proposed | 2026-09-20T17:31:21Z |  |  |
| edge:e-link-codechanges-popmode | review |  | proposed | 2026-09-20T17:31:21Z |  |  |
| edge:e-men-codechanges-caprov | review |  | proposed | 2026-09-20T17:31:21Z |  |  |
| node:task-record-code-changes | review |  | proposed | 2026-09-20T17:31:21Z |  |  |
| node:task-record-code-changes | status |  | open | 2026-09-20T17:31:21Z |  |  |
| concept:concept-surface-follows-data | review | proposed | accepted | 2026-09-20T18:25:49Z |  | denisurusov |
| edge:e-dec-intellij-popmode | review | proposed | accepted | 2026-09-20T18:25:49Z |  | denisurusov |
| edge:e-dec-usability-asradrui | review | proposed | accepted | 2026-09-20T18:25:49Z |  | denisurusov |
| edge:e-dec-usability-relcommands | review | proposed | accepted | 2026-09-20T18:25:49Z |  | denisurusov |
| edge:e-link-relcommands-execlog | review | proposed | accepted | 2026-09-20T18:25:49Z |  | denisurusov |
| edge:e-men-asradrui-nofork | review | proposed | accepted | 2026-09-20T18:25:49Z |  | denisurusov |
| edge:e-men-asradrui-surfacedata | review | proposed | accepted | 2026-09-20T18:25:49Z |  | denisurusov |
| edge:e-men-popmode-nofork | review | proposed | accepted | 2026-09-20T18:25:49Z |  | denisurusov |
| edge:e-men-relcommands-nofork | review | proposed | accepted | 2026-09-20T18:25:49Z |  | denisurusov |
| edge:e-men-relcommands-surfacedata | review | proposed | accepted | 2026-09-20T18:25:49Z |  | denisurusov |
| node:task-asr-adr-ui | review | proposed | accepted | 2026-09-20T18:25:49Z |  | denisurusov |
| node:task-asr-adr-ui | status | open | resolved | 2026-09-20T18:25:49Z |  |  |
| node:task-plugin-pop-mode | review | proposed | accepted | 2026-09-20T18:25:49Z |  | denisurusov |
| node:task-plugin-pop-mode | status | open | resolved | 2026-09-20T18:25:49Z |  |  |
| node:task-related-commands-view | review | proposed | accepted | 2026-09-20T18:25:49Z |  | denisurusov |
| node:task-related-commands-view | status | open | resolved | 2026-09-20T18:25:49Z |  |  |
| edge:e-drv-recordexec-adrchanged | review |  | proposed | 2026-09-20T18:53:57Z |  |  |
| edge:e-mark-adrchanged-changetask | review |  | proposed | 2026-09-20T18:53:57Z |  |  |
| edge:e-notes-changetask-opaquerev | review |  | proposed | 2026-09-20T18:53:57Z |  |  |
| noteworthy:nw-commit-is-opaque-revision | review |  | proposed | 2026-09-20T18:53:57Z |  |  |
| waypoint:wp-adr-changed-log | review |  | proposed | 2026-09-20T18:53:57Z |  |  |
| node:task-record-code-changes | status | open | active | 2026-09-20T18:53:57Z |  |  |
| edge:e-drv-recordexec-adrchanged | review | proposed | accepted | 2026-09-20T18:59:52Z |  | denisurusov |
| edge:e-link-codechanges-execlog | review | proposed | accepted | 2026-09-20T18:59:52Z |  | denisurusov |
| edge:e-link-codechanges-popmode | review | proposed | accepted | 2026-09-20T18:59:52Z |  | denisurusov |
| edge:e-mark-adrchanged-changetask | review | proposed | accepted | 2026-09-20T18:59:52Z |  | denisurusov |
| edge:e-men-codechanges-caprov | review | proposed | accepted | 2026-09-20T18:59:52Z |  | denisurusov |
| edge:e-notes-changetask-opaquerev | review | proposed | accepted | 2026-09-20T18:59:52Z |  | denisurusov |
| node:task-record-code-changes | review | proposed | accepted | 2026-09-20T18:59:52Z |  | denisurusov |
| node:task-record-code-changes | status | active | resolved | 2026-09-20T18:59:52Z |  |  |
| noteworthy:nw-commit-is-opaque-revision | review | proposed | accepted | 2026-09-20T18:59:52Z |  | denisurusov |
| waypoint:wp-adr-changed-log | review | proposed | accepted | 2026-09-20T18:59:52Z |  | denisurusov |
| concept:concept-ui-human-disposition | review |  | proposed | 2026-09-20T20:24:59Z |  |  |
| edge:e-dec-usability-uiactions | review |  | proposed | 2026-09-20T20:24:59Z |  |  |
| edge:e-drv-humandisp-uiaccept | review |  | proposed | 2026-09-20T20:24:59Z |  |  |
| edge:e-mark-uiaccept-uitask | review |  | proposed | 2026-09-20T20:24:59Z |  |  |
| edge:e-men-uiactions-nofork | review |  | proposed | 2026-09-20T20:24:59Z |  |  |
| edge:e-men-uiactions-sep | review |  | proposed | 2026-09-20T20:24:59Z |  |  |
| edge:e-rel-humandisp-sep | review |  | proposed | 2026-09-20T20:24:59Z |  |  |
| node:task-ui-simple-actions | review |  | proposed | 2026-09-20T20:24:59Z |  |  |
| node:task-ui-simple-actions | status |  | active | 2026-09-20T20:24:59Z |  |  |
| waypoint:wp-adr-ui-accept-action | review |  | proposed | 2026-09-20T20:24:59Z |  |  |
| edge:e-notes-uiactions-jcef | review |  | proposed | 2026-09-20T20:34:47Z |  |  |
| noteworthy:nw-jcef-no-js-dialogs | review |  | proposed | 2026-09-20T20:34:47Z |  |  |
| concept:concept-ui-human-disposition | review | proposed | accepted | 2026-09-20T20:52:36Z |  | denisurusov |
| edge:e-dec-usability-uiactions | review | proposed | accepted | 2026-09-20T20:52:36Z |  | denisurusov |
| edge:e-drv-humandisp-uiaccept | review | proposed | accepted | 2026-09-20T20:52:36Z |  | denisurusov |
| edge:e-mark-uiaccept-uitask | review | proposed | accepted | 2026-09-20T20:52:36Z |  | denisurusov |
| edge:e-men-uiactions-nofork | review | proposed | accepted | 2026-09-20T20:52:36Z |  | denisurusov |
| edge:e-men-uiactions-sep | review | proposed | accepted | 2026-09-20T20:52:36Z |  | denisurusov |
| edge:e-notes-uiactions-jcef | review | proposed | accepted | 2026-09-20T20:52:36Z |  | denisurusov |
| edge:e-rel-humandisp-sep | review | proposed | accepted | 2026-09-20T20:52:36Z |  | denisurusov |
| node:task-ui-simple-actions | review | proposed | accepted | 2026-09-20T20:52:36Z |  | denisurusov |
| node:task-ui-simple-actions | status | active | resolved | 2026-09-20T20:52:36Z |  |  |
| noteworthy:nw-jcef-no-js-dialogs | review | proposed | accepted | 2026-09-20T20:52:36Z |  | denisurusov |
| waypoint:wp-adr-ui-accept-action | review | proposed | accepted | 2026-09-20T20:52:36Z |  | denisurusov |
| edge:e-dec-account-authority | review | proposed | accepted | 2026-09-20T22:50:43Z |  | denisurusov |
| edge:e-dec-account-codechanges | review | proposed | accepted | 2026-09-20T22:50:43Z |  | denisurusov |
| edge:e-dec-account-exectask | review | proposed | accepted | 2026-09-20T22:50:43Z |  | denisurusov |
| edge:e-dec-account-gate | review | proposed | accepted | 2026-09-20T22:50:43Z |  | denisurusov |
| node:goal-accountability | review | proposed | accepted | 2026-09-20T22:50:43Z |  | denisurusov |
| concept:concept-versioned-write-seam | review |  | proposed | 2026-09-20T23:02:02Z |  |  |
| edge:e-drv-vwseam-casadr | review |  | proposed | 2026-09-20T23:02:02Z |  |  |
| edge:e-mark-casadr-castask | review |  | proposed | 2026-09-20T23:02:02Z |  |  |
| edge:e-men-cas-vwseam | review |  | proposed | 2026-09-20T23:02:02Z |  |  |
| waypoint:wp-adr-cas-write-contract | review |  | proposed | 2026-09-20T23:02:02Z |  |  |
| edge:e-not-account-acceptorunit | review |  | accepted | 2026-09-21T01:12:23Z |  | denisurusov |
| edge:e-not-authority-acceptorunit | review |  | accepted | 2026-09-21T01:12:23Z |  | denisurusov |
| edge:e-not-authority-enforcenotgated | review |  | accepted | 2026-09-21T01:12:23Z |  | denisurusov |
| edge:e-not-authority-humandefault | review |  | accepted | 2026-09-21T01:12:23Z |  | denisurusov |
| edge:e-not-authority-openpredicate | review |  | accepted | 2026-09-21T01:12:23Z |  | denisurusov |
| edge:e-not-authority-uniqueacceptor | review |  | accepted | 2026-09-21T01:12:23Z |  | denisurusov |
| edge:e-not-fleet-firstlevel | review |  | proposed | 2026-09-21T01:12:23Z |  |  |
| edge:e-not-fleet-uniqueacceptor | review |  | proposed | 2026-09-21T01:12:23Z |  |  |
| edge:e-not-signed-acceptorunit | review |  | proposed | 2026-09-21T01:12:23Z |  |  |
| edge:e-not-signed-enforce | review |  | proposed | 2026-09-21T01:12:23Z |  |  |
| noteworthy:nw-accept-authority-enforced-not-gated | review |  | accepted | 2026-09-21T01:12:23Z |  | denisurusov |
| noteworthy:nw-accept-scope-open-predicate | review |  | accepted | 2026-09-21T01:12:23Z |  | denisurusov |
| noteworthy:nw-acceptor-is-persona-capability | review |  | accepted | 2026-09-21T01:12:23Z |  | denisurusov |
| noteworthy:nw-first-fleet-level-triage-and-scoped-propose | review |  | accepted | 2026-09-21T01:12:23Z |  | denisurusov |
| noteworthy:nw-human-only-accept-default | review |  | accepted | 2026-09-21T01:12:23Z |  | denisurusov |
| noteworthy:nw-unique-acceptor-per-atom | review |  | accepted | 2026-09-21T01:12:23Z |  | denisurusov |
| edge:e-dec-usability-plugindist | review |  | proposed | 2026-09-23T11:38:32Z |  |  |
| edge:e-link-plugindist-intellij | review |  | proposed | 2026-09-23T11:38:32Z |  |  |
| node:task-intellij-plugin-distribution | review |  | proposed | 2026-09-23T11:38:32Z |  |  |
| node:task-intellij-plugin-distribution | status |  | open | 2026-09-23T11:38:32Z |  |  |
| edge:e-not-intellij-ziprelease | review |  | proposed | 2026-09-23T23:13:59Z |  |  |
| edge:e-not-plugindist-ziprelease | review |  | proposed | 2026-09-23T23:13:59Z |  |  |
| noteworthy:nw-plugin-zip-prebuilt-release | review |  | proposed | 2026-09-23T23:13:59Z |  |  |
| edge:e-not-adoption-releaseonly | review |  | proposed | 2026-09-23T23:44:50Z |  |  |
| edge:e-not-plugindist-releaseonly | review |  | proposed | 2026-09-23T23:44:50Z |  |  |
| noteworthy:nw-plugin-binary-release-only | review |  | proposed | 2026-09-23T23:44:50Z |  |  |
| concept:concept-compounding-advantage | review |  | proposed | 2026-09-26T18:47:34Z |  |  |
| concept:concept-provenance-completeness | review |  | proposed | 2026-09-26T18:47:34Z |  |  |
| node:task-binding-invariant-spec | review |  | proposed | 2026-09-26T18:47:34Z |  |  |
| node:task-binding-invariant-spec | status |  | active | 2026-09-26T18:47:34Z |  |  |
| node:task-binding-operating-behavior | review |  | proposed | 2026-09-26T18:47:34Z |  |  |
| node:task-binding-operating-behavior | status |  | active | 2026-09-26T18:47:34Z |  |  |
| node:task-conversation-binding | review |  | proposed | 2026-09-26T18:47:34Z |  |  |
| node:task-conversation-binding | status |  | active | 2026-09-26T18:47:34Z |  |  |
| noteworthy:nw-binding-active-switch | review |  | proposed | 2026-09-26T18:47:34Z |  |  |
| noteworthy:nw-binding-cold-start | review |  | proposed | 2026-09-26T18:47:34Z |  |  |
| noteworthy:nw-binding-configurable | review |  | proposed | 2026-09-26T18:47:34Z |  |  |
| noteworthy:nw-binding-extraction-enforced | review |  | proposed | 2026-09-26T18:47:34Z |  |  |
| noteworthy:nw-binding-retroactive | review |  | proposed | 2026-09-26T18:47:34Z |  |  |
| noteworthy:nw-crossover-over-parallel | review |  | proposed | 2026-09-26T18:47:34Z |  |  |
| noteworthy:nw-experiment-open-items | review |  | proposed | 2026-09-26T18:47:34Z |  |  |
| noteworthy:nw-experiment-open-items | status |  | unvalidated | 2026-09-26T18:47:34Z |  |  |
| noteworthy:nw-no-artifacts-captured | review |  | proposed | 2026-09-26T18:47:34Z |  |  |
| noteworthy:nw-pilot-before-matrix | review |  | proposed | 2026-09-26T18:47:34Z |  |  |
| waypoint:wp-conversation-binding | review |  | proposed | 2026-09-26T18:47:34Z |  |  |
| waypoint:wp-validation-experiment | review |  | proposed | 2026-09-26T18:47:34Z |  |  |
| edge:e-dec-account-binding | review |  | proposed | 2026-09-26T18:50:14Z |  |  |
| edge:e-dec-binding-behavior | review |  | proposed | 2026-09-26T18:50:14Z |  |  |
| edge:e-dec-binding-spec | review |  | proposed | 2026-09-26T18:50:14Z |  |  |
| edge:e-dec-oploop-binding | review |  | proposed | 2026-09-26T18:50:14Z |  |  |
| edge:e-link-binding-review | review |  | proposed | 2026-09-26T18:50:14Z |  |  |
| edge:e-mark-binding-task | review |  | proposed | 2026-09-26T18:50:14Z |  |  |
| edge:e-mark-validexp-valid | review |  | proposed | 2026-09-26T18:50:14Z |  |  |
| edge:e-men-binding-caprov | review |  | proposed | 2026-09-26T18:50:14Z |  |  |
| edge:e-men-binding-completeness | review |  | proposed | 2026-09-26T18:50:14Z |  |  |
| edge:e-men-bindingspec-completeness | review |  | proposed | 2026-09-26T18:50:14Z |  |  |
| edge:e-men-valid-compounding | review |  | proposed | 2026-09-26T18:50:14Z |  |  |
| edge:e-not-binding-coldstart | review |  | proposed | 2026-09-26T18:50:14Z |  |  |
| edge:e-not-binding-configurable | review |  | proposed | 2026-09-26T18:50:14Z |  |  |
| edge:e-not-binding-extraction | review |  | proposed | 2026-09-26T18:50:14Z |  |  |
| edge:e-not-binding-noartifacts | review |  | proposed | 2026-09-26T18:50:14Z |  |  |
| edge:e-not-binding-retroactive | review |  | proposed | 2026-09-26T18:50:14Z |  |  |
| edge:e-not-binding-switch | review |  | proposed | 2026-09-26T18:50:14Z |  |  |
| edge:e-not-valid-crossover | review |  | proposed | 2026-09-26T18:50:14Z |  |  |
| edge:e-not-valid-openitems | review |  | proposed | 2026-09-26T18:50:14Z |  |  |
| edge:e-not-valid-pilot | review |  | proposed | 2026-09-26T18:50:14Z |  |  |
| edge:e-prod-bindingspec-review | review |  | proposed | 2026-09-26T18:50:14Z |  |  |
| edge:e-prod-bindingspec-spec | review |  | proposed | 2026-09-26T18:50:14Z |  |  |
| edge:e-dec-usability-uiresolve | review |  | proposed | 2026-09-26T19:11:47Z |  |  |
| edge:e-drv-humandisp-uiresolve | review |  | proposed | 2026-09-26T19:11:47Z |  |  |
| edge:e-lnk-uiresolve-workthrough | review |  | proposed | 2026-09-26T19:11:47Z |  |  |
| edge:e-mark-uiresolve-uitask | review |  | proposed | 2026-09-26T19:11:47Z |  |  |
| edge:e-men-uiresolve-nofork | review |  | proposed | 2026-09-26T19:11:47Z |  |  |
| edge:e-men-uiresolve-sep | review |  | proposed | 2026-09-26T19:11:47Z |  |  |
| edge:e-not-uiresolve-verified | review |  | proposed | 2026-09-26T19:11:47Z |  |  |
| node:task-ui-resolve-action | review |  | proposed | 2026-09-26T19:11:47Z |  |  |
| node:task-ui-resolve-action | status |  | resolved | 2026-09-26T19:11:47Z |  |  |
| noteworthy:nw-ui-resolve-verified | review |  | proposed | 2026-09-26T19:11:47Z |  |  |
| waypoint:wp-adr-ui-resolve-action | review |  | proposed | 2026-09-26T19:11:47Z |  |  |
| edge:e-dec-usability-plugindist | review | proposed | accepted | 2026-09-26T19:11:47Z |  | denisurusov |
| edge:e-link-plugindist-intellij | review | proposed | accepted | 2026-09-26T19:11:47Z |  | denisurusov |
| node:task-intellij-plugin | status | open | resolved | 2026-09-26T19:11:47Z |  |  |
| node:task-intellij-plugin-distribution | review | proposed | accepted | 2026-09-26T19:11:47Z |  | denisurusov |
| node:task-intellij-plugin-distribution | status | open | resolved | 2026-09-26T19:11:47Z |  |  |
| edge:e-dec-usability-uiresolve | review | proposed | accepted | 2026-09-26T19:15:18Z |  | denisurusov |
| edge:e-drv-humandisp-uiresolve | review | proposed | accepted | 2026-09-26T19:15:18Z |  | denisurusov |
| edge:e-lnk-uiresolve-workthrough | review | proposed | accepted | 2026-09-26T19:15:18Z |  | denisurusov |
| edge:e-mark-uiresolve-uitask | review | proposed | accepted | 2026-09-26T19:15:18Z |  | denisurusov |
| edge:e-men-uiresolve-nofork | review | proposed | accepted | 2026-09-26T19:15:18Z |  | denisurusov |
| edge:e-men-uiresolve-sep | review | proposed | accepted | 2026-09-26T19:15:18Z |  | denisurusov |
| edge:e-not-uiresolve-verified | review | proposed | accepted | 2026-09-26T19:15:18Z |  | denisurusov |
| node:task-ui-resolve-action | review | proposed | accepted | 2026-09-26T19:15:18Z |  | denisurusov |
| noteworthy:nw-ui-resolve-verified | review | proposed | accepted | 2026-09-26T19:15:18Z |  | denisurusov |
| waypoint:wp-adr-ui-resolve-action | review | proposed | accepted | 2026-09-26T19:15:18Z |  | denisurusov |
| edge:e-dec-account-bindingaudit | review |  | proposed | 2026-09-26T23:24:48Z |  |  |
| edge:e-dec-usability-linkedin0926 | review |  | proposed | 2026-09-26T23:24:48Z |  |  |
| edge:e-dec-usability-presrefresh | review |  | proposed | 2026-09-26T23:24:48Z |  |  |
| edge:e-mark-plugindist-release011 | review |  | proposed | 2026-09-26T23:24:48Z |  |  |
| edge:e-men-bindingaudit-completeness | review |  | proposed | 2026-09-26T23:24:48Z |  |  |
| edge:e-not-bindingaudit-gap | review |  | proposed | 2026-09-26T23:24:48Z |  |  |
| node:task-binding-gap-audit | review |  | proposed | 2026-09-26T23:24:48Z |  |  |
| node:task-binding-gap-audit | status |  | open | 2026-09-26T23:24:48Z |  |  |
| node:task-linkedin-announce-2026-09 | review |  | proposed | 2026-09-26T23:24:48Z |  |  |
| node:task-linkedin-announce-2026-09 | status |  | active | 2026-09-26T23:24:48Z |  |  |
| node:task-presentation-refresh | review |  | proposed | 2026-09-26T23:24:48Z |  |  |
| node:task-presentation-refresh | status |  | resolved | 2026-09-26T23:24:48Z |  |  |
| noteworthy:nw-binding-enforcement-gap | review |  | proposed | 2026-09-26T23:24:48Z |  |  |
| waypoint:wp-plugin-release-0-0-11 | review |  | proposed | 2026-09-26T23:24:48Z |  |  |
| edge:e-dec-uiapp-implzero | review | proposed | accepted | 2026-09-26T23:24:48Z |  | denisurusov |
| edge:e-dec-uiapp-intellij | review | proposed | accepted | 2026-09-26T23:24:48Z |  | denisurusov |
| edge:e-dec-usability-uiapp | review | proposed | accepted | 2026-09-26T23:24:48Z |  | denisurusov |
| edge:e-link-uiapp-filters | review | proposed | accepted | 2026-09-26T23:24:48Z |  | denisurusov |
| edge:e-link-uiapp-nav | review | proposed | accepted | 2026-09-26T23:24:48Z |  | denisurusov |
| edge:e-link-uiapp-workthrough | review | proposed | accepted | 2026-09-26T23:24:48Z |  | denisurusov |
| edge:e-men-uiapp-sep | review | proposed | accepted | 2026-09-26T23:24:48Z |  | denisurusov |
| edge:e-not-uiapp-layering | review | proposed | accepted | 2026-09-26T23:24:48Z |  | denisurusov |
| node:task-konspekt-ui-app | review | proposed | accepted | 2026-09-26T23:24:48Z |  | denisurusov |
| edge:e-link-edgelayout-cas | review |  | accepted | 2026-09-27T00:37:10Z |  | denisurusov |
| edge:e-link-edgelayout-enterprise | review |  | accepted | 2026-09-27T00:37:10Z |  | denisurusov |
| edge:e-link-edgelayout-serial | review |  | accepted | 2026-09-27T00:37:10Z |  | denisurusov |
| edge:e-men-valid-memorylayer | review |  | accepted | 2026-09-27T00:37:10Z |  | denisurusov |
| edge:e-not-edgelayout-contention | review |  | accepted | 2026-09-27T00:37:10Z |  | denisurusov |
| edge:e-not-valid-verbatimrestore | review |  | accepted | 2026-09-27T00:37:10Z |  | denisurusov |
| node:task-edge-traversal-layout | review |  | accepted | 2026-09-27T00:37:10Z |  | denisurusov |
| node:task-edge-traversal-layout | status |  | open | 2026-09-27T00:37:10Z |  |  |
| noteworthy:nw-native-restore-needs-verbatim | review |  | accepted | 2026-09-27T00:37:10Z |  | denisurusov |
| edge:e-dec-account-bindingaudit | review | proposed | accepted | 2026-09-27T01:12:34Z |  | denisurusov |
| node:task-binding-gap-audit | review | proposed | accepted | 2026-09-27T01:12:34Z |  | denisurusov |
| edge:e-not-valid-restorestale | review |  | accepted | 2026-09-27T02:58:46Z |  | denisurusov |
| noteworthy:nw-native-restore-stale-on-live-state | review |  | accepted | 2026-09-27T02:58:46Z |  | denisurusov |
| concept:concept-compounding-advantage | review | proposed | accepted | 2026-09-27T03:07:36Z |  | denisurusov |
| edge:e-men-valid-compounding | review | proposed | accepted | 2026-09-27T03:07:36Z |  | denisurusov |
| edge:e-dec-usability-atomvocab | review | proposed | accepted | 2026-09-27T13:18:56Z |  | denisurusov |
| edge:e-dec-usability-presrefresh | review | proposed | accepted | 2026-09-27T13:18:56Z |  | denisurusov |
| edge:e-link-atomvocab-reconcile | review | proposed | accepted | 2026-09-27T13:18:56Z |  | denisurusov |
| edge:e-link-atomvocab-serial | review | proposed | accepted | 2026-09-27T13:18:56Z |  | denisurusov |
| node:task-atom-vocabulary | review | proposed | accepted | 2026-09-27T13:18:56Z |  | denisurusov |
| node:task-atom-vocabulary | status | open | resolved | 2026-09-27T13:18:56Z |  |  |
| node:task-presentation-refresh | review | proposed | accepted | 2026-09-27T13:18:56Z |  | denisurusov |
| edge:e-not-adoption-webmobile-bindopen | review |  | proposed | 2026-09-27T14:30:11Z |  |  |
| noteworthy:nw-webmobile-seed-binds-at-open | review |  | proposed | 2026-09-27T14:30:11Z |  |  |
| artifact:artifact-validation | review |  | proposed | 2026-09-27T15:01:01Z |  |  |
| edge:e-prod-valid-validation | review |  | proposed | 2026-09-27T15:01:01Z |  |  |
| edge:e-dec-boundedcost-edgelayout | review |  | accepted | 2026-09-27T22:56:35Z |  | denisurusov |
| edge:e-dec-boundedcost-subgraphfirst | review |  | accepted | 2026-09-27T22:56:35Z |  | denisurusov |
| edge:e-men-boundedcost-compounding | review |  | accepted | 2026-09-27T22:56:35Z |  | denisurusov |
| edge:e-not-edgelayout-scalehold | review |  | accepted | 2026-09-27T22:56:35Z |  | denisurusov |
| edge:e-not-valid-scalehold | review |  | accepted | 2026-09-27T22:56:35Z |  | denisurusov |
| node:goal-bounded-cost | review |  | accepted | 2026-09-27T22:56:35Z |  | denisurusov |
| node:goal-bounded-cost | status |  | active | 2026-09-27T22:56:35Z |  |  |
| node:task-subgraph-first-retrieval | review |  | accepted | 2026-09-27T22:56:35Z |  | denisurusov |
| node:task-subgraph-first-retrieval | status |  | open | 2026-09-27T22:56:35Z |  |  |
| noteworthy:nw-scale-sufficient-hold-optimization | review |  | accepted | 2026-09-27T22:56:35Z |  | denisurusov |
| artifact:artifact-fleet-spec | review |  | proposed | 2026-09-28T23:14:23Z |  |  |
| edge:e-dec-collab-sourcesmigration | review |  | proposed | 2026-09-28T23:14:23Z |  |  |
| edge:e-link-sourcesmigration-enterprise | review |  | proposed | 2026-09-28T23:14:23Z |  |  |
| edge:e-link-sourcesmigration-provenance | review |  | proposed | 2026-09-28T23:14:23Z |  |  |
| edge:e-men-fleet-caprov | review |  | proposed | 2026-09-28T23:14:23Z |  |  |
| edge:e-not-account-durableref | review |  | proposed | 2026-09-28T23:14:23Z |  |  |
| edge:e-not-enterprise-sha256 | review |  | proposed | 2026-09-28T23:14:23Z |  |  |
| edge:e-not-fleet-committer | review |  | proposed | 2026-09-28T23:14:23Z |  |  |
| edge:e-not-fleet-durableref | review |  | proposed | 2026-09-28T23:14:23Z |  |  |
| edge:e-not-fleet-perproposal | review |  | proposed | 2026-09-28T23:14:23Z |  |  |
| edge:e-not-fleet-rolesplit | review |  | proposed | 2026-09-28T23:14:23Z |  |  |
| edge:e-not-fleet-sandboxegress | review |  | proposed | 2026-09-28T23:14:23Z |  |  |
| edge:e-not-fleet-sha256 | review |  | proposed | 2026-09-28T23:14:23Z |  |  |
| edge:e-not-provenance-sha256 | review |  | proposed | 2026-09-28T23:14:23Z |  |  |
| edge:e-not-review-perproposal | review |  | proposed | 2026-09-28T23:14:23Z |  |  |
| edge:e-prod-fleet-spec | review |  | proposed | 2026-09-28T23:14:23Z |  |  |
| node:task-sources-sha256-migration | review |  | proposed | 2026-09-28T23:14:23Z |  |  |
| node:task-sources-sha256-migration | status |  | open | 2026-09-28T23:14:23Z |  |  |
| noteworthy:nw-fleet-committer-role-split | review |  | accepted | 2026-09-28T23:14:23Z |  | denisurusov |
| noteworthy:nw-fleet-durable-proposed-ref | review |  | accepted | 2026-09-28T23:14:23Z |  | denisurusov |
| noteworthy:nw-fleet-per-proposal-admission | review |  | accepted | 2026-09-28T23:14:23Z |  | denisurusov |
| noteworthy:nw-fleet-sandbox-committer-egress | review |  | accepted | 2026-09-28T23:14:23Z |  | denisurusov |
| noteworthy:nw-fleet-serialized-committer | review |  | accepted | 2026-09-28T23:14:23Z |  | denisurusov |
| noteworthy:nw-fleet-sha256-source-addressing | review |  | accepted | 2026-09-28T23:14:23Z |  | denisurusov |
| edge:e-not-fleet-canonauth | review |  | proposed | 2026-09-29T02:54:42Z |  |  |
| edge:e-sup-canonauth-durableref | review |  | accepted | 2026-09-29T02:54:42Z |  | denisurusov |
| noteworthy:nw-fleet-canonical-authoritative | review |  | accepted | 2026-09-29T02:54:42Z |  | denisurusov |
| edge:e-not-bindinggap-firstturn | review |  | accepted | 2026-09-30T01:20:55Z |  | denisurusov |
| noteworthy:nw-binding-firstturn-gate | review |  | accepted | 2026-09-30T01:20:55Z |  | denisurusov |
| edge:e-not-fleet-committhencall | review |  | proposed | 2026-10-02T22:37:36Z |  |  |
| edge:e-not-fleet-ingest | review |  | proposed | 2026-10-02T22:37:36Z |  |  |
| edge:e-not-fleet-outboxscope | review |  | proposed | 2026-10-02T22:37:36Z |  |  |
| edge:e-not-fleet-retraction | review |  | proposed | 2026-10-02T22:37:36Z |  |  |
| edge:e-sup-ingest-serialized | review |  | proposed | 2026-10-02T22:37:36Z |  |  |
| noteworthy:nw-fleet-commit-then-call | review |  | proposed | 2026-10-02T22:37:36Z |  |  |
| noteworthy:nw-fleet-committer-ingest-contract | review |  | proposed | 2026-10-02T22:37:36Z |  |  |
| noteworthy:nw-fleet-proposer-outbox-write-scope | review |  | proposed | 2026-10-02T22:37:36Z |  |  |
| noteworthy:nw-fleet-retraction-is-rejection | review |  | proposed | 2026-10-02T22:37:36Z |  |  |
| edge:e-dec-fleet-cursor | review |  | proposed | 2026-10-03T14:01:51Z |  |  |
| edge:e-not-cursorimpl-beforepr | review |  | proposed | 2026-10-03T14:01:51Z |  |  |
| node:task-cursor-implementation | review |  | proposed | 2026-10-03T14:01:51Z |  |  |
| node:task-cursor-implementation | status |  | open | 2026-10-03T14:01:51Z |  |  |
| noteworthy:nw-cursor-proposals-before-pr | review |  | proposed | 2026-10-03T14:01:51Z |  |  |
| node:task-transition-log | review |  | proposed | 2026-10-04T16:24:34Z |  |  |
| node:task-transition-log | status |  | active | 2026-10-04T16:24:34Z |  |  |
| node:task-transition-log-writers | review |  | proposed | 2026-10-04T16:24:34Z |  |  |
| node:task-transition-log-writers | status |  | open | 2026-10-04T16:24:34Z |  |  |
| noteworthy:nw-updatedat-not-acceptance-time | review |  | proposed | 2026-10-04T16:24:34Z |  |  |
| noteworthy:nw-transition-log-append-only | review |  | proposed | 2026-10-04T16:24:34Z |  |  |
| noteworthy:nw-transition-log-birth-rows-required | review |  | proposed | 2026-10-04T16:24:34Z |  |  |
| noteworthy:nw-transition-log-backfill-from-history | review |  | proposed | 2026-10-04T16:24:34Z |  |  |
| noteworthy:nw-transitions-observed-in-history | review |  | proposed | 2026-10-04T16:24:34Z |  |  |
| edge:e-dec-obs-transition-log | review |  | proposed | 2026-10-04T16:24:34Z |  |  |
| edge:e-dec-obs-transition-log-writers | review |  | proposed | 2026-10-04T16:24:34Z |  |  |
| edge:e-link-transitionlog-writers | review |  | proposed | 2026-10-04T16:24:34Z |  |  |
| edge:e-link-transitionlog-analytics | review |  | proposed | 2026-10-04T16:24:34Z |  |  |
| edge:e-link-transitionlog-signedaccepts | review |  | proposed | 2026-10-04T16:24:34Z |  |  |
| edge:e-link-tlwriters-uiresolve | review |  | proposed | 2026-10-04T16:24:34Z |  |  |
| edge:e-link-tlwriters-intellij | review |  | proposed | 2026-10-04T16:24:34Z |  |  |
| edge:e-not-transitionlog-updatedat | review |  | proposed | 2026-10-04T16:24:34Z |  |  |
| edge:e-not-transitionlog-appendonly | review |  | proposed | 2026-10-04T16:24:34Z |  |  |
| edge:e-not-transitionlog-birthrows | review |  | proposed | 2026-10-04T16:24:34Z |  |  |
| edge:e-not-transitionlog-backfill | review |  | proposed | 2026-10-04T16:24:34Z |  |  |
| edge:e-not-transitionlog-observed | review |  | proposed | 2026-10-04T16:24:34Z |  |  |
| edge:e-not-notifications-observed | review |  | proposed | 2026-10-04T16:24:34Z |  |  |
| edge:e-prod-transitionlog-serialization | review |  | proposed | 2026-10-04T16:24:34Z |  |  |
| edge:e-prod-transitionlog-schema | review |  | proposed | 2026-10-04T16:24:34Z |  |  |
| edge:e-prod-transitionlog-conformance | review |  | proposed | 2026-10-04T16:24:34Z |  |  |
| edge:e-sup-observed-reviewonly | review |  | proposed | 2026-10-04T16:52:09Z |  |  |
| node:task-transition-log | review | proposed | accepted | 2026-10-04T20:14:52Z |  | denisurusov |
| edge:e-dec-obs-transition-log | review | proposed | accepted | 2026-10-04T20:14:52Z |  | denisurusov |
| edge:e-prod-transitionlog-serialization | review | proposed | accepted | 2026-10-04T20:14:52Z |  | denisurusov |
| edge:e-prod-transitionlog-schema | review | proposed | accepted | 2026-10-04T20:14:52Z |  | denisurusov |
| noteworthy:nw-transition-log-append-only | review | proposed | accepted | 2026-10-04T20:17:09Z |  | denisurusov |
| edge:e-not-transitionlog-appendonly | review | proposed | accepted | 2026-10-04T20:17:09Z |  | denisurusov |
| noteworthy:nw-transition-log-backfill-from-history | review | proposed | accepted | 2026-10-04T20:17:15Z |  | denisurusov |
| edge:e-not-transitionlog-backfill | review | proposed | accepted | 2026-10-04T20:17:15Z |  | denisurusov |
| noteworthy:nw-transition-log-birth-rows-required | review | proposed | accepted | 2026-10-04T20:17:22Z |  | denisurusov |
| edge:e-not-transitionlog-birthrows | review | proposed | accepted | 2026-10-04T20:17:22Z |  | denisurusov |
| noteworthy:nw-transitions-observed-in-history | review | proposed | accepted | 2026-10-04T20:17:31Z |  | denisurusov |
| edge:e-not-transitionlog-observed | review | proposed | accepted | 2026-10-04T20:17:31Z |  | denisurusov |
| edge:e-not-notifications-observed | review | proposed | accepted | 2026-10-04T20:17:31Z |  | denisurusov |
| edge:e-sup-observed-reviewonly | review | proposed | accepted | 2026-10-04T20:17:31Z |  | denisurusov |
| noteworthy:nw-updatedat-not-acceptance-time | review | proposed | accepted | 2026-10-04T20:17:38Z |  | denisurusov |
| edge:e-not-transitionlog-updatedat | review | proposed | accepted | 2026-10-04T20:17:38Z |  | denisurusov |
| noteworthy:nw-components-are-not-the-standard | review | proposed | accepted | 2026-10-04T20:18:24Z |  | denisurusov |
| edge:e-not-adoption-componentsnotstandard | review | proposed | accepted | 2026-10-04T20:18:24Z |  | denisurusov |
| edge:e-not-notifications-componentsnotstandard | review | proposed | accepted | 2026-10-04T20:18:24Z |  | denisurusov |
| node:task-transition-log-writers | review | proposed | accepted | 2026-10-04T20:19:58Z |  | denisurusov |
| edge:e-dec-obs-transition-log-writers | review | proposed | accepted | 2026-10-04T20:19:58Z |  | denisurusov |
| edge:e-link-transitionlog-writers | review | proposed | accepted | 2026-10-04T20:19:58Z |  | denisurusov |
| edge:e-link-tlwriters-uiresolve | review | proposed | accepted | 2026-10-04T20:19:58Z |  | denisurusov |
| edge:e-link-tlwriters-intellij | review | proposed | accepted | 2026-10-04T20:19:58Z |  | denisurusov |
| node:task-transition-log | status | active | resolved | 2026-10-04T20:26:45Z |  |  |
| node:task-transition-log-writers | status | open | resolved | 2026-10-04T20:26:50Z |  |  |
| node:task-acceptance-before-work | review |  | accepted | 2026-10-07T12:26:13Z | ni:///sha-256;rlHb2VSzAvJCByH2dZRWKKHL9NnFyUo5KTc9H_65FlE | denisurusov |
| node:task-acceptance-before-work | status |  | open | 2026-10-07T12:26:13Z |  | claude |
| edge:e-dec-account-acceptancebeforework | review |  | accepted | 2026-10-07T12:26:13Z | ni:///sha-256;rlHb2VSzAvJCByH2dZRWKKHL9NnFyUo5KTc9H_65FlE | denisurusov |
| concept:concept-principal | review |  | proposed | 2026-10-07T12:33:57Z |  | claude |
| concept:concept-accept-grant | review |  | proposed | 2026-10-07T12:33:57Z |  | claude |
| artifact:artifact-authority-spec | review |  | proposed | 2026-10-07T12:33:57Z |  | claude |
| noteworthy:nw-acceptor-and-grantor-roles | review |  | proposed | 2026-10-07T12:33:57Z |  | claude |
| noteworthy:nw-grant-scope-is-entity-subgraph | review |  | proposed | 2026-10-07T12:33:57Z |  | claude |
| noteworthy:nw-group-acceptance-any-member | review |  | proposed | 2026-10-07T12:33:57Z |  | claude |
| noteworthy:nw-acceptance-originates-from-acceptor | review |  | proposed | 2026-10-07T12:33:57Z |  | claude |
| noteworthy:nw-by-records-writing-principal | review |  | proposed | 2026-10-07T12:33:57Z |  | claude |
| noteworthy:nw-acceptance-precedes-binding | review |  | proposed | 2026-10-07T12:33:57Z |  | claude |
| noteworthy:nw-basis-policy-field | review |  | proposed | 2026-10-07T12:33:57Z |  | claude |
| noteworthy:nw-binding-rows-have-timestamp | review |  | proposed | 2026-10-07T12:33:57Z |  | claude |
| node:task-authority-writers-intellij | review |  | proposed | 2026-10-07T12:33:57Z |  | claude |
| node:task-authority-writers-intellij | status |  | open | 2026-10-07T12:33:57Z |  | claude |
| edge:e-not-authority-roles | review |  | proposed | 2026-10-07T12:33:57Z |  | claude |
| edge:e-not-authority-scope | review |  | proposed | 2026-10-07T12:33:57Z |  | claude |
| edge:e-not-authority-group | review |  | proposed | 2026-10-07T12:33:57Z |  | claude |
| edge:e-not-authority-acceptancerule | review |  | proposed | 2026-10-07T12:33:57Z |  | claude |
| edge:e-not-authority-by | review |  | proposed | 2026-10-07T12:33:57Z |  | claude |
| edge:e-men-authority-principal | review |  | proposed | 2026-10-07T12:33:57Z |  | claude |
| edge:e-men-authority-grant | review |  | proposed | 2026-10-07T12:33:57Z |  | claude |
| edge:e-rel-principal-grant | review |  | proposed | 2026-10-07T12:33:57Z |  | claude |
| edge:e-sup-group-uniqueacceptor | review |  | proposed | 2026-10-07T12:33:57Z |  | claude |
| edge:e-sup-scope-openpredicate | review |  | proposed | 2026-10-07T12:33:57Z |  | claude |
| edge:e-prod-authority-spec | review |  | proposed | 2026-10-07T12:33:57Z |  | claude |
| edge:e-prod-authority-review | review |  | proposed | 2026-10-07T12:33:57Z |  | claude |
| edge:e-prod-authority-conformance | review |  | proposed | 2026-10-07T12:33:57Z |  | claude |
| edge:e-not-abw-precedes | review |  | proposed | 2026-10-07T12:33:57Z |  | claude |
| edge:e-not-abw-basis | review |  | proposed | 2026-10-07T12:33:57Z |  | claude |
| edge:e-not-abw-timestamp | review |  | proposed | 2026-10-07T12:33:57Z |  | claude |
| edge:e-prod-abw-review | review |  | proposed | 2026-10-07T12:33:57Z |  | claude |
| edge:e-prod-abw-conformance | review |  | proposed | 2026-10-07T12:33:57Z |  | claude |
| edge:e-link-abw-bindingaudit | review |  | proposed | 2026-10-07T12:33:57Z |  | claude |
| edge:e-link-abw-authority | review |  | proposed | 2026-10-07T12:33:57Z |  | claude |
| edge:e-dec-account-authoritywriters | review |  | proposed | 2026-10-07T12:33:57Z |  | claude |
| edge:e-link-authwriters-plugin | review |  | proposed | 2026-10-07T12:33:57Z |  | claude |
| edge:e-link-authwriters-authority | review |  | proposed | 2026-10-07T12:33:57Z |  | claude |
| node:task-linkedin-announce-2026-09 | review | proposed | accepted | 2026-10-07T13:38:32Z |  | denisurusov |
| edge:e-dec-usability-linkedin0926 | review | proposed | accepted | 2026-10-07T13:38:32Z |  | denisurusov |
| node:task-linkedin-announce-2026-09 | status | active | resolved | 2026-10-07T13:38:34Z |  |
| node:task-agent-fleet | review | proposed | accepted | 2026-10-07T13:38:44Z |  | denisurusov |
| edge:e-men-fleet-sep | review | proposed | accepted | 2026-10-07T13:38:44Z |  | denisurusov |
| edge:e-link-fleet-review | review | proposed | accepted | 2026-10-07T13:38:44Z |  | denisurusov |
| edge:e-not-fleet-firstlevel | review | proposed | accepted | 2026-10-07T13:38:44Z |  | denisurusov |
| edge:e-not-fleet-uniqueacceptor | review | proposed | accepted | 2026-10-07T13:38:44Z |  | denisurusov |
| edge:e-not-fleet-committer | review | proposed | accepted | 2026-10-07T13:38:44Z |  | denisurusov |
| edge:e-not-fleet-rolesplit | review | proposed | accepted | 2026-10-07T13:38:44Z |  | denisurusov |
| edge:e-not-fleet-durableref | review | proposed | accepted | 2026-10-07T13:38:44Z |  | denisurusov |
| edge:e-not-fleet-perproposal | review | proposed | accepted | 2026-10-07T13:38:44Z |  | denisurusov |
| edge:e-not-fleet-sandboxegress | review | proposed | accepted | 2026-10-07T13:38:44Z |  | denisurusov |
| edge:e-not-fleet-sha256 | review | proposed | accepted | 2026-10-07T13:38:44Z |  | denisurusov |
| edge:e-men-fleet-caprov | review | proposed | accepted | 2026-10-07T13:38:44Z |  | denisurusov |
| edge:e-not-fleet-canonauth | review | proposed | accepted | 2026-10-07T13:38:44Z |  | denisurusov |
| artifact:artifact-fleet-spec | review | proposed | accepted | 2026-10-07T13:38:54Z |  | denisurusov |
| edge:e-prod-fleet-spec | review | proposed | accepted | 2026-10-07T13:38:54Z |  | denisurusov |
| node:task-binding-operating-behavior | review | proposed | accepted | 2026-10-07T13:39:03Z |  | denisurusov |
| node:task-cursor-implementation | review | proposed | accepted | 2026-10-07T13:39:13Z |  | denisurusov |
| edge:e-dec-fleet-cursor | review | proposed | accepted | 2026-10-07T13:39:13Z |  | denisurusov |
| noteworthy:nw-one-view-two-transports | review | proposed | accepted | 2026-10-07T13:40:45Z |  | denisurusov |
| edge:e-not-uiapp-oneview | review | proposed | accepted | 2026-10-07T13:40:45Z |  | denisurusov |
| edge:e-not-implzero-oneview | review | proposed | accepted | 2026-10-07T13:40:45Z |  | denisurusov |
| edge:e-not-intellij-oneview | review | proposed | accepted | 2026-10-07T13:40:45Z |  | denisurusov |
| noteworthy:nw-plugin-zip-prebuilt-release | review | proposed | accepted | 2026-10-07T13:40:54Z |  | denisurusov |
| edge:e-not-plugindist-ziprelease | review | proposed | accepted | 2026-10-07T13:40:54Z |  | denisurusov |
| edge:e-not-intellij-ziprelease | review | proposed | accepted | 2026-10-07T13:40:54Z |  | denisurusov |
| noteworthy:nw-plugin-binary-release-only | review | proposed | accepted | 2026-10-07T13:41:04Z |  | denisurusov |
| edge:e-not-plugindist-releaseonly | review | proposed | accepted | 2026-10-07T13:41:04Z |  | denisurusov |
| edge:e-not-adoption-releaseonly | review | proposed | accepted | 2026-10-07T13:41:04Z |  | denisurusov |
| waypoint:wp-links-edge-kind | review | proposed | accepted | 2026-10-07T13:41:15Z |  | denisurusov |
| edge:e-mark-links-serial | review | proposed | accepted | 2026-10-07T13:41:15Z |  | denisurusov |
| noteworthy:nw-payload-reference-only-admits-enums | review | proposed | accepted | 2026-10-07T13:41:26Z |  | denisurusov |
| edge:e-not-trigger-payloadenums | review | proposed | accepted | 2026-10-07T13:41:26Z |  | denisurusov |
| edge:e-not-notifications-payloadenums | review | proposed | accepted | 2026-10-07T13:41:26Z |  | denisurusov |
| edge:e-sup-payloadenums-payloadref | review | proposed | accepted | 2026-10-07T13:41:26Z |  | denisurusov |
| noteworthy:nw-poll-is-the-floor-push-is-optional | review | proposed | accepted | 2026-10-07T13:41:35Z |  | denisurusov |
| edge:e-not-trigger-pollfloor | review | proposed | accepted | 2026-10-07T13:41:35Z |  | denisurusov |
| edge:e-not-uiapp-pollfloor | review | proposed | accepted | 2026-10-07T13:41:35Z |  | denisurusov |
| edge:e-not-implzero-pollfloor | review | proposed | accepted | 2026-10-07T13:41:35Z |  | denisurusov |
| node:task-acceptance-before-work | status | open | resolved | 2026-10-07T13:57:53Z |  | denisurusov |
| noteworthy:nw-acceptance-precedes-binding | review | proposed | accepted | 2026-10-07T13:57:53Z |  | denisurusov |
| noteworthy:nw-basis-policy-field | review | proposed | accepted | 2026-10-07T13:57:53Z |  | denisurusov |
| noteworthy:nw-binding-rows-have-timestamp | review | proposed | accepted | 2026-10-07T13:57:53Z |  | denisurusov |
| edge:e-not-abw-precedes | review | proposed | accepted | 2026-10-07T13:57:53Z |  | denisurusov |
| edge:e-not-abw-basis | review | proposed | accepted | 2026-10-07T13:57:53Z |  | denisurusov |
| edge:e-not-abw-timestamp | review | proposed | accepted | 2026-10-07T13:57:53Z |  | denisurusov |
| node:task-linkedin-announce-2026-10 | review |  | proposed | 2026-10-07T13:58:00Z |  | claude |
| node:task-linkedin-announce-2026-10 | status |  | active | 2026-10-07T13:58:00Z |  | claude |
| edge:e-dec-usability-linkedin1007 | review |  | proposed | 2026-10-07T13:58:00Z |  | claude |
| node:task-linkedin-announce-2026-10 | review | proposed | accepted | 2026-10-07T13:58:30Z |  | denisurusov |
| edge:e-dec-usability-linkedin1007 | review | proposed | accepted | 2026-10-07T13:58:30Z |  | denisurusov |
| node:task-authority-writers-intellij | review | proposed | accepted | 2026-10-07T16:08:59Z |  | denisurusov |
| node:task-authority-writers-intellij | status | open | resolved | 2026-10-07T16:08:59Z |  | denisurusov |
| edge:e-dec-account-authoritywriters | review | proposed | accepted | 2026-10-07T16:08:59Z |  | denisurusov |
| edge:e-link-authwriters-plugin | review | proposed | accepted | 2026-10-07T16:08:59Z |  | denisurusov |
| edge:e-link-authwriters-authority | review | proposed | accepted | 2026-10-07T16:08:59Z |  | denisurusov |
| node:investigation-authority-verb-usage | review |  | proposed | 2026-10-07T16:27:35Z |  | claude |
| node:investigation-authority-verb-usage | review | proposed | accepted | 2026-10-07T16:27:35Z |  | denisurusov |
| node:investigation-authority-verb-usage | status |  | active | 2026-10-07T16:27:35Z |  | claude |
| edge:e-dec-usability-authverbs | review |  | proposed | 2026-10-07T16:27:35Z |  | claude |
| edge:e-dec-usability-authverbs | review | proposed | accepted | 2026-10-07T16:27:35Z |  | denisurusov |
| noteworthy:nw-acceptance-is-prose | review |  | proposed | 2026-10-07T17:05:00Z |  | claude |
| noteworthy:nw-acceptance-is-prose | review | proposed | accepted | 2026-10-07T17:05:00Z |  | denisurusov |
| node:task-spec-acceptance-prose | review |  | proposed | 2026-10-07T17:05:00Z |  | claude |
| node:task-spec-acceptance-prose | review | proposed | accepted | 2026-10-07T17:05:00Z |  | denisurusov |
| node:task-spec-acceptance-prose | status |  | open | 2026-10-07T17:05:00Z |  | claude |
| edge:e-note-authverbs-prose | review |  | proposed | 2026-10-07T17:05:00Z |  | claude |
| edge:e-note-authverbs-prose | review | proposed | accepted | 2026-10-07T17:05:00Z |  | denisurusov |
| edge:e-dec-authverbs-spectask | review |  | proposed | 2026-10-07T17:05:00Z |  | claude |
| edge:e-dec-authverbs-spectask | review | proposed | accepted | 2026-10-07T17:05:00Z |  | denisurusov |
| node:task-spec-acceptance-prose | status | open | resolved | 2026-10-07T17:15:00Z |  | denisurusov |
| node:task-deck-acceptance-prose | review |  | proposed | 2026-10-07T17:20:00Z |  | claude |
| node:task-deck-acceptance-prose | review | proposed | accepted | 2026-10-07T17:20:00Z |  | denisurusov |
| node:task-deck-acceptance-prose | status |  | open | 2026-10-07T17:20:00Z |  | claude |
| edge:e-dec-authverbs-decktask | review |  | proposed | 2026-10-07T17:20:00Z |  | claude |
| edge:e-dec-authverbs-decktask | review | proposed | accepted | 2026-10-07T17:20:00Z |  | denisurusov |
| node:task-deck-acceptance-prose | status | open | resolved | 2026-10-07T17:30:00Z |  | denisurusov |
| noteworthy:nw-binding-retroactive | review | proposed | accepted | 2026-10-08T01:54:50Z |  | denisurusov |
| node:task-linkedin-announce-2026-10 | status | active | resolved | 2026-10-09T12:42:35Z |  | denisurusov |
| node:task-implementation-zero | status | active | resolved | 2026-10-09T12:42:42Z |  | denisurusov |
| node:task-binding-operating-behavior | status | active | resolved | 2026-10-09T12:42:49Z |  | denisurusov |
| node:task-konspekt-ui-app | status | open | resolved | 2026-10-09T12:43:24Z |  | denisurusov |
| node:task-visual-status-filters | status | open | resolved | 2026-10-09T12:43:31Z |  | denisurusov |
| node:task-fleet-worktree-committer | review |  | accepted | 2026-10-10T13:00:00Z | ni:///sha-256;68_5gW8LbiVktg_b2pHlzM2yhBvnTaoJFI0o_fA9qTY | denisurusov |
| node:task-fleet-worktree-committer | status |  | open | 2026-10-10T16:00:00Z |  |  |
| edge:e-dec-fleet-committer | review |  | accepted | 2026-10-10T16:00:00Z | ni:///sha-256;68_5gW8LbiVktg_b2pHlzM2yhBvnTaoJFI0o_fA9qTY | denisurusov |
| noteworthy:nw-claude-mobile-not-a-target | review | proposed | accepted | 2026-10-10T16:05:00Z |  | denisurusov |
| artifact:artifact-fleet-worktree-design | review |  | accepted | 2026-10-10T16:30:00Z | ni:///sha-256;R32Y3KPM9fh4CCyFL7YShlSJ5a9QwbRLdXxkgFc0W0M | denisurusov |
| edge:e-prod-fleetworktree-design | review |  | accepted | 2026-10-10T16:30:00Z | ni:///sha-256;R32Y3KPM9fh4CCyFL7YShlSJ5a9QwbRLdXxkgFc0W0M | denisurusov |
| node:task-reader-rejected-filter | review |  | proposed | 2026-10-10T16:30:00Z |  |  |
| node:task-reader-rejected-filter | status |  | open | 2026-10-10T16:30:00Z |  |  |
| edge:e-dec-usability-rejectedfilter | review |  | proposed | 2026-10-10T16:30:00Z |  |  |
| edge:e-link-committer-rejectedfilter | review |  | proposed | 2026-10-10T16:30:00Z |  |  |
| node:task-vendor-neutral-interop | review |  | proposed | 2026-10-10T16:25:00Z |  |  |
| node:task-vendor-neutral-interop | status |  | open | 2026-10-10T16:25:00Z |  |  |
| edge:e-dec-port-vendorneutral | review |  | proposed | 2026-10-10T16:25:00Z |  |  |
| node:task-vendor-neutral-interop | review | proposed | accepted | 2026-10-10T16:30:00Z | ni:///sha-256;ygbcHrBoqwQY4Sbk2KMKKrYugn6kMKhuNPYab-8Al3E | denisurusov |
| edge:e-dec-port-vendorneutral | review | proposed | accepted | 2026-10-10T16:30:00Z |  | denisurusov |
| concept:concept-write-integrity-by-verification | review |  | proposed | 2026-10-11T13:39:32Z |  | claude |
| waypoint:wp-adr-fleet-agentic-committer | review |  | proposed | 2026-10-11T13:39:32Z |  | claude |
| edge:e-drv-writeintegrity-agenticcommitter | review |  | proposed | 2026-10-11T13:39:32Z |  | claude |
| edge:e-sup-agenticcommitter-rolesplit | review |  | proposed | 2026-10-11T13:39:32Z |  | claude |
| edge:e-mark-agenticcommitter-fleet | review |  | proposed | 2026-10-11T13:39:32Z |  | claude |
| concept:concept-write-integrity-by-verification | review | proposed | accepted | 2026-10-11T13:44:24Z |  | denisurusov |
| waypoint:wp-adr-fleet-agentic-committer | review | proposed | accepted | 2026-10-11T13:44:57Z |  | denisurusov |
| edge:e-drv-writeintegrity-agenticcommitter | review | proposed | accepted | 2026-10-11T13:44:57Z |  | denisurusov |
| edge:e-sup-agenticcommitter-rolesplit | review | proposed | accepted | 2026-10-11T13:44:57Z |  | denisurusov |
| edge:e-mark-agenticcommitter-fleet | review | proposed | accepted | 2026-10-11T13:44:57Z |  | denisurusov |
| artifact:artifact-fleet-protocol | review |  | proposed | 2026-10-11T14:29:55Z |  | claude |
| edge:e-prod-fleet-protocol | review |  | proposed | 2026-10-11T14:29:55Z |  | claude |
| noteworthy:nw-fleet-git-topology-below-standard | review |  | proposed | 2026-10-11T15:02:58Z |  | claude |
| edge:e-not-fleet-topologybelow | review |  | proposed | 2026-10-11T15:02:58Z |  | claude |
| noteworthy:nw-fleet-remove-fold-translation | review |  | proposed | 2026-10-11T15:28:59Z |  | claude |
| edge:e-not-fleet-removefold | review |  | proposed | 2026-10-11T15:28:59Z |  | claude |
| artifact:artifact-fleet-protocol | review | proposed | accepted | 2026-10-11T15:41:50Z | ni:///sha-256;fsyRyr0FfnH3yiKRmxlAJhQRcfMtKQYLaUYauYl6ysA | denisurusov |
| noteworthy:nw-fleet-git-topology-below-standard | review | proposed | accepted | 2026-10-11T15:41:50Z | ni:///sha-256;fsyRyr0FfnH3yiKRmxlAJhQRcfMtKQYLaUYauYl6ysA | denisurusov |
| noteworthy:nw-fleet-remove-fold-translation | review | proposed | accepted | 2026-10-11T15:41:50Z | ni:///sha-256;fsyRyr0FfnH3yiKRmxlAJhQRcfMtKQYLaUYauYl6ysA | denisurusov |
| edge:e-prod-fleet-protocol | review | proposed | accepted | 2026-10-11T15:41:50Z | ni:///sha-256;fsyRyr0FfnH3yiKRmxlAJhQRcfMtKQYLaUYauYl6ysA | denisurusov |
| edge:e-not-fleet-topologybelow | review | proposed | accepted | 2026-10-11T15:41:50Z | ni:///sha-256;fsyRyr0FfnH3yiKRmxlAJhQRcfMtKQYLaUYauYl6ysA | denisurusov |
| edge:e-not-fleet-removefold | review | proposed | accepted | 2026-10-11T15:41:50Z | ni:///sha-256;fsyRyr0FfnH3yiKRmxlAJhQRcfMtKQYLaUYauYl6ysA | denisurusov |
| noteworthy:nw-fleet-config-on-canonical | review |  | proposed | 2026-10-13T01:50:34Z |  | claude |
| noteworthy:nw-fleet-config-is-setup-driver | review |  | proposed | 2026-10-13T01:50:34Z |  | claude |
| node:task-fleet-config-driven-setup | review |  | proposed | 2026-10-13T01:50:34Z |  | claude |
| node:task-fleet-config-driven-setup | status |  | open | 2026-10-13T01:50:34Z |  |  |
| edge:e-not-fleet-configcanon | review |  | proposed | 2026-10-13T01:50:34Z |  | claude |
| edge:e-not-fleet-configdriver | review |  | proposed | 2026-10-13T01:50:34Z |  | claude |
| edge:e-dec-fleet-configsetup | review |  | proposed | 2026-10-13T01:50:34Z |  | claude |
| noteworthy:nw-fleet-config-on-canonical | review | proposed | accepted | 2026-10-13T01:55:55Z | ni:///sha-256;Xwfh3Yj4Gwd0rSg7mZqlvCaEMe8752ixd7IRK2iMzBk | denisurusov |
| noteworthy:nw-fleet-config-is-setup-driver | review | proposed | accepted | 2026-10-13T01:55:55Z | ni:///sha-256;Xwfh3Yj4Gwd0rSg7mZqlvCaEMe8752ixd7IRK2iMzBk | denisurusov |
| node:task-fleet-config-driven-setup | review | proposed | accepted | 2026-10-13T01:55:55Z | ni:///sha-256;Xwfh3Yj4Gwd0rSg7mZqlvCaEMe8752ixd7IRK2iMzBk | denisurusov |
| edge:e-not-fleet-configcanon | review | proposed | accepted | 2026-10-13T01:55:55Z | ni:///sha-256;Xwfh3Yj4Gwd0rSg7mZqlvCaEMe8752ixd7IRK2iMzBk | denisurusov |
| edge:e-not-fleet-configdriver | review | proposed | accepted | 2026-10-13T01:55:55Z | ni:///sha-256;Xwfh3Yj4Gwd0rSg7mZqlvCaEMe8752ixd7IRK2iMzBk | denisurusov |
| edge:e-dec-fleet-configsetup | review | proposed | accepted | 2026-10-13T01:55:55Z | ni:///sha-256;Xwfh3Yj4Gwd0rSg7mZqlvCaEMe8752ixd7IRK2iMzBk | denisurusov |
| noteworthy:nw-component-ships-import-closure | status |  | active | 2026-10-14T01:44:02Z |  | claude |
| noteworthy:nw-component-ships-import-closure | review |  | proposed | 2026-10-14T01:44:02Z |  | claude |
| edge:e-not-adoption-importclosure | review |  | proposed | 2026-10-14T01:44:02Z |  | claude |
| noteworthy:nw-component-ships-import-closure | review | proposed | accepted | 2026-10-15T00:02:27Z |  | denisurusov |
| edge:e-not-adoption-importclosure | review | proposed | accepted | 2026-10-15T00:02:27Z |  | denisurusov |
| artifact:artifact-fleet-recovery | review |  | proposed | 2026-10-22T01:47:58.161Z |  | spec-writer |
| edge:e-fleet-recovery-produces | review |  | proposed | 2026-10-22T01:47:58.161Z |  | spec-writer |
| artifact:artifact-fleet-recovery | review | proposed | accepted | 2026-10-22T01:53:21.395Z |  | denisurusov |
| edge:e-fleet-recovery-produces | review | proposed | accepted | 2026-10-22T01:53:21.395Z |  | denisurusov |
| noteworthy:nw-fleet-proposer-payload-fence-prose | review |  | proposed | 2026-10-22T02:16:59.291Z |  | claude |
| edge:e-cap-notes-payload | review |  | proposed | 2026-10-22T02:16:59.291Z |  | claude |
| noteworthy:nw-fleet-proposer-is-declared-principal | review |  | proposed | 2026-10-22T02:16:59.291Z |  | claude |
| edge:e-cap-notes-principal | review |  | proposed | 2026-10-22T02:16:59.291Z |  | claude |
| artifact:artifact-fleet-committer-skill | review |  | proposed | 2026-10-22T02:16:59.291Z |  | claude |
| edge:e-cap-prod-committer-skill | review |  | proposed | 2026-10-22T02:16:59.291Z |  | claude |
| artifact:artifact-fleet-proposer-common-skill | review |  | proposed | 2026-10-22T02:16:59.291Z |  | claude |
| edge:e-cap-prod-proposer-common | review |  | proposed | 2026-10-22T02:16:59.291Z |  | claude |
| artifact:artifact-fleet-presentation-writer-skill | review |  | proposed | 2026-10-22T02:16:59.291Z |  | claude |
| edge:e-cap-prod-presentation-writer | review |  | proposed | 2026-10-22T02:16:59.291Z |  | claude |
| artifact:artifact-fleet-spec-writer-skill | review |  | proposed | 2026-10-22T02:16:59.291Z |  | claude |
| edge:e-cap-prod-spec-writer | review |  | proposed | 2026-10-22T02:16:59.291Z |  | claude |
| artifact:artifact-fleet-skill-builder-skill | review |  | proposed | 2026-10-22T02:16:59.291Z |  | claude |
| edge:e-cap-prod-skill-builder | review |  | proposed | 2026-10-22T02:16:59.291Z |  | claude |
| artifact:artifact-fleet-uat-instructions | review |  | proposed | 2026-10-22T02:16:59.291Z |  | claude |
| edge:e-cap-prod-uat-instructions | review |  | proposed | 2026-10-22T02:16:59.291Z |  | claude |
| artifact:artifact-fleet-review-triage-skill | review |  | proposed | 2026-10-22T02:19:07.648Z |  | skill-builder |
| edge:e-review-triage-produces | review |  | proposed | 2026-10-22T02:19:07.648Z |  | skill-builder |
| artifact:artifact-fleet-model-deck | review |  | proposed | 2026-10-22T02:19:11.372Z |  | presentation-writer |
| edge:e-agent-fleet-produces-fleet-model-deck | review |  | proposed | 2026-10-22T02:19:11.372Z |  | presentation-writer |
| artifact:artifact-fleet-review-triage-skill | review | proposed | accepted | 2026-10-22T02:23:12.507Z |  | denisurusov |
| edge:e-review-triage-produces | review | proposed | accepted | 2026-10-22T02:23:12.507Z |  | denisurusov |
| artifact:artifact-fleet-model-deck | review | proposed | accepted | 2026-10-22T02:23:12.690Z |  | denisurusov |
| edge:e-agent-fleet-produces-fleet-model-deck | review | proposed | accepted | 2026-10-22T02:23:12.690Z |  | denisurusov |
| noteworthy:nw-fleet-refold-clobbers-blessed | review |  | proposed | 2026-10-22T12:44:01.258Z |  | claude |
| node:task-fleet-committer-refold-dedup | review |  | proposed | 2026-10-22T12:44:01.258Z |  | claude |
| noteworthy:nw-fleet-in-place-canonical | review |  | proposed | 2026-10-22T12:44:01.258Z |  | claude |
| edge:e-committer-notes-refold | review |  | proposed | 2026-10-22T12:44:01.258Z |  | claude |
| edge:e-dec-committer-refold-dedup | review |  | proposed | 2026-10-22T12:44:01.258Z |  | claude |
| edge:e-dedup-notes-refold | review |  | proposed | 2026-10-22T12:44:01.258Z |  | claude |
| edge:e-committer-notes-inplace | review |  | proposed | 2026-10-22T12:44:01.258Z |  | claude |
| node:task-fleet-committer-refold-dedup | status |  | open | 2026-10-22T12:44:01.258Z |  | claude |
| noteworthy:nw-fleet-refold-clobbers-blessed | status |  | active | 2026-10-22T12:44:01.258Z |  | claude |
| noteworthy:nw-fleet-proposer-skill-drift | review |  | proposed | 2026-10-22T16:35:00.000Z |  | claude |
| edge:e-fleet-notes-skill-drift | review |  | proposed | 2026-10-22T16:35:00.000Z |  | claude |
| noteworthy:nw-fleet-proposer-skill-drift | status |  | active | 2026-10-22T16:35:00.000Z |  | claude |
| artifact:artifact-fleet-outbox-lifecycle | review |  | proposed | 2026-10-22T16:21:19.086Z |  | spec-writer |
| edge:e-fleet-outbox-lifecycle-produces | review |  | proposed | 2026-10-22T16:21:19.086Z |  | spec-writer |
| artifact:artifact-fleet-outbox-lifecycle | review | proposed | accepted | 2026-10-22T16:25:00.767Z |  | denisurusov |
| edge:e-fleet-outbox-lifecycle-produces | review | proposed | accepted | 2026-10-22T16:25:00.767Z |  | denisurusov |
| artifact:artifact-fleet-confidence-scale | review |  | proposed | 2026-10-22T16:56:07.396Z |  | spec-writer |
| edge:e-fleet-confidence-scale-produces | review |  | proposed | 2026-10-22T16:56:07.396Z |  | spec-writer |
| artifact:artifact-fleet-confidence-scale | review | proposed | accepted | 2026-10-22T16:58:03.647Z |  | denisurusov |
| edge:e-fleet-confidence-scale-produces | review | proposed | accepted | 2026-10-22T16:58:03.647Z |  | denisurusov |
| noteworthy:nw-fleet-refold-clobbers-blessed | review | proposed | accepted | 2026-10-22T17:00:24Z |  | denisurusov |
| edge:e-committer-notes-refold | review | proposed | accepted | 2026-10-22T17:00:24Z |  | denisurusov |
| node:task-fleet-committer-refold-dedup | review | proposed | accepted | 2026-10-22T17:00:39Z |  | denisurusov |
| edge:e-dec-committer-refold-dedup | review | proposed | accepted | 2026-10-22T17:00:39Z |  | denisurusov |
| edge:e-dedup-notes-refold | review | proposed | accepted | 2026-10-22T17:00:39Z |  | denisurusov |
| node:task-fleet-committer-refold-dedup | status | open | resolved | 2026-10-22T17:00:45Z |  | denisurusov |
| noteworthy:nw-fleet-in-place-canonical | review | proposed | accepted | 2026-10-22T17:01:19Z |  | denisurusov |
| edge:e-committer-notes-inplace | review | proposed | accepted | 2026-10-22T17:01:19Z |  | denisurusov |
| noteworthy:nw-fleet-proposer-skill-drift | review | proposed | accepted | 2026-10-22T17:01:30Z |  | denisurusov |
| edge:e-fleet-notes-skill-drift | review | proposed | accepted | 2026-10-22T17:01:30Z |  | denisurusov |
| artifact:artifact-fleet-committer-skill | review | proposed | accepted | 2026-10-22T17:32:42.831Z |  | denisurusov |
| artifact:artifact-fleet-proposer-common-skill | review | proposed | accepted | 2026-10-22T17:32:42.831Z |  | denisurusov |
| artifact:artifact-fleet-presentation-writer-skill | review | proposed | accepted | 2026-10-22T17:32:42.831Z |  | denisurusov |
| artifact:artifact-fleet-spec-writer-skill | review | proposed | accepted | 2026-10-22T17:32:42.831Z |  | denisurusov |
| artifact:artifact-fleet-skill-builder-skill | review | proposed | accepted | 2026-10-22T17:32:42.831Z |  | denisurusov |
| artifact:artifact-fleet-uat-instructions | review | proposed | accepted | 2026-10-22T17:32:42.831Z |  | denisurusov |
| noteworthy:nw-fleet-proposer-payload-fence-prose | review | proposed | accepted | 2026-10-22T17:32:42.831Z |  | denisurusov |
| noteworthy:nw-fleet-proposer-is-declared-principal | review | proposed | accepted | 2026-10-22T17:32:42.831Z |  | denisurusov |
| edge:e-cap-prod-committer-skill | review | proposed | accepted | 2026-10-22T17:32:42.831Z |  | denisurusov |
| edge:e-cap-prod-proposer-common | review | proposed | accepted | 2026-10-22T17:32:42.831Z |  | denisurusov |
| edge:e-cap-prod-presentation-writer | review | proposed | accepted | 2026-10-22T17:32:42.831Z |  | denisurusov |
| edge:e-cap-prod-spec-writer | review | proposed | accepted | 2026-10-22T17:32:42.831Z |  | denisurusov |
| edge:e-cap-prod-skill-builder | review | proposed | accepted | 2026-10-22T17:32:42.831Z |  | denisurusov |
| edge:e-cap-prod-uat-instructions | review | proposed | accepted | 2026-10-22T17:32:42.831Z |  | denisurusov |
| edge:e-cap-notes-payload | review | proposed | accepted | 2026-10-22T17:32:42.831Z |  | denisurusov |
| edge:e-cap-notes-principal | review | proposed | accepted | 2026-10-22T17:32:42.831Z |  | denisurusov |
| node:task-fleet-fold-idempotent-impl | review |  | accepted | 2026-10-22T17:32:42.831Z |  | denisurusov |
| node:task-fleet-fold-idempotent-impl | status |  | open | 2026-10-22T17:32:42.831Z |  | denisurusov |
| edge:e-dec-committer-fold-impl | review |  | accepted | 2026-10-22T17:32:42.831Z |  | denisurusov |
| edge:e-foldimpl-notes-refold | review |  | accepted | 2026-10-22T17:32:42.831Z |  | denisurusov |
| node:task-fleet-fold-idempotent-impl | status | open | resolved | 2026-10-22T17:46:00.000Z |  | denisurusov |
| noteworthy:nw-fleet-refold-clobbers-blessed | status | active | lifted | 2026-10-22T17:46:00.000Z |  | denisurusov |
| node:task-fleet-config-driven-setup | status | open | resolved | 2026-10-22T18:08:00.000Z |  | denisurusov |
| node:task-fleet-worktree-committer | status | open | resolved | 2026-10-22T18:45:00.000Z |  | denisurusov |
| node:task-vendor-neutral-interop | status | open | resolved | 2026-10-22T19:00:00.000Z |  | denisurusov |
| noteworthy:nw-adopter-tooling-zero-config | review |  | proposed | 2026-10-15T01:09:37Z | ni:///sha-256;1V5WItQBlZghoMXXPc1afSLb5z1WwkkywDpMIByqnyU | claude |
| edge:e-not-adoption-zeroconfig | review |  | proposed | 2026-10-15T01:09:37Z | ni:///sha-256;1V5WItQBlZghoMXXPc1afSLb5z1WwkkywDpMIByqnyU | claude |
| noteworthy:nw-fleet-setup-authority-preflight | review |  | proposed | 2026-10-23T16:44:40Z | ni:///sha-256;XjHK9L7CVPnP3VnQT_mfCt1cfEHPJ4zmxQC9SF3ZBNE | claude |
| edge:e-not-agentfleet-authority-preflight | review |  | proposed | 2026-10-23T16:44:40Z | ni:///sha-256;XjHK9L7CVPnP3VnQT_mfCt1cfEHPJ4zmxQC9SF3ZBNE | claude |
| node:task-linkedin-announce-fleet | review |  | proposed | 2026-10-23T19:12:41Z | ni:///sha-256;hy0xJJaH0_dpAehDvLjAXBKPGttMjeaPLUoem3D_nOM | claude |
| node:task-linkedin-announce-fleet | status |  | open | 2026-10-23T19:12:41Z | ni:///sha-256;hy0xJJaH0_dpAehDvLjAXBKPGttMjeaPLUoem3D_nOM | claude |
| edge:e-dec-usability-announcefleet | review |  | proposed | 2026-10-23T19:12:41Z | ni:///sha-256;hy0xJJaH0_dpAehDvLjAXBKPGttMjeaPLUoem3D_nOM | claude |
| node:task-linkedin-announce-fleet | review | proposed | accepted | 2026-10-23T19:21:29Z |  | denisurusov |
| edge:e-dec-usability-announcefleet | review | proposed | accepted | 2026-10-23T19:21:29Z |  | denisurusov |
| noteworthy:nw-fleet-fold-follows-worktree-branch | review |  | proposed | 2026-10-23T19:46:29Z | ni:///sha-256;46QjtKe5aU0HbWgydcN7yC-Ltbn6OIn3oksw-w-ENPg | claude |
| edge:e-not-fleet-foldbranch | review |  | proposed | 2026-10-23T19:46:29Z | ni:///sha-256;46QjtKe5aU0HbWgydcN7yC-Ltbn6OIn3oksw-w-ENPg | claude |
| noteworthy:nw-fleet-setup-authority-preflight | review | proposed | accepted | 2026-10-23T21:34:13Z |  | denisurusov |
| edge:e-not-agentfleet-authority-preflight | review | proposed | accepted | 2026-10-23T21:34:13Z |  | denisurusov |
| noteworthy:nw-fleet-fold-follows-worktree-branch | review | proposed | accepted | 2026-10-23T21:34:33Z |  | denisurusov |
| edge:e-not-fleet-foldbranch | review | proposed | accepted | 2026-10-23T21:34:33Z |  | denisurusov |
| node:task-linkedin-announce-fleet | status | open | resolved | 2026-10-24T14:22:51Z |  | denisurusov |
| node:task-fleet-proposal-carries-files | review |  | proposed | 2026-10-24T14:25:57Z | ni:///sha-256;Xu_fysvGbDfjhiEwJof3KJY-DTDrLdxlOqieen_Yqsk | claude |
| node:task-fleet-proposal-carries-files | status |  | open | 2026-10-24T14:25:57Z | ni:///sha-256;Xu_fysvGbDfjhiEwJof3KJY-DTDrLdxlOqieen_Yqsk | claude |
| edge:e-dec-agentfleet-proposalfiles | review |  | proposed | 2026-10-24T14:25:57Z | ni:///sha-256;Xu_fysvGbDfjhiEwJof3KJY-DTDrLdxlOqieen_Yqsk | claude |
| edge:e-link-proposalfiles-committer | review |  | proposed | 2026-10-24T14:25:57Z | ni:///sha-256;Xu_fysvGbDfjhiEwJof3KJY-DTDrLdxlOqieen_Yqsk | claude |
| node:task-fleet-proposal-carries-files | review | proposed | accepted | 2026-10-24T14:31:08Z |  | denisurusov |
| edge:e-dec-agentfleet-proposalfiles | review | proposed | accepted | 2026-10-24T14:31:08Z |  | denisurusov |
| edge:e-link-proposalfiles-committer | review | proposed | accepted | 2026-10-24T14:31:08Z |  | denisurusov |
| noteworthy:nw-fleet-skill-root-flag-stale | review |  | proposed | 2026-10-24T14:52:15Z | ni:///sha-256;HLk5ijVhD4p7O0v8-UOVrSkGGEPCS8EbdWFs7pHALQk | claude |
| noteworthy:nw-fleet-skill-root-flag-stale | status |  | active | 2026-10-24T14:52:15Z | ni:///sha-256;HLk5ijVhD4p7O0v8-UOVrSkGGEPCS8EbdWFs7pHALQk | claude |
| edge:e-not-agentfleet-skill-root-flag | review |  | proposed | 2026-10-24T14:52:15Z | ni:///sha-256;HLk5ijVhD4p7O0v8-UOVrSkGGEPCS8EbdWFs7pHALQk | claude |
| noteworthy:nw-fleet-skill-root-flag-stale | review | proposed | accepted | 2026-10-24T15:00:03Z |  | denisurusov |
| edge:e-not-agentfleet-skill-root-flag | review | proposed | accepted | 2026-10-24T15:00:03Z |  | denisurusov |
| node:task-fleet-committer-startup-scan | review |  | proposed | 2026-10-24T15:02:59Z | ni:///sha-256;ZtagsmxeJsmotvb12EHvAgs7XYJX4X4a6sd7yP7Pczs | claude |
| node:task-fleet-committer-startup-scan | status |  | open | 2026-10-24T15:02:59Z | ni:///sha-256;ZtagsmxeJsmotvb12EHvAgs7XYJX4X4a6sd7yP7Pczs | claude |
| edge:e-dec-agentfleet-committer-startup | review |  | proposed | 2026-10-24T15:02:59Z | ni:///sha-256;ZtagsmxeJsmotvb12EHvAgs7XYJX4X4a6sd7yP7Pczs | claude |
| edge:e-link-committer-startup-committer | review |  | proposed | 2026-10-24T15:02:59Z | ni:///sha-256;ZtagsmxeJsmotvb12EHvAgs7XYJX4X4a6sd7yP7Pczs | claude |
| node:task-fleet-committer-startup-scan | review | proposed | accepted | 2026-10-24T15:03:30Z |  | denisurusov |
| edge:e-dec-agentfleet-committer-startup | review | proposed | accepted | 2026-10-24T15:03:30Z |  | denisurusov |
| edge:e-link-committer-startup-committer | review | proposed | accepted | 2026-10-24T15:03:30Z |  | denisurusov |
| node:task-fleet-committer-startup-scan | status | open | resolved | 2026-10-25T13:49:02Z |  | denisurusov |
| node:task-agent-fleet | status | open | resolved | 2026-10-25T14:10:00Z | ni:///sha-256;jGF55EdU4e3s83kMAXvGxzFwhE1-VuZGpud3cl9wmLQ | denisurusov |
| node:task-fleet-proposal-carries-files | status | open | resolved | 2026-10-25T14:10:00Z | ni:///sha-256;jGF55EdU4e3s83kMAXvGxzFwhE1-VuZGpud3cl9wmLQ | denisurusov |
| node:task-cursor-implementation | status | open | resolved | 2026-10-25T14:10:00Z | ni:///sha-256;jGF55EdU4e3s83kMAXvGxzFwhE1-VuZGpud3cl9wmLQ | denisurusov |
| node:task-fleet-adjustments | review |  | accepted | 2026-10-25T14:10:00Z | ni:///sha-256;jGF55EdU4e3s83kMAXvGxzFwhE1-VuZGpud3cl9wmLQ | denisurusov |
| node:task-fleet-adjustments | status |  | active | 2026-10-25T14:10:00Z | ni:///sha-256;jGF55EdU4e3s83kMAXvGxzFwhE1-VuZGpud3cl9wmLQ | denisurusov |
| edge:e-dec-agentfleet-adjustments | review |  | accepted | 2026-10-25T14:10:00Z | ni:///sha-256;jGF55EdU4e3s83kMAXvGxzFwhE1-VuZGpud3cl9wmLQ | denisurusov |
| noteworthy:nw-fleet-committer-ingest-contract | review | proposed | accepted | 2026-10-25T14:10:00Z | ni:///sha-256;2X5S3yo-7aCJfM19zlsCv_AJj42YmTSlRi6ooIWIEbk | denisurusov |
| noteworthy:nw-fleet-commit-then-call | review | proposed | accepted | 2026-10-25T14:10:00Z | ni:///sha-256;2X5S3yo-7aCJfM19zlsCv_AJj42YmTSlRi6ooIWIEbk | denisurusov |
| noteworthy:nw-fleet-proposer-outbox-write-scope | review | proposed | accepted | 2026-10-25T14:10:00Z | ni:///sha-256;2X5S3yo-7aCJfM19zlsCv_AJj42YmTSlRi6ooIWIEbk | denisurusov |
| noteworthy:nw-fleet-retraction-is-rejection | review | proposed | accepted | 2026-10-25T14:10:00Z | ni:///sha-256;2X5S3yo-7aCJfM19zlsCv_AJj42YmTSlRi6ooIWIEbk | denisurusov |
| noteworthy:nw-cursor-proposals-before-pr | review | proposed | accepted | 2026-10-25T14:10:00Z | ni:///sha-256;2X5S3yo-7aCJfM19zlsCv_AJj42YmTSlRi6ooIWIEbk | denisurusov |
| noteworthy:nw-fleet-proposer-no-accept-or-push | review |  | accepted | 2026-10-25T14:20:00Z | ni:///sha-256;qOZmY8QAaPvfpQrFFe7MEc_XCFAFbCfhHb5R1S3eh-I | denisurusov |
| edge:e-not-adjustments-noacceptpush | review |  | accepted | 2026-10-25T14:20:00Z | ni:///sha-256;qOZmY8QAaPvfpQrFFe7MEc_XCFAFbCfhHb5R1S3eh-I | denisurusov |
| edge:e-not-agentfleet-noacceptpush | review |  | accepted | 2026-10-25T14:20:00Z | ni:///sha-256;qOZmY8QAaPvfpQrFFe7MEc_XCFAFbCfhHb5R1S3eh-I | denisurusov |
| noteworthy:nw-fleet-committer-instance-subdir-from-config | review |  | accepted | 2026-10-25T15:05:00Z | ni:///sha-256;ZPPK1Rh-pHiO1LwB3_dxOLEW6ABwk_IpvZ-Ql1KKIVI | denisurusov |
| edge:e-not-adjustments-instancesubdir | review |  | accepted | 2026-10-25T15:05:00Z | ni:///sha-256;ZPPK1Rh-pHiO1LwB3_dxOLEW6ABwk_IpvZ-Ql1KKIVI | denisurusov |
| noteworthy:nw-fleet-committer-watch-on-session-start | review |  | accepted | 2026-10-25T15:30:00Z | ni:///sha-256;C1PzKRrqTW4RPxjCvGO5fT9m1zFaXsDPSchc9Kuf9GE | denisurusov |
| edge:e-not-adjustments-watchsession | review |  | accepted | 2026-10-25T15:30:00Z | ni:///sha-256;C1PzKRrqTW4RPxjCvGO5fT9m1zFaXsDPSchc9Kuf9GE | denisurusov |
| noteworthy:nw-fleet-committer-bless-queue-status-line | review |  | proposed | 2026-10-25T17:30:00Z | ni:///sha-256;9HquJoXzs_Jz7LVfbJnZ3duzD3QfsvVly3zr3Gpop8w | claude |
| edge:e-not-adjustments-blessstatus | review |  | proposed | 2026-10-25T17:30:00Z | ni:///sha-256;9HquJoXzs_Jz7LVfbJnZ3duzD3QfsvVly3zr3Gpop8w | claude |
| node:task-persona-brief-spec-drift-check | review |  | accepted | 2026-10-26T21:30:00Z | ni:///sha-256;hIbdekc-sy2Do50smktgWS9odYBxyg_OEEp803huToA | denisurusov |
| node:task-persona-brief-spec-drift-check | status |  | open | 2026-10-26T21:30:00Z | ni:///sha-256;hIbdekc-sy2Do50smktgWS9odYBxyg_OEEp803huToA | denisurusov |
| edge:e-dec-agentfleet-briefdrift | review |  | accepted | 2026-10-26T21:30:00Z | ni:///sha-256;hIbdekc-sy2Do50smktgWS9odYBxyg_OEEp803huToA | denisurusov |
| node:goal-adoption | review |  | accepted | 2026-10-29T00:50:00Z | ni:///sha-256;bLPiax_Uj3_Vw4WsDg1K6IeFnfnFZ1aeB24rUrv9s8c | denisurusov |
| node:goal-adoption | status |  | active | 2026-10-29T00:50:00Z | ni:///sha-256;bLPiax_Uj3_Vw4WsDg1K6IeFnfnFZ1aeB24rUrv9s8c | denisurusov |
| node:task-promo-video | review |  | accepted | 2026-10-29T00:50:00Z | ni:///sha-256;bLPiax_Uj3_Vw4WsDg1K6IeFnfnFZ1aeB24rUrv9s8c | denisurusov |
| node:task-promo-video | status |  | open | 2026-10-29T00:50:00Z | ni:///sha-256;bLPiax_Uj3_Vw4WsDg1K6IeFnfnFZ1aeB24rUrv9s8c | denisurusov |
| edge:e-dec-adoption-promovideo | review |  | accepted | 2026-10-29T00:50:00Z | ni:///sha-256;bLPiax_Uj3_Vw4WsDg1K6IeFnfnFZ1aeB24rUrv9s8c | denisurusov |
| edge:e-dec-adoption-adoptionpath | review |  | accepted | 2026-10-29T00:50:00Z | ni:///sha-256;bLPiax_Uj3_Vw4WsDg1K6IeFnfnFZ1aeB24rUrv9s8c | denisurusov |
| noteworthy:nw-promo-video-framing | review |  | proposed | 2026-10-29T02:30:00Z | ni:///sha-256;J1zh1HGR0DgkqBZKqhotNaehZM4X6OGZmJvm2MWi41E | claude |
| artifact:artifact-promo-video-script | review |  | proposed | 2026-10-29T02:30:00Z | ni:///sha-256;J1zh1HGR0DgkqBZKqhotNaehZM4X6OGZmJvm2MWi41E | claude |
| edge:e-not-promovideo-framing | review |  | proposed | 2026-10-29T02:30:00Z | ni:///sha-256;J1zh1HGR0DgkqBZKqhotNaehZM4X6OGZmJvm2MWi41E | claude |
| edge:e-prod-promovideo-script | review |  | proposed | 2026-10-29T02:30:00Z | ni:///sha-256;J1zh1HGR0DgkqBZKqhotNaehZM4X6OGZmJvm2MWi41E | claude |
| node:task-ui-footer-write-actions | review |  | accepted | 2026-10-29T02:30:00Z | ni:///sha-256;J1zh1HGR0DgkqBZKqhotNaehZM4X6OGZmJvm2MWi41E | denisurusov |
| node:task-ui-footer-write-actions | status |  | open | 2026-10-29T02:30:00Z | ni:///sha-256;J1zh1HGR0DgkqBZKqhotNaehZM4X6OGZmJvm2MWi41E | denisurusov |
| edge:e-dec-usability-footerfix | review |  | accepted | 2026-10-29T02:30:00Z | ni:///sha-256;J1zh1HGR0DgkqBZKqhotNaehZM4X6OGZmJvm2MWi41E | denisurusov |
| node:task-authority-not-scaffolded | review |  | proposed | 2026-10-29T20:21:24Z |  | claude |
| node:task-authority-not-scaffolded | status |  | open | 2026-10-29T20:21:24Z |  | claude |
| edge:e-dec-adoptionpath-authscaffold | review |  | proposed | 2026-10-29T20:21:24Z |  | claude |
| node:task-authority-not-scaffolded | review | proposed | accepted | 2026-10-29T20:40:18Z |  | denisurusov |
| edge:e-dec-adoptionpath-authscaffold | review | proposed | accepted | 2026-10-29T20:40:18Z |  | denisurusov |
| artifact:artifact-howto-walkthrough-video | review |  | proposed | 2026-10-29T21:57:04Z | ni:///sha-256;KTbMeyI0FHxqt3w-QDkqjeaLfbNtuEW8xoHftDyraX8 | claude |
| edge:e-prod-promovideo-howtovideo | review |  | proposed | 2026-10-29T21:57:04Z | ni:///sha-256;KTbMeyI0FHxqt3w-QDkqjeaLfbNtuEW8xoHftDyraX8 | claude |
| noteworthy:nw-promo-video-framing | review | proposed | accepted | 2026-10-29T22:12:01Z | ni:///sha-256;wwf1nOA-w3T4BvO-ys67vjnE3QpJgXEu4d3vnAkbePA | denisurusov |
| artifact:artifact-promo-video-script | review | proposed | accepted | 2026-10-29T22:12:01Z | ni:///sha-256;wwf1nOA-w3T4BvO-ys67vjnE3QpJgXEu4d3vnAkbePA | denisurusov |
| artifact:artifact-howto-walkthrough-video | review | proposed | accepted | 2026-10-29T22:12:01Z | ni:///sha-256;wwf1nOA-w3T4BvO-ys67vjnE3QpJgXEu4d3vnAkbePA | denisurusov |
| edge:e-not-promovideo-framing | review | proposed | accepted | 2026-10-29T22:12:01Z | ni:///sha-256;wwf1nOA-w3T4BvO-ys67vjnE3QpJgXEu4d3vnAkbePA | denisurusov |
| edge:e-prod-promovideo-script | review | proposed | accepted | 2026-10-29T22:12:01Z | ni:///sha-256;wwf1nOA-w3T4BvO-ys67vjnE3QpJgXEu4d3vnAkbePA | denisurusov |
| edge:e-prod-promovideo-howtovideo | review | proposed | accepted | 2026-10-29T22:12:01Z | ni:///sha-256;wwf1nOA-w3T4BvO-ys67vjnE3QpJgXEu4d3vnAkbePA | denisurusov |
| node:task-promo-video | status | open | resolved | 2026-10-29T22:12:01Z | ni:///sha-256;wwf1nOA-w3T4BvO-ys67vjnE3QpJgXEu4d3vnAkbePA | denisurusov |
| node:task-undriven-adr-visibility | review |  | proposed | 2026-11-06T21:45:07Z |  | claude |
| node:task-undriven-adr-visibility | status |  | open | 2026-11-06T21:45:07Z |  | claude |
| edge:e-dec-usability-undrivenadr | review |  | proposed | 2026-11-06T21:45:07Z |  | claude |
| edge:e-lnk-undrivenadr-asradrui | review |  | proposed | 2026-11-06T21:45:07Z |  | claude |
| node:task-undriven-adr-visibility | review | proposed | accepted | 2026-11-06T21:47:21Z | ni:///sha-256;zQu_MH7zt1bposeasPl2Z9K0DiHwygENOByTUWUIl5w | denisurusov |
| edge:e-dec-usability-undrivenadr | review | proposed | accepted | 2026-11-06T21:47:21Z | ni:///sha-256;zQu_MH7zt1bposeasPl2Z9K0DiHwygENOByTUWUIl5w | denisurusov |
| edge:e-lnk-undrivenadr-asradrui | review | proposed | accepted | 2026-11-06T21:47:21Z | ni:///sha-256;zQu_MH7zt1bposeasPl2Z9K0DiHwygENOByTUWUIl5w | denisurusov |
| node:task-undriven-adr-visibility | status | open | resolved | 2026-11-06T22:39:42Z | ni:///sha-256;SESoEqm0d_NULN3MMuqEAOOQqc1YOsveFsLK3Kq9Zyg | denisurusov |
| node:task-session-checkpoint | review |  | proposed | 2026-11-07T14:18:16Z |  | claude |
| node:task-session-checkpoint | status |  | open | 2026-11-07T14:18:16Z |  | claude |
| edge:e-dec-usability-checkpoint | review |  | proposed | 2026-11-07T14:18:16Z |  | claude |
| edge:e-lnk-checkpoint-bindingbehavior | review |  | proposed | 2026-11-07T14:18:16Z |  | claude |
| node:task-session-checkpoint | review | proposed | accepted | 2026-11-07T15:29:25Z | ni:///sha-256;3GastLbKXoc0yai5Mz3t6G6X-R3R8WkbZOHVYBGwQIM | denisurusov |
| edge:e-dec-usability-checkpoint | review | proposed | accepted | 2026-11-07T15:29:25Z | ni:///sha-256;3GastLbKXoc0yai5Mz3t6G6X-R3R8WkbZOHVYBGwQIM | denisurusov |
| edge:e-lnk-checkpoint-bindingbehavior | review | proposed | accepted | 2026-11-07T15:29:25Z | ni:///sha-256;3GastLbKXoc0yai5Mz3t6G6X-R3R8WkbZOHVYBGwQIM | denisurusov |
| node:task-linkedin-announce-checkpoint | review |  | proposed | 2026-11-07T18:18:01Z |  | claude |
| node:task-linkedin-announce-checkpoint | status |  | open | 2026-11-07T18:18:01Z |  | claude |
| edge:e-dec-usability-linkedincheckpoint | review |  | proposed | 2026-11-07T18:18:01Z |  | claude |
| edge:e-lnk-linkedincheckpoint-checkpoint | review |  | proposed | 2026-11-07T18:18:01Z |  | claude |
| node:task-linkedin-announce-checkpoint | review | proposed | accepted | 2026-11-07T18:20:57Z | ni:///sha-256;uSfijj0onLNciked8_FrLWpdKXvR8GD6cjCmUjjuImA | denisurusov |
| edge:e-dec-usability-linkedincheckpoint | review | proposed | accepted | 2026-11-07T18:20:57Z | ni:///sha-256;uSfijj0onLNciked8_FrLWpdKXvR8GD6cjCmUjjuImA | denisurusov |
| edge:e-lnk-linkedincheckpoint-checkpoint | review | proposed | accepted | 2026-11-07T18:20:57Z | ni:///sha-256;uSfijj0onLNciked8_FrLWpdKXvR8GD6cjCmUjjuImA | denisurusov |
| node:task-linkedin-announce-checkpoint | status | open | resolved | 2026-11-07T22:09:57Z |  | denisurusov |
| node:task-session-checkpoint | status | open | resolved | 2026-11-07T22:10:24Z |  | denisurusov |
| node:task-fleet-canonical-follow | review |  | proposed | 2026-11-11T17:59:09Z |  | claude |
| node:task-fleet-canonical-follow | status |  | open | 2026-11-11T17:59:09Z |  | claude |
| edge:e-dec-agentfleet-canonicalfollow | review |  | proposed | 2026-11-11T17:59:09Z |  | claude |
| edge:e-not-canonicalfollow-foldfollows | review |  | proposed | 2026-11-11T17:59:09Z |  | claude |
| node:task-fleet-canonical-follow | review | proposed | accepted | 2026-11-11T17:59:09Z | ni:///sha-256;bF7R1Enwd-N-cUN5exYbsvoy2hwejMx023F3bfx_BN8 | denisurusov |
| edge:e-dec-agentfleet-canonicalfollow | review | proposed | accepted | 2026-11-11T17:59:09Z | ni:///sha-256;bF7R1Enwd-N-cUN5exYbsvoy2hwejMx023F3bfx_BN8 | denisurusov |
| edge:e-not-canonicalfollow-foldfollows | review | proposed | accepted | 2026-11-11T17:59:09Z | ni:///sha-256;bF7R1Enwd-N-cUN5exYbsvoy2hwejMx023F3bfx_BN8 | denisurusov |
| node:task-fleet-canonical-follow | status | open | active | 2026-11-11T17:59:09Z | ni:///sha-256;bF7R1Enwd-N-cUN5exYbsvoy2hwejMx023F3bfx_BN8 | denisurusov |
| noteworthy:nw-fleet-canonical-follow-drain-then-move | review |  | proposed | 2026-11-11T18:19:12Z |  | claude |
| edge:e-not-adjustments-canonicalfollowdecision | review |  | proposed | 2026-11-11T18:19:12Z |  | claude |
| node:task-fleet-canonical-follow | status | active | resolved | 2026-11-11T18:19:12Z | ni:///sha-256;iYQ2Ihnsf9MAxye4Uf3k9OzvrUVwD_T0NrRKr7hslfI | denisurusov |
| noteworthy:nw-fleet-canonical-follow-drain-then-move | review | proposed | accepted | 2026-11-11T18:25:33Z | ni:///sha-256;-5pmonMR4pM1bvTTPPq_SmctHqCuJWwbuvHqGUeeCxA | denisurusov |
| edge:e-not-adjustments-canonicalfollowdecision | review | proposed | accepted | 2026-11-11T18:25:33Z | ni:///sha-256;-5pmonMR4pM1bvTTPPq_SmctHqCuJWwbuvHqGUeeCxA | denisurusov |
| node:task-fleet-design-docs-placement | review |  | proposed | 2026-11-13T00:55:48Z |  | claude |
| node:task-fleet-design-docs-placement | status |  | open | 2026-11-13T00:55:48Z |  | claude |
| edge:e-dec-agentfleet-designdocsplacement | review |  | proposed | 2026-11-13T00:55:48Z |  | claude |
| node:task-fleet-design-docs-placement | review | proposed | accepted | 2026-11-13T00:55:48Z | ni:///sha-256;bw8zhKzH9ljIkKlyMRxjQsu-ZbDfVgCtm_qvtDIoayo | denisurusov |
| edge:e-dec-agentfleet-designdocsplacement | review | proposed | accepted | 2026-11-13T00:55:48Z | ni:///sha-256;bw8zhKzH9ljIkKlyMRxjQsu-ZbDfVgCtm_qvtDIoayo | denisurusov |
| node:task-fleet-design-docs-placement | status | open | active | 2026-11-13T00:55:48Z | ni:///sha-256;bw8zhKzH9ljIkKlyMRxjQsu-ZbDfVgCtm_qvtDIoayo | denisurusov |
| artifact:artifact-fleet-spec | review | accepted | proposed | 2026-11-13T00:57:37Z |  | claude |
| artifact:artifact-fleet-protocol | review | accepted | proposed | 2026-11-13T00:57:37Z |  | claude |
| artifact:artifact-fleet-recovery | review | accepted | proposed | 2026-11-13T00:57:37Z |  | claude |
| artifact:artifact-fleet-outbox-lifecycle | review | accepted | proposed | 2026-11-13T00:57:37Z |  | claude |
| artifact:artifact-fleet-confidence-scale | review | accepted | proposed | 2026-11-13T00:57:37Z |  | claude |
| artifact:artifact-fleet-spec | review | proposed | accepted | 2026-11-13T01:01:33Z | ni:///sha-256;e3UichJRkraJDq0QnyBEhO6o5TSwY22_uvmGui7rtpU | denisurusov |
| artifact:artifact-fleet-protocol | review | proposed | accepted | 2026-11-13T01:01:33Z | ni:///sha-256;e3UichJRkraJDq0QnyBEhO6o5TSwY22_uvmGui7rtpU | denisurusov |
| artifact:artifact-fleet-recovery | review | proposed | accepted | 2026-11-13T01:01:33Z | ni:///sha-256;e3UichJRkraJDq0QnyBEhO6o5TSwY22_uvmGui7rtpU | denisurusov |
| artifact:artifact-fleet-outbox-lifecycle | review | proposed | accepted | 2026-11-13T01:01:33Z | ni:///sha-256;e3UichJRkraJDq0QnyBEhO6o5TSwY22_uvmGui7rtpU | denisurusov |
| artifact:artifact-fleet-confidence-scale | review | proposed | accepted | 2026-11-13T01:01:33Z | ni:///sha-256;e3UichJRkraJDq0QnyBEhO6o5TSwY22_uvmGui7rtpU | denisurusov |
| artifact:artifact-fleet-spec | review | accepted | proposed | 2026-11-13T01:01:49Z |  | claude |
| artifact:artifact-fleet-protocol | review | accepted | proposed | 2026-11-13T01:01:49Z |  | claude |
| artifact:artifact-fleet-recovery | review | accepted | proposed | 2026-11-13T01:01:49Z |  | claude |
| artifact:artifact-fleet-outbox-lifecycle | review | accepted | proposed | 2026-11-13T01:01:49Z |  | claude |
| artifact:artifact-fleet-confidence-scale | review | accepted | proposed | 2026-11-13T01:01:49Z |  | claude |
| artifact:artifact-fleet-worktree-design | review | accepted | proposed | 2026-11-13T01:01:49Z |  | claude |
| artifact:artifact-fleet-spec | review | proposed | accepted | 2026-11-13T01:20:22Z | ni:///sha-256;kpG3MKinhtjclPjpIxluKZFBXJtpZQDEO81eya-aJo0 | denisurusov |
| artifact:artifact-fleet-protocol | review | proposed | accepted | 2026-11-13T01:20:22Z | ni:///sha-256;kpG3MKinhtjclPjpIxluKZFBXJtpZQDEO81eya-aJo0 | denisurusov |
| artifact:artifact-fleet-recovery | review | proposed | accepted | 2026-11-13T01:20:22Z | ni:///sha-256;kpG3MKinhtjclPjpIxluKZFBXJtpZQDEO81eya-aJo0 | denisurusov |
| artifact:artifact-fleet-outbox-lifecycle | review | proposed | accepted | 2026-11-13T01:20:22Z | ni:///sha-256;kpG3MKinhtjclPjpIxluKZFBXJtpZQDEO81eya-aJo0 | denisurusov |
| artifact:artifact-fleet-confidence-scale | review | proposed | accepted | 2026-11-13T01:20:22Z | ni:///sha-256;kpG3MKinhtjclPjpIxluKZFBXJtpZQDEO81eya-aJo0 | denisurusov |
| artifact:artifact-fleet-worktree-design | review | proposed | accepted | 2026-11-13T01:20:22Z | ni:///sha-256;kpG3MKinhtjclPjpIxluKZFBXJtpZQDEO81eya-aJo0 | denisurusov |
| artifact:artifact-fleet-worktree-design | review | accepted | proposed | 2026-11-13T01:20:29Z |  | claude |
| node:investigation-source-uris | review |  | accepted | 2026-11-14T00:08:05Z | ni:///sha-256;idqFoT14UBvBzfEOpS8AD5WPfA1E5Q2PaYK3Vo7RxO4 | denisurusov |
| node:investigation-source-uris | status |  | active | 2026-11-14T00:08:05Z | ni:///sha-256;idqFoT14UBvBzfEOpS8AD5WPfA1E5Q2PaYK3Vo7RxO4 | denisurusov |
| edge:e-dec-enterprise-sourceuris | review |  | accepted | 2026-11-14T00:08:05Z | ni:///sha-256;idqFoT14UBvBzfEOpS8AD5WPfA1E5Q2PaYK3Vo7RxO4 | denisurusov |
| node:task-ni-references | review |  | accepted | 2026-11-14T04:51:00Z | ni:///sha-256;M9jv5uZziWsm9kFbLRRMDDMOfi5cgLRyCwgQ-8RaR08 | denisurusov |
| node:task-ni-references | status |  | open | 2026-11-14T04:51:00Z | ni:///sha-256;M9jv5uZziWsm9kFbLRRMDDMOfi5cgLRyCwgQ-8RaR08 | denisurusov |
| edge:e-dec-enterprise-nirefs | review |  | proposed | 2026-11-14T04:51:00Z |  | claude |
| edge:e-link-nirefs-sourcesmigration | review |  | proposed | 2026-11-14T04:51:00Z |  | claude |
| node:task-ni-impact-analysis | review |  | proposed | 2026-11-14T14:31:52Z | ni:///sha-256;u58X46JGnZd31clET7sSaOu3Wrl94B6i-5OkQ08DeN0 | claude |
| node:task-ni-impact-analysis | status |  | open | 2026-11-14T14:31:52Z | ni:///sha-256;u58X46JGnZd31clET7sSaOu3Wrl94B6i-5OkQ08DeN0 | claude |
| edge:e-dec-nirefs-impact | review |  | proposed | 2026-11-14T14:31:52Z |  | claude |
| node:task-ni-test-migration | review |  | proposed | 2026-11-14T14:45:53Z | ni:///sha-256;H2qKGqx9n9X0JVpe08PQXrnG3RB9mksx9eaw9zn8ucQ | claude |
| node:task-ni-test-migration | status |  | open | 2026-11-14T14:45:53Z | ni:///sha-256;H2qKGqx9n9X0JVpe08PQXrnG3RB9mksx9eaw9zn8ucQ | claude |
| edge:e-dec-nirefs-testmigration | review |  | proposed | 2026-11-14T14:45:53Z |  | claude |
| node:task-ni-test-migration | review | proposed | accepted | 2026-11-14T18:35:40Z | ni:///sha-256;DS2nZNT7jv4OgtWqMjaes9opZHohPSQ_-JIpJW3Ciyw | denisurusov |
| node:task-ni-impact-analysis | review | proposed | accepted | 2026-11-14T18:35:40Z | ni:///sha-256;DS2nZNT7jv4OgtWqMjaes9opZHohPSQ_-JIpJW3Ciyw | denisurusov |
| node:task-enterprise-persistence | review | proposed | accepted | 2026-11-14T18:35:40Z | ni:///sha-256;DS2nZNT7jv4OgtWqMjaes9opZHohPSQ_-JIpJW3Ciyw | denisurusov |
| edge:e-dec-enterprise-nirefs | review | proposed | accepted | 2026-11-14T18:35:40Z | ni:///sha-256;DS2nZNT7jv4OgtWqMjaes9opZHohPSQ_-JIpJW3Ciyw | denisurusov |
| edge:e-link-nirefs-sourcesmigration | review | proposed | accepted | 2026-11-14T18:35:40Z | ni:///sha-256;DS2nZNT7jv4OgtWqMjaes9opZHohPSQ_-JIpJW3Ciyw | denisurusov |
| edge:e-dec-nirefs-impact | review | proposed | accepted | 2026-11-14T18:35:40Z | ni:///sha-256;DS2nZNT7jv4OgtWqMjaes9opZHohPSQ_-JIpJW3Ciyw | denisurusov |
| edge:e-dec-nirefs-testmigration | review | proposed | accepted | 2026-11-14T18:35:40Z | ni:///sha-256;DS2nZNT7jv4OgtWqMjaes9opZHohPSQ_-JIpJW3Ciyw | denisurusov |
| node:task-ni-test-migration | status | open | active | 2026-11-14T18:46:20Z | ni:///sha-256;1Bo91HwZv_zI4a_ZVBVwrqNVWrd9L1xOYIkp0lgJXos | denisurusov |
| node:task-sources-sha256-migration | review | proposed | accepted | 2026-11-14T18:50:36Z | ni:///sha-256;YzsxoyumQo1hi3gaNIvr2V8fydVUsc7FYzo-e1IbhJ4 | denisurusov |
| node:task-setup-init-check-policy-fields | review |  | proposed | 2026-11-14T18:50:36Z | ni:///sha-256;YzsxoyumQo1hi3gaNIvr2V8fydVUsc7FYzo-e1IbhJ4 | claude |
| node:task-setup-init-check-policy-fields | status |  | open | 2026-11-14T18:50:36Z | ni:///sha-256;YzsxoyumQo1hi3gaNIvr2V8fydVUsc7FYzo-e1IbhJ4 | claude |
| edge:e-dec-adoption-setupinitcheck | review |  | proposed | 2026-11-14T18:50:36Z |  | claude |
| node:task-setup-init-check-policy-fields | review | proposed | accepted | 2026-11-14T19:30:00Z | ni:///sha-256;FQUlHjRJBd7KCyMhEboQypHsc7i9YQIPs56UrQL1ZTE | denisurusov |
| concept:concept-asr-hash-independent-identity | review |  | proposed | 2026-11-14T19:30:00Z | ni:///sha-256;idqFoT14UBvBzfEOpS8AD5WPfA1E5Q2PaYK3Vo7RxO4 | claude |
| concept:concept-asr-store-agnostic-references | review |  | proposed | 2026-11-14T19:30:00Z | ni:///sha-256;idqFoT14UBvBzfEOpS8AD5WPfA1E5Q2PaYK3Vo7RxO4 | claude |
| concept:concept-asr-lossless-provenance-migration | review |  | proposed | 2026-11-14T19:30:00Z | ni:///sha-256;idqFoT14UBvBzfEOpS8AD5WPfA1E5Q2PaYK3Vo7RxO4 | claude |
| waypoint:wp-adr-ni-sha256-references | review |  | proposed | 2026-11-14T19:30:00Z | ni:///sha-256;idqFoT14UBvBzfEOpS8AD5WPfA1E5Q2PaYK3Vo7RxO4 | claude |
| waypoint:wp-adr-store-resolve-rule | review |  | proposed | 2026-11-14T19:30:00Z | ni:///sha-256;idqFoT14UBvBzfEOpS8AD5WPfA1E5Q2PaYK3Vo7RxO4 | claude |
| waypoint:wp-adr-in-place-ni-migration | review |  | proposed | 2026-11-14T19:30:00Z | ni:///sha-256;idqFoT14UBvBzfEOpS8AD5WPfA1E5Q2PaYK3Vo7RxO4 | claude |
| edge:e-drv-hashident-adrniref | review |  | proposed | 2026-11-14T19:30:00Z |  | claude |
| edge:e-drv-storeagnostic-adrniref | review |  | proposed | 2026-11-14T19:30:00Z |  | claude |
| edge:e-mark-adrniref-sourceuris | review |  | proposed | 2026-11-14T19:30:00Z |  | claude |
| edge:e-drv-storeagnostic-adrresolve | review |  | proposed | 2026-11-14T19:30:00Z |  | claude |
| edge:e-mark-adrresolve-sourceuris | review |  | proposed | 2026-11-14T19:30:00Z |  | claude |
| edge:e-drv-losslessmig-adrinplace | review |  | proposed | 2026-11-14T19:30:00Z |  | claude |
| edge:e-mark-adrinplace-sourceuris | review |  | proposed | 2026-11-14T19:30:00Z |  | claude |
| concept:concept-asr-hash-independent-identity | review | proposed | accepted | 2026-11-14T19:43:57Z | ni:///sha-256;Z6nxkuUt-AFAiYwlhX4b27TfwfzHcOZZIW8pkiWBxB0 | denisurusov |
| concept:concept-asr-store-agnostic-references | review | proposed | accepted | 2026-11-14T19:43:57Z | ni:///sha-256;Z6nxkuUt-AFAiYwlhX4b27TfwfzHcOZZIW8pkiWBxB0 | denisurusov |
| concept:concept-asr-lossless-provenance-migration | review | proposed | accepted | 2026-11-14T19:43:57Z | ni:///sha-256;Z6nxkuUt-AFAiYwlhX4b27TfwfzHcOZZIW8pkiWBxB0 | denisurusov |
| waypoint:wp-adr-ni-sha256-references | review | proposed | accepted | 2026-11-14T19:43:57Z | ni:///sha-256;Z6nxkuUt-AFAiYwlhX4b27TfwfzHcOZZIW8pkiWBxB0 | denisurusov |
| waypoint:wp-adr-store-resolve-rule | review | proposed | accepted | 2026-11-14T19:43:57Z | ni:///sha-256;Z6nxkuUt-AFAiYwlhX4b27TfwfzHcOZZIW8pkiWBxB0 | denisurusov |
| waypoint:wp-adr-in-place-ni-migration | review | proposed | accepted | 2026-11-14T19:43:57Z | ni:///sha-256;Z6nxkuUt-AFAiYwlhX4b27TfwfzHcOZZIW8pkiWBxB0 | denisurusov |
| edge:e-drv-hashident-adrniref | review | proposed | accepted | 2026-11-14T19:43:57Z | ni:///sha-256;Z6nxkuUt-AFAiYwlhX4b27TfwfzHcOZZIW8pkiWBxB0 | denisurusov |
| edge:e-drv-storeagnostic-adrniref | review | proposed | accepted | 2026-11-14T19:43:57Z | ni:///sha-256;Z6nxkuUt-AFAiYwlhX4b27TfwfzHcOZZIW8pkiWBxB0 | denisurusov |
| edge:e-mark-adrniref-sourceuris | review | proposed | accepted | 2026-11-14T19:43:57Z | ni:///sha-256;Z6nxkuUt-AFAiYwlhX4b27TfwfzHcOZZIW8pkiWBxB0 | denisurusov |
| edge:e-drv-storeagnostic-adrresolve | review | proposed | accepted | 2026-11-14T19:43:57Z | ni:///sha-256;Z6nxkuUt-AFAiYwlhX4b27TfwfzHcOZZIW8pkiWBxB0 | denisurusov |
| edge:e-mark-adrresolve-sourceuris | review | proposed | accepted | 2026-11-14T19:43:57Z | ni:///sha-256;Z6nxkuUt-AFAiYwlhX4b27TfwfzHcOZZIW8pkiWBxB0 | denisurusov |
| edge:e-drv-losslessmig-adrinplace | review | proposed | accepted | 2026-11-14T19:43:57Z | ni:///sha-256;Z6nxkuUt-AFAiYwlhX4b27TfwfzHcOZZIW8pkiWBxB0 | denisurusov |
| edge:e-mark-adrinplace-sourceuris | review | proposed | accepted | 2026-11-14T19:43:57Z | ni:///sha-256;Z6nxkuUt-AFAiYwlhX4b27TfwfzHcOZZIW8pkiWBxB0 | denisurusov |
| node:task-ni-test-migration | status | active | resolved | 2026-11-14T19:43:57Z | ni:///sha-256;Z6nxkuUt-AFAiYwlhX4b27TfwfzHcOZZIW8pkiWBxB0 | denisurusov |
| noteworthy:nw-setup-templates-crlf-on-windows | review |  | proposed | 2026-11-14T20:17:03Z |  | claude |
| edge:e-not-nirefs-setupcrlf | review |  | proposed | 2026-11-14T20:17:03Z |  | claude |
| node:task-ni-impact-analysis | status | open | resolved | 2026-11-15T00:38:05Z | ni:///sha-256;onP_gTnoiJppOVk-ocQCXUWHAkV-nCatdx3y7OqaZkY | denisurusov |
| concept:concept-two-pillars | review | accepted | proposed | 2026-11-15T00:41:12Z |  | claude |
| concept:concept-write-integrity-by-verification | review | accepted | proposed | 2026-11-15T00:41:12Z |  | claude |
| edge:e-sup-adrni-provcontent | review |  | proposed | 2026-11-15T00:41:12Z |  | claude |
| edge:e-sup-nirefs-sha256mig | review |  | proposed | 2026-11-15T00:41:12Z |  | claude |
| concept:concept-two-pillars | review | proposed | accepted | 2026-11-15T00:50:13Z | ni:///sha-256;YVRw29PATAwNb9bIm5tykn5E1cSA-oYjeJ_aCwoxp4o | denisurusov |
| concept:concept-write-integrity-by-verification | review | proposed | accepted | 2026-11-15T00:50:13Z | ni:///sha-256;YVRw29PATAwNb9bIm5tykn5E1cSA-oYjeJ_aCwoxp4o | denisurusov |
| artifact:artifact-conformance-checker | review | proposed | accepted | 2026-11-15T00:50:13Z | ni:///sha-256;YVRw29PATAwNb9bIm5tykn5E1cSA-oYjeJ_aCwoxp4o | denisurusov |
| artifact:artifact-fleet-worktree-design | review | proposed | accepted | 2026-11-15T00:50:13Z | ni:///sha-256;YVRw29PATAwNb9bIm5tykn5E1cSA-oYjeJ_aCwoxp4o | denisurusov |
| noteworthy:nw-setup-templates-crlf-on-windows | review | proposed | accepted | 2026-11-15T00:50:13Z | ni:///sha-256;YVRw29PATAwNb9bIm5tykn5E1cSA-oYjeJ_aCwoxp4o | denisurusov |
| edge:e-sup-adrni-provcontent | review | proposed | accepted | 2026-11-15T00:50:13Z | ni:///sha-256;YVRw29PATAwNb9bIm5tykn5E1cSA-oYjeJ_aCwoxp4o | denisurusov |
| edge:e-sup-nirefs-sha256mig | review | proposed | accepted | 2026-11-15T00:50:13Z | ni:///sha-256;YVRw29PATAwNb9bIm5tykn5E1cSA-oYjeJ_aCwoxp4o | denisurusov |
| edge:e-not-nirefs-setupcrlf | review | proposed | accepted | 2026-11-15T00:50:13Z | ni:///sha-256;YVRw29PATAwNb9bIm5tykn5E1cSA-oYjeJ_aCwoxp4o | denisurusov |
| node:task-sources-sha256-migration | status | open | abandoned | 2026-11-15T00:50:13Z | ni:///sha-256;YVRw29PATAwNb9bIm5tykn5E1cSA-oYjeJ_aCwoxp4o | denisurusov |
| node:task-linkedin-announce-ni-references | review |  | proposed | 2026-11-15T15:01:50Z |  | claude |
| node:task-linkedin-announce-ni-references | status |  | open | 2026-11-15T15:01:50Z |  | claude |
| edge:e-dec-usability-linkedinniref | review |  | proposed | 2026-11-15T15:01:50Z |  | claude |
| edge:e-lnk-linkedinniref-nirefs | review |  | proposed | 2026-11-15T15:01:50Z |  | claude |
| node:task-linkedin-announce-ni-references | review | proposed | accepted | 2026-11-15T15:05:34Z | ni:///sha-256;zwVHI3F1kKUfHKD92WaLOyPHoPTQEiDO0u4reGp8jAk | denisurusov |
| edge:e-dec-usability-linkedinniref | review | proposed | accepted | 2026-11-15T15:05:34Z | ni:///sha-256;zwVHI3F1kKUfHKD92WaLOyPHoPTQEiDO0u4reGp8jAk | denisurusov |
| edge:e-lnk-linkedinniref-nirefs | review | proposed | accepted | 2026-11-15T15:05:34Z | ni:///sha-256;zwVHI3F1kKUfHKD92WaLOyPHoPTQEiDO0u4reGp8jAk | denisurusov |
| concept:concept-asr-hash-independent-identity | review | accepted | proposed | 2026-11-15T15:17:34Z |  | claude |
| concept:concept-asr-hash-independent-identity | review | proposed | accepted | 2026-11-15T15:19:26Z | ni:///sha-256;6HDClW0nHGtvOv8V-O5LVRe948OwTDD38W9LCp_Yhwc | denisurusov |
| node:task-ni-walkthrough-recapture | review |  | proposed | 2026-11-15T15:25:03Z |  | claude |
| node:task-ni-walkthrough-recapture | status |  | open | 2026-11-15T15:25:03Z |  | claude |
| edge:e-dec-nirefs-walkthrough | review |  | proposed | 2026-11-15T15:25:03Z |  | claude |
| node:task-ni-walkthrough-recapture | review | proposed | accepted | 2026-11-15T15:28:12Z | ni:///sha-256;L2HVhz6saqj_do5eknTfWpzya1T2C4gfq3DJAOkVamY | denisurusov |
| edge:e-dec-nirefs-walkthrough | review | proposed | accepted | 2026-11-15T15:28:12Z | ni:///sha-256;L2HVhz6saqj_do5eknTfWpzya1T2C4gfq3DJAOkVamY | denisurusov |
| waypoint:wp-init-store-block-opt-in | review |  | proposed | 2026-11-15T15:28:12Z |  | claude |
| edge:e-mark-initstore-nirefs | review |  | proposed | 2026-11-15T15:28:12Z |  | claude |
| waypoint:wp-init-store-block-opt-in | review | proposed | accepted | 2026-11-15T15:55:49Z | ni:///sha-256;VybP-MOxzfvsDebYQKizy1CmRbyFZUEpDuNWQAcwBJM | denisurusov |
| edge:e-mark-initstore-nirefs | review | proposed | accepted | 2026-11-15T15:55:49Z | ni:///sha-256;VybP-MOxzfvsDebYQKizy1CmRbyFZUEpDuNWQAcwBJM | denisurusov |
| noteworthy:nw-migrate-ni-table-blank-line | review |  | proposed | 2026-11-15T16:09:54Z |  | claude |
| edge:e-not-nirefs-migrateblankline | review |  | proposed | 2026-11-15T16:09:54Z |  | claude |
| noteworthy:nw-migrate-ni-table-blank-line | review | proposed | accepted | 2026-11-15T16:11:33Z | ni:///sha-256;NM152tReVwEg1nLedVtjVYMEY6OnCGPtnavjGTu3dLE | denisurusov |
| edge:e-not-nirefs-migrateblankline | review | proposed | accepted | 2026-11-15T16:11:33Z | ni:///sha-256;NM152tReVwEg1nLedVtjVYMEY6OnCGPtnavjGTu3dLE | denisurusov |
| node:task-linkedin-announce-ni-references | status | open | resolved | 2026-11-15T16:57:46Z | ni:///sha-256;FX4SXiM6wNIk5uPqPhMtzllRqAkKbqbuIKYUdddzW-Y | denisurusov |
| noteworthy:nw-revision-of-bound-entity-blocked | review |  | proposed | 2026-11-15T16:57:46Z |  | claude |
| edge:e-not-acceptbeforework-revisionblocked | review |  | proposed | 2026-11-15T16:57:46Z |  | claude |
| noteworthy:nw-revision-of-bound-entity-blocked | review | proposed | accepted | 2026-11-15T17:00:55Z | ni:///sha-256;daaKhmvMC5qP1Gv-GlE2HA4BntmV4E6jKpnHqQXT_0A | denisurusov |
| edge:e-not-acceptbeforework-revisionblocked | review | proposed | accepted | 2026-11-15T17:00:55Z | ni:///sha-256;daaKhmvMC5qP1Gv-GlE2HA4BntmV4E6jKpnHqQXT_0A | denisurusov |
| node:task-ni-walkthrough-recapture | status | open | resolved | 2026-11-15T17:24:22Z | ni:///sha-256;rvHkVkDkRlciuOxg0motWmMvFeidffnoTBsnKStigy0 | denisurusov |
| node:task-view-wrap-long-paths | review |  | proposed | 2026-11-15T17:24:22Z |  | claude |
| node:task-view-wrap-long-paths | status |  | open | 2026-11-15T17:24:22Z |  | claude |
| edge:e-dec-nirefs-wrappaths | review |  | proposed | 2026-11-15T17:24:22Z |  | claude |
| node:task-view-wrap-long-paths | review | proposed | accepted | 2026-11-15T17:25:32Z | ni:///sha-256;jh-ooBg5x2rf3k2MZ5oruirbe__ITnzQiQ-NKmqFytI | denisurusov |
| edge:e-dec-nirefs-wrappaths | review | proposed | accepted | 2026-11-15T17:25:32Z | ni:///sha-256;jh-ooBg5x2rf3k2MZ5oruirbe__ITnzQiQ-NKmqFytI | denisurusov |
| node:task-view-wrap-long-paths | status | open | resolved | 2026-11-15T17:28:26Z | ni:///sha-256;5p2Pnx9o4UZtNFNR-um9loOlwNyZeSI-n1mmkohmwAg | denisurusov |
| node:task-ni-walkthrough-recapture | status | resolved | active | 2026-11-15T17:59:42Z | ni:///sha-256;DjO_mdwFlMab2azpNrScwkryX4HaKuDYH4185ZOaH6w | denisurusov |
| node:task-ni-walkthrough-recapture | status | active | resolved | 2026-11-15T18:13:17Z | ni:///sha-256;_soaew88VzPU0L8cMUZH8h8gqGFMdrsiEYHl3TaZLdg | denisurusov |
| noteworthy:nw-legacy-ref-error-in-ni-instances | review |  | proposed | 2026-11-15T19:10:23Z |  | claude |
| edge:e-not-nirefs-legacyreferror | review |  | proposed | 2026-11-15T19:10:23Z |  | claude |
| noteworthy:nw-legacy-ref-error-in-ni-instances | review | proposed | accepted | 2026-11-15T19:21:34Z | ni:///sha-256;KBfvoecQOAhWecsyleGRH6Ut0lELczIOFC-8wLXeZfc | denisurusov |
| edge:e-not-nirefs-legacyreferror | review | proposed | accepted | 2026-11-15T19:21:34Z | ni:///sha-256;KBfvoecQOAhWecsyleGRH6Ut0lELczIOFC-8wLXeZfc | denisurusov |
| node:task-ui-clickable-source-refs | review |  | proposed | 2026-11-21T02:25:00Z |  | claude |
| node:task-ui-clickable-source-refs | status |  | open | 2026-11-21T02:25:00Z |  | claude |
| edge:e-dec-usability-clickrefs | review |  | proposed | 2026-11-21T02:25:00Z |  | claude |
| node:task-ui-clickable-source-refs | review | proposed | accepted | 2026-11-21T02:31:00Z | ni:///sha-256;cImnk8NHWfIwRNG4Y2bOXs2_IniSWe_7gUFmUjjAnvQ | denisurusov |
| edge:e-dec-usability-clickrefs | review | proposed | accepted | 2026-11-21T02:31:00Z | ni:///sha-256;cImnk8NHWfIwRNG4Y2bOXs2_IniSWe_7gUFmUjjAnvQ | denisurusov |
| node:task-ui-atom-neighborhood-graph | review |  | proposed | 2026-11-21T02:25:00Z |  | claude |
| node:task-ui-atom-neighborhood-graph | status |  | open | 2026-11-21T02:25:00Z |  | claude |
| edge:e-dec-usability-neighborhood | review |  | proposed | 2026-11-21T02:25:00Z |  | claude |
| edge:e-links-neighborhood-edgetraversal | review |  | proposed | 2026-11-21T02:25:00Z |  | claude |
| node:task-ui-atom-neighborhood-graph | review | proposed | accepted | 2026-11-21T02:57:00Z | ni:///sha-256;a9D63AMCkBPwE8dPGvprK_zjcx2Y56o9XmcLCAlJ7wE | denisurusov |
| edge:e-dec-usability-neighborhood | review | proposed | accepted | 2026-11-21T02:57:00Z | ni:///sha-256;a9D63AMCkBPwE8dPGvprK_zjcx2Y56o9XmcLCAlJ7wE | denisurusov |
| edge:e-links-neighborhood-edgetraversal | review | proposed | accepted | 2026-11-21T02:57:00Z | ni:///sha-256;a9D63AMCkBPwE8dPGvprK_zjcx2Y56o9XmcLCAlJ7wE | denisurusov |
| node:task-ui-clickable-source-refs | status | open | resolved | 2026-11-21T14:33:08Z |  | denisurusov |
| node:task-review-noteworthy-status | review |  | proposed | 2026-11-21T14:33:27Z |  | claude |
| node:task-review-noteworthy-status | status |  | open | 2026-11-21T14:33:27Z |  | claude |
| edge:e-dec-curated-nwstatus | review |  | proposed | 2026-11-21T14:33:27Z |  | claude |
| noteworthy:nw-connections-list-default-graph-toggle | review |  | proposed | 2026-11-21T14:46:38Z |  | claude |
| edge:e-notes-neighborhood-listtoggle | review |  | proposed | 2026-11-21T14:46:38Z |  | claude |
| noteworthy:nw-connections-list-default-graph-toggle | review | proposed | accepted | 2026-11-21T15:18:38Z |  | denisurusov |
| edge:e-notes-neighborhood-listtoggle | review | proposed | accepted | 2026-11-21T15:18:38Z |  | denisurusov |
| noteworthy:nw-connections-list-popout-graph | review |  | proposed | 2026-11-21T15:19:49Z |  | claude |
| edge:e-notes-neighborhood-listpopout | review |  | proposed | 2026-11-21T15:19:49Z |  | claude |
| edge:e-sup-listpopout-listtoggle | review |  | proposed | 2026-11-21T15:19:49Z |  | claude |
| noteworthy:nw-popout-overlay-browser-layout | review |  | proposed | 2026-11-21T15:19:49Z |  | claude |
| noteworthy:nw-popout-overlay-browser-layout | review | proposed | accepted | 2026-11-21T15:19:49Z | ni:///sha-256;pWZuS224nZ9ay2z6P95IyHMA6k9_rLyUqfKnhq8b3R0 | denisurusov |
| edge:e-notes-neighborhood-popoutlayout | review |  | proposed | 2026-11-21T15:19:49Z |  | claude |
| edge:e-notes-neighborhood-popoutlayout | review | proposed | accepted | 2026-11-21T15:19:49Z | ni:///sha-256;pWZuS224nZ9ay2z6P95IyHMA6k9_rLyUqfKnhq8b3R0 | denisurusov |
| noteworthy:nw-connections-list-popout-graph | review | proposed | accepted | 2026-11-21T15:21:57Z |  | denisurusov |
| edge:e-notes-neighborhood-listpopout | review | proposed | accepted | 2026-11-21T15:21:57Z |  | denisurusov |
| edge:e-sup-listpopout-listtoggle | review | proposed | accepted | 2026-11-21T15:21:57Z |  | denisurusov |
| node:task-ui-atom-neighborhood-graph | status | open | resolved | 2026-11-21T15:23:14Z |  | denisurusov |
| waypoint:wp-plugin-release-0-0-17 | review |  | proposed | 2026-11-21T15:31:48Z | ni:///sha-256;b8Iqn0qeuG3VJz0d_l3wYDMyV_2_vdBHv8voR7glEfU | claude |
| edge:e-mark-clickrefs-release017 | review |  | proposed | 2026-11-21T15:31:48Z | ni:///sha-256;b8Iqn0qeuG3VJz0d_l3wYDMyV_2_vdBHv8voR7glEfU | claude |
| edge:e-mark-neighborhood-release017 | review |  | proposed | 2026-11-21T15:31:48Z | ni:///sha-256;b8Iqn0qeuG3VJz0d_l3wYDMyV_2_vdBHv8voR7glEfU | claude |
| waypoint:wp-plugin-release-0-0-18 | review |  | proposed | 2026-11-21T16:14:28Z | ni:///sha-256;377XHpk_0QHVEwOBnLByxeLv32mQDtIcIhWaDOLP4gk | claude |
| edge:e-mark-clickrefs-release018 | review |  | proposed | 2026-11-21T16:14:28Z | ni:///sha-256;377XHpk_0QHVEwOBnLByxeLv32mQDtIcIhWaDOLP4gk | claude |
| waypoint:wp-plugin-release-0-0-18 | review | proposed | accepted | 2026-11-21T16:15:48Z |  | denisurusov |
| edge:e-mark-clickrefs-release018 | review | proposed | accepted | 2026-11-21T16:15:48Z |  | denisurusov |
| node:task-linkedin-announce-graph-view | review |  | proposed | 2026-11-21T16:31:48Z | ni:///sha-256;C1iTk57l0M2WmhFXAhVJvWdnu7zgiuxYlWgB1YdXP44 | claude |
| node:task-linkedin-announce-graph-view | status |  | open | 2026-11-21T16:31:48Z | ni:///sha-256;C1iTk57l0M2WmhFXAhVJvWdnu7zgiuxYlWgB1YdXP44 | claude |
| edge:e-dec-usability-linkedingraphview | review |  | proposed | 2026-11-21T16:31:48Z | ni:///sha-256;C1iTk57l0M2WmhFXAhVJvWdnu7zgiuxYlWgB1YdXP44 | claude |
| edge:e-lnk-linkedingraphview-clickrefs | review |  | proposed | 2026-11-21T16:31:48Z | ni:///sha-256;C1iTk57l0M2WmhFXAhVJvWdnu7zgiuxYlWgB1YdXP44 | claude |
| edge:e-lnk-linkedingraphview-neighborhood | review |  | proposed | 2026-11-21T16:31:48Z | ni:///sha-256;C1iTk57l0M2WmhFXAhVJvWdnu7zgiuxYlWgB1YdXP44 | claude |
| node:task-linkedin-announce-graph-view | review | proposed | accepted | 2026-11-21T16:37:40Z | ni:///sha-256;yrFZ54TxGTxQjZbSxbTcjnv6TkUlQJ6E6grook_NO3o | denisurusov |
| edge:e-dec-usability-linkedingraphview | review | proposed | accepted | 2026-11-21T16:37:40Z | ni:///sha-256;yrFZ54TxGTxQjZbSxbTcjnv6TkUlQJ6E6grook_NO3o | denisurusov |
| edge:e-lnk-linkedingraphview-clickrefs | review | proposed | accepted | 2026-11-21T16:37:40Z | ni:///sha-256;yrFZ54TxGTxQjZbSxbTcjnv6TkUlQJ6E6grook_NO3o | denisurusov |
| edge:e-lnk-linkedingraphview-neighborhood | review | proposed | accepted | 2026-11-21T16:37:40Z | ni:///sha-256;yrFZ54TxGTxQjZbSxbTcjnv6TkUlQJ6E6grook_NO3o | denisurusov |
| node:task-linkedin-announce-graph-view | status | open | resolved | 2026-11-21T16:49:31Z | ni:///sha-256;XN4hU8lerFXpfuGTC7dsygA_1s42XVdhhx-3u5SCWL8 | denisurusov |
| node:task-fleet-design-docs-placement | status | active | resolved | 2026-11-22T15:31:00Z | ni:///sha-256;pTmcp6qNLK_BjliyphVhxkEG0QYVqVsAfYb9bp2FCoU | denisurusov |
| node:task-ni-references | status | open | resolved | 2026-11-22T15:31:00Z | ni:///sha-256;pTmcp6qNLK_BjliyphVhxkEG0QYVqVsAfYb9bp2FCoU | denisurusov |
| node:task-setup-init-check-policy-fields | status | open | resolved | 2026-11-22T15:31:00Z | ni:///sha-256;pTmcp6qNLK_BjliyphVhxkEG0QYVqVsAfYb9bp2FCoU | denisurusov |
| node:task-binding-gap-audit | status | open | resolved | 2026-11-22T15:31:00Z | ni:///sha-256;pTmcp6qNLK_BjliyphVhxkEG0QYVqVsAfYb9bp2FCoU | denisurusov |
| node:investigation-source-uris | status | active | resolved | 2026-11-22T15:33:19Z | ni:///sha-256;PzosYcK5gnWxBKjK5V-Clu57r9oB6VIkVKRuX6re6Z8 | denisurusov |
| node:investigation-task-pr-map | review |  | proposed | 2026-11-22T15:44:03Z | ni:///sha-256;V4ue5VrR-HzhOFhkTtP6xvzqKqDGszyxRwY0MkHjWII | claude |
| node:investigation-task-pr-map | status |  | open | 2026-11-22T15:44:03Z | ni:///sha-256;V4ue5VrR-HzhOFhkTtP6xvzqKqDGszyxRwY0MkHjWII | claude |
| edge:e-dec-accountability-taskprmap | review |  | proposed | 2026-11-22T15:44:03Z | ni:///sha-256;V4ue5VrR-HzhOFhkTtP6xvzqKqDGszyxRwY0MkHjWII | claude |
| node:investigation-task-pr-map | review | proposed | accepted | 2026-11-22T15:51:12Z | ni:///sha-256;wMWFdRbYyppZe5_yoQo672I1SWR61l9FjfdsCnufdc8 | denisurusov |
| edge:e-dec-accountability-taskprmap | review | proposed | accepted | 2026-11-22T15:51:12Z | ni:///sha-256;wMWFdRbYyppZe5_yoQo672I1SWR61l9FjfdsCnufdc8 | denisurusov |
| node:task-ui-footer-write-actions | status | open | resolved | 2026-11-22T15:51:26Z | ni:///sha-256;wMWFdRbYyppZe5_yoQo672I1SWR61l9FjfdsCnufdc8 | denisurusov |
| node:task-review-unit-log | review |  | proposed | 2026-11-22T16:44:55Z | ni:///sha-256;9T50L83o1_4jb1fTgumyngCBEDVpGnCuM1i5kzBikkY | claude |
| node:task-review-unit-log | status |  | open | 2026-11-22T16:44:55Z | ni:///sha-256;9T50L83o1_4jb1fTgumyngCBEDVpGnCuM1i5kzBikkY | claude |
| noteworthy:nw-task-pr-map-derivable | review |  | proposed | 2026-11-22T16:44:55Z | ni:///sha-256;9T50L83o1_4jb1fTgumyngCBEDVpGnCuM1i5kzBikkY | claude |
| edge:e-dec-taskprmap-reviewunitlog | review |  | proposed | 2026-11-22T16:44:55Z | ni:///sha-256;9T50L83o1_4jb1fTgumyngCBEDVpGnCuM1i5kzBikkY | claude |
| edge:e-not-taskprmap-derivable | review |  | proposed | 2026-11-22T16:44:55Z | ni:///sha-256;9T50L83o1_4jb1fTgumyngCBEDVpGnCuM1i5kzBikkY | claude |
| node:task-review-unit-log | review | proposed | accepted | 2026-11-22T16:45:43Z | ni:///sha-256;K0uxvR9QCLUcCHINGqgi7hm_G-gynvyUZPPT7wNKl7U | denisurusov |
| noteworthy:nw-task-pr-map-derivable | review | proposed | accepted | 2026-11-22T16:45:43Z | ni:///sha-256;K0uxvR9QCLUcCHINGqgi7hm_G-gynvyUZPPT7wNKl7U | denisurusov |
| edge:e-dec-taskprmap-reviewunitlog | review | proposed | accepted | 2026-11-22T16:45:43Z | ni:///sha-256;K0uxvR9QCLUcCHINGqgi7hm_G-gynvyUZPPT7wNKl7U | denisurusov |
| edge:e-not-taskprmap-derivable | review | proposed | accepted | 2026-11-22T16:45:43Z | ni:///sha-256;K0uxvR9QCLUcCHINGqgi7hm_G-gynvyUZPPT7wNKl7U | denisurusov |
| node:investigation-task-pr-map | status | open | active | 2026-11-22T16:45:43Z | ni:///sha-256;K0uxvR9QCLUcCHINGqgi7hm_G-gynvyUZPPT7wNKl7U | denisurusov |
| node:task-review-unit-log | status | open | resolved | 2026-11-22T16:55:37Z | ni:///sha-256;rc4agXli4Z9005KNuIvrWZuc0jCX7tiysh1cTDLvYME | denisurusov |
| noteworthy:nw-direct-commits-recorded | review |  | proposed | 2026-11-22T18:21:29Z | ni:///sha-256;2xV_ye3RaBbCbZwO8SC4IrFAK5qeUEHfvKZhIXrSFaM | claude |
| edge:e-not-taskprmap-directcommits | review |  | proposed | 2026-11-22T18:21:29Z | ni:///sha-256;2xV_ye3RaBbCbZwO8SC4IrFAK5qeUEHfvKZhIXrSFaM | claude |
| noteworthy:nw-direct-commits-recorded | review | proposed | accepted | 2026-11-22T18:21:29Z | ni:///sha-256;2xV_ye3RaBbCbZwO8SC4IrFAK5qeUEHfvKZhIXrSFaM | denisurusov |
| edge:e-not-taskprmap-directcommits | review | proposed | accepted | 2026-11-22T18:21:29Z | ni:///sha-256;2xV_ye3RaBbCbZwO8SC4IrFAK5qeUEHfvKZhIXrSFaM | denisurusov |
| node:task-review-unit-direct-rows | review |  | proposed | 2026-11-22T18:49:13Z | ni:///sha-256;wFlEqUaI0PGZ1CcxBpuUt0QNJX63-6ZfT5doBMllDM4 | claude |
| node:task-review-unit-direct-rows | status |  | open | 2026-11-22T18:49:13Z | ni:///sha-256;wFlEqUaI0PGZ1CcxBpuUt0QNJX63-6ZfT5doBMllDM4 | claude |
| edge:e-dec-taskprmap-directrows | review |  | proposed | 2026-11-22T18:49:13Z | ni:///sha-256;wFlEqUaI0PGZ1CcxBpuUt0QNJX63-6ZfT5doBMllDM4 | claude |
| node:task-review-unit-direct-rows | review | proposed | accepted | 2026-11-22T18:50:42Z | ni:///sha-256;NRiciRH9GlX7vzHVSSkF6Oo-UlVEM9_jAuvzcWgCeHw | denisurusov |
| edge:e-dec-taskprmap-directrows | review | proposed | accepted | 2026-11-22T18:50:42Z | ni:///sha-256;NRiciRH9GlX7vzHVSSkF6Oo-UlVEM9_jAuvzcWgCeHw | denisurusov |
| node:task-review-unit-direct-rows | status | open | active | 2026-11-22T18:50:42Z | ni:///sha-256;NRiciRH9GlX7vzHVSSkF6Oo-UlVEM9_jAuvzcWgCeHw | denisurusov |
| noteworthy:nw-landed-commit-recorded | review |  | proposed | 2026-11-22T18:57:09Z | ni:///sha-256;P9MeQFLRAKNLz0vbvCXoQRFjgQCl9pWeVVqHNdaAsZk | claude |
| node:task-review-unit-landed-commits | review |  | proposed | 2026-11-22T18:57:09Z | ni:///sha-256;P9MeQFLRAKNLz0vbvCXoQRFjgQCl9pWeVVqHNdaAsZk | claude |
| node:task-review-unit-landed-commits | status |  | open | 2026-11-22T18:57:09Z | ni:///sha-256;P9MeQFLRAKNLz0vbvCXoQRFjgQCl9pWeVVqHNdaAsZk | claude |
| edge:e-not-taskprmap-landedcommit | review |  | proposed | 2026-11-22T18:57:09Z | ni:///sha-256;P9MeQFLRAKNLz0vbvCXoQRFjgQCl9pWeVVqHNdaAsZk | claude |
| edge:e-dec-taskprmap-landedcommits | review |  | proposed | 2026-11-22T18:57:09Z | ni:///sha-256;P9MeQFLRAKNLz0vbvCXoQRFjgQCl9pWeVVqHNdaAsZk | claude |
| noteworthy:nw-landed-commit-recorded | review | proposed | accepted | 2026-11-22T18:57:09Z | ni:///sha-256;P9MeQFLRAKNLz0vbvCXoQRFjgQCl9pWeVVqHNdaAsZk | denisurusov |
| node:task-review-unit-landed-commits | review | proposed | accepted | 2026-11-22T18:57:09Z | ni:///sha-256;P9MeQFLRAKNLz0vbvCXoQRFjgQCl9pWeVVqHNdaAsZk | denisurusov |
| edge:e-not-taskprmap-landedcommit | review | proposed | accepted | 2026-11-22T18:57:09Z | ni:///sha-256;P9MeQFLRAKNLz0vbvCXoQRFjgQCl9pWeVVqHNdaAsZk | denisurusov |
| edge:e-dec-taskprmap-landedcommits | review | proposed | accepted | 2026-11-22T18:57:09Z | ni:///sha-256;P9MeQFLRAKNLz0vbvCXoQRFjgQCl9pWeVVqHNdaAsZk | denisurusov |
| node:task-review-unit-landed-commits | status | open | active | 2026-11-22T18:57:09Z | ni:///sha-256;P9MeQFLRAKNLz0vbvCXoQRFjgQCl9pWeVVqHNdaAsZk | denisurusov |
| node:task-review-unit-direct-rows | status | active | resolved | 2026-11-22T19:09:07Z | ni:///sha-256;OPWGouAQ4vRkGxZj9n5yO78W7-pQzmz39avYHf3VzMo | denisurusov |
| node:task-review-unit-landed-commits | status | active | resolved | 2026-11-22T19:09:07Z | ni:///sha-256;OPWGouAQ4vRkGxZj9n5yO78W7-pQzmz39avYHf3VzMo | denisurusov |
| node:investigation-task-pr-map | status | active | resolved | 2026-11-22T19:54:22Z | ni:///sha-256;Grv0d6JphVeoGcG0x0mrLAtGhqHY73f-Y2U9cJAnfJs | denisurusov |
| node:task-conformance-ships-review-units | review |  | proposed | 2026-11-22T20:03:58Z | ni:///sha-256;A2lm119EuIdXNXYc9d_y3_QFMo0mByp2aPx3WJrMYj0 | claude |
| node:task-conformance-ships-review-units | status |  | open | 2026-11-22T20:03:58Z | ni:///sha-256;A2lm119EuIdXNXYc9d_y3_QFMo0mByp2aPx3WJrMYj0 | claude |
| edge:e-dec-adoption-conformancereviewunits | review |  | proposed | 2026-11-22T20:03:58Z | ni:///sha-256;A2lm119EuIdXNXYc9d_y3_QFMo0mByp2aPx3WJrMYj0 | claude |
| node:task-conformance-ships-review-units | review | proposed | accepted | 2026-11-22T20:03:58Z | ni:///sha-256;A2lm119EuIdXNXYc9d_y3_QFMo0mByp2aPx3WJrMYj0 | denisurusov |
| edge:e-dec-adoption-conformancereviewunits | review | proposed | accepted | 2026-11-22T20:03:58Z | ni:///sha-256;A2lm119EuIdXNXYc9d_y3_QFMo0mByp2aPx3WJrMYj0 | denisurusov |
| node:task-conformance-ships-review-units | status | open | active | 2026-11-22T20:03:58Z | ni:///sha-256;A2lm119EuIdXNXYc9d_y3_QFMo0mByp2aPx3WJrMYj0 | denisurusov |
| node:task-conformance-ships-review-units | status | active | resolved | 2026-11-22T20:07:33Z | ni:///sha-256;hIfiO1jOjDwcnE3CKKemGs8L45Ec-Mkyrg1qrKDQuvo | denisurusov |
| node:task-deck-refresh-ni-review-units | review |  | proposed | 2026-11-22T20:42:29Z | ni:///sha-256;aLddcpZlOgCsqnO_1WfiSum0hA4yZAWpSEsXLxOvaOQ | claude |
| node:task-deck-refresh-ni-review-units | status |  | open | 2026-11-22T20:42:29Z | ni:///sha-256;aLddcpZlOgCsqnO_1WfiSum0hA4yZAWpSEsXLxOvaOQ | claude |
| edge:e-dec-adoption-deckrefresh | review |  | proposed | 2026-11-22T20:42:29Z | ni:///sha-256;aLddcpZlOgCsqnO_1WfiSum0hA4yZAWpSEsXLxOvaOQ | claude |
| node:task-deck-refresh-ni-review-units | review | proposed | accepted | 2026-11-22T20:42:29Z | ni:///sha-256;aLddcpZlOgCsqnO_1WfiSum0hA4yZAWpSEsXLxOvaOQ | denisurusov |
| edge:e-dec-adoption-deckrefresh | review | proposed | accepted | 2026-11-22T20:42:29Z | ni:///sha-256;aLddcpZlOgCsqnO_1WfiSum0hA4yZAWpSEsXLxOvaOQ | denisurusov |
| node:task-deck-refresh-ni-review-units | status | open | active | 2026-11-22T20:42:29Z | ni:///sha-256;aLddcpZlOgCsqnO_1WfiSum0hA4yZAWpSEsXLxOvaOQ | denisurusov |
| node:task-deck-refresh-ni-review-units | status | active | resolved | 2026-11-22T20:51:38Z | ni:///sha-256;5m5bdLjvXgBpqthirGoU1r-ExFO8pAku0dSfE58YdFU | denisurusov |
| node:task-review-units-rest-fallback | review |  | proposed | 2026-11-22T21:00:39Z | ni:///sha-256;7fDk8KRnrurwcVIAX4yj0zd3K7wkWqIOae7DthaIgLM | claude |
| node:task-review-units-rest-fallback | status |  | open | 2026-11-22T21:00:39Z | ni:///sha-256;7fDk8KRnrurwcVIAX4yj0zd3K7wkWqIOae7DthaIgLM | claude |
| edge:e-dec-taskprmap-restfallback | review |  | proposed | 2026-11-22T21:00:39Z | ni:///sha-256;7fDk8KRnrurwcVIAX4yj0zd3K7wkWqIOae7DthaIgLM | claude |
| node:task-review-units-rest-fallback | review | proposed | accepted | 2026-11-22T21:00:39Z | ni:///sha-256;7fDk8KRnrurwcVIAX4yj0zd3K7wkWqIOae7DthaIgLM | denisurusov |
| edge:e-dec-taskprmap-restfallback | review | proposed | accepted | 2026-11-22T21:00:39Z | ni:///sha-256;7fDk8KRnrurwcVIAX4yj0zd3K7wkWqIOae7DthaIgLM | denisurusov |
| node:task-review-units-rest-fallback | status | open | active | 2026-11-22T21:00:39Z | ni:///sha-256;7fDk8KRnrurwcVIAX4yj0zd3K7wkWqIOae7DthaIgLM | denisurusov |
| node:task-init-check-line-endings | review |  | proposed | 2026-11-22T21:00:34Z | ni:///sha-256;EQs9660ddc3yPRim-Bbln4eQroqre0tsoLwctqt1uUI | claude |
| node:task-init-check-line-endings | status |  | open | 2026-11-22T21:00:34Z | ni:///sha-256;EQs9660ddc3yPRim-Bbln4eQroqre0tsoLwctqt1uUI | claude |
| edge:e-dec-adoption-initchecklineendings | review |  | proposed | 2026-11-22T21:00:34Z | ni:///sha-256;EQs9660ddc3yPRim-Bbln4eQroqre0tsoLwctqt1uUI | claude |
| node:task-init-check-line-endings | review | proposed | accepted | 2026-11-22T21:00:34Z | ni:///sha-256;EQs9660ddc3yPRim-Bbln4eQroqre0tsoLwctqt1uUI | denisurusov |
| edge:e-dec-adoption-initchecklineendings | review | proposed | accepted | 2026-11-22T21:00:34Z | ni:///sha-256;EQs9660ddc3yPRim-Bbln4eQroqre0tsoLwctqt1uUI | denisurusov |
| node:task-init-check-line-endings | status | open | resolved | 2026-11-22T21:08:12Z | ni:///sha-256;v6eLNWWVzYJQ5S1UO-IsB4rStwGZiv128s2SFmZv6sA | denisurusov |
| node:task-review-units-rest-fallback | status | active | resolved | 2026-11-22T21:11:22Z | ni:///sha-256;VT0l_uN0rl0Z15o7FXTLRYfv-qSTOSqgaFLkoQRt5k0 | denisurusov |
| node:task-review-units-graphql-error | review |  | proposed | 2026-11-22T21:52:22Z | ni:///sha-256;xR2twISr5zepWtPHieE0dfYF_YP_RtzRFbnzuA28gWo | claude |
| node:task-review-units-graphql-error | status |  | open | 2026-11-22T21:52:22Z | ni:///sha-256;xR2twISr5zepWtPHieE0dfYF_YP_RtzRFbnzuA28gWo | claude |
| edge:e-dec-taskprmap-graphqlerror | review |  | proposed | 2026-11-22T21:52:22Z | ni:///sha-256;xR2twISr5zepWtPHieE0dfYF_YP_RtzRFbnzuA28gWo | claude |
| node:task-review-units-graphql-error | review | proposed | accepted | 2026-11-23T01:23:52Z | ni:///sha-256;jmECamA7bhNzx-NdizY2mmoy6C7N_l22Uf1UgjEcz5k | denisurusov |
| edge:e-dec-taskprmap-graphqlerror | review | proposed | accepted | 2026-11-23T01:23:52Z | ni:///sha-256;jmECamA7bhNzx-NdizY2mmoy6C7N_l22Uf1UgjEcz5k | denisurusov |
| node:task-review-units-graphql-error | status | open | active | 2026-11-23T01:23:52Z | ni:///sha-256;jmECamA7bhNzx-NdizY2mmoy6C7N_l22Uf1UgjEcz5k | denisurusov |
| node:task-review-units-graphql-error | status | active | resolved | 2026-11-23T01:29:20Z | ni:///sha-256;-JF9esqLGGVGyn6ZnbAh6K4Hd6AW0ux8MFTMoqYR3Vs | denisurusov |
| node:task-review-units-rest-error | review |  | proposed | 2026-11-23T01:29:20Z | ni:///sha-256;-JF9esqLGGVGyn6ZnbAh6K4Hd6AW0ux8MFTMoqYR3Vs | claude |
| node:task-review-units-rest-error | status |  | open | 2026-11-23T01:29:20Z | ni:///sha-256;-JF9esqLGGVGyn6ZnbAh6K4Hd6AW0ux8MFTMoqYR3Vs | claude |
| edge:e-dec-taskprmap-resterror | review |  | proposed | 2026-11-23T01:29:20Z | ni:///sha-256;-JF9esqLGGVGyn6ZnbAh6K4Hd6AW0ux8MFTMoqYR3Vs | claude |
| node:task-session-hook-last-checkpoint | review |  | proposed | 2026-11-23T01:29:20Z | ni:///sha-256;-JF9esqLGGVGyn6ZnbAh6K4Hd6AW0ux8MFTMoqYR3Vs | claude |
| node:task-session-hook-last-checkpoint | status |  | open | 2026-11-23T01:29:20Z | ni:///sha-256;-JF9esqLGGVGyn6ZnbAh6K4Hd6AW0ux8MFTMoqYR3Vs | claude |
| edge:e-dec-usability-hooklastcheckpoint | review |  | proposed | 2026-11-23T01:29:20Z | ni:///sha-256;-JF9esqLGGVGyn6ZnbAh6K4Hd6AW0ux8MFTMoqYR3Vs | claude |
| node:task-review-units-rest-error | review | proposed | accepted | 2026-11-23T01:41:44Z | ni:///sha-256;pnf3FAgXTyZY0foaQsl4_7xf5UjLmm1Tn5LuSXwJkdo | denisurusov |
| edge:e-dec-taskprmap-resterror | review | proposed | accepted | 2026-11-23T01:41:44Z | ni:///sha-256;pnf3FAgXTyZY0foaQsl4_7xf5UjLmm1Tn5LuSXwJkdo | denisurusov |
| node:task-session-hook-last-checkpoint | review | proposed | accepted | 2026-11-23T01:41:44Z | ni:///sha-256;pnf3FAgXTyZY0foaQsl4_7xf5UjLmm1Tn5LuSXwJkdo | denisurusov |
| edge:e-dec-usability-hooklastcheckpoint | review | proposed | accepted | 2026-11-23T01:41:44Z | ni:///sha-256;pnf3FAgXTyZY0foaQsl4_7xf5UjLmm1Tn5LuSXwJkdo | denisurusov |
| node:task-konspektor-extension | review |  | proposed | 2026-12-04T19:06:10Z | ni:///sha-256;FQAyKp8U8moL16vjFbtas_LPxr7znoX1Ek7EW_BeFDM | claude |
| node:task-konspektor-extension | status |  | active | 2026-12-04T19:06:10Z | ni:///sha-256;FQAyKp8U8moL16vjFbtas_LPxr7znoX1Ek7EW_BeFDM | claude |
| artifact:artifact-konspektor | review |  | proposed | 2026-12-04T19:06:10Z | ni:///sha-256;FQAyKp8U8moL16vjFbtas_LPxr7znoX1Ek7EW_BeFDM | claude |
| edge:e-dec-observability-konspektor | review |  | proposed | 2026-12-04T19:06:10Z | ni:///sha-256;FQAyKp8U8moL16vjFbtas_LPxr7znoX1Ek7EW_BeFDM | claude |
| edge:e-prod-konspektor | review |  | proposed | 2026-12-04T19:06:10Z | ni:///sha-256;FQAyKp8U8moL16vjFbtas_LPxr7znoX1Ek7EW_BeFDM | claude |
| node:task-konspektor-extension | review | proposed | accepted | 2026-12-04T19:06:10Z | ni:///sha-256;8iHFV8NJ7373H6GGzWODtuJVzdhWqCO5LciqWwjOqA4 | denisurusov |
| artifact:artifact-konspektor | review | proposed | accepted | 2026-12-04T19:06:10Z | ni:///sha-256;8iHFV8NJ7373H6GGzWODtuJVzdhWqCO5LciqWwjOqA4 | denisurusov |
| edge:e-dec-observability-konspektor | review | proposed | accepted | 2026-12-04T19:06:10Z | ni:///sha-256;8iHFV8NJ7373H6GGzWODtuJVzdhWqCO5LciqWwjOqA4 | denisurusov |
| edge:e-prod-konspektor | review | proposed | accepted | 2026-12-04T19:06:10Z | ni:///sha-256;8iHFV8NJ7373H6GGzWODtuJVzdhWqCO5LciqWwjOqA4 | denisurusov |
| node:task-konspektor-extension | status | active | resolved | 2026-12-04T19:24:58Z | ni:///sha-256;LrVyCdcDgT7g4p-fUBkqMYiA-_g-pRvaDQ4ODb7FXps | denisurusov |
| node:task-actions-node24 | review |  | proposed | 2026-12-04T19:26:57Z | ni:///sha-256;22bE4By8afoRxtRFTBlpUABK5WtGLrjvoVxZabl47Po | claude |
| node:task-actions-node24 | status |  | open | 2026-12-04T19:26:57Z | ni:///sha-256;22bE4By8afoRxtRFTBlpUABK5WtGLrjvoVxZabl47Po | claude |
| edge:e-dec-adoption-actionsnode24 | review |  | proposed | 2026-12-04T19:26:57Z | ni:///sha-256;22bE4By8afoRxtRFTBlpUABK5WtGLrjvoVxZabl47Po | claude |
| node:task-actions-node24 | review | proposed | accepted | 2026-12-04T19:26:57Z | ni:///sha-256;g7qNHtny1biWbJWt6C9cRrcKh1t8j7cAUpAqi8GQQyU | denisurusov |
| edge:e-dec-adoption-actionsnode24 | review | proposed | accepted | 2026-12-04T19:26:57Z | ni:///sha-256;g7qNHtny1biWbJWt6C9cRrcKh1t8j7cAUpAqi8GQQyU | denisurusov |
| node:task-actions-node24 | status | open | active | 2026-12-04T19:26:57Z | ni:///sha-256;g7qNHtny1biWbJWt6C9cRrcKh1t8j7cAUpAqi8GQQyU | denisurusov |
| node:task-actions-node24 | status | active | resolved | 2026-12-04T19:46:58Z | ni:///sha-256;XoJH43Ocv-YaNMA_qRowE9Yg_r9OEd6q3ko4Fc2s49Y | denisurusov |
| noteworthy:nw-konspektor-independent-reader | review |  | proposed | 2026-12-04T19:50:36Z | ni:///sha-256;nZstvZ_TYal9rT4QwhRAmp0VCE6uHzSpILLJJAuumUs | claude |
| waypoint:wp-first-independent-implementer | review |  | proposed | 2026-12-04T19:50:36Z | ni:///sha-256;nZstvZ_TYal9rT4QwhRAmp0VCE6uHzSpILLJJAuumUs | claude |
| edge:e-not-konspektor-independentreader | review |  | proposed | 2026-12-04T19:50:36Z | ni:///sha-256;nZstvZ_TYal9rT4QwhRAmp0VCE6uHzSpILLJJAuumUs | claude |
| edge:e-men-konspektor-gap | review |  | proposed | 2026-12-04T19:50:36Z | ni:///sha-256;nZstvZ_TYal9rT4QwhRAmp0VCE6uHzSpILLJJAuumUs | claude |
| edge:e-mark-second-firstindependent | review |  | proposed | 2026-12-04T19:50:36Z | ni:///sha-256;nZstvZ_TYal9rT4QwhRAmp0VCE6uHzSpILLJJAuumUs | claude |
| noteworthy:nw-konspektor-independent-reader | review | proposed | accepted | 2026-12-04T19:50:36Z | ni:///sha-256;wNDWkevFKbj4cU39ce3GqUo8xpEC12zgPTuNwBnt9xk | denisurusov |
| waypoint:wp-first-independent-implementer | review | proposed | accepted | 2026-12-04T19:50:36Z | ni:///sha-256;wNDWkevFKbj4cU39ce3GqUo8xpEC12zgPTuNwBnt9xk | denisurusov |
| edge:e-not-konspektor-independentreader | review | proposed | accepted | 2026-12-04T19:50:36Z | ni:///sha-256;wNDWkevFKbj4cU39ce3GqUo8xpEC12zgPTuNwBnt9xk | denisurusov |
| edge:e-mark-second-firstindependent | review | proposed | accepted | 2026-12-04T19:50:36Z | ni:///sha-256;wNDWkevFKbj4cU39ce3GqUo8xpEC12zgPTuNwBnt9xk | denisurusov |
| edge:e-men-konspektor-gap | review | proposed | accepted | 2026-12-04T19:53:19Z | ni:///sha-256;F3mRpPmOBo24wS7usUXDjKJVTXdjurL6VTvY99dC_FM | denisurusov |
| node:task-second-implementer | status | open | resolved | 2026-12-04T19:53:19Z | ni:///sha-256;F3mRpPmOBo24wS7usUXDjKJVTXdjurL6VTvY99dC_FM | denisurusov |
| node:task-konspektor-marketplace-janrock | review |  | proposed | 2026-12-04T20:07:04Z | ni:///sha-256;hdGs0_RUv4lomf-JPWFldqkbwWbngxOJwRlqptu-mi4 | claude |
| node:task-konspektor-marketplace-janrock | status |  | open | 2026-12-04T20:07:04Z | ni:///sha-256;hdGs0_RUv4lomf-JPWFldqkbwWbngxOJwRlqptu-mi4 | claude |
| edge:e-dec-observability-konspektormarketplace | review |  | proposed | 2026-12-04T20:07:04Z | ni:///sha-256;hdGs0_RUv4lomf-JPWFldqkbwWbngxOJwRlqptu-mi4 | claude |
| node:task-grok-build-interop | review |  | accepted | 2026-12-07T16:53:00Z | ni:///sha-256;bbwvwyq51T62kxP3EnCrSCYfGb_YN-Ln4oFYBFCn6q8 | denisurusov |
| node:task-grok-build-interop | status |  | open | 2026-12-07T16:53:00Z | ni:///sha-256;bbwvwyq51T62kxP3EnCrSCYfGb_YN-Ln4oFYBFCn6q8 | denisurusov |
| edge:e-dec-port-grokinterop | review |  | proposed | 2026-12-07T16:53:00Z |  | claude |
| edge:e-dec-port-grokinterop | review | proposed | accepted | 2026-12-07T18:14:57Z | ni:///sha-256;Jr6fuinlMQ4tfolSQiP8qyYXw6gw2A_FuzMmgBMK5Ss | denisurusov |
| node:task-webmobile-seed-principal | review |  | accepted | 2026-12-20T17:51:16Z | ni:///sha-256;LFqZrvBbuxRfuy54ul7vyR3qYh6y9X5VKe0_u_onz9M | denisurusov |
| node:task-webmobile-seed-principal | status |  | open | 2026-12-20T17:51:16Z | ni:///sha-256;LFqZrvBbuxRfuy54ul7vyR3qYh6y9X5VKe0_u_onz9M | denisurusov |
| edge:e-dec-authority-webmobileprincipal | review |  | accepted | 2026-12-20T17:51:16Z | ni:///sha-256;LFqZrvBbuxRfuy54ul7vyR3qYh6y9X5VKe0_u_onz9M | denisurusov |
| node:task-hooks-principal-check | review |  | accepted | 2026-12-20T18:25:11Z | ni:///sha-256;iqzvJR8XvXa5xOwVd1jyrmTNxX0Kek8vCbe43S5YCFY | denisurusov |
| node:task-hooks-principal-check | status |  | open | 2026-12-20T18:25:11Z | ni:///sha-256;iqzvJR8XvXa5xOwVd1jyrmTNxX0Kek8vCbe43S5YCFY | denisurusov |
| edge:e-dec-authority-hooksprincipal | review |  | accepted | 2026-12-20T18:25:11Z | ni:///sha-256;iqzvJR8XvXa5xOwVd1jyrmTNxX0Kek8vCbe43S5YCFY | denisurusov |
| node:task-webmobile-seed-principal | status | open | resolved | 2026-12-20T18:29:23Z | ni:///sha-256;7zODZeYTFjV3m-Ors3CMgVBerWvGDMk4RZTQzHK0oKc | denisurusov |
| node:task-engineer-verification-exempt | review |  | accepted | 2026-12-20T18:31:31Z | ni:///sha-256;oKIlDsCRz_8jNs3nVAz2IuUaIWjSCxZDActX0n8Tspc | denisurusov |
| node:task-engineer-verification-exempt | status |  | open | 2026-12-20T18:31:31Z | ni:///sha-256;oKIlDsCRz_8jNs3nVAz2IuUaIWjSCxZDActX0n8Tspc | denisurusov |
| edge:e-dec-account-verifexempt | review |  | accepted | 2026-12-20T18:31:31Z | ni:///sha-256;oKIlDsCRz_8jNs3nVAz2IuUaIWjSCxZDActX0n8Tspc | denisurusov |
| edge:e-link-verifexempt-execlog | review |  | accepted | 2026-12-20T18:31:31Z | ni:///sha-256;oKIlDsCRz_8jNs3nVAz2IuUaIWjSCxZDActX0n8Tspc | denisurusov |
| node:task-binding-prepush-gate | review |  | accepted | 2026-12-20T20:42:51Z | ni:///sha-256;PCmDSJPvaDc2ZuNAswHPGwxKjx0BvDs87lqE5ws_SuA | denisurusov |
| node:task-binding-prepush-gate | status |  | open | 2026-12-20T20:42:51Z | ni:///sha-256;PCmDSJPvaDc2ZuNAswHPGwxKjx0BvDs87lqE5ws_SuA | denisurusov |
| edge:e-dec-account-prepushgate | review |  | accepted | 2026-12-20T20:42:51Z | ni:///sha-256;PCmDSJPvaDc2ZuNAswHPGwxKjx0BvDs87lqE5ws_SuA | denisurusov |
| node:task-engineer-verification-exempt | status | open | resolved | 2026-12-20T20:42:51Z | ni:///sha-256;PCmDSJPvaDc2ZuNAswHPGwxKjx0BvDs87lqE5ws_SuA | denisurusov |
| node:investigation-review-units-stale-after-merge | review |  | accepted | 2026-12-22T14:34:00Z | ni:///sha-256;0Noa6lgXrUoAtKrG2Y3EriPK59CKRB6kltAUq0yQo90 | denisurusov |
| node:investigation-review-units-stale-after-merge | status |  | open | 2026-12-22T14:34:00Z | ni:///sha-256;0Noa6lgXrUoAtKrG2Y3EriPK59CKRB6kltAUq0yQo90 | denisurusov |
| edge:e-dec-account-reviewunitsstale | review |  | proposed | 2026-12-22T14:34:00Z | ni:///sha-256;0Noa6lgXrUoAtKrG2Y3EriPK59CKRB6kltAUq0yQo90 | claude |
| noteworthy:nw-review-unit-regeneration-manual | review |  | accepted | 2026-12-22T14:49:00Z | ni:///sha-256;XVhA5ZXGY3JYXCuhx19XJAMLEgolRp0JsC7JFyWHeMA | denisurusov |
| edge:e-not-reviewunitsstale-manual | review |  | accepted | 2026-12-22T14:49:00Z | ni:///sha-256;XVhA5ZXGY3JYXCuhx19XJAMLEgolRp0JsC7JFyWHeMA | denisurusov |
| node:investigation-review-units-stale-after-merge | status | open | resolved | 2026-12-22T14:49:00Z | ni:///sha-256;XVhA5ZXGY3JYXCuhx19XJAMLEgolRp0JsC7JFyWHeMA | denisurusov |
| edge:e-dec-account-reviewunitsstale | review | proposed | accepted | 2026-12-22T16:13:00Z | ni:///sha-256;7Y563lmjRv3ALr1XiFMKQ2xtIpzqYGPSwu5ub3Wixaw | denisurusov |
| noteworthy:nw-persist-through-pull-request | review |  | accepted | 2026-12-22T16:13:00Z | ni:///sha-256;7Y563lmjRv3ALr1XiFMKQ2xtIpzqYGPSwu5ub3Wixaw | denisurusov |
| edge:e-not-oploop-persistpr | review |  | accepted | 2026-12-22T16:13:00Z | ni:///sha-256;7Y563lmjRv3ALr1XiFMKQ2xtIpzqYGPSwu5ub3Wixaw | denisurusov |
| node:task-transport-pr-delivery | review |  | accepted | 2026-12-22T17:07:00Z | ni:///sha-256;edhjY9UgROevD83G8JSSjDeXj7YU1um2x5b9s2SvFR8 | denisurusov |
| node:task-transport-pr-delivery | status |  | open | 2026-12-22T17:07:00Z | ni:///sha-256;edhjY9UgROevD83G8JSSjDeXj7YU1um2x5b9s2SvFR8 | denisurusov |
| edge:e-dec-adoption-transportpr | review |  | accepted | 2026-12-22T17:07:00Z | ni:///sha-256;edhjY9UgROevD83G8JSSjDeXj7YU1um2x5b9s2SvFR8 | denisurusov |
| node:task-transport-pr-delivery | status | open | resolved | 2026-12-22T17:19:00Z | ni:///sha-256;agS8-t5K6K5gMU-8aSN-PyPm8zz3znPk_IQJULPpDns | denisurusov |
| node:task-review-units-check-tolerates-merged | review |  | accepted | 2026-12-22T17:29:00Z | ni:///sha-256;C0WZtfpOiWISFA5PPSTPdTcZ4V090BRYFcP_T7mtv1Q | denisurusov |
| node:task-review-units-check-tolerates-merged | status |  | open | 2026-12-22T17:29:00Z | ni:///sha-256;C0WZtfpOiWISFA5PPSTPdTcZ4V090BRYFcP_T7mtv1Q | denisurusov |
| noteworthy:nw-review-unit-check-tolerates-merged | review |  | accepted | 2026-12-22T17:29:00Z | ni:///sha-256;C0WZtfpOiWISFA5PPSTPdTcZ4V090BRYFcP_T7mtv1Q | denisurusov |
| edge:e-dec-account-checktolerates | review |  | accepted | 2026-12-22T17:29:00Z | ni:///sha-256;C0WZtfpOiWISFA5PPSTPdTcZ4V090BRYFcP_T7mtv1Q | denisurusov |
| edge:e-not-checktolerates-decision | review |  | accepted | 2026-12-22T17:29:00Z | ni:///sha-256;C0WZtfpOiWISFA5PPSTPdTcZ4V090BRYFcP_T7mtv1Q | denisurusov |
| edge:e-sup-checktolerates-manual | review |  | accepted | 2026-12-22T17:29:00Z | ni:///sha-256;C0WZtfpOiWISFA5PPSTPdTcZ4V090BRYFcP_T7mtv1Q | denisurusov |
| node:task-review-units-check-tolerates-merged | status | open | resolved | 2026-12-22T17:59:00Z | ni:///sha-256;3OnWctx_92aNBJwBBak9aKGwNEHItLgVCak-6LgUWr4 | denisurusov |
| node:task-grok-build-interop | status | open | resolved | 2027-01-01T23:27:36Z | ni:///sha-256;Am1R9EvRC7ZZsL8sdesjIq0qzconQLV3wzfeGJ_GTCg | denisurusov |
| node:task-binding-prepush-gate | status | open | resolved | 2027-01-01T23:44:38Z | ni:///sha-256;Am1R9EvRC7ZZsL8sdesjIq0qzconQLV3wzfeGJ_GTCg | denisurusov |
| node:task-setup-ships-line-ending-rules | review |  | proposed | 2027-01-01T23:47:05Z | ni:///sha-256;3MqLzdfm1X8VRHOgx4KmDfVOuZUx91QBA52lz9Lx2jo | claude |
| node:task-setup-ships-line-ending-rules | status |  | open | 2027-01-01T23:47:05Z | ni:///sha-256;3MqLzdfm1X8VRHOgx4KmDfVOuZUx91QBA52lz9Lx2jo | claude |
| edge:e-dec-port-lineendings | review |  | proposed | 2027-01-01T23:47:05Z | ni:///sha-256;3MqLzdfm1X8VRHOgx4KmDfVOuZUx91QBA52lz9Lx2jo | claude |
| node:task-review-units-check-tolerates-direct | review |  | proposed | 2027-01-02T00:02:38Z | ni:///sha-256;VZcDvJT9yAZDT1r5OJ6t0_ic947X9YGgKFA4wNYRxhk | claude |
| node:task-review-units-check-tolerates-direct | status |  | open | 2027-01-02T00:02:38Z | ni:///sha-256;VZcDvJT9yAZDT1r5OJ6t0_ic947X9YGgKFA4wNYRxhk | claude |
| edge:e-dec-account-checktoleratesdirect | review |  | proposed | 2027-01-02T00:02:38Z | ni:///sha-256;VZcDvJT9yAZDT1r5OJ6t0_ic947X9YGgKFA4wNYRxhk | claude |
| node:task-review-units-check-tolerates-direct | review | proposed | accepted | 2027-01-02T05:28:43Z | ni:///sha-256;7A-NUJFyk5db6m8PxAIBSaxHi5UPNP_Uz6TiW9UwQ4Q | denisurusov |
| edge:e-dec-account-checktoleratesdirect | review | proposed | accepted | 2027-01-02T14:55:08Z | ni:///sha-256;xrhdJ9VSyX22rPug4Iy2-NJqtAhrvjPDzJSQiUkWidA | denisurusov |
| node:task-direct-push-warning | review |  | proposed | 2027-01-02T14:55:08Z | ni:///sha-256;xrhdJ9VSyX22rPug4Iy2-NJqtAhrvjPDzJSQiUkWidA | claude |
| node:task-direct-push-warning | status |  | open | 2027-01-02T14:55:08Z | ni:///sha-256;xrhdJ9VSyX22rPug4Iy2-NJqtAhrvjPDzJSQiUkWidA | claude |
| edge:e-dec-account-directpushwarning | review |  | proposed | 2027-01-02T14:55:08Z | ni:///sha-256;xrhdJ9VSyX22rPug4Iy2-NJqtAhrvjPDzJSQiUkWidA | claude |
| node:task-review-units-check-tolerates-direct | status | open | resolved | 2027-01-02T14:59:06Z | ni:///sha-256;SnYJpB_iEsJHYzmcJ2QgP-kC9w1WezBnbRCnYHfTJGQ | denisurusov |
| node:task-direct-push-warning | review | proposed | accepted | 2027-01-02T14:59:06Z | ni:///sha-256;SnYJpB_iEsJHYzmcJ2QgP-kC9w1WezBnbRCnYHfTJGQ | denisurusov |
| node:task-direct-push-warning | status | open | resolved | 2027-01-02T16:06:51Z | ni:///sha-256;u4i_unA4ECU-m4uOLZ3eEu1hSqxIjxL7nsoyihY1THA | denisurusov |
| edge:e-dec-account-directpushwarning | review | proposed | accepted | 2027-01-02T16:06:51Z | ni:///sha-256;u4i_unA4ECU-m4uOLZ3eEu1hSqxIjxL7nsoyihY1THA | denisurusov |
| node:task-setup-ships-line-ending-rules | review | proposed | accepted | 2027-01-02T16:14:49Z | ni:///sha-256;QcR7iX9ldGbNv5Z1Bqs01p-kqVOOsH_gmGayUdeyDSY | denisurusov |
| edge:e-dec-port-lineendings | review | proposed | accepted | 2027-01-02T16:21:48Z | ni:///sha-256;D-7cEYZJQwGExunwbb8NBCuMSmX9dcWrH3g7AJFph0w | denisurusov |
| node:investigation-genai-interpretability | review |  | accepted | 2027-01-02T15:23:22Z | ni:///sha-256;s7zzo_ZC0qZHqhi54y0r7HITcdY4YDsYH13xkpjRuug | denisurusov |
| node:investigation-genai-interpretability | status |  | active | 2027-01-02T15:23:22Z | ni:///sha-256;s7zzo_ZC0qZHqhi54y0r7HITcdY4YDsYH13xkpjRuug | claude |
| node:task-provenance-model-field | review |  | accepted | 2027-01-02T15:23:22Z | ni:///sha-256;s7zzo_ZC0qZHqhi54y0r7HITcdY4YDsYH13xkpjRuug | denisurusov |
| node:task-provenance-model-field | status |  | open | 2027-01-02T15:23:22Z | ni:///sha-256;s7zzo_ZC0qZHqhi54y0r7HITcdY4YDsYH13xkpjRuug | claude |
| edge:e-dec-account-genaiinterp | review |  | accepted | 2027-01-02T15:23:22Z | ni:///sha-256;s7zzo_ZC0qZHqhi54y0r7HITcdY4YDsYH13xkpjRuug | denisurusov |
| edge:e-dec-genaiinterp-provmodel | review |  | proposed | 2027-01-02T15:23:22Z | ni:///sha-256;s7zzo_ZC0qZHqhi54y0r7HITcdY4YDsYH13xkpjRuug | claude |
| concept:concept-interpretability | review |  | accepted | 2027-01-02T16:26:41Z | ni:///sha-256;jM4_PHGwfYUTknEInCtfcldkIl8K5mcyVMRR_wjcS5A | denisurusov |
| concept:concept-result-traceability | review |  | accepted | 2027-01-02T16:26:41Z | ni:///sha-256;jM4_PHGwfYUTknEInCtfcldkIl8K5mcyVMRR_wjcS5A | denisurusov |
| concept:concept-result-explanation | review |  | accepted | 2027-01-02T16:26:41Z | ni:///sha-256;jM4_PHGwfYUTknEInCtfcldkIl8K5mcyVMRR_wjcS5A | denisurusov |
| concept:concept-result-fit | review |  | accepted | 2027-01-02T16:26:41Z | ni:///sha-256;jM4_PHGwfYUTknEInCtfcldkIl8K5mcyVMRR_wjcS5A | denisurusov |
| noteworthy:nw-interpretability-no-canonical-definition | review |  | accepted | 2027-01-02T16:26:41Z | ni:///sha-256;jM4_PHGwfYUTknEInCtfcldkIl8K5mcyVMRR_wjcS5A | denisurusov |
| edge:e-rel-interp-trace | review |  | accepted | 2027-01-02T16:26:41Z | ni:///sha-256;jM4_PHGwfYUTknEInCtfcldkIl8K5mcyVMRR_wjcS5A | denisurusov |
| edge:e-rel-interp-explanation | review |  | accepted | 2027-01-02T16:26:41Z | ni:///sha-256;jM4_PHGwfYUTknEInCtfcldkIl8K5mcyVMRR_wjcS5A | denisurusov |
| edge:e-rel-interp-fit | review |  | accepted | 2027-01-02T16:26:41Z | ni:///sha-256;jM4_PHGwfYUTknEInCtfcldkIl8K5mcyVMRR_wjcS5A | denisurusov |
| edge:e-rel-trace-explanation | review |  | accepted | 2027-01-02T16:26:41Z | ni:///sha-256;jM4_PHGwfYUTknEInCtfcldkIl8K5mcyVMRR_wjcS5A | denisurusov |
| edge:e-rel-trace-caprov | review |  | accepted | 2027-01-02T16:26:41Z | ni:///sha-256;jM4_PHGwfYUTknEInCtfcldkIl8K5mcyVMRR_wjcS5A | denisurusov |
| edge:e-men-genaiinterp-interp | review |  | accepted | 2027-01-02T16:26:41Z | ni:///sha-256;jM4_PHGwfYUTknEInCtfcldkIl8K5mcyVMRR_wjcS5A | denisurusov |
| edge:e-men-genaiinterp-trace | review |  | accepted | 2027-01-02T16:26:41Z | ni:///sha-256;jM4_PHGwfYUTknEInCtfcldkIl8K5mcyVMRR_wjcS5A | denisurusov |
| edge:e-men-genaiinterp-explanation | review |  | accepted | 2027-01-02T16:26:41Z | ni:///sha-256;jM4_PHGwfYUTknEInCtfcldkIl8K5mcyVMRR_wjcS5A | denisurusov |
| edge:e-men-genaiinterp-fit | review |  | accepted | 2027-01-02T16:26:41Z | ni:///sha-256;jM4_PHGwfYUTknEInCtfcldkIl8K5mcyVMRR_wjcS5A | denisurusov |
| edge:e-not-genaiinterp-nodefinition | review |  | accepted | 2027-01-02T16:26:41Z | ni:///sha-256;jM4_PHGwfYUTknEInCtfcldkIl8K5mcyVMRR_wjcS5A | denisurusov |
| node:task-kit-self-upgrade | review |  | proposed | 2027-01-02T16:39:09Z | ni:///sha-256;JAali7E4YbJSSnN2zYT3qU7PMqNazEA7Q0IsfOCafSg | claude |
| node:task-kit-self-upgrade | status |  | open | 2027-01-02T16:39:09Z | ni:///sha-256;JAali7E4YbJSSnN2zYT3qU7PMqNazEA7Q0IsfOCafSg | claude |
| edge:e-dec-adoption-kitselfupgrade | review |  | proposed | 2027-01-02T16:39:09Z | ni:///sha-256;JAali7E4YbJSSnN2zYT3qU7PMqNazEA7Q0IsfOCafSg | claude |
| edge:e-dec-genaiinterp-provmodel | review | proposed | accepted | 2027-01-02T16:40:18Z | ni:///sha-256;2-DrLQ-5YdBJ1Mcn7O_-fXlO3r9J1EanYWHyBJjBShg | denisurusov |
| node:task-kit-self-upgrade | review | proposed | accepted | 2027-01-02T16:45:14Z | ni:///sha-256;-OGIpHiofjQnMGvvF2r3RYnd5aVh99tviKkisiPk9EA | denisurusov |
| edge:e-dec-adoption-kitselfupgrade | review | proposed | accepted | 2027-01-02T16:45:14Z | ni:///sha-256;-OGIpHiofjQnMGvvF2r3RYnd5aVh99tviKkisiPk9EA | denisurusov |
| node:task-standards-crosswalk | review |  | accepted | 2027-01-02T17:03:07Z | ni:///sha-256;5DKWMwu3hjcLEESUcefM0lHfH_qTYMRjoBEwRroQDGE | denisurusov |
| node:task-standards-crosswalk | status |  | open | 2027-01-02T17:03:07Z | ni:///sha-256;5DKWMwu3hjcLEESUcefM0lHfH_qTYMRjoBEwRroQDGE | claude |
| edge:e-dec-genaiinterp-crosswalk | review |  | accepted | 2027-01-02T17:03:07Z | ni:///sha-256;5DKWMwu3hjcLEESUcefM0lHfH_qTYMRjoBEwRroQDGE | denisurusov |
| node:task-result-trace-record | review |  | accepted | 2027-01-02T17:03:07Z | ni:///sha-256;5DKWMwu3hjcLEESUcefM0lHfH_qTYMRjoBEwRroQDGE | denisurusov |
| node:task-result-trace-record | status |  | open | 2027-01-02T17:03:07Z | ni:///sha-256;5DKWMwu3hjcLEESUcefM0lHfH_qTYMRjoBEwRroQDGE | claude |
| edge:e-dec-genaiinterp-tracerecord | review |  | accepted | 2027-01-02T17:03:07Z | ni:///sha-256;5DKWMwu3hjcLEESUcefM0lHfH_qTYMRjoBEwRroQDGE | denisurusov |
| node:task-rationale-origin | review |  | accepted | 2027-01-02T17:03:07Z | ni:///sha-256;5DKWMwu3hjcLEESUcefM0lHfH_qTYMRjoBEwRroQDGE | denisurusov |
| node:task-rationale-origin | status |  | open | 2027-01-02T17:03:07Z | ni:///sha-256;5DKWMwu3hjcLEESUcefM0lHfH_qTYMRjoBEwRroQDGE | claude |
| edge:e-dec-genaiinterp-rationaleorigin | review |  | accepted | 2027-01-02T17:03:07Z | ni:///sha-256;5DKWMwu3hjcLEESUcefM0lHfH_qTYMRjoBEwRroQDGE | denisurusov |
| node:task-explanation-tests | review |  | accepted | 2027-01-02T17:03:07Z | ni:///sha-256;5DKWMwu3hjcLEESUcefM0lHfH_qTYMRjoBEwRroQDGE | denisurusov |
| node:task-explanation-tests | status |  | open | 2027-01-02T17:03:07Z | ni:///sha-256;5DKWMwu3hjcLEESUcefM0lHfH_qTYMRjoBEwRroQDGE | claude |
| edge:e-dec-genaiinterp-explanationtests | review |  | accepted | 2027-01-02T17:03:07Z | ni:///sha-256;5DKWMwu3hjcLEESUcefM0lHfH_qTYMRjoBEwRroQDGE | denisurusov |
| node:task-acceptance-criteria | review |  | accepted | 2027-01-02T17:03:07Z | ni:///sha-256;5DKWMwu3hjcLEESUcefM0lHfH_qTYMRjoBEwRroQDGE | denisurusov |
| node:task-acceptance-criteria | status |  | open | 2027-01-02T17:03:07Z | ni:///sha-256;5DKWMwu3hjcLEESUcefM0lHfH_qTYMRjoBEwRroQDGE | claude |
| edge:e-dec-genaiinterp-acceptcriteria | review |  | accepted | 2027-01-02T17:03:07Z | ni:///sha-256;5DKWMwu3hjcLEESUcefM0lHfH_qTYMRjoBEwRroQDGE | denisurusov |
| node:task-review-excerpt-support | review |  | accepted | 2027-01-02T17:03:07Z | ni:///sha-256;5DKWMwu3hjcLEESUcefM0lHfH_qTYMRjoBEwRroQDGE | denisurusov |
| node:task-review-excerpt-support | status |  | open | 2027-01-02T17:03:07Z | ni:///sha-256;5DKWMwu3hjcLEESUcefM0lHfH_qTYMRjoBEwRroQDGE | claude |
| edge:e-dec-genaiinterp-excerptsupport | review |  | accepted | 2027-01-02T17:03:07Z | ni:///sha-256;5DKWMwu3hjcLEESUcefM0lHfH_qTYMRjoBEwRroQDGE | denisurusov |
| node:task-kit-upgrade-covers-every-surface | review |  | proposed | 2027-01-02T17:15:12Z | ni:///sha-256;Cgm0VTvfbBraIbnYJIH1698126SYAFEOy3m13eYSpDg | claude |
| node:task-kit-upgrade-covers-every-surface | status |  | open | 2027-01-02T17:15:12Z | ni:///sha-256;Cgm0VTvfbBraIbnYJIH1698126SYAFEOy3m13eYSpDg | claude |
| edge:e-dec-adoption-kitupgradesurfaces | review |  | proposed | 2027-01-02T17:15:12Z | ni:///sha-256;Cgm0VTvfbBraIbnYJIH1698126SYAFEOy3m13eYSpDg | claude |
| node:task-kit-upgrade-covers-every-surface | review | proposed | accepted | 2027-01-02T17:19:45Z | ni:///sha-256;OdpSZiGVHR8xLhI7L-IZRKlyaY_gFR0a7EKhNFJgCqw | denisurusov |
| edge:e-dec-adoption-kitupgradesurfaces | review | proposed | accepted | 2027-01-02T17:19:45Z | ni:///sha-256;OdpSZiGVHR8xLhI7L-IZRKlyaY_gFR0a7EKhNFJgCqw | denisurusov |
| node:task-standards-crosswalk | status | open | resolved | 2027-01-02T17:49:25Z | ni:///sha-256;eURFJSeh5Uho3PQdRVofhFiNnSdTmmQsEmazRSaMJAk | denisurusov |
| noteworthy:nw-provenance-is-not-explanation | review |  | accepted | 2027-01-02T18:33:47Z | ni:///sha-256;FP2HWZtM13asgwXiR1Jcq6jlugQArYwRYxTNOcEoVh0 | denisurusov |
| edge:e-not-genaiinterp-notexplanation | review |  | accepted | 2027-01-02T18:33:47Z | ni:///sha-256;FP2HWZtM13asgwXiR1Jcq6jlugQArYwRYxTNOcEoVh0 | denisurusov |
| node:task-kit-upgrade-covers-every-surface | status | open | resolved | 2027-01-02T18:42:39Z | ni:///sha-256;67rrVJGdbsngmsUGtmzMe6UevU-e4Fi6IsLKokIByVw | denisurusov |
| node:task-setup-ships-line-ending-rules | status | open | resolved | 2027-01-02T18:42:39Z | ni:///sha-256;67rrVJGdbsngmsUGtmzMe6UevU-e4Fi6IsLKokIByVw | denisurusov |
