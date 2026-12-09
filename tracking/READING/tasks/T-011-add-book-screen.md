# READING/T-011 - Add book form and screen

| Field | Value |
|---|---|
| Status | Planned |
| Phase / Layer | P1 / ui |
| Slice | - |
| depends_on | READING/T-010 |
| Unblocks | READING/T-016 |
| Size | S (one session) |
| Risk | medium (UI submits a personal-data write) |
| Agent / started / finished | - |
| Start commit | - |
| Layers to touch | ui (LLD 17.3, 17.3b, 17.8) · api (LLD 9.2) |

## Goal
Implement the add form and `/books/new` route with required-title feedback, author optionality, and successful return to the list.

## Realises
- [READING/UC-01](../../../brd-reading-list/06a-use-cases-book-owner.md#uc-01-add-a-book) steps 1-6 and A1; all four ACs.

## Implements (LLD / SDD)
- [LLD route and MK-02](../../../lld-reading-list/14-frontend.md#173-routing)
- [LLD async action states](../../../lld-reading-list/14-frontend.md#173b-async-action-states)
- [LLD form conventions](../../../lld-reading-list/14-frontend.md#178-form-conventions)

## Why this way
- Follow UC-01 and API-01; keep the add form as its named child component and route state on the shared page.
- Visual treatment remains subject to BRD mockup review; no screen-size breakpoints are inferred.

## Owns
- class `AddBookFormComponent`
- screen `/books/new` (`READING/MK-02`)

## Touches
- `implementation/frontend/src/app/app.routes.ts` - register the add-book route.

## Definition of done
- [ ] Title is required, author is optional, and blank-title refusal does not submit.
- [ ] Sending disables submission and retains entered values; success returns to the list and shows the new book.
- [ ] Error text is plain-language and follows the LLD accessibility behavior.
- [ ] Commits carry `Task: READING/T-011`.

## Tests
- no test: component tests are excluded by LLD 16.5; UC-01 browser coverage is READING/T-016.

## History
| Date | Agent | From → To | Reason |
|---|---|---|---|
| 2026-12-09 | codex | - → Planned | plan READING/P1 |
