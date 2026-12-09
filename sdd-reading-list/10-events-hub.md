<!-- CHUNK: 10 | PROJECT: Reading List | VERSION: 1.1 -->
# 14. Events and Domain Events

## 14.1 Eventing posture
No cross-service or external integration events are required ([PSDD/INT-01.1](../pre-sdd-reading-list/03f-register-integration.md#int-01)). The application is proposed as a single modular monolith with one Reading List module. Keep state changes in the request transaction; introduce events only when a demonstrated need arises.

## 14.2-14.9 Integration event infrastructure
Not applicable: no integration events, broker, event hub, topics, event archive, or dead-letter queue are proposed. Adding them now would add operational work without a BRD use case.

## 14.10 In-process domain events
No in-process cross-module events are required while the design has one module. Within the module, ordinary application-service calls and a database transaction are sufficient. Revisit if another module or asynchronous behavior is introduced.

<!-- MASTER: reading-list-sdd-master.md | PREV: 09-services-summary.md | NEXT: 12-centralized-user-roles.md -->
