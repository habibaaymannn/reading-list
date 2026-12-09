# READING/T-013 - Rating editor and screen

| Field | Value |
|---|---|
| Status | Planned |
| Phase / Layer | P1 / ui |
| Slice | - |
| depends_on | READING/T-010 |
| Unblocks | READING/T-019 |
| Size | S (one session) |
| Risk | medium (UI submits a personal-data write) |
| Agent / started / finished | - |
| Start commit | - |
| Layers to touch | ui (LLD 17.3, 17.3b, 17.8) · api (LLD 9.2) |

## Goal
Implement the Finished-book rating editor route with 1-5 choices and a clear action.

## Realises
- [READING/UC-04](../../../brd-reading-list/06a-use-cases-book-owner.md#uc-04-rate-a-finished-book) steps 1-4 and A1; all three ACs.

## Implements (LLD / SDD)
- [LLD route and MK-04](../../../lld-reading-list/14-frontend.md#173-routing)
- [LLD async action states](../../../lld-reading-list/14-frontend.md#173b-async-action-states)
- [LLD form conventions](../../../lld-reading-list/14-frontend.md#178-form-conventions)

## Why this way
- Follow UC-04 and API-04: only Finished books are rated, and the form supports choosing or clearing a 1-5 value.

## Owns
- class `RatingEditorComponent`
- screen `/books/:bookId/rating` (`READING/MK-04`)

## Touches
- `implementation/frontend/src/app/app.routes.ts` - register the rating route.

## Definition of done
- [ ] A Finished book offers values 1-5 and an explicit clear action.
- [ ] Successful changes display the new or cleared rating; refusal preserves the last confirmed rating.
- [ ] Non-Finished books cannot use the rating route as an editor.
- [ ] Commits carry `Task: READING/T-013`.

## Tests
- no test: component tests are excluded by LLD 16.5; UC-04 browser coverage is READING/T-019.

## History
| Date | Agent | From → To | Reason |
|---|---|---|---|
| 2026-12-09 | codex | - → Planned | plan READING/P1 |
