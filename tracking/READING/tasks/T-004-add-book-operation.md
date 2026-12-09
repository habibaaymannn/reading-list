# READING/T-004 - Add book operation

| Field | Value |
|---|---|
| Status | Planned |
| Phase / Layer | P1 / domain |
| Slice | - |
| depends_on | READING/T-003 |
| Unblocks | READING/T-008, READING/T-016 |
| Size | M (one session) |
| Risk | high (creates a personal book record) |
| Agent / started / finished | - |
| Start commit | - |
| Layers to touch | domain (LLD 7.3 addBook) · db (LLD 8.2) |

## Goal
Implement `BookServiceImpl.addBook` with title validation, author normalization, initial status, and persistence.

## Realises
- [READING/UC-01](../../../brd-reading-list/06a-use-cases-book-owner.md#uc-01-add-a-book) steps 1-6 and A1; four ACs, including blank title, optional author, and initial status.

## Implements (LLD / SDD)
- [LLD 7.3 `addBook`](../../../lld-reading-list/04-implementation/reading-list.md#bookserviceimpladdbook)
- [LLD 7.8 UC-01 workflow](../../../lld-reading-list/04-implementation/reading-list.md#readinguc-01-add-a-book)
- [LLD 11.1 Book state](../../../lld-reading-list/08-state-and-rules.md#111-aggregate-state-machines)

## Why this way
- Straight implementation of LLD 7.3 and UC-01: reject a blank title, normalize a missing author to `NA`, and create the book in `WANT_TO_READ`.
- Duplicate handling and identifier representation remain open in the cited LLD anchors; settle them before starting.

## Owns
- method `BookServiceImpl.addBook`

## Touches

## Definition of done
- [ ] Valid input creates and returns the specified book record.
- [ ] Missing or blank title returns `VALIDATION_ERROR` without persisting a row.
- [ ] Omitted, null, or blank author is stored as `NA`; initial status is `WANT_TO_READ`.
- [ ] Persistence failure rolls back and maps to the documented generic error.
- [ ] Commits carry `Task: READING/T-004`.

## Tests
- no test: LLD 16.2 and 16.3 exclude unit and integration tests; UC-01 browser coverage is READING/T-016.

## History
| Date | Agent | From → To | Reason |
|---|---|---|---|
| 2026-12-09 | codex | - → Planned | plan READING/P1 |
