<!--
CHUNK: 03
TITLE: Architecture Overview - Components & Deployment
PROJECT: Reading List
VERSION: 1.0
PART OF: LLD - Reading List
-->

# 6. Architecture Overview

## 6.1 Component Topology

```mermaid
graph TB
  Owner[Book Owner]
  UI[Angular standalone browser UI]
  Module[Reading List module - Spring Boot]
  Repo[Book repository]
  DB[(PostgreSQL)]
  Owner --> UI
  UI -->|API-01 to API-04| Module
  Module --> Repo
  Repo --> DB
```

**Summary:** The browser UI calls one Spring Boot module. The module uses a repository adapter to persist books in PostgreSQL; the module structure operationalizes the SDD's Proposed modular-monolith style.

## 6.2 Deployment Topology

| Concern | Choice | Source / Rationale |
|---------|--------|--------------------|
| Container | No container requirement; run locally on one workstation | [SDD §8.6](../sdd-reading-list/05a-infrastructure-and-network.md#86-infrastructure) states on-prem local workstation and no deployment requirement. |
| Orchestrator | None | [SDD §8.6](../sdd-reading-list/05a-infrastructure-and-network.md#86-infrastructure); local workstation only. |
| Namespace strategy | Not applicable | No deployed environment or namespace. |
| Service mesh / Ingress | None | [SDD §24.2](../sdd-reading-list/19-e2e-system-design.md#242-system-context) records no external systems or providers; §8.6 sets a local workstation target. |
| Replicas (per deployable, baseline) | One local application instance | [SDD §8.6](../sdd-reading-list/05a-infrastructure-and-network.md#86-infrastructure); single local workstation. |
| Deployment strategy | Not applicable | Deployment is out of scope. |

## 6.2a Process and Profile Wiring

### Runtime Roles

| Role | Deployable | Kind | Filters (in order) | Scheduled jobs | Runners | Listeners | Adapter set | Port bindings | Source |
|------|------------|------|--------------------|----------------|---------|-----------|-------------|---------------|--------|
| `api` | local Reading List application | Long-running | None specified | None | None | None | Real | `BookRepository` -> PostgreSQL | SDD §§8.1, 17.5; proposed modular monolith |

### One-off Commands

None - no one-off commands.

### Mutually Exclusive Roles

None - no demo or stub roles.

## 6.3 Runtime Stack

| Layer | Technology | Version | Source |
|-------|-----------|---------|--------|
| Language | Java | 21 | [Stack approval](./decision-log.md#stack-approval-record) |
| Framework | Spring Boot | 3.5+ | [Stack approval](./decision-log.md#stack-approval-record) |
| Build | Maven Wrapper | Wrapper version unspecified | [Stack approval](./decision-log.md#stack-approval-record) |
| Database | PostgreSQL | 17+ | [Stack approval](./decision-log.md#stack-approval-record) |
| Message Broker | None | Not applicable | [SDD §6](../sdd-reading-list/02-ecosystem-overview.md#6-ecosystem-overview) Messaging/cache row (Proposed in SDD §6); user-approved stack selection recorded in decision-log.md |
| Cache | None | Not applicable | [SDD §6](../sdd-reading-list/02-ecosystem-overview.md#6-ecosystem-overview) Messaging/cache row (Proposed in SDD §6); user-approved stack selection recorded in decision-log.md |
| Authentication | None | Not applicable | [SDD §6](../sdd-reading-list/02-ecosystem-overview.md#6-ecosystem-overview) Deployment, auth, dedicated security, configuration, observability row |
| Migrations | No migration tool; checked-in `schema.sql` applied to the local database | Not applicable | [Stack approval](./decision-log.md#stack-approval-record); Flyway declined |
| Observability | None | Not applicable | [SDD §6](../sdd-reading-list/02-ecosystem-overview.md#6-ecosystem-overview) Deployment, auth, dedicated security, configuration, observability row |
| Frontend | Angular standalone | 17+ | [Stack approval](./decision-log.md#stack-approval-record) |

> TODO: The Maven Wrapper distribution version is not pinned in the SDD or stack approval. Record the wrapper version in the generated Maven Wrapper properties during implementation.

## 6.4 Architectural Style - As Operationalised

The SDD §8.1 proposes a modular monolith with one Reading List module, direct in-process calls, and one module-owned relational store. This LLD operationalizes that proposal as one local Spring Boot application with a browser UI, module-owned application operations, a repository port/adapter, and PostgreSQL. The adapter boundary keeps domain logic separate from persistence, as SDD §6 directs. There are no broker topics, external integrations, or cross-module calls in this single-module design.

> TODO: The modular-monolith style remains `Proposed` in SDD §8.1. Verify or have the SDD owner resolve the architecture-style proposal before implementation is treated as approved.

<!-- MASTER: reading-list-lld-master.md | PREV: 02-context.md | NEXT: 03a-libraries-and-conventions.md -->
