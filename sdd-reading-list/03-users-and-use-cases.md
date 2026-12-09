<!-- CHUNK: 03 | PROJECT: Reading List | VERSION: 1.0 -->
# 7. System Users & Use Cases
## 7.1 Actors
| Actor | Type | Description | Interface |
|---|---|---|---|
| Book Owner | Human | Sole user of the personal list. | Web interface |

## 7.2 Use Case Diagram
```mermaid
flowchart LR
  owner([Book Owner])
  subgraph ReadingList
    U1(("READING/UC-01 Add a Book"))
    U2(("READING/UC-02 View the Book List"))
    U3(("READING/UC-03 Change Reading Status"))
    U4(("READING/UC-04 Rate a Finished Book"))
  end
  owner --> U1
  owner --> U2
  owner --> U3
  owner --> U4
```
**Summary:** The Book Owner performs each BRD use case.

## 7.3 Use Case Traceability
| BRD use case | Proposed owner | Entry point | Flow | API | Events |
|---|---|---|---|---|---|
| [READING/UC-01](../brd-reading-list/06a-use-cases-book-owner.md#uc-01-add-a-book) Add a Book | Reading List module | Web UI | [8.4.1](./05-workflows-and-sequences.md#841-add-a-book) | [API-01](./11-api-contracts.md) | None |
| [READING/UC-02](../brd-reading-list/06a-use-cases-book-owner.md#uc-02-view-the-book-list) View the Book List | Reading List module | Web UI | [8.4.2](./05-workflows-and-sequences.md#842-view-the-book-list) | [API-02](./11-api-contracts.md) | None |
| [READING/UC-03](../brd-reading-list/06a-use-cases-book-owner.md#uc-03-change-reading-status) Change Reading Status | Reading List module | Web UI | [8.4.3](./05-workflows-and-sequences.md#843-change-reading-status) | [API-03](./11-api-contracts.md) | None |
| [READING/UC-04](../brd-reading-list/06a-use-cases-book-owner.md#uc-04-rate-a-finished-book) Rate a Finished Book | Reading List module | Web UI | [8.4.4](./05-workflows-and-sequences.md#844-rate-a-finished-book) | [API-04](./11-api-contracts.md) | None |

<!-- MASTER: reading-list-sdd-master.md | PREV: 02-ecosystem-overview.md | NEXT: 04-architecture-style-and-diagrams.md -->
