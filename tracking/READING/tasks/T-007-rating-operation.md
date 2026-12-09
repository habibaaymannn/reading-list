# READING/T-007 - Set, change, or clear rating operation

| Field | Value |
|---|---|
| Status | Planned |
| Phase / Layer | P1 / domain |
| Slice | - |
| depends_on | READING/T-003 |
| Unblocks | READING/T-008, READING/T-019 |
| Size | M (one session) |
| Risk | high (changes persisted personal data) |
| Agent / started / finished | - |
| Start commit | - |
| Layers to touch | domain (LLD 7.3 setRating) · db (LLD 8.2) |

## Goal
Implement `BookServiceImpl.setRating` for Finished books, including replacing and clearing a rating.

## Realises
- [READING/UC-04](../../../brd-reading-list/06a-use-cases-book-owner.md#uc-04-rate-a-finished-book) steps 1-4 and A1; all three ACs.

## Implements (LLD / SDD)
- [LLD 7.3 `setRating`](../../../lld-reading-list/04-implementation/reading-list.md#bookserviceimplsetrating)
- [LLD 7.8 UC-04 workflow](../../../lld-reading-list/04-implementation/reading-list.md#readinguc-04-rate-a-finished-book)
- [LLD API-04](../../../lld-reading-list/06-api-contracts.md#92-request--response-shapes)

## Why this way
- Straight implementation of LLD 7.3 and UC-04: only Finished books accept a rating; explicit null clears it and 1-5 replaces or sets it.

## Owns
- method `BookServiceImpl.setRating`

## Touches

## Definition of done
- [ ] Integer ratings 1-5 are stored for Finished books; explicit null clears a saved rating.
- [ ] Non-Finished books and invalid or missing rating values return the documented validation error.
- [ ] Unknown ID returns `BOOK_NOT_FOUND`; persistence failures map to `INTERNAL_ERROR`.
- [ ] Commits carry `Task: READING/T-007`.

## Tests
- no test: LLD 16.2 and 16.3 exclude unit and integration tests; UC-04 browser coverage is READING/T-019.

## History
| Date | Agent | From → To | Reason |
|---|---|---|---|
| 2026-12-09 | codex | - → Planned | plan READING/P1 |
