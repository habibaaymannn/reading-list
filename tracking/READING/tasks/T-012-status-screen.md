# READING/T-012 - Status editor and screen

| Field | Value |
|---|---|
| Status | Planned |
| Phase / Layer | P1 / ui |
| Slice | - |
| depends_on | READING/T-010 |
| Unblocks | READING/T-018 |
| Size | S (one session) |
| Risk | medium (UI submits a personal-data write) |
| Agent / started / finished | - |
| Start commit | - |
| Layers to touch | ui (LLD 17.3, 17.3b, 17.8) · api (LLD 9.2) |

## Goal
Implement the status editor route with all three choices and clear success and refusal states.

## Realises
- [READING/UC-03](../../../brd-reading-list/06a-use-cases-book-owner.md#uc-03-change-reading-status) steps 1-4; all three ACs.

## Implements (LLD / SDD)
- [LLD route and MK-03](../../../lld-reading-list/14-frontend.md#173-routing)
- [LLD async action states](../../../lld-reading-list/14-frontend.md#173b-async-action-states)
- [LLD form conventions](../../../lld-reading-list/14-frontend.md#178-form-conventions)

## Why this way
- Offer only the three SDD status values; save through API-03 and keep the last confirmed status on failure.

## Owns
- class `StatusEditorComponent`
- screen `/books/:bookId/status` (`READING/MK-03`)

## Touches
- `implementation/frontend/src/app/app.routes.ts` - register the status route.

## Definition of done
- [ ] All three statuses are available from any current status.
- [ ] A successful update reflects the chosen status; refusal preserves the last confirmed value.
- [ ] Saved rating remains with the book and is hidden unless Finished.
- [ ] Commits carry `Task: READING/T-012`.

## Tests
- no test: component tests are excluded by LLD 16.5; UC-03 browser coverage is READING/T-018.

## History
| Date | Agent | From → To | Reason |
|---|---|---|---|
| 2026-12-09 | codex | - → Planned | plan READING/P1 |
