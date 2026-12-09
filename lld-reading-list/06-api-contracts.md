<!--
CHUNK: 06
TITLE: API Contracts
PROJECT: Reading List
VERSION: 1.0
DEPENDS_ON: 04
PART OF: LLD - Reading List
-->

# 9. API Contracts

> **OpenAPI spec:** None - not required by current scope; these blocks are the implementation reference.
>
> **Versioning:** The SDD routes are unversioned (`/api/...`). Preserve those paths; a version prefix is not added in the LLD.

## 9.1 Endpoint Inventory

### Service: Reading List module

| API ID (SDD §15) | Method | Path | Summary | Permission token (SDD §16) | Status Codes |
|------------------|--------|------|---------|----------------------------|--------------|
| [API-01](../sdd-reading-list/11-api-contracts.md#api-01-add-a-book) | `POST` | `/api/books` | Add a book | None - public | 201, 400, 415, 500 |
| [API-02](../sdd-reading-list/11-api-contracts.md#api-02-view-the-book-list) | `GET` | `/api/books` | Read owner's list | None - public | 200, 500 |
| [API-03](../sdd-reading-list/11-api-contracts.md#api-03-change-reading-status) | `PATCH` | `/api/books/{bookId}/status` | Change status | None - public | 200, 400, 404, 415, 500 |
| [API-04](../sdd-reading-list/11-api-contracts.md#api-04-set-change-or-clear-a-rating) | `PUT` | `/api/books/{bookId}/rating` | Set, change, or clear rating | None - public | 200, 400, 404, 415, 500 |

> TODO: API-01 through API-04 remain `Proposed` in SDD §15.2. The LLD preserves their methods, paths, JSON shapes, success/error outcomes, and no-auth posture. The UUID representation for the opaque `book.id` is also open in SDD §15.6.

## 9.2 Request / Response Shapes

> **Source:** Each block derives from the linked SDD API contract and adds DTO names. SDD error responses use the JSON `error` envelope, not RFC 9457 Problem Details.

### Service: Reading List module

#### `POST /api/books`

| Field | Value |
|-------|-------|
| API ID | [API-01](../sdd-reading-list/11-api-contracts.md#api-01-add-a-book) |
| Method | `POST` |
| Path | `/api/books` |
| Authentication | None - SDD scope decision. |
| Permission token | None - public. |

**Path and query parameters:** None.

**Request body** (record `AddBookRequest`)

| Field | Type | Required | Constraints |
|-------|------|----------|-------------|
| `title` | string | Yes | Contains a non-whitespace character. |
| `author` | string or null | No | Omitted, null, or blank is stored as `NA`. |

**Responses**

| Status | Meaning | Body record | Response headers |
|--------|---------|-------------|------------------|
| 201 | Created | `BookEnvelope` | None specified. |

**Response 201 body** (record `BookEnvelope`)

| Field | Type | Required | Constraints |
|-------|------|----------|-------------|
| `book` | `BookResponse` object | Yes | Complete updated Book. |
| `book.id` | string | Yes | Opaque identifier; implementation UUID representation remains proposed. |
| `book.title` | string | Yes | Saved title. |
| `book.author` | string | Yes | `NA` when omitted or blank. |
| `book.status` | string | Yes | `WANT_TO_READ`. |
| `book.rating` | integer or null | Yes | `null` for a new book. |

**Errors** (SDD JSON error envelope; Problem Details `type` is not applicable)

| Status | Problem Details `type` | `errorCode` | When |
|--------|-------------------------|-------------|------|
| 400 | Not applicable - SDD JSON envelope | `VALIDATION_ERROR` | Missing/blank title or invalid JSON. |
| 415 | Not applicable - SDD JSON envelope | `UNSUPPORTED_MEDIA_TYPE` | Request body is not JSON. |
| 500 | Not applicable - SDD JSON envelope | `INTERNAL_ERROR` | Unexpected server failure. |

#### `GET /api/books`

| Field | Value |
|-------|-------|
| API ID | [API-02](../sdd-reading-list/11-api-contracts.md#api-02-view-the-book-list) |
| Method | `GET` |
| Path | `/api/books` |
| Authentication | None - SDD scope decision. |
| Permission token | None - public. |

**Request headers:** `Accept: application/json` is supported.

**Path and query parameters:** None.

**Request body:** None.

**Responses**

| Status | Meaning | Body record | Response headers |
|--------|---------|-------------|------------------|
| 200 | List returned, including an empty list | `BookListResponse` | None specified. |

**Response 200 body** (record `BookListResponse`)

| Field | Type | Required | Constraints |
|-------|------|----------|-------------|
| `books` | array of `BookResponse` | Yes | Empty array when there are no books. |
| `books[].id` | string | Yes | Opaque identifier. |
| `books[].title` | string | Yes | Book title. |
| `books[].author` | string | Yes | Stored author, including `NA` when omitted. |
| `books[].status` | string | Yes | `WANT_TO_READ`, `READING`, or `FINISHED`. |
| `books[].rating` | integer or null | Yes | 1-5 only for a Finished book with saved rating; otherwise null. |

**Errors** (SDD JSON error envelope; Problem Details `type` is not applicable)

| Status | Problem Details `type` | `errorCode` | When |
|--------|-------------------------|-------------|------|
| 500 | Not applicable - SDD JSON envelope | `INTERNAL_ERROR` | Unexpected server failure. |

#### `PATCH /api/books/{bookId}/status`

| Field | Value |
|-------|-------|
| API ID | [API-03](../sdd-reading-list/11-api-contracts.md#api-03-change-reading-status) |
| Method | `PATCH` |
| Path | `/api/books/{bookId}/status` |
| Authentication | None - SDD scope decision. |
| Permission token | None - public. |

**Path and query parameters**

| Name | In | Type | Required | Constraints |
|------|----|------|----------|-------------|
| `bookId` | path | string | Yes | Opaque identifier issued by API-01. |

**Request body** (record `ChangeBookStatusRequest`)

| Field | Type | Required | Constraints |
|-------|------|----------|-------------|
| `status` | string | Yes | `WANT_TO_READ`, `READING`, or `FINISHED`; any transition is allowed. |

**Responses**

| Status | Meaning | Body record | Response headers |
|--------|---------|-------------|------------------|
| 200 | Status changed | `BookEnvelope` | None specified. |

**Response 200 body** (record `BookEnvelope`): same fields as API-01 `BookResponse`; `rating` retains its saved value in storage but is returned as `null` when status is not `FINISHED`.

**Errors** (SDD JSON error envelope; Problem Details `type` is not applicable)

| Status | Problem Details `type` | `errorCode` | When |
|--------|-------------------------|-------------|------|
| 400 | Not applicable - SDD JSON envelope | `VALIDATION_ERROR` | Missing/invalid status or invalid JSON. |
| 404 | Not applicable - SDD JSON envelope | `BOOK_NOT_FOUND` | No book has the supplied ID. |
| 415 | Not applicable - SDD JSON envelope | `UNSUPPORTED_MEDIA_TYPE` | Request body is not JSON. |
| 500 | Not applicable - SDD JSON envelope | `INTERNAL_ERROR` | Unexpected server failure. |

#### `PUT /api/books/{bookId}/rating`

| Field | Value |
|-------|-------|
| API ID | [API-04](../sdd-reading-list/11-api-contracts.md#api-04-set-change-or-clear-a-rating) |
| Method | `PUT` |
| Path | `/api/books/{bookId}/rating` |
| Authentication | None - SDD scope decision. |
| Permission token | None - public. |

**Path and query parameters**

| Name | In | Type | Required | Constraints |
|------|----|------|----------|-------------|
| `bookId` | path | string | Yes | Opaque identifier issued by API-01. |

**Request body** (record `SetBookRatingRequest`)

| Field | Type | Required | Constraints |
|-------|------|----------|-------------|
| `rating` | integer or null | Yes | Present and either `null` to clear or integer 1-5; book must be `FINISHED`. |

**Responses**

| Status | Meaning | Body record | Response headers |
|--------|---------|-------------|------------------|
| 200 | Rating set, changed, or cleared | `BookEnvelope` | None specified. |

**Response 200 body** (record `BookEnvelope`): same fields as API-01 `BookResponse`; `rating` is the saved integer or `null` after clearing.

**Errors** (SDD JSON error envelope; Problem Details `type` is not applicable)

| Status | Problem Details `type` | `errorCode` | When |
|--------|-------------------------|-------------|------|
| 400 | Not applicable - SDD JSON envelope | `VALIDATION_ERROR` | Missing/invalid rating, invalid JSON, or book is not `FINISHED`. |
| 404 | Not applicable - SDD JSON envelope | `BOOK_NOT_FOUND` | No book has the supplied ID. |
| 415 | Not applicable - SDD JSON envelope | `UNSUPPORTED_MEDIA_TYPE` | Request body is not JSON. |
| 500 | Not applicable - SDD JSON envelope | `INTERNAL_ERROR` | Unexpected server failure. |

## 9.3 Authentication & Authorisation

Not applicable - authentication and authorization are out of scope per SDD §§6, 15.1, and 16.

## 9.4 Pagination, Sorting, Filtering

- **Pagination:** None; SDD §15.2 explicitly states no pagination for this personal list.
- **Sorting:** No request parameter. Response ordering is the proposed title, author, ID order flagged in 04 §7.3.
- **Filtering:** None.
- **Total-count response:** None - list is not paginated.

## 9.5 OpenAPI snippets

Not created. The four §9.2 blocks and SDD §15 are the contract references for this local practice app.

## 9.6 In-Process Port Contracts (SDD §15)

Not applicable - the SDD has no `Internal (in-process)` contract; it specifies four browser-to-module APIs only.

<!-- MASTER: reading-list-lld-master.md | PREV: 05-data-model.md | NEXT: 07-event-contracts.md -->
