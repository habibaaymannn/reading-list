# READING/T-015 - Playwright setup

| Field | Value |
|---|---|
| Status | Planned |
| Phase / Layer | P1 / e2e |
| Slice | - |
| depends_on | READING/T-010 |
| Unblocks | READING/T-016, READING/T-017, READING/T-018, READING/T-019 |
| Size | S (one session) |
| Risk | low (test tooling only) |
| Agent / started / finished | - |
| Start commit | - |
| Layers to touch | e2e (LLD 16.1, 16.8) |

## Goal
Add Playwright configuration and scripts for the four browser flows after the proposed test tool is approved.

## Realises
- E2E support for [READING/UC-01](../../../brd-reading-list/06a-use-cases-book-owner.md#uc-01-add-a-book), [UC-02](../../../brd-reading-list/06a-use-cases-book-owner.md#uc-02-view-the-book-list), [UC-03](../../../brd-reading-list/06a-use-cases-book-owner.md#uc-03-change-reading-status), and [UC-04](../../../brd-reading-list/06a-use-cases-book-owner.md#uc-04-rate-a-finished-book).

## Implements (LLD / SDD)
- [LLD 16.1 Test Pyramid](../../../lld-reading-list/13-testing.md#161-test-pyramid-per-service)
- [LLD 16.8 E2E Spec Traceability](../../../lld-reading-list/13-testing.md#168-e2e-spec-traceability)
- [LLD 6.5.1 test-tooling proposal](../../../lld-reading-list/03a-libraries-and-conventions.md#651-libraries-by-concern)

## Why this way
- Playwright is the LLD's proposed browser runner, not an approved dependency. Do not start this task until the LLD owner approves the tool and the tracker baseline is synced.

## Owns
- file `implementation/playwright.config.ts`

## Touches
- `implementation/frontend/package.json` - add the approved E2E dependency and scripts to the Angular package.

## Definition of done
- [ ] Playwright approval is recorded in the current LLD baseline before dependency changes.
- [ ] Runner configuration starts the local app and discovers the four LLD spec paths.
- [ ] Commits carry `Task: READING/T-015`.

## Tests
- no test: this task establishes the E2E runner; the four spec tasks provide browser tests.

## History
| Date | Agent | From → To | Reason |
|---|---|---|---|
| 2026-12-09 | codex | - → Planned | plan READING/P1 |
