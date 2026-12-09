<!--
CHUNK: 18
TITLE: Open Items & Clarifications
PROJECT: Reading List
VERSION: 1.0
DEPENDS_ON: all preceding LLD chunks
PART OF: LLD - Reading List
PURPOSE: Post-generation review findings. Inline confidence flags are indexed in chunk 15.
-->

# Open Items & Clarifications

This section records the independent review's findings that are not already covered by the inline flags indexed in 15.

## How to read each item

| Field | Meaning |
|-------|---------|
| ID | Stable reviewer finding ID. |
| Where | LLD section containing the finding. |
| Type | Kind of implementation concern. |
| Concern | What the review found and its effect. |
| Options | Concrete choices and tradeoffs. |
| Recommended Answer | Suggested resolution text. |
| Why | Evidence and accepted tradeoff. |
| Status | Open until Habiba decides. |

## Open Items

### OI-01: Concurrent idempotency-key claim

- **Where:** Reading List module / §7.4 Idempotency; 05 §8.2 `idempotency_record`; 09 §12.2.
- **Type:** Idempotency gap
- **Concern:** The current pseudocode uses `findForUpdate(key)` before the row exists. A row lock cannot lock a missing key, so two simultaneous requests with a new key can both proceed. The unique constraint may then reject one request after it has begun the mutation, causing an unexpected database error instead of replaying the first result or returning the declared conflict response.
- **Options:**
  - **A.** Keep idempotency and claim keys with one PostgreSQL `INSERT ... ON CONFLICT DO NOTHING` inside the book transaction. If the insert loses a conflict, load the committed row, compare the request fingerprint, replay its completed response when equal, and return `IDEMPOTENCY_CONFLICT` when different. The unique index serializes concurrent claims; rollback leaves the key available. Remove the `IN_PROGRESS` state because the claim and completed response commit together. This preserves retry protection but keeps the extra table and logic.
  - **B.** Remove the proposed idempotency header, table, and replay behavior from the three write APIs. This is simpler for a local single-user app but a retried add request can create a duplicate book.
- **Recommended Answer:** Option A. Replace the `findForUpdate` claim in `BookServiceImpl` with an atomic PostgreSQL insert using the existing unique key. Store the completed response in that transaction. On a conflict, compare the stored fingerprint and replay or return `IDEMPOTENCY_CONFLICT`. Remove `IN_PROGRESS` from the table and its check constraint.
- **Why:** The written contract promises replay and a conflict result, so it needs a concurrency-safe claim. PostgreSQL is the approved database. The tradeoff is keeping a small but additional persistence mechanism in this practice app.
- **Status:** Adjusted - applied
- **Resolution:** Habiba chose to remove idempotency from the design. The LLD now has no idempotency header, table, replay, conflict outcome, or client key handling; a retried add is processed as a new request.

---

## Resolution Log

| ID | Resolution Date | Resolved In | Outcome |
|----|----------------|-------------|---------|
| OI-01 | 2026-12-09 | 03, 03a, 04, 05, 06, 09, 14, 15, 17 | Adjusted: removed the proposed idempotency mechanism across service, data, API, and UI design per Habiba's decision. |

---

## Reviewer Notes

| Service | Risk surface | Checked | Findings | What was checked |
|---------|--------------|---------|----------|------------------|
| Reading List module | Error envelope (RFC 9457) | checked: no issue found | No issue found | Confirmed the SDD JSON envelope is used instead of RFC 9457 and every endpoint error row maps to 04 §7.7; the conditional default is not applied. |
| Reading List module | Transactions | checked: no issue found | No issue found | Checked one transaction per mutation, rollback behavior, and the flagged Spring propagation/isolation defaults. |
| Reading List module | Idempotency | checked; decision applied | OI-01 resolved | Verified the key/header, table, replay, conflict, and client handling were removed from active design. |
| Reading List module | Outbox | Not applicable - no side effects or events | - | SDD §14 has no events or external writes. |
| Reading List module | Retry and backoff | Not applicable - no outbound calls | - | SDD §§8, 14, 17.5 specify no external dependencies. |
| Reading List module | Observability | Not applicable - user excluded observability | - | Confirmed no logs, metrics, traces, or runtime use-case attributes are designed. |
| Reading List module | Test coverage | checked: no issue found | No issue found | Confirmed unit and integration tests are excluded per Habiba; proposed browser E2E coverage maps each workflow, and BRD test cases remain pending. No tests were run. |
| Reading List module | API versioning | checked: no issue found | No issue found | Compared the unversioned route paths and API IDs with SDD §15.2. |
| Reading List module | Duplication | checked: no issue found | No issue found | Checked SDD references and the allowed derived API, data, and stack views. |
| Reading List module | Jobs vs state producers | Not applicable - no recurring job | - | No job selects or changes a state column. |
| Reading List module | SQL validity | checked: no issue found | No issue found | Checked PostgreSQL column types, constraints, primary/secondary indexes, and schema setup statements described in 05. |
| Reading List module | Silent branches | checked: no issue found | No issue found | Checked operation outcome tables for validation, not-found, media type, and persistence failure paths. |
| Reading List module | Data lifecycle | checked: no issue found | No issue found | Checked the book table inventory and the already-flagged removal/reset gap in 05 §8.6. |
| Reading List module | Stack conformance | checked: no issue found | No issue found | Matched backend, database, frontend, test tooling, and UI library references to 03/03a; new test tools remain Proposed. |
| global | Client mirrors | Not applicable - no server-enforced time limit | - | No expiry, countdown, or idle limit is presented in the UI. |
| global | Full catalogues | checked: no issue found | No issue found | Checked status, rating, API, and error-code value lists against their source sections. |
| global | Intra-LLD consistency | checked: no issue found | No issue found | Compared class/data references, API names, table indexes, workflows, and process wiring across chunks 03-14. |
| global | Unit homes | checked: no issue found | No issue found | Checked that named controllers, services, repositories, entities, UI components, and setup artifacts have a section or table home. |
| global | Contract drift | checked: no issue found | No issue found | Compared API IDs, paths, permission posture, event inventory, and error codes to SDD §§14-16. |
| global | Specs-body | checked: no issue found | No issue found | Compared mission, approved stack, single-module scope, and four use cases in 17 to the body and upstream documents. |
| global | Use-case traceability | checked: no issue found | No issue found | Matched each SDD §7.3 row to one workflow, BRD use case, MK screen, route, E2E spec, and pending BRD test-case field. |
| global | Saga compensation | Not applicable - proposed modular monolith has no cross-service transaction | - | SDD describes one module and no saga. |
| global | Event-schema versioning | Not applicable - no broker events | - | SDD §14 specifies zero topics and events. |
| global | Process wiring | checked: no issue found | No issue found | Compared the single application role in 03 §6.2a with the classes, adapters, and absence of filters/jobs in 04 and 09-10. |
| global | Migration order | Not applicable - Flyway and versioned migrations were declined | - | 05 uses a one-time checked-in `schema.sql` setup. |
| Reading List module | Module boundaries | checked: no issue found | No issue found | One module owns its repository and table; no cross-module access or port guard is required. |
| Reading List module | In-process events | Not applicable - no in-process events | - | SDD §14.10 specifies none. |
| global | Job queue | Not applicable - no queue, workers, or scheduled jobs | - | No queued work exists in the design. |
| global | Owner isolation | Not applicable - single local owner with no accounts or sharing | - | SDD §§11.1 and 16.1 define no account-based isolation model. |

No additional unflagged findings were found in the reviewed source and LLD passages. The coverage table includes the modular-monolith checks because 03 §6.4 operationalizes SDD ADR-01's Proposed style; microservice-only checks are marked not applicable.

<!-- MASTER: reading-list-lld-master.md | PREV: 17-specs.md | NEXT: none -->
