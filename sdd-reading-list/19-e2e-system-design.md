<!-- CHUNK: 19 | PROJECT: Reading List | VERSION: 1.1 -->
# 24. End-to-End System Design

This section consolidates the current one-module Reading List design. The architecture style remains proposed; the view reflects that proposal and the locked local deployment and data shape.

## How to Read This Document
Read the module landscape and the base views in chunk 04 first. The API IDs point to the route contracts in chunk 11. This app has no integration topics, cross-module calls, external providers, or multi-service sagas.

### Counts at a Glance
| Dimension | Count | Source of truth |
|---|---:|---|
| Services/modules | 1 | §13 (chunk 09) |
| Topics | 0 | §14 (chunk 10) |
| Distinct published events | 0 | §14 (chunk 10) |
| In-process domain events | 0 | §14.10 (chunk 10) |
| Synchronous HTTP edges between services | 0 | §15.2 (chunk 11); browser APIs are client-facing |
| In-process port calls | 0 | §15.2 (chunk 11) |
| Sagas documented | 0 | §24.8 |

### Faithfulness and Deliberate Simplifications
- The four browser APIs are client-facing and are not service-to-service edges; their contracts remain in §15 (chunk 11).
- The architecture style ADR remains Proposed, so no accepted architecture doctrine is asserted here.
- There are no integration topics, cross-module events, providers, or multi-service sagas in the source design.

## 24.1 Service Landscape
| # | Service/module | Archetype | Phase | Publishes to | Consumes from | Sync surface |
|---|---|---|---|---|---|---|
| 1 | Reading List module | Domain | Single release (no topics) | None | None | Browser API-01 through API-04, defined in §15.2 |

The single-module modular-monolith style is Proposed in §§8.1 and 10. The app is intended for one local workstation; the data store is relational and strongly consistent per the locked Pre-SDD inputs summarized in chunks 02 and 05a.

## 24.2 System Context
**Base view:** [§8.2 Context Diagram](./04-architecture-style-and-diagrams.md#82-context-diagram).

The base view fully captures the context: the Book Owner uses the Reading List web app, and there are no external business systems or providers.

## 24.3 Layered High-Level Architecture
**Base view:** [§8.3 High-Level Architecture](./04-architecture-style-and-diagrams.md#83-high-level-architecture).

The base view shows the proposed web interface and Reading List module backed by one local relational store. PostgreSQL is the confirmed practice product; no broker or second module is present.

## 24.4 Universal Per-Event Mechanism
Not applicable: there are no integration events or in-process domain events (§14.1 and §14.10, chunk 10).

## 24.5 Producer to Topic to Consumer Fan-Out
### 24.5.1 Single Release
Not applicable: the app has no integration topics or published events.

### 24.5.2 Later Phases
Not applicable: no later phase is in scope.

### 24.5.3 Universal Subscribers
None. There are no event subscribers.

## 24.6 Cross-Service Doctrines
Not applicable. No cross-service interaction doctrine is needed for the proposed one-module design. ADR-01 remains Proposed.

## 24.7 Synchronous Edges
None: there is no synchronous call between services. Browser-to-application routes API-01 through API-04 are client-facing contracts in §15.2 (chunk 11), not service-to-service edges.

## 24.8 Key Sagas
Not applicable: no flow changes business state across multiple modules or services.

## 24.9 Normative References
- **Architecture and context:** §§8.1-8.3 ([04-architecture-style-and-diagrams.md](./04-architecture-style-and-diagrams.md)).
- **Module decomposition:** §13 ([09-services-summary.md](./09-services-summary.md)).
- **Events:** §14 ([10-events-hub.md](./10-events-hub.md)).
- **API contracts:** §15 ([11-api-contracts.md](./11-api-contracts.md)).
- **Product role:** §16 ([12-centralized-user-roles.md](./12-centralized-user-roles.md)).
- **Module detail and data model:** §17 ([13a-service-reading-list.md](./13a-service-reading-list.md)).

## Sources
- Chunks 02-08: ecosystem, actors, architecture, workflows, infrastructure, principles, and integrations.
- Chunk 09: module decomposition; chunk 10: event posture; chunk 11: browser API contracts; chunk 12: product role; chunk 13a: module operations and data model; chunk 18: cleared review items.

<!-- MASTER: reading-list-sdd-master.md | PREV: 18-open-items-and-clarifications.md | NEXT: none -->
