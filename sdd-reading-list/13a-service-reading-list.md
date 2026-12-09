<!-- CHUNK: 13a | PROJECT: Reading List | VERSION: 1.1 -->
# 17. Module Detail: Reading List

## 17.1 Responsibility
Own the personal book collection and its core operations: add, list, update reading status, and rate finished books. One proposed deployable and one proposed module keep the practice app easy to understand and build.

## 17.2 Data model proposal

```mermaid
erDiagram
  BOOK {
    string id PK
    string title "required"
    string author "required; NA when omitted"
    string status "required enum"
    integer rating "nullable; 1 to 5"
  }
```
**Summary:** One Book table holds each saved book. Rating is nullable and limited to 1 through 5.

| Table | Purpose | Columns |
|---|---|---|
| Book | The owner's personal list | `id`: required primary key, opaque to API clients; `title`: required nonblank text; `author`: required text, `NA` when omitted or blank; `status`: required enum `WANT_TO_READ`, `READING`, or `FINISHED`; `rating`: nullable integer 1-5. |

The locked data shape is one relational store with strong consistency ([PSDD/DAT-01.1](../pre-sdd-reading-list/03d-register-data.md#dat-01), [PSDD/DAT-05.1](../pre-sdd-reading-list/03d-register-data.md#dat-05)); PostgreSQL is the confirmed practice product in §6. Data is sensitive and retained until the owner removes it or resets the list ([PSDD/DAT-03.1](../pre-sdd-reading-list/03d-register-data.md#dat-03), [PSDD/DAT-06.1](../pre-sdd-reading-list/03d-register-data.md#dat-06)). No owner/auth field is needed for the single-user local app ([PSDD/DAT-07.1](../pre-sdd-reading-list/03d-register-data.md#dat-07)). No soft delete or audit history requirement appears in the BRD.

**Retention:** Keep each Book row until the owner removes it or resets the list. Removal deletes the row; no soft-delete or audit-history requirement is stated.

## 17.3 Operations
1. AddBook(title, author): validate title; normalize omitted author to NA; initialize status. Realizes [READING/UC-01](../brd-reading-list/06a-use-cases-book-owner.md#uc-01-add-a-book).
2. ListBooks(): return owner's books with required display fields; include rating only for Finished books when present. Realizes [READING/UC-02](../brd-reading-list/06a-use-cases-book-owner.md#uc-02-view-the-book-list).
3. ChangeStatus(bookId, status): validate allowed status and preserve rating. Realizes [READING/UC-03](../brd-reading-list/06a-use-cases-book-owner.md#uc-03-change-reading-status).
4. SetRating(bookId, rating): accept 1-5 or clear the rating when Finished. Realizes [READING/UC-04](../brd-reading-list/06a-use-cases-book-owner.md#uc-04-rate-a-finished-book).

## 17.4 Transaction and failure behavior
Each mutation is one database transaction, consistent with the locked strong-consistency requirement ([PSDD/DAT-05.1](../pre-sdd-reading-list/03d-register-data.md#dat-05)). Validation failures do not persist partial changes. Missing book returns not found. Concurrency strategy and user-facing messages are open for LLD. There are no outgoing integrations or events ([PSDD/INT-01.1](../pre-sdd-reading-list/03f-register-integration.md#int-01)).

## 17.5 Dependencies
Proposed browser UI -> application operations -> repository abstraction -> relational database candidate. No cache, broker, or external service.

### Browser API entry points
| API ID | Method and path | Use case | Operation |
|---|---|---|---|
| API-01 | POST /api/books | [READING/UC-01](../brd-reading-list/06a-use-cases-book-owner.md#uc-01-add-a-book) | AddBook |
| API-02 | GET /api/books | [READING/UC-02](../brd-reading-list/06a-use-cases-book-owner.md#uc-02-view-the-book-list) | ListBooks |
| API-03 | PATCH /api/books/{bookId}/status | [READING/UC-03](../brd-reading-list/06a-use-cases-book-owner.md#uc-03-change-reading-status) | ChangeStatus |
| API-04 | PUT /api/books/{bookId}/rating | [READING/UC-04](../brd-reading-list/06a-use-cases-book-owner.md#uc-04-rate-a-finished-book) | SetRating, including clearing |

<!-- MASTER: reading-list-sdd-master.md | PREV: 11-api-contracts.md | NEXT: 14-performance-and-capacity.md -->



