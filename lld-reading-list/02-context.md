<!--
CHUNK: 02
TITLE: Context - Bounded Context & System Neighbours
PROJECT: Reading List
VERSION: 1.0
PART OF: LLD - Reading List
-->

# 5. Context

## 5.1 Bounded Context

The Reading List bounded context owns the personal book collection and its add, list, reading-status, and rating operations. The Book Owner uses the browser UI; the backend persists books in the module's relational store. (SDD §§8.2, 17.1.)

## 5.2 Upstream Producers (callers / event-publishers into this system)

| Upstream | Interaction | Protocol | Notes |
|----------|-------------|----------|-------|
| Book Owner | Uses browser UI | Local browser interaction | The only actor in the BRD; the UI calls the app's APIs. |

## 5.3 Downstream Consumers (systems this LLD's services call / publish to)

| Downstream | Interaction | Protocol | Notes |
|------------|-------------|----------|-------|
| PostgreSQL | Persistence | Local database connection | Relational, strongly consistent store; no external business systems or integrations. |

## 5.4 Cross-Service Dependencies (within this LLD)

```mermaid
graph LR
  Owner[Book Owner] -->|browser UI| UI[Angular standalone UI]
  UI -->|HTTP API| Module[Reading List module]
  Module -->|repository| DB[(PostgreSQL)]
```

**Summary:** The browser UI calls the single Reading List module, which persists data in PostgreSQL. There are no inter-service dependencies or external integrations.

## 5.5 Shared Conventions (apply to every service in scope)

- **Auth:** None; this is a local single-user app, with no authentication requirement in scope.
- **Tenant resolution:** Not applicable; no multi-tenant behavior is in scope.
- **Correlation ID:** None specified; dedicated observability is out of scope.
- **Time zone:** UTC for date-times if introduced by implementation; no date-time field is defined in the SDD Book model.
- **ID strategy:** Opaque identifier to API clients (SDD §17.2); concrete key representation is specified in Part 2.

<!-- MASTER: reading-list-lld-master.md | PREV: 01-purpose-and-scope.md | NEXT: 03-architecture.md -->
