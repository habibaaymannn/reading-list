<!--
CHUNK: 16
TITLE: References
PROJECT: Reading List
VERSION: 1.0
PART OF: LLD - Reading List
-->

# 19. References

## 19.1 Source Documents

| Document | Path / URL | Version / state | Notes |
|----------|------------|-----------------|-------|
| Related BRD (`READING`) | [Reading List BRD master](../brd-reading-list/reading-list-brd-master.md) | v1.0 Draft; chunk 14 checklist present and mockup gate shut; chunk 16 locked and not written. | `MK-01` to `MK-04` are pending gate. |
| Related SDD | [Reading List SDD master](../sdd-reading-list/reading-list-sdd-master.md) | v1.1 Draft; chunks 00-19 complete; E2E gate Open - Up to date. | SDD design proposals remain visible as proposals. |
| SDD §7.3 Use Case Traceability | [03-users-and-use-cases.md §7.3](../sdd-reading-list/03-users-and-use-cases.md#73-use-case-traceability) | SDD v1.1 | Owner and entry point source for the four workflows. |
| `READING` UAT/BAT test cases (BRD chunk 16) | Not written; delivery gate is shut. | Pending (BRD 16 not written). | No test-case IDs exist yet. |
| `READING` Mockup coverage (BRD chunk 14) | [14-todo.md §Mockup coverage](../brd-reading-list/14-todo.md#mockup-coverage) | As of BRD v1.0; gate shut. | `MK-01` to `MK-04`; Figma links remain in the BRD. |
| Source code repo | Not applicable - greenfield. | No code exists. | Direction is from-sdd. |

## 19.2 Architectural Decision Records

| ADR ID | Title | Status | Link |
|--------|-------|--------|------|
| ADR-01 | Modular monolith for practice | Proposed | [SDD §10](../sdd-reading-list/06-principles-and-decisions.md#10-architectural-decisions) |

## 19.3 OpenAPI Specifications

None - the four API blocks in 06 §9.2 and SDD §15 are the contract references; an OpenAPI file is not required by current scope.

## 19.4 Event Schemas

None - SDD §14 specifies no integration or in-process events.

## 19.5 Runbooks

None - hosted operations and on-call are out of scope (SDD §20).

## 19.6 Threat Model

None - a dedicated threat model is not required for this local single-user practice app (SDD §21).

## 19.7 External References

None required. The design uses no external provider or broker contract.

## 19.8 Related LLDs (sibling projects, cross-references)

None - this is a new standalone app.

## 19.9 Use-Case Traceability Index

> **Start here for a use-case issue.** Match the visible screen and route to its BRD mockup row, workflow, and SDD §7.3 owner. BRD UAT/BAT test cases are pending because chunk 16 has not been written.

| Use case (BRD) | Title | SDD §7.3 | LLD workflow | Screens (BRD) | Routes (LLD) | UAT/BAT test cases (BRD) | E2E specs (LLD) | Status |
|----------------|-------|----------|--------------|---------------|--------------|--------------------------|-----------------|--------|
| **[Reading List BRD v1.0](../brd-reading-list/reading-list-brd-master.md) (`READING`)** | | | | | | | | |
| [READING/UC-01](../brd-reading-list/06a-use-cases-book-owner.md#uc-01-add-a-book) | Add a Book | [SDD §7.3](../sdd-reading-list/03-users-and-use-cases.md#73-use-case-traceability) | [Reading List module](./04-implementation/reading-list.md#readinguc-01-add-a-book) | [READING/MK-02](../brd-reading-list/14-todo.md#mockup-coverage) | `/books/new` | Pending (BRD 16 not written) | `e2e/reading-uc-01-add-a-book.spec.ts` | Active |
| [READING/UC-02](../brd-reading-list/06a-use-cases-book-owner.md#uc-02-view-the-book-list) | View the Book List | [SDD §7.3](../sdd-reading-list/03-users-and-use-cases.md#73-use-case-traceability) | [Reading List module](./04-implementation/reading-list.md#readinguc-02-view-the-book-list) | [READING/MK-01](../brd-reading-list/14-todo.md#mockup-coverage) | `/books` | Pending (BRD 16 not written) | `e2e/reading-uc-02-view-the-book-list.spec.ts` | Active |
| [READING/UC-03](../brd-reading-list/06a-use-cases-book-owner.md#uc-03-change-reading-status) | Change Reading Status | [SDD §7.3](../sdd-reading-list/03-users-and-use-cases.md#73-use-case-traceability) | [Reading List module](./04-implementation/reading-list.md#readinguc-03-change-reading-status) | [READING/MK-03](../brd-reading-list/14-todo.md#mockup-coverage) | `/books/:bookId/status` | Pending (BRD 16 not written) | `e2e/reading-uc-03-change-reading-status.spec.ts` | Active |
| [READING/UC-04](../brd-reading-list/06a-use-cases-book-owner.md#uc-04-rate-a-finished-book) | Rate a Finished Book | [SDD §7.3](../sdd-reading-list/03-users-and-use-cases.md#73-use-case-traceability) | [Reading List module](./04-implementation/reading-list.md#readinguc-04-rate-a-finished-book) | [READING/MK-04](../brd-reading-list/14-todo.md#mockup-coverage) | `/books/:bookId/rating` | Pending (BRD 16 not written) | `e2e/reading-uc-04-rate-a-finished-book.spec.ts` | Active |

<!-- MASTER: reading-list-lld-master.md | PREV: 15-open-questions.md | NEXT: 17-specs.md -->
