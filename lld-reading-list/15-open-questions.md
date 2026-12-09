<!--
CHUNK: 15
TITLE: Open Questions, Drift Index, Confidence Flags
PROJECT: Reading List
VERSION: 1.0
PART OF: LLD - Reading List
-->

# 18. Open Questions & Flag Index

This is the review index for the LLD's inline confidence flags. Resolve a flag in its source section and update this index with it.

## 18.1 Drift Markers (hybrid only)

None - direction is from-sdd; no code was compared.

## 18.2 Low-Confidence Inferences (TODO)

| Location | Best-guess content | Source / Reason | Status |
|----------|--------------------|----------------|--------|
| [03 §6.3](./03-architecture.md#63-runtime-stack) | Pin the Maven Wrapper distribution version during implementation. | Stack approval did not give a wrapper version. | Open |
| [03 §6.4](./03-architecture.md#64-architectural-style---as-operationalised) | Keep one modular-monolith module; SDD ADR-01 is still Proposed. | SDD §8.1. | Open |
| [04 §7.3 AddBook](./04-implementation/reading-list.md#bookserviceimpladdbook) | Allow duplicate titles/authors and expose an opaque UUID string. | SDD §15.6 leaves duplicate handling and ID representation open. | Open |
| [04 §7.3 changeStatus](./04-implementation/reading-list.md#bookserviceimplchangestatus) | Use PostgreSQL's normal transaction isolation without a version column. | SDD §17.4 leaves concurrency strategy open. | Open |
| [05 §8.2 Book](./05-data-model.md#82-tables-per-service) | Use a UUID database column with opaque UUID text at the API boundary. | SDD §15.6 leaves ID representation open. | Open |
| [05 §8.2 Book](./05-data-model.md#82-tables-per-service) | Permit duplicate title/author combinations. | SDD §15.6 does not define duplicate handling. | Open |
| [05 §8.6](./05-data-model.md#86-retention-archival) | Keep the four APIs and leave removal/reset as an upstream gap. | SDD retention statement conflicts with the scoped use cases and APIs; Habiba chose to keep four APIs. | Open - upstream reconciliation |
| [08 §11.2](./08-state-and-rules.md#112-cross-service-business-rules) | Keep removal/reset outside the four API scope pending SDD reconciliation. | SDD §17.2 versus §§7.3 and 17.3-17.5; Habiba's recorded scope decision. | Open - upstream reconciliation |
| [10 §13.8](./10-operations.md#138-runbook-procedures) | Record exact local start/stop commands when implementation setup exists. | SDD §20 defers local run instructions to implementation documentation. | Open |
| [14 §17.3](./14-frontend.md#173-routing) | Leave screen-size breakpoints unset until BRD TD-04 is resolved. | BRD 11 and 14-todo TD-04. | Open |

## 18.3 Medium-Confidence Inferences (Confirm)

| Location | Inferred content | Source / Reason | Status |
|----------|------------------|----------------|--------|
| [03a §6.5.2](./03a-libraries-and-conventions.md#652-coding-conventions-clean-code) | Constructor injection, UTC, UUIDv7, and Problem Details defaults need fit review. | Skill defaults; not required by SDD or project instructions. | Open |
| [03a §6.5.3](./03a-libraries-and-conventions.md#653-per-service-deltas) | Use JDK UUIDv4 instead of the UUIDv7 default. | Avoids a generator dependency; SDD ID shape is open. | Open |
| [04 §7.2](./04-implementation/reading-list.md#72-class-interface-map) | Use the listed class and package names. | LLD naming convention, no project naming rule. | Open |
| [04 §7.3 listBooks](./04-implementation/reading-list.md#bookserviceimpllistbooks) | Sort by title, author, then ID. | SDD does not state list ordering. | Open |
| [04 §7.6](./04-implementation/reading-list.md#76-transaction-boundaries) | Use Spring `REQUIRED` / `READ_COMMITTED`. | SDD requires one transaction per mutation but does not pin propagation/isolation. | Open |
| [05 §8.2 Book](./05-data-model.md#82-tables-per-service) | Use physical table `book` and PostgreSQL `text`, `varchar`, `smallint`, and `uuid` columns. | SDD specifies a logical Book table but no physical SQL details. | Open |
| [13 §16.1](./13-testing.md#161-test-pyramid-per-service) | Use Playwright for browser end-to-end flows. | Proposed test dependency; not approved in the stack record. | Open |
| [14 §17.1](./14-frontend.md#171-module-component-tree) | Use the proposed component names and one-page composition. | Angular implementation structure is not fixed upstream. | Open |
| [14 §17.3](./14-frontend.md#173-routing) | Use the four proposed browser routes and editor states. | LLD choice; mockup gate remains shut. | Open |
| [14 §17.5](./14-frontend.md#175-theming) | Use pink primary color; exact shade and dark mode remain to be chosen. | BRD §11 names pink, not shade or dark-mode behavior. | Open |
| [14 §17.7](./14-frontend.md#177-accessibility) | Use basic semantic and keyboard-accessible controls; no formal standard selected. | Inferred from qualitative ease-of-use goal. | Open |

## 18.4 Decisions Pending

| ID | Decision needed | Recommended option | Why | Stakeholder | Blocking? | Target date |
|----|-----------------|--------------------|-----|-------------|-----------|-------------|
| OQ-01 | None - idempotency proposal resolved by Habiba; see 18 OI-01 and decision log. | Remove idempotency keys, storage, replay, and conflict handling. | Not needed for the local single-user app. | Habiba | No | Resolved 2026-12-09 |

## 18.5 Inference Confidence Summary

| Section | Medium: open `> Confirm:` flags | Low: open `> TODO:` flags |
|---------|---------------------------------|---------------------------|
| 1. Purpose | 0 | 0 |
| 2. Scope | 0 | 0 |
| 3. Assumptions | 0 | 0 |
| 4. Glossary | 0 | 0 |
| 5. Context | 0 | 0 |
| 6. Architecture Overview | 0 | 2 |
| 7. Reading List module | 3 | 2 |
| 8. Data Model | 1 | 2 |
| 9. API Contracts | 0 | 0 |
| 10. Event Contracts | 0 | 0 |
| 11. State & Rules | 0 | 1 |
| 12. Cross-Cutting | 0 | 0 |
| 13. Operations | 0 | 1 |
| 14. Security | 0 | 0 |
| 15. Performance | 0 | 0 |
| 16. Testing | 1 | 0 |
| 17. Frontend | 4 | 1 |
| 20. Specs | 0 | 0 |
| Global (flags this chunk holds itself, outside its tables) | 0 | 0 |

<!-- MASTER: reading-list-lld-master.md | PREV: 14-frontend.md | NEXT: 16-references.md -->
