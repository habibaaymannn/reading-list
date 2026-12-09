# READING/T-010 - Angular shell, API client, and book list screen

| Field | Value |
|---|---|
| Status | Planned |
| Phase / Layer | P1 / ui |
| Slice | - |
| depends_on | READING/T-001, READING/T-008, READING/T-009 |
| Unblocks | READING/T-011, READING/T-012, READING/T-013, READING/T-014, READING/T-015, READING/T-017 |
| Size | M (one session) |
| Risk | medium (Angular setup and HTTP-backed screen) |
| Agent / started / finished | - |
| Start commit | - |
| Layers to touch | ui (LLD 17.1-17.3, 17.9) · api (LLD 9.2) |

## Goal
Create the standalone Angular shell, shared API client, list composition, and `/books` screen with loading, empty, and failure states.

## Realises
- [READING/UC-02](../../../brd-reading-list/06a-use-cases-book-owner.md#uc-02-view-the-book-list) steps 1-3 and A1; four ACs for list details, ratings, and empty state.

## Implements (LLD / SDD)
- [LLD 17.1 Component Tree](../../../lld-reading-list/14-frontend.md#171-module--component-tree)
- [LLD 17.2 State Management](../../../lld-reading-list/14-frontend.md#172-state-management-boundaries)
- [LLD 17.3 Routing](../../../lld-reading-list/14-frontend.md#173-routing)
- [LLD 17.9 Component Architecture](../../../lld-reading-list/14-frontend.md#179-component-architecture)

## Why this way
- The LLD proposes one list page with route-driven editor states and keeps HTTP handling in `BookApiService`; no additional state or UI library is introduced.
- Confirm the screen design and responsive requirements after the BRD mockup and TD-04 gates are resolved.

## Owns
- class `AppComponent`
- class `BookListPageComponent`
- class `BookListComponent`
- class `BookListItemComponent`
- class `BookApiService`
- file `implementation/frontend/src/app/app.routes.ts`
- file `implementation/frontend/package.json`
- screen `/books` (`READING/MK-01`)

## Touches

## Definition of done
- [ ] Angular standalone app renders the list route and requests API-02.
- [ ] Loading, empty, retry, and list display behavior match LLD 17.3b.
- [ ] Rating is shown only for Finished books that have one.
- [ ] Do not invent screen breakpoints or unapproved mockup details.
- [ ] Commits carry `Task: READING/T-010`.

## Tests
- no test: component tests are excluded by LLD 16.5; UC-02 browser coverage is READING/T-017.

## History
| Date | Agent | From → To | Reason |
|---|---|---|---|
| 2026-12-09 | codex | - → Planned | plan READING/P1 |
