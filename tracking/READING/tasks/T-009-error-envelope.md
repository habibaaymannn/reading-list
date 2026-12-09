# READING/T-009 - SDD JSON error envelope mapping

| Field | Value |
|---|---|
| Status | Planned |
| Phase / Layer | P1 / api |
| Slice | - |
| depends_on | READING/T-008 |
| Unblocks | READING/T-010, READING/T-016, READING/T-017, READING/T-018, READING/T-019 |
| Size | S (one session) |
| Risk | low (exception mapping only) |
| Agent / started / finished | - |
| Start commit | - |
| Layers to touch | api (LLD 7.4, 7.7, 12.6) |

## Goal
Map validation, not-found, media-type, and unexpected failures to the SDD JSON error envelope.

## Realises
- [READING/UC-01](../../../brd-reading-list/06a-use-cases-book-owner.md#uc-01-add-a-book), [UC-02](../../../brd-reading-list/06a-use-cases-book-owner.md#uc-02-view-the-book-list), [UC-03](../../../brd-reading-list/06a-use-cases-book-owner.md#uc-03-change-reading-status), and [UC-04](../../../brd-reading-list/06a-use-cases-book-owner.md#uc-04-rate-a-finished-book): consistent error responses for all API paths.

## Implements (LLD / SDD)
- [LLD 7.4 Error response mapping](../../../lld-reading-list/04-implementation/reading-list.md#74-design-patterns-applied)
- [LLD 7.7 Error Handling](../../../lld-reading-list/04-implementation/reading-list.md#77-error-handling)
- [LLD 12.6 Error Model](../../../lld-reading-list/09-cross-cutting.md#126-error-model)

## Why this way
- Use the SDD's stable JSON `error` envelope; RFC 9457 is explicitly not adopted because it would change the API contract.

## Owns
- class `BookApiExceptionHandler`
- class `BookValidationException`
- class `BookNotFoundException`
- class `UnsupportedMediaTypeException`
- class `UnexpectedApplicationException`

## Touches

## Definition of done
- [ ] Expected errors return the specified status, code, message, and optional field.
- [ ] Unexpected errors do not expose internals.
- [ ] Commits carry `Task: READING/T-009`.

## Tests
- no test: LLD excludes unit/integration tests; API failure paths are exercised by the relevant E2E tasks where specified.

## History
| Date | Agent | From → To | Reason |
|---|---|---|---|
| 2026-12-09 | codex | - → Planned | plan READING/P1 |
