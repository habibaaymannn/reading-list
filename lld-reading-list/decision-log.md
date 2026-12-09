<!--
TYPE: Decision Log
PROJECT: Reading List
VERSION: 1.0
PART OF: LLD - Reading List
PURPOSE: Single home for the stack approval record and decision history; content chunks hold current design and caveats.
MAINTENANCE: New decisions are added here, not in the content chunks.
-->

# Decision Log - Reading List

## How to read

The content chunks hold the current design; later chunk 18 will hold reviewer findings and resolutions. This companion file records how decisions were reached.

## Stack approval record

**Outcome, 2026-12-09:** Approved the offered stack and dependencies except Flyway. Who answered: Habiba.
**Outcome, 2026-12-09:** Approved Spring Boot Web starter (Spring MVC) as a reserved dependency. Who answered: Habiba.

| Layer | Offered | Chosen | Source | Rule home |
|-------|---------|--------|--------|-----------|
| Language | Java 21 | Java 21 | Habiba approved the proposed stack | [03 §6.3](./03-architecture.md#63-runtime-stack) |
| Framework | Spring Boot 3.5+ | Spring Boot 3.5+ | Habiba approved the proposed stack | [03 §6.3](./03-architecture.md#63-runtime-stack) |
| Build | Maven Wrapper | Maven Wrapper | Habiba approved the proposed stack | [03 §6.3](./03-architecture.md#63-runtime-stack) |
| Database | PostgreSQL 17+ | PostgreSQL 17+ | Habiba approved the proposed stack | [03 §6.3](./03-architecture.md#63-runtime-stack) |
| Frontend | Angular 17+ standalone | Angular 17+ standalone | Habiba approved the proposed stack | [03 §6.3](./03-architecture.md#63-runtime-stack) |
| Persistence library | Spring Data JPA | Spring Data JPA | Habiba approved the proposed dependencies | [03a §6.5.1](./03a-libraries-and-conventions.md#651-libraries-by-concern) |
| Database driver | PostgreSQL JDBC driver | PostgreSQL JDBC driver | Habiba approved the proposed dependencies | [03a §6.5.1](./03a-libraries-and-conventions.md#651-libraries-by-concern) |
| Frontend dependencies | No additional libraries | Angular built-ins and CSS | Habiba approved the proposed stack | [03a §6.5.1](./03a-libraries-and-conventions.md#651-libraries-by-concern) |
| HTTP server | Spring Boot Web starter (Spring MVC) | Spring Boot Web starter (Spring MVC) | Habiba approved option A in response to the dependency question | [03a §6.5.1](./03a-libraries-and-conventions.md#651-libraries-by-concern) |
| Database migrations | Flyway | No migration tool; use checked-in `schema.sql` initialization | Habiba explicitly declined Flyway and approved the rest | [03 §6.3](./03-architecture.md#63-runtime-stack) |

No approved value overrides SDD §6. Spring Data JPA and the PostgreSQL JDBC driver are the reserved dependency rows explicitly approved in this stack decision. Flyway is declined.

### Overrides

None.

## Clarification register

### Idempotency

- **Question:** Should the LLD add idempotency keys, stored responses, and replay handling to write APIs?
- **Decision record, 2026-12-09:** Habiba chose to remove idempotency; it is not needed for this app.
- **Applied:** No idempotency header, table, replay behavior, conflict response, or client key generation is included. A repeated add request is processed as a new request.
- **Rule home:** [04 §7.4](./04-implementation/reading-list.md#74-design-patterns-applied), [09 §12.2](./09-cross-cutting.md#122-idempotency).

### Removal/reset scope

- **Question:** The SDD says books remain until removed or the list is reset, but defines only four APIs and no removal use case. Should the LLD stay within those four APIs and flag removal/reset as an SDD gap, or should the SDD be updated first?
- **Decision record, 2026-12-09:** Habiba chose option A: keep the four APIs and flag removal/reset as an SDD gap. No remove/reset endpoint is added in this LLD.
- **Open remainder:** The product capability remains absent from the four scoped use cases and APIs; the SDD owner should reconcile its retention statement and operation scope.
- **Rule home:** [08 §11.2](./08-state-and-rules.md#112-cross-service-business-rules).

## Delegation history

None.

### Direct design instructions

**No Flyway, 2026-12-09:** “we dont need flyway migrations, approve the rest”. Use no migration tool; keep a checked-in SQL schema script for the local database. Rule home: [03 §6.3 migrations row](./03-architecture.md#63-runtime-stack).

**No runtime observability, 2026-12-09:** Do not add authentication, security, runtime configuration, observability, or deployment. Do not add runtime `@UseCase` attributes or span/log instrumentation. Rule home: [09 §12.7-12.9](./09-cross-cutting.md#127-logging).

**No unit or integration tests, 2026-12-09:** Unit and integration test tiers are not needed for this app. Keep the separate BRD use-case E2E trace as a proposed exercise. Rule home: [13 §16.1-16.5](./13-testing.md#161-test-pyramid-per-service).

<!-- MASTER: reading-list-lld-master.md | COMPANION FILE: decision history; not part of the numbered chunk sequence -->
