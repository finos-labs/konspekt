```yaml
id: task-webmobile-seed-principal
type: task
title: Web/mobile seed establishes the acting principal
status: resolved
summary:
  origin: machine
  pinned: false
  updatedAt: 2026-12-20T17:51:16Z
review: accepted
provenance:
  sourceRef: ni:///sha-256;LFqZrvBbuxRfuy54ul7vyR3qYh6y9X5VKe0_u_onz9M
  conversationId: webmobile-seed-principal
  timestamp: 2026-12-20T17:51:16Z
  confidence: 0.85
createdAt: 2026-12-20T17:51:16Z
updatedAt: 2026-12-20T18:29:23Z
```
# Task: Web/mobile seed establishes the acting principal

`setup/WEBMOBILE_SEED.md` said nothing about principals. The UI clients learn
the acting principal from `KONSPEKT_PRINCIPAL` (`.konspekt/OPERATING.md`
§ Accept authority), and `spec/architecture/AUTHORITY.md` leaves "how a client
learns which principal is acting" to host policy. A web or mobile conversation
has no environment variable and no hook, so in an instance that declares
principals it had to guess the `by` value on transition and checkpoint rows,
and nothing told it to check for a grant in force before writing an
acceptance, a check AUTHORITY.md places on the accepting client.

## Change

The seed gains an "Establish the acting principal" step. When the backend repo
has `authority/principals.md`, the binding ask also asks which declared human
principal is acting (default: the last checkpoint row's `by`). The
conversation takes its own agent id from the same file, writes the human id as
`by` on acceptance and checkpoint rows and the agent id on proposal rows, and
refuses `sync` / `persist` when the human principal holds no grant in force on
the applicable scope. With no `principals.md` the step is skipped.

The agent principal id stays the existing `claude` row; no per-venue id is
added.

## Success

A web/mobile conversation in an instance that declares principals writes a
declared `by` on every row it appends, and `lib/conformance.mjs` reports no
`acceptance-without-grant` for its writes.

Decomposes [[task-authority-mechanism]]. Changes [[artifact-webmobile-seed]].
