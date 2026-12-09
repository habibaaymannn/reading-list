# READING/T-005 - List books operation

| Field | Value |
|---|---|
| Status | Planned |
| Phase / Layer | P1 / domain |
| Slice | - |
| depends_on | READING/T-003 |
| Unblocks | READING/T-008, READING/T-017 |
| Size | S (one session) |
| Risk | low (read-only operation) |
| Agent / started / finished | - |
| Start commit | - |
| Layers to touch | domain (LLD 7.3 listBooks) · db (LLD 8.2) |

## Goal
Implement `BookServiceImpl.listBooks` with stable ordering and status-dependent rating visibility.

## Realises
- [READING/UC-02](../../../brd-reading-list/06a-use-cases-book-owner.md#uc-02-view-the-book-list) steps 1-3 and A1; four ACs for list contents, ratings, and empty state.

## Implements (LLD / SDD)
- [LLD 7.3 `listBooks`](../../../lld-reading-list/04-implementation/reading-list.md#bookserviceimpllistbooks)
- [LLD 7.8 UC-02 workflow](../../../lld-reading-list/04-implementation/reading-list.md#readinguc-02-view-the-book-list)
- [LLD API-02](../../../lld-reading-list/06-api-contracts.md#92-request--response-shapes)

## Why this way
- Straight implementation of LLD 7.3 and UC-02; the proposed ordering is title, author, then ID, and only Finished books expose a saved rating.
- Ordering remains a Confirm flag; resolve it before implementation.

## Owns
- method `BookServiceImpl.listBooks`

## Touches

## Definition of done
- [ ] Returns all books in the agreed order and an empty array when no rows exist.
- [ ] Exposes saved ratings only for Finished books.
- [ ] Persistence failures map to `INTERNAL_ERROR`.
- [ ] Commits carry `Task: READING/T-005`.

## Tests
- no test: LLD 16.2 and 16.3 exclude unit and integration tests; UC-02 browser coverage is READING/T-017.

## History
| Date | Agent | From → To | Reason |
|---|---|---|---|
| 2026-12-09 | codex | - → Planned | plan READING/P1 |
