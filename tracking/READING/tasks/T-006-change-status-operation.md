# READING/T-006 - Change reading status operation

| Field | Value |
|---|---|
| Status | Planned |
| Phase / Layer | P1 / domain |
| Slice | - |
| depends_on | READING/T-003 |
| Unblocks | READING/T-008, READING/T-018 |
| Size | M (one session) |
| Risk | high (changes persisted personal data) |
| Agent / started / finished | - |
| Start commit | - |
| Layers to touch | domain (LLD 7.3 changeStatus) · db (LLD 8.2) |

## Goal
Implement `BookServiceImpl.changeStatus` for any allowed status and preserve stored rating data.

## Realises
- [READING/UC-03](../../../brd-reading-list/06a-use-cases-book-owner.md#uc-03-change-reading-status) steps 1-4; all three ACs, including rating retention.

## Implements (LLD / SDD)
- [LLD 7.3 `changeStatus`](../../../lld-reading-list/04-implementation/reading-list.md#bookserviceimplchangestatus)
- [LLD 7.8 UC-03 workflow](../../../lld-reading-list/04-implementation/reading-list.md#readinguc-03-change-reading-status)
- [LLD 11.1 Book state](../../../lld-reading-list/08-state-and-rules.md#111-aggregate-state-machines)

## Why this way
- Straight implementation of LLD 7.3 and UC-03: any of the three statuses is allowed, and changing status does not delete a saved rating.
- The SDD leaves concurrent update strategy open; resolve the LLD proposal before implementation.

## Owns
- method `BookServiceImpl.changeStatus`

## Touches

## Definition of done
- [ ] Valid status updates an existing record and returns its new status.
- [ ] Rating remains stored and is returned as null while status is not Finished.
- [ ] Missing or invalid status returns `VALIDATION_ERROR`; unknown ID returns `BOOK_NOT_FOUND`.
- [ ] Commits carry `Task: READING/T-006`.

## Tests
- no test: LLD 16.2 and 16.3 exclude unit and integration tests; UC-03 browser coverage is READING/T-018.

## History
| Date | Agent | From → To | Reason |
|---|---|---|---|
| 2026-12-09 | codex | - → Planned | plan READING/P1 |
