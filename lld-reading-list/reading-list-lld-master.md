<!--
TYPE: Master Index
PROJECT: Reading List
VERSION: 1.0
PART OF: LLD - Reading List
PURPOSE: Navigation graph for AI implementers and human readers.
FILENAME: ./lld-reading-list/reading-list-lld-master.md
VERSIONING: One update, one version.
MAINTENANCE: Update chunk rows as parts complete.
-->

# LLD Master Index - Reading List

> **Direction:** from-sdd
>
> **Project Type:** Greenfield (recorded in chunk 17)
>
> **Tech Stack snapshot:** Java 21 / Spring Boot 3.5+ / Maven Wrapper / PostgreSQL 17+ / Angular 17+ standalone; no migration tool, broker, or cache.
>
> **Related SDD:** [Reading List SDD master](../sdd-reading-list/reading-list-sdd-master.md), v1.1.
>
> **Related BRD:** `READING` [Reading List BRD master](../brd-reading-list/reading-list-brd-master.md), v1.0.
>
> **Decision history:** [decision-log.md](./decision-log.md).

**Deck brief (chunk 19):** Locked - not written; not requested.

---

## Generation Progress

**Generation:** parts
**Source:** ../sdd-reading-list/ and ../brd-reading-list/ (as linked by the SDD)
**Upstream:** SDD v1.1 (Draft; chunks 00-19 complete; E2E gate open and up to date); BRD v1.0 (Draft; chunk 14 working checklist present, mockup gate shut; delivery chunk 16 locked and not written).

| Part | Chunks | Status | Completed |
|------|--------|--------|-----------|
| 1 | 00, 01, 02, 03, 03a | Complete | 2026-12-09 |
| 2 | 04 (Reading List), 05, 06, 07, 08 | Complete | 2026-12-09 |
| 3 | 09-14, 16, 17, 15, 18 | Complete (draft); OI-01 applied | 2026-12-09 |

## Document Metadata

| Section | Chunk |
|---------|-------|
| Title, version, status, author, sources, changes log | [00-metadata.md](./00-metadata.md) |

## Strategic Framing

| Section | Chunk |
|---------|-------|
| Purpose, scope, assumptions, glossary | [01-purpose-and-scope.md](./01-purpose-and-scope.md) |
| Bounded context and system neighbors | [02-context.md](./02-context.md) |
| Architecture, runtime stack, libraries, conventions | [03-architecture.md](./03-architecture.md), [03a-libraries-and-conventions.md](./03a-libraries-and-conventions.md) |

## Implementation

| Section | Chunk |
|---------|-------|
| 7. Reading List module (SDD §17) | [04-implementation/reading-list.md](./04-implementation/reading-list.md) |
| 8. Data model | [05-data-model.md](./05-data-model.md) |
| 9. API contracts | [06-api-contracts.md](./06-api-contracts.md) |
| 10. Event contracts | [07-event-contracts.md](./07-event-contracts.md) |
| 11. State and rules | [08-state-and-rules.md](./08-state-and-rules.md) |

## Platform and audit

| Section | Chunk |
|---------|-------|
| Cross-cutting concerns | [09-cross-cutting.md](./09-cross-cutting.md) |
| Operations | [10-operations.md](./10-operations.md) |
| Security | [11-security.md](./11-security.md) |
| Performance and capacity | [12-performance.md](./12-performance.md) |
| Testing | [13-testing.md](./13-testing.md) |
| Frontend | [14-frontend.md](./14-frontend.md) |
| References and use-case traceability | [16-references.md](./16-references.md) |
| Specs | [17-specs.md](./17-specs.md) |
| Open questions and flag index | [15-open-questions.md](./15-open-questions.md) |
| Reviewer findings | [18-open-items-and-clarifications.md](./18-open-items-and-clarifications.md) |

<!-- Related SDD: ../sdd-reading-list/reading-list-sdd-master.md -->
