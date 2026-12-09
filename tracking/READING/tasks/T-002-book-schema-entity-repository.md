# READING/T-002 - Book schema, entity, and repository

| Field | Value |
|---|---|
| Status | Planned |
| Phase / Layer | P1 / data |
| Slice | - |
| depends_on | READING/T-001 |
| Unblocks | READING/T-003, READING/T-014, READING/T-016, READING/T-017, READING/T-018, READING/T-019 |
| Size | M (one session) |
| Risk | high (persists sensitive personal reading-interest data) |
| Agent / started / finished | - |
| Start commit | - |
| Layers to touch | db (LLD 8.2, 8.5) · domain (LLD 7.2) |

## Goal
Create the `book` table setup, JPA entity, and repository for the single-owner book aggregate.

## Realises
- [READING/UC-01](../../../brd-reading-list/06a-use-cases-book-owner.md#uc-01-add-a-book), [UC-02](../../../brd-reading-list/06a-use-cases-book-owner.md#uc-02-view-the-book-list), [UC-03](../../../brd-reading-list/06a-use-cases-book-owner.md#uc-03-change-reading-status), and [UC-04](../../../brd-reading-list/06a-use-cases-book-owner.md#uc-04-rate-a-finished-book): shared persisted book record.

## Implements (LLD / SDD)
- [LLD 8.2 Tables](../../../lld-reading-list/05-data-model.md#82-tables-per-service)
- [LLD 8.5 Schema Setup Plan](../../../lld-reading-list/05-data-model.md#85-schema-setup-plan-no-migration-tool)
- [LLD 7.2 Repository map](../../../lld-reading-list/04-implementation/reading-list.md#72-class-interface-map)

## Why this way
- The LLD defines one `book` aggregate and a checked-in `schema.sql`; no migration runner or versioned migration framework is in scope.
- Resolve the open ID representation and duplicate-book behavior before the schema and entity choices are treated as final.

## Owns
- table `book`
- class `Book`
- interface `BookRepository`
- file `implementation/backend/src/main/resources/schema.sql`

## Touches

## Definition of done
- [ ] `schema.sql` creates the table, constraints, and primary key described in LLD 8.2.
- [ ] JPA entity and repository map to the schema without adding unapproved fields or uniqueness rules.
- [ ] Commits carry `Task: READING/T-002`.

## Tests
- no test: LLD 16.3 excludes integration tests; verify the schema and entity against LLD 8.2 manually, and cover user flows in E2E tasks.

## History
| Date | Agent | From → To | Reason |
|---|---|---|---|
| 2026-12-09 | codex | - → Planned | plan READING/P1 |
