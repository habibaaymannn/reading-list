# READING/T-014 - Local setup and start/stop instructions

| Field | Value |
|---|---|
| Status | Planned |
| Phase / Layer | P1 / foundation |
| Slice | - |
| depends_on | READING/T-001, READING/T-002, READING/T-010 |
| Unblocks | - |
| Size | S (one session) |
| Risk | low (documentation only) |
| Agent / started / finished | - |
| Start commit | - |
| Layers to touch | ops (LLD 13.8) · foundation (LLD 6.3) |

## Goal
Document local PostgreSQL setup and exact commands to start and stop the backend and frontend.

## Realises
- Infrastructure/setup task supporting [READING/UC-01](../../../brd-reading-list/06a-use-cases-book-owner.md#uc-01-add-a-book), [UC-02](../../../brd-reading-list/06a-use-cases-book-owner.md#uc-02-view-the-book-list), [UC-03](../../../brd-reading-list/06a-use-cases-book-owner.md#uc-03-change-reading-status), and [UC-04](../../../brd-reading-list/06a-use-cases-book-owner.md#uc-04-rate-a-finished-book).

## Implements (LLD / SDD)
- [LLD 13.8 Runbook Procedures](../../../lld-reading-list/10-operations.md#138-runbook-procedures)
- [LLD 8.5 Schema Setup Plan](../../../lld-reading-list/05-data-model.md#85-schema-setup-plan-no-migration-tool)

## Why this way
- LLD 13.8 explicitly defers local start and stop commands until the application setup exists; hosted operations remain out of scope.

## Owns
- file `implementation/README.md`

## Touches

## Definition of done
- [ ] Commands are tested manually and match the checked-in project layout.
- [ ] Instructions include database preparation and one-time application of `schema.sql`.
- [ ] No hosted operations or unsupported deployment steps are added.
- [ ] Commits carry `Task: READING/T-014`.

## Tests
- no test: documentation-only task; manually verify the listed commands during implementation.

## History
| Date | Agent | From → To | Reason |
|---|---|---|---|
| 2026-12-09 | codex | - → Planned | plan READING/P1 |
