# READING/T-003 - Shared domain types and service contract

| Field | Value |
|---|---|
| Status | Planned |
| Phase / Layer | P1 / domain |
| Slice | - |
| depends_on | READING/T-002 |
| Unblocks | READING/T-004, READING/T-005, READING/T-006, READING/T-007 |
| Size | M (one session) |
| Risk | low (types and interfaces only) |
| Agent / started / finished | - |
| Start commit | - |
| Layers to touch | domain (LLD 7.2) · api (LLD 9.2) |

## Goal
Define the shared status enum, service interface, and immutable request and response records used by the four operations.

## Realises
- [READING/UC-01](../../../brd-reading-list/06a-use-cases-book-owner.md#uc-01-add-a-book), [UC-02](../../../brd-reading-list/06a-use-cases-book-owner.md#uc-02-view-the-book-list), [UC-03](../../../brd-reading-list/06a-use-cases-book-owner.md#uc-03-change-reading-status), and [UC-04](../../../brd-reading-list/06a-use-cases-book-owner.md#uc-04-rate-a-finished-book): shared operation contracts.

## Implements (LLD / SDD)
- [LLD 7.2 Domain Types](../../../lld-reading-list/04-implementation/reading-list.md#72-class-interface-map)
- [LLD 9.2 Request / Response Shapes](../../../lld-reading-list/06-api-contracts.md#92-request--response-shapes)
- [LLD 6.5.1 DTO convention](../../../lld-reading-list/03a-libraries-and-conventions.md#651-libraries-by-concern)

## Why this way
- The LLD lists Java records for API DTOs and one `BookService` interface; define shared types once before operation implementations use them.
- Follow the SDD JSON envelope; do not introduce RFC 9457 Problem Details.

## Owns
- enum `ReadingStatus`
- interface `BookService`
- record `AddBookRequest`
- record `ChangeBookStatusRequest`
- record `SetBookRatingRequest`
- record `BookResponse`
- record `BookListResponse`
- record `BookEnvelope`
- record `ApiErrorResponse`
- record `ApiError`

## Touches

## Definition of done
- [ ] Types and signatures match LLD 7.2 and 9.2.
- [ ] Rating request represents explicit `null` separately from an omitted field as required by API-04.
- [ ] Commits carry `Task: READING/T-003`.

## Tests
- no test: LLD 16.2 excludes unit tests; verify type shapes against the API contract and cover them through the E2E tasks.

## History
| Date | Agent | From → To | Reason |
|---|---|---|---|
| 2026-12-09 | codex | - → Planned | plan READING/P1 |
