<!-- CHUNK: 09 | PROJECT: Reading List | VERSION: 1.1 -->
# 13. Services Decomposition (Summary)
One module in a modular monolith is recommended for review; it remains Proposed.

| Module | Type | Responsibility | Use cases (BRD) | Data ownership | Status |
|---|---|---|---|---|---|
| Reading List | Module | Manage books, statuses, and ratings | [READING/UC-01](../brd-reading-list/06a-use-cases-book-owner.md#uc-01-add-a-book), [READING/UC-02](../brd-reading-list/06a-use-cases-book-owner.md#uc-02-view-the-book-list), [READING/UC-03](../brd-reading-list/06a-use-cases-book-owner.md#uc-03-change-reading-status), [READING/UC-04](../brd-reading-list/06a-use-cases-book-owner.md#uc-04-rate-a-finished-book) | One local relational store, strong consistency, single owner ([PSDD/DAT-01.1](../pre-sdd-reading-list/03d-register-data.md#dat-01), [PSDD/DAT-05.1](../pre-sdd-reading-list/03d-register-data.md#dat-05), [PSDD/DAT-07.1](../pre-sdd-reading-list/03d-register-data.md#dat-07)); schema remains SDD-owned | Proposed |

Detailed module spec and API/data details are part 2.

<!-- MASTER: reading-list-sdd-master.md | PREV: 08-integrations.md | NEXT: 10-events-hub.md -->
