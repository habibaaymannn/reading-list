<!--
CHUNK: 03a
TITLE: Libraries & Coding Conventions
PROJECT: Reading List
VERSION: 1.0
DEPENDS_ON: 03, and the source SDD (§6 Ecosystem Overview)
PART OF: LLD - Reading List
-->

## 6.5 Libraries & Coding Conventions

### 6.5.1 Libraries by Concern

| Concern | Use | Instead of | Why (one line) | Scope | Source | Status |
|---------|-----|------------|----------------|-------|--------|--------|
| HTTP client, synchronous | `RestClient` | `RestTemplate` | Standard synchronous client for Spring MVC if outbound calls are later added. | None in this LLD | LLD default | Proposed - needs approval |
| HTTP client, reactive or non-blocking | `WebClient` | `RestTemplate` | Adds reactive client capability that this app does not need. | None in this LLD | LLD default | Proposed - needs approval |
| DTOs | Java records | Classes | Keeps request and response fields explicit and immutable. | Reading List module | LLD default | Proposed - needs approval |
| HTTP server | Spring Boot Web starter (Spring MVC) | WebFlux | Serves the four synchronous browser API routes in the SDD. | Reading List module | [Stack approval](./decision-log.md#stack-approval-record) | Approved |
| Persistence | Spring Data JPA | Hand-written persistence plumbing | Provides the approved repository-based persistence implementation for PostgreSQL. | Reading List module | [Stack approval](./decision-log.md#stack-approval-record) | Approved |
| Database connectivity | PostgreSQL JDBC driver | - | Enables the Spring application to connect to PostgreSQL. | Reading List module | [Stack approval](./decision-log.md#stack-approval-record) | Approved |
| Frontend | Angular built-ins and CSS | Additional component/state libraries | The approved app can be implemented without adding frontend dependencies. | Angular UI | [Stack approval](./decision-log.md#stack-approval-record) | Approved |
| Browser end-to-end test tooling | Playwright | Unselected framework | Supports browser flows traced to the four BRD use cases. | Angular UI tests | LLD proposal | Proposed - needs approval |

### 6.5.2 Coding Conventions (Clean Code)

| Rule | Do | Don't | Applies to | Source | Enforced by |
|------|----|-------|------------|--------|-------------|
| Constructor injection only | Inject Spring collaborators through constructors. | Use field injection. | Every Spring component | LLD default; no project rule or SDD rule states it. | review |
| Records for DTOs | Use Java records for request and response DTOs. | Use mutable DTO classes. | Backend API DTOs | §6.5.1, DTOs row (proposed) | review |
| UTC for date-times | Use UTC if a date-time value is introduced. | Persist local-zone values. | Backend | LLD default; no date-time field is currently defined. | review |
| UUIDv7 primary keys | Use UUIDv7 generated at the service layer if that key strategy is selected in Part 2. | Select another strategy without documenting it. | Book primary key | LLD default; concrete identifier shape is open in SDD §17.2. | review |
| Problem Details errors | Use RFC 9457 Problem Details for REST errors if adopted in Part 3. | Expose stack traces or raw internal errors. | REST API | LLD default; no project rule or SDD rule states it. | review |
| Standalone components | Use standalone Angular components and router APIs. | Use Angular NgModules. | Angular frontend | SDD §6 Angular standalone row | review |

> Confirm: Constructor injection, UTC, UUIDv7, and Problem Details conventions are LLD defaults rather than requirements in the SDD or project rules. Review their fit for this deliberately simple app before treating them as settled.

### Per-service delta: Reading List idempotency

The Reading List service does not use idempotency keys, request replay, or a deduplication table. Habiba decided the added mechanism is not needed for this local single-user app; this overrides the generic LLD pattern-rule default. See the decision log and 18 OI-01 resolution.

### 6.5.3 Per-Service Deltas

| Service | Departs from | Standard | This service | Reason | Source | Status |
|---------|--------------|----------|--------------|--------|--------|--------|
| Reading List | UUIDv7 primary keys | UUIDv7 generated at the service layer | JDK `UUID.randomUUID()` (UUIDv4), serialized as an opaque string | Avoids a generator dependency for the local single-user app; SDD requires an opaque ID but does not require time ordering. | LLD design proposal | Proposed - needs approval |

> Confirm: The proposed UUIDv4 strategy departs from the UUIDv7 default and the SDD leaves ID representation open in §15.6. Verify that avoiding a generator library is preferred over UUIDv7.

<!-- MASTER: reading-list-lld-master.md | PREV: 03-architecture.md | NEXT: 04-implementation/reading-list.md -->
