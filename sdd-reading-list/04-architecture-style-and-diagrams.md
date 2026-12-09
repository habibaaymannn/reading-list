<!-- CHUNK: 04 | PROJECT: Reading List | VERSION: 1.1 -->
# 8. System Design / High-Level Architecture
## 8.1 Architecture Style
**Proposed:** Modular monolith with one Reading List module.
- **Why:** one user, four related use cases, no separate module needs stated.
- **Module boundary:** Reading List.
- **Communication:** direct in-process calls; no broker.
- **Data:** one module-owned relational store with strong consistency; PostgreSQL is Habiba's confirmed practice stack.
- **Run mode:** local practice; deployment is out of scope.

## 8.2 Context Diagram
```mermaid
flowchart LR
  owner([Book Owner]) -->|manage personal books| app[[Reading List web app]]
```
**Summary:** The BRD names one human actor and no external business systems.

## 8.3 High-Level Architecture
```mermaid
flowchart TB
  owner([Book Owner]) --> web[Web interface] --> app[Reading List module] --> data[(Local relational store, strong consistency)]
```
**Summary:** The proposed web interface calls one module and a local relational store. Hosting and data shape are locked by [PSDD/HDR-08.1](../pre-sdd-reading-list/01-business-brief.md#hdr-08), [PSDD/DAT-01.1](../pre-sdd-reading-list/03d-register-data.md#dat-01), and [PSDD/DAT-05.1](../pre-sdd-reading-list/03d-register-data.md#dat-05); product versions and architecture style remain SDD choices.

<!-- MASTER: reading-list-sdd-master.md | PREV: 03-users-and-use-cases.md | NEXT: 05-workflows-and-sequences.md -->
