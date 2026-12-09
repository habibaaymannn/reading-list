<!--
CHUNK: 04
TITLE: Per-Service Implementation - Reading List
PROJECT: Reading List
VERSION: 1.0
DEPENDS_ON: 03, 03a, 09
PART OF: LLD - Reading List
-->

# 7. Per-Service Implementation - Reading List

> **Bounded context:** Personal book collection and its add, list, status, and rating operations (SDD §§13, 17).
>
> **Type:** Module (SDD §13).
>
> **Source code:** Not applicable - greenfield.
>
> **Owns use cases (SDD 09):** [READING/UC-01](../../brd-reading-list/06a-use-cases-book-owner.md#uc-01-add-a-book), [READING/UC-02](../../brd-reading-list/06a-use-cases-book-owner.md#uc-02-view-the-book-list), [READING/UC-03](../../brd-reading-list/06a-use-cases-book-owner.md#uc-03-change-reading-status), [READING/UC-04](../../brd-reading-list/06a-use-cases-book-owner.md#uc-04-rate-a-finished-book).
>
> **Participates in:** None.

---

## 7.1 Responsibility

Manage the single owner's books: add a book, return the list, change a book's reading status, and set, change, or clear a rating for a finished book. The module owns the Book records and persists each mutation transactionally. The SDD's modular-monolith boundary remains Proposed.

---

## 7.2 Class & Interface Map

> Confirm: Concrete class and package names below follow the LLD naming convention; Habiba can adjust them during implementation.

### Controllers

| Class | Endpoints | Notes |
|-------|-----------|-------|
| `BookController` | `POST /api/books`, `GET /api/books`, `PATCH /api/books/{bookId}/status`, `PUT /api/books/{bookId}/rating` | Maps each browser API to the matching `BookService` operation. No authentication or runtime use-case tracing annotation is added, per project scope. |
| `BookApiExceptionHandler` | Error mapping for the four APIs | Controller advice returns the SDD JSON error envelope. |

### Services (interfaces)

| Interface | Purpose | Implementations |
|-----------|---------|-----------------|
| `BookService` | Defines the four book operations. | `BookServiceImpl` |

### Service Implementations

| Class | Implements | Key methods |
|-------|------------|-------------|
| `BookServiceImpl` | `BookService` | `addBook(AddBookRequest)`, `listBooks()`, `changeStatus(String, ChangeBookStatusRequest)`, `setRating(String, SetBookRatingRequest)` |

### Repositories

| Class | Entity | Notes |
|-------|--------|-------|
| `BookRepository` | `Book` | Spring Data JPA repository; no custom query beyond listing ordered by title, author, then ID. |

### Domain Types (records)

| Type | Kind | Purpose |
|------|------|---------|
| `Book` | entity | Stored book: opaque ID, title, normalized author, status, nullable rating. |
| `ReadingStatus` | enum | `WANT_TO_READ`, `READING`, `FINISHED`. |
| `AddBookRequest` | record | `title`, optional `author`. |
| `ChangeBookStatusRequest` | record | Required `status`. |
| `SetBookRatingRequest` | record | Required `rating` property, whose value may be `null` to clear. |
| `BookResponse` | record | Book fields returned by mutation APIs. |
| `BookListResponse` | record | `books` list returned by API-02. |
| `BookEnvelope` | record | `book` wrapper returned by mutation APIs. |
| `ApiErrorResponse` | record | The SDD's `error` envelope with `code`, `message`, and optional `field`. |
| `ApiError` | record | Nested error payload with stable code, plain-language message, and optional field. |

### Method Signatures (key methods only)

```java
public interface BookService {
  BookResponse addBook(AddBookRequest request);
  BookListResponse listBooks();
  BookResponse changeStatus(String bookId, ChangeBookStatusRequest request);
  BookResponse setRating(String bookId, SetBookRatingRequest request);
}
```

`bookId` remains an opaque string at the API and service boundary. The repository maps it to the proposed internal UUIDv4 representation per 03a §6.5.3. DTOs are records per the proposed DTO convention in 03a §6.5.1.

### Ports and Adapters (in-process contracts)

Not applicable - the SDD defines no module-to-module `Internal (in-process)` API contract. `BookRepository` is the module's persistence boundary, not an SDD port contract.

### Authorization

| Entry point | Kind | Permission token (SDD §16, verbatim) | Enforcement point |
|-------------|------|--------------------------------------|-------------------|
| `POST /api/books` | REST | None - public | None - authentication and authorization are out of scope. |
| `GET /api/books` | REST | None - public | None - authentication and authorization are out of scope. |
| `PATCH /api/books/{bookId}/status` | REST | None - public | None - authentication and authorization are out of scope. |
| `PUT /api/books/{bookId}/rating` | REST | None - public | None - authentication and authorization are out of scope. |

### Interim Components

None.

---

## 7.3 Method-Level Pseudocode (non-trivial logic only)

The four core operations are validation, single-row persistence, and DTO mapping. No separate algorithm pseudocode is needed. Outcomes, including validation and not-found cases, are listed below.

### `BookServiceImpl.addBook`

| Input class | Result | `errorCode` | HTTP status |
|-------------|--------|-------------|-------------|
| Valid request | Store book with status `WANT_TO_READ`, rating `null`; return complete book. | None | 201 |
| Missing or whitespace-only title | Store nothing; report title validation error. | `VALIDATION_ERROR` | 400 |
| Missing, null, or blank author | Store author as `NA`. | None | 201 |
| Duplicate title/author | Current proposal permits another row; no unique constraint. | None | 201 |
| Invalid JSON | Store nothing; request-wide validation error. | `VALIDATION_ERROR` | 400 |
| Non-JSON request body | Store nothing. | `UNSUPPORTED_MEDIA_TYPE` | 415 |
| Unexpected persistence failure | Transaction rolls back; return generic server error. | `INTERNAL_ERROR` | 500 |

> TODO: Duplicate-book handling and behavior when the ID representation is selected remain open in SDD §15.6. Best guess: allow duplicate titles and authors, and use a UUID string for the opaque ID; verify with the SDD owner.

### `BookServiceImpl.listBooks`

| Input class | Result | `errorCode` | HTTP status |
|-------------|--------|-------------|-------------|
| Books exist | Return all books; expose a saved rating only when status is `FINISHED`. | None | 200 |
| No books | Return `{"books":[]}`. | None | 200 |
| Unexpected persistence failure | Return generic server error. | `INTERNAL_ERROR` | 500 |

> Confirm: The SDD does not set list ordering. The proposed order is title, author, then ID to keep the personal list stable and easy to scan.

### `BookServiceImpl.changeStatus`

| Input class | Result | `errorCode` | HTTP status |
|-------------|--------|-------------|-------------|
| Existing book and valid status | Save any of the three statuses; retain stored rating; return `rating: null` unless status is `FINISHED`. | None | 200 |
| Unknown book ID | Store nothing. | `BOOK_NOT_FOUND` | 404 |
| Missing or invalid status | Store nothing. | `VALIDATION_ERROR` | 400 |
| Invalid JSON | Store nothing. | `VALIDATION_ERROR` | 400 |
| Non-JSON request body | Store nothing. | `UNSUPPORTED_MEDIA_TYPE` | 415 |
| Concurrent update | Proposed last-committed write wins; no optimistic lock field is added. | None | 200 |
| Unexpected persistence failure | Transaction rolls back; return generic server error. | `INTERNAL_ERROR` | 500 |

> TODO: SDD §17.4 leaves the concurrency strategy open. Best guess for the local single-user app: use PostgreSQL's normal transaction isolation without a version column; verify if multi-tab conflict detection is wanted.

### `BookServiceImpl.setRating`

| Input class | Result | `errorCode` | HTTP status |
|-------------|--------|-------------|-------------|
| Existing Finished book and integer 1-5 | Save or replace rating and return the updated book. | None | 200 |
| Existing Finished book and explicit `null` rating | Clear saved rating and return `rating: null`. | None | 200 |
| Existing non-Finished book | Store nothing. | `VALIDATION_ERROR` | 400 |
| Unknown book ID | Store nothing. | `BOOK_NOT_FOUND` | 404 |
| Rating omitted, non-integer, or outside 1-5 | Store nothing. | `VALIDATION_ERROR` | 400 |
| Invalid JSON | Store nothing. | `VALIDATION_ERROR` | 400 |
| Non-JSON request body | Store nothing. | `UNSUPPORTED_MEDIA_TYPE` | 415 |
| Unexpected persistence failure | Transaction rolls back; return generic server error. | `INTERNAL_ERROR` | 500 |

---

## 7.4 Design Patterns Applied

### Error response mapping

The SDD defines a common JSON error envelope, so `BookApiExceptionHandler` maps application exceptions to that envelope. The LLD default RFC 9457 Problem Details rule is not applied because it would change the SDD contract's response shape.

```mermaid
classDiagram
  class BookServiceImpl
  class BookApiExceptionHandler
  class ApiErrorResponse
  BookServiceImpl ..> BookApiExceptionHandler : raises mapped exception
  BookApiExceptionHandler --> ApiErrorResponse : writes SDD JSON envelope
```

**Summary:** One controller advice maps expected domain and request exceptions to the SDD's `error.code`, `error.message`, and optional `error.field` structure. Unexpected exceptions produce `INTERNAL_ERROR` without exposing internals.

The service uses the SDD JSON error envelope. The conditional RFC 9457 convention in 03a §6.5.2 is not adopted for this service because it would change the API contract.

---

## 7.5 Dependency Injection Graph

```mermaid
graph TB
  BookController --> BookService
  BookService -.implements.-> BookServiceImpl
  BookServiceImpl --> BookRepository
  BookApiExceptionHandler -.handles.-> BookController
```

**Summary:** `BookController` delegates to `BookServiceImpl`, which uses the book repository. `BookApiExceptionHandler` maps exceptions raised by the service/controller path.

---

## 7.6 Transaction Boundaries

| Method | Propagation | Isolation | Rollback rules |
|--------|-------------|-----------|----------------|
| `BookServiceImpl.addBook` | `REQUIRED` | `READ_COMMITTED` | Roll back book insert on runtime failure. |
| `BookServiceImpl.listBooks` | `REQUIRED` read-only | `READ_COMMITTED` | No mutation; persistence failures return `INTERNAL_ERROR`. |
| `BookServiceImpl.changeStatus` | `REQUIRED` | `READ_COMMITTED` | Roll back book update on runtime failure. |
| `BookServiceImpl.setRating` | `REQUIRED` | `READ_COMMITTED` | Roll back book update on runtime failure. |

Each mutation is one database transaction, as required by SDD §17.4. `READ_COMMITTED` is an implementation proposal.

> Confirm: Apply the Spring `REQUIRED` / `READ_COMMITTED` defaults; the SDD specifies one transaction per mutation but does not pin propagation or isolation.

---

## 7.7 Error Handling

| Exception | Error response type | `errorCode` (SDD §15.1 / API contract) | HTTP Status | When thrown | Caller action |
|-----------|---------------------|--------------------------------------|-------------|-------------|---------------|
| `BookValidationException` | Not applicable - SDD JSON envelope | `VALIDATION_ERROR` | 400 | Required title/status/rating invalid, rating requested for non-Finished book, or request JSON invalid. | Correct request and resubmit. |
| `BookNotFoundException` | Not applicable - SDD JSON envelope | `BOOK_NOT_FOUND` | 404 | API-03 or API-04 references an unknown or malformed opaque book ID. | Refresh the list. |
| `UnsupportedMediaTypeException` | Not applicable - SDD JSON envelope | `UNSUPPORTED_MEDIA_TYPE` | 415 | Body request is not `application/json`. | Send JSON. |
| `UnexpectedApplicationException` | Not applicable - SDD JSON envelope | `INTERNAL_ERROR` | 500 | Unexpected server failure. | Retry or inspect locally; response does not expose internals. |

**Error body:** the SDD's JSON envelope is `{"error":{"code":"...","message":"...","field":"..."}}`; `field` is omitted for request-wide errors. Exact wording remains adjustable under SDD §15.1.

---

## 7.8 Use-Case Workflows

### READING/UC-01: Add a Book

> **Traceability:** BRD [READING/UC-01](../../brd-reading-list/06a-use-cases-book-owner.md#uc-01-add-a-book) · SDD [§7.3](../../sdd-reading-list/03-users-and-use-cases.md#73-use-case-traceability) · Owner: Reading List module · Entry points: Web UI · UAT/BAT: Pending (BRD 16 not written) · Screens: [READING/MK-02](../../brd-reading-list/14-todo.md#mockup-coverage) via `/books/new`

**Trigger:** `POST /api/books` from the Book Owner's add-book form.

**Pre-conditions:** None.

**Post-conditions:** A book appears in the list with its title, normalized author, `WANT_TO_READ` status, and no rating.

**Control flow:**

1. Receive the title and optional author from the Book Owner (READING/UC-01 step 3).
2. If title is missing or blank, store nothing and return `VALIDATION_ERROR` (READING/UC-01 A1).
3. Store `NA` for omitted, null, or blank author (READING/UC-01 step 4).
4. Set status to `WANT_TO_READ` and rating to null (READING/UC-01 step 5).
5. Save the book and return the complete representation (READING/UC-01 step 6).

**Sequence diagram:**

```mermaid
sequenceDiagram
  actor Owner as Book Owner
  participant UI as Angular UI
  participant Controller as BookController
  participant Service as BookServiceImpl
  participant DB as PostgreSQL
  Owner->>UI: Enter title and optional author
  Note over Owner,UI: READING/UC-01 step 1
  UI->>Controller: POST /api/books
  Controller->>Service: addBook(request)
  Service->>Service: Validate title; normalize author
  Service->>DB: Begin transaction; insert Book (WANT_TO_READ, rating null)
  Service->>DB: Commit
  DB-->>Service: Saved Book
  Service-->>Controller: BookResponse
  Controller-->>UI: 201 Created
  UI-->>Owner: Show new book in list
```

**Summary:** One validated request creates one book and returns it. The UI adds the returned book to the visible list.

**Idempotency points:** Not applicable - no idempotency policy is used.

**Outbox emission points:** None - SDD §14 defines no events.

**Retry / timeout policy:** No downstream calls. A repeated add request is processed as a new request.

**Error handling:** Missing/blank title or invalid JSON -> 400 `VALIDATION_ERROR`; non-JSON body -> 415 `UNSUPPORTED_MEDIA_TYPE`; persistence failure -> 500 `INTERNAL_ERROR`.

### READING/UC-02: View the Book List

> **Traceability:** BRD [READING/UC-02](../../brd-reading-list/06a-use-cases-book-owner.md#uc-02-view-the-book-list) · SDD [§7.3](../../sdd-reading-list/03-users-and-use-cases.md#73-use-case-traceability) · Owner: Reading List module · Entry points: Web UI · UAT/BAT: Pending (BRD 16 not written) · Screens: [READING/MK-01](../../brd-reading-list/14-todo.md#mockup-coverage) via `/books`

**Trigger:** `GET /api/books` when the owner opens or refreshes the list.

**Pre-conditions:** None.

**Post-conditions:** No data changes. The response contains all saved books and an empty array when none exist.

**Control flow:**

1. Receive the owner's request to open the list (READING/UC-02 step 1).
2. Read every book in the proposed stable order.
3. If no books exist, return an empty list for the UI's empty state (READING/UC-02 A1).
4. Return title, author, and status for each book (READING/UC-02 step 2).
5. Return a saved rating only for a `FINISHED` book (READING/UC-02 step 3); otherwise return null without changing stored rating.

**Summary:** The list API returns the complete personal list without pagination. An empty collection returns `{"books":[]}`.

**Idempotency points:** Not applicable - no idempotency policy is used.

**Outbox emission points:** None.

**Retry / timeout policy:** No downstream calls; a failed read can be retried.

**Error handling:** Unexpected persistence failure -> 500 `INTERNAL_ERROR`.

### READING/UC-03: Change Reading Status

> **Traceability:** BRD [READING/UC-03](../../brd-reading-list/06a-use-cases-book-owner.md#uc-03-change-reading-status) · SDD [§7.3](../../sdd-reading-list/03-users-and-use-cases.md#73-use-case-traceability) · Owner: Reading List module · Entry points: Web UI · UAT/BAT: Pending (BRD 16 not written) · Screens: [READING/MK-03](../../brd-reading-list/14-todo.md#mockup-coverage) via `/books/:bookId/status`

**Trigger:** `PATCH /api/books/{bookId}/status` after the owner chooses a status.

**Pre-conditions:** The book exists in the personal list.

**Post-conditions:** The selected status is saved. Any rating remains stored and appears in list responses only while the status is `FINISHED`.

**Control flow:**

1. The owner selects a book from the list (READING/UC-03 step 1).
2. The UI reads the current status and offers the three allowed values (READING/UC-03 step 2).
3. The owner selects a value; the API parses the opaque ID and returns `BOOK_NOT_FOUND` if no record matches (READING/UC-03 step 3).
4. Validate and save the selected status, preserving any rating, then return the updated book (READING/UC-03 step 4).

**Summary:** Any transition among `WANT_TO_READ`, `READING`, and `FINISHED` is allowed. No ordering of status changes is imposed.

**Idempotency points:** Not applicable - no idempotency policy is used.

**Outbox emission points:** None.

**Retry / timeout policy:** No downstream calls. A repeated assignment of the same status leaves the same state.

**Error handling:** Invalid status/JSON -> 400 `VALIDATION_ERROR`; unknown book -> 404 `BOOK_NOT_FOUND`; non-JSON body -> 415 `UNSUPPORTED_MEDIA_TYPE`; persistence failure -> 500 `INTERNAL_ERROR`.

### READING/UC-04: Rate a Finished Book

> **Traceability:** BRD [READING/UC-04](../../brd-reading-list/06a-use-cases-book-owner.md#uc-04-rate-a-finished-book) · SDD [§7.3](../../sdd-reading-list/03-users-and-use-cases.md#73-use-case-traceability) · Owner: Reading List module · Entry points: Web UI · UAT/BAT: Pending (BRD 16 not written) · Screens: [READING/MK-04](../../brd-reading-list/14-todo.md#mockup-coverage) via `/books/:bookId/rating`

**Trigger:** `PUT /api/books/{bookId}/rating` after the owner selects a rating or clears one.

**Pre-conditions:** The book exists and has status `FINISHED`.

**Post-conditions:** Rating is set, replaced, or cleared; the book remains `FINISHED`.

**Control flow:**

1. The owner selects a Finished book and views its current rating and the 1-5 choices (READING/UC-04 steps 1-2).
2. If the owner chooses a rating, require an integer 1-5; if the owner leaves an unrated book untouched, make no write (READING/UC-04 step 3 and A1).
3. To clear an existing rating, send explicit JSON `null` as the accepted SDD §8.4.4 behavior.
4. Parse the opaque ID, return `BOOK_NOT_FOUND` if absent, and require the current status to be `FINISHED`.
5. Save the rating change and return the Finished book (READING/UC-04 step 4).

**Summary:** An explicit JSON `null` clears a saved rating. Omitting the property is invalid, as specified by API-04.

**Idempotency points:** Not applicable - no idempotency policy is used.

**Outbox emission points:** None.

**Retry / timeout policy:** No downstream calls. A failed request can be submitted again by the owner.

**Error handling:** Invalid/missing rating, invalid JSON, or non-Finished book -> 400 `VALIDATION_ERROR`; unknown book -> 404 `BOOK_NOT_FOUND`; non-JSON body -> 415 `UNSUPPORTED_MEDIA_TYPE`; persistence failure -> 500 `INTERNAL_ERROR`.

<!-- MASTER: reading-list-lld-master.md | PREV: 03a-libraries-and-conventions.md | NEXT: 05-data-model.md -->
