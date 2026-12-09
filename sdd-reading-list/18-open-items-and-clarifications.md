<!-- CHUNK: 18 | PROJECT: Reading List | VERSION: 1.1 -->
# 23. Open Items and Clarifications

These remaining product/design questions are recorded one at a time with Habiba's answers. They do not prevent continued drafting.

## Open items

### OI-01: Select the practice technology stack
- **Where:** §6, §13
- **Type:** Ambiguity
- **Concern:** Technology choices affect implementation and LLD exercises.
- **Recommended Answer:** Java/Spring Boot, Angular standalone, and PostgreSQL.
- **Why:** Habiba chose to keep the proposed practice stack.
- **Status:** Accepted - applied
- **Resolution:** Confirmed by Habiba and reflected in §6.

### OI-02: Quantify usability expectation
- **Where:** §18
- **Type:** NFR shortfall
- **Concern:** BRD NFR-01 asks for ease of use without a measurable criterion.
- **Options:** A. Keep it qualitative for this practice app. B. Define a measurable usability goal.
- **Recommended Answer:** Keep the requirement qualitative: the app should be easy to read and use.
- **Why:** Habiba chose a qualitative requirement; no numeric target is needed.
- **Status:** Accepted - applied
- **Resolution:** Habiba specified “qualitative, to be easy to read and use”; reflected in §18.5.

### OI-03: Define rating removal behavior
- **Where:** §15.3, §17.3
- **Type:** Ambiguity
- **Concern:** Rating is optional and changeable, but clearing a previously assigned rating is not explicit.
- **Options:** A. Permit clearing a rating. B. Allow changing only to another 1-5 value.
- **Recommended Answer:** Permit clearing/null while Finished.
- **Why:** Habiba confirmed that clearing a saved rating should be supported.
- **Status:** Accepted - applied
- **Resolution:** Habiba confirmed the owner can clear a saved rating; reflected in API-04 and the Reading List module.

### OI-04: Include rating removal in the workflow
- **Where:** §8.4.4
- **Type:** Inconsistency
- **Concern:** OI-03, the API, and module allow clearing a saved rating, but the workflow does not show that action.
- **Options:** A. Add a clear-rating branch. B. Remove clearing from the API and module, reversing OI-03.
- **Recommended Answer:** Add the branch for a Finished book with a saved rating; leave the existing unrated-book branch unchanged.
- **Why:** This keeps the workflow consistent with Habiba's accepted OI-03 answer.
- **Status:** Accepted - applied
- **Resolution:** Habiba accepted the recommended workflow update; §8.4.4 now includes removal of an existing rating.

### OI-05: Complete proposed HTTP contracts
- **Where:** §§15.2–15.4
- **Type:** Contract mismatch
- **Concern:** The four routes lacked request and response fields, headers, success responses, and error codes, leaving the browser-to-app interface incomplete for downstream implementation. No auth is already settled as out of scope.
- **Options:** A. Define a contract for each route in the SDD. B. Leave route details for the LLD, which must resolve them before implementation.
- **Recommended Answer:** Define an individual API-01 to API-04 contract in §15 with request/response shapes, headers, success responses, and error codes. Keep auth absent per Habiba's scope decision.
- **Why:** A route-by-route contract gives the LLD and implementation a consistent interface; it also honors the user's request that each route have its own API definition.
- **Status:** Accepted - applied
- **Resolution:** Habiba asked for an API definition for each route; §15 now contains four route-specific contracts. Auth remains out of scope per the existing scope decision.

## Resolution Log
| ID | Resolution Date | Resolved In | Outcome |
|---|---|---|---|
| OI-01 | 2026-12-08 | §6 Ecosystem Overview | Accepted: Habiba confirmed Java/Spring Boot, Angular standalone, PostgreSQL. |
| OI-02 | 2026-12-08 | §18.5 NFR Targets | Accepted: usability remains qualitative, easy to read and use. |
| OI-03 | 2026-12-08 | §15.2 API-04; §17.3 Reading List module | Accepted: the owner can clear a saved rating. |
| OI-04 | 2026-12-09 | §8.4.4 Rate a Finished Book | Accepted: add a branch to clear a saved rating, preserving the branch for leaving an unrated book unchanged. |
| OI-05 | 2026-12-09 | §15.2–15.3 API Contracts | Accepted: define a separate API contract for each route, including its fields, headers, success response, and errors; auth remains out of scope. |

## Reviewer Notes
Baseline independent review completed after loading Pre-SDD v1.1. OI-04 and OI-05 are accepted and applied.

| Risk surface | Checked | Findings | Notes |
|---|---|---|---|
| Architecture style | Proposed modular monolith against the four use cases and local practice scope, §§8.1, 13 | checked: no issue found | Style remains Proposed. |
| ADRs | ADR-01 status, rationale, alternatives, and architecture consistency, §10 | checked: no issue found | ADR-01 remains Proposed. |
| Cross-cutting concerns | Data ownership, configuration, deployment, observability, security, correctness, and recovery, §11 | checked: no issue found |  |
| Per-service contract completeness | Reading List module operations/API references in §17 against §15 | checked: 1 finding (OI-05) | API details were incomplete; application checked in v1.1. |
| Event contract consistency | §14 and module event/dependency descriptions in §17 | checked: no issue found | No integration or cross-module events are proposed. |
| Role catalogue consistency | §16 product role against module notes and BRD actor/use cases | checked: no issue found | No authorization catalogue is proposed. |
| API contract completeness | API-01–API-04 methods, paths, fields, responses, errors, headers, security/auth, §§15.2–15.4 | checked: 1 finding (OI-05) | Resolved by four route-specific contracts. |
| NFRs | BRD NFR-01 and locked reliability/consistency constraints, §18 | checked: no issue found | Usability remains qualitative per OI-02. |
| Integrations, error paths, timeouts | BRD/Pre-SDD integration scope and API validation/not-found behavior, §§12, 15 | checked: no issue found | No provider integration; no integration timeout is applicable. |
| Multi-tenancy | Single-owner data scope and absence of accounts/sharing, §§11.1, 16.1 | checked: no issue found | No tenant model is needed. |
| Observability | Stated observability scope and local-only constraints, §11.4 | checked: no issue found | Dedicated observability is out of scope. |
| Security and compliance | Sensitive-data classification and security/auth scope against Pre-SDD, §§11.5, 16 | checked: no issue found | No dedicated app security; app remains local. |
| Deployment failure modes | No-deployment scope and accepted local data-loss risk, §§15–16, R-02 | checked: no issue found |  |
| Infrastructure and network | Local workstation, single fault zone, relational store, and no deployed network, §8.6 | checked: no issue found | Values trace to locked Pre-SDD. |
| Runbook | Local start/stop and hosted operations exclusions, §20 | checked: no issue found |  |
| BRD-to-SDD traceability | UC links, owners, entry points, flows, APIs, and rating-clear behavior, §§7.3, 8.4.4 | checked: 1 finding (OI-04) | Workflow omitted accepted rating removal; application checked in v1.1. |
| Duplication | BRD references versus restated business content and contract fields across §§1–17 | checked: no issue found |  |
| [2026-12-09] application check: OI-04 (v1.1) | chunks 03, 05, 11, 13a, 18; clear-rating behavior and dependents | checked: no issue found | Workflow, API, module, and use-case mapping align. |
| [2026-12-09] application check: OI-05 (v1.1) | chunks 03, 05, 11, 13a, 18; route-specific contracts and dependents | checked: no issue found | Contracts align with paths, use cases, and no-auth decision. |

<!-- MASTER: reading-list-sdd-master.md | PREV: 17-appendix-and-wishlist.md | NEXT: 19-e2e-system-design.md -->



