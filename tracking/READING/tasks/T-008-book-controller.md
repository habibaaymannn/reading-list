# READING/T-008 - Book REST controller and four endpoints

| Field | Value |
|---|---|
| Status | Planned |
| Phase / Layer | P1 / api |
| Slice | - |
| depends_on | READING/T-004, READING/T-005, READING/T-006, READING/T-007 |
| Unblocks | READING/T-009, READING/T-010 |
| Size | M (one session) |
| Risk | medium (HTTP request and response I/O) |
| Agent / started / finished | - |
| Start commit | - |
| Layers to touch | api (LLD 9.1-9.2) · domain (LLD 7.2) |

## Goal
Implement the `BookController` routes and request/response mappings for API-01 through API-04.

## Realises
- [READING/UC-01](../../../brd-reading-list/06a-use-cases-book-owner.md#uc-01-add-a-book), [UC-02](../../../brd-reading-list/06a-use-cases-book-owner.md#uc-02-view-the-book-list), [UC-03](../../../brd-reading-list/06a-use-cases-book-owner.md#uc-03-change-reading-status), and [UC-04](../../../brd-reading-list/06a-use-cases-book-owner.md#uc-04-rate-a-finished-book).

## Implements (LLD / SDD)
- [LLD 9.1 Endpoint Inventory](../../../lld-reading-list/06-api-contracts.md#91-endpoint-inventory)
- [LLD 9.2 Request / Response Shapes](../../../lld-reading-list/06-api-contracts.md#92-request--response-shapes)
- [LLD 7.2 Controller map](../../../lld-reading-list/04-implementation/reading-list.md#72-class-interface-map)

## Why this way
- One controller owns all four browser endpoints, matching the LLD class map. Preserve the unversioned SDD paths and public, unauthenticated posture.

## Owns
- class `BookController`
- endpoint `POST /api/books`
- endpoint `GET /api/books`
- endpoint `PATCH /api/books/{bookId}/status`
- endpoint `PUT /api/books/{bookId}/rating`

## Touches

## Definition of done
- [ ] All four paths, verbs, request records, success codes, and response envelopes match LLD 9.2.
- [ ] No authentication, version prefix, pagination, or extra endpoint is added.
- [ ] Commits carry `Task: READING/T-008`.

## Tests
- no test: LLD 16.4 specifies manual contract comparison and excludes automated contract tests; all four flows have separate E2E tasks.

## History
| Date | Agent | From → To | Reason |
|---|---|---|---|
| 2026-12-09 | codex | - → Planned | plan READING/P1 |
