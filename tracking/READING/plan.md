# READING implementation plan

**Baseline:** BRD v1.0 · SDD v1.1 · LLD v1.0 · planned 2026-12-09 by codex  
**Scope:** P1 - Personal Reading List  
**Mode:** layer

## Readiness

This plan is based on draft documents. BRD v1.0 has its delivery gate shut and TD-01 through TD-04 open; SDD v1.1 is Draft with E2E gate Open; LLD v1.0 is Draft with 11 Confirm and 10 TODO flags. BRD mockups and UAT/BAT cases are pending. Resolve the relevant document decisions before starting affected tasks. Playwright remains a proposed dependency and T-015 must wait for its approval.

The Git repository root is this folder. Application source will live under `implementation/`; no application code exists yet, so the initial inventory is empty. The E2E paths in the LLD are relative to the application root, `implementation/`.

## Phases

| Phase | Tasks | UCs | Status |
|---|---|---|---|
| P1 - Personal Reading List | T-001 through T-019 | UC-01, UC-02, UC-03, UC-04 | Planned |

## Tasks

| ID | Unit | Layer | depends_on | Status | Why this way |
|---|---|---|---|---|---|
| READING/T-001 | Spring Boot application and Maven scaffold | foundation | - | Planned | Implements LLD 6.3's approved backend stack; keeps the local API process as the sole application deployable. |
| READING/T-002 | `book` schema, entity, and repository | data | T-001 | Planned | Implements the single aggregate in LLD 8.2 and its checked-in `schema.sql` setup in 8.5; no migration tool is added. |
| READING/T-003 | Shared domain types and service contract | domain | T-002 | Planned | Uses the LLD 7.2 names and record DTO proposal; shared types are defined once before the operation methods. |
| READING/T-004 | Add book operation | domain | T-003 | Planned | Implements LLD 7.3 `addBook` and UC-01; initializes status and normalizes an absent author as specified. |
| READING/T-005 | List books operation | domain | T-003 | Planned | Implements LLD 7.3 `listBooks` and UC-02, including empty-list behavior and rating visibility. |
| READING/T-006 | Change reading status operation | domain | T-003 | Planned | Implements LLD 7.3 `changeStatus` and UC-03, retaining a stored rating while hiding it for non-Finished status. |
| READING/T-007 | Set, change, or clear rating operation | domain | T-003 | Planned | Implements LLD 7.3 `setRating` and UC-04, including the Finished-only rule and clear behavior. |
| READING/T-008 | `BookController` and API-01 through API-04 | api | T-004, T-005, T-006, T-007 | Planned | Implements the four LLD 9.1 contracts through the one controller named in LLD 7.2. |
| READING/T-009 | SDD JSON error envelope mapping | api | T-008 | Planned | Follows LLD 7.4 and 12.6; RFC 9457 is excluded because it would change the SDD contract. |
| READING/T-010 | Angular shell, API client, and `/books` list screen (MK-01) | ui | T-001, T-008, T-009 | Planned | Implements the shared page and list route from LLD 17.1-17.3; HTTP stays in `BookApiService` per 17.9. |
| READING/T-011 | Add form and `/books/new` screen (MK-02) | ui | T-010 | Planned | Implements the add route and form rules in LLD 17.3 and 17.8 for UC-01. |
| READING/T-012 | Status editor and status route (MK-03) | ui | T-010 | Planned | Implements the route and three allowed choices in LLD 17.3 and 17.8 for UC-03. |
| READING/T-013 | Rating editor and rating route (MK-04) | ui | T-010 | Planned | Implements the Finished-only rating route, 1-5 choices, and clear action in LLD 17.3 and 17.8 for UC-04. |
| READING/T-014 | Local setup and start/stop instructions | foundation | T-001, T-002, T-010 | Planned | Fulfills LLD 13.8's instruction to document local setup commands with the application setup. |
| READING/T-015 | Playwright setup | e2e | T-010 | Planned | Sets up the runner proposed in LLD 16.1; do not start until the test-tool proposal is approved. |
| READING/T-016 | UC-01 add-book browser spec | e2e | T-002, T-004, T-009, T-011, T-015 | Planned | Implements the LLD 16.8 spec row for UC-01, including omitted author and missing-title behavior. |
| READING/T-017 | UC-02 list browser spec | e2e | T-002, T-005, T-009, T-010, T-015 | Planned | Implements the LLD 16.8 spec row for UC-02, including empty and rated Finished books. |
| READING/T-018 | UC-03 status browser spec | e2e | T-002, T-006, T-009, T-012, T-015 | Planned | Implements the LLD 16.8 spec row for UC-03 and its rating-retention rule. |
| READING/T-019 | UC-04 rating browser spec | e2e | T-002, T-007, T-009, T-013, T-015 | Planned | Implements the LLD 16.8 spec row for UC-04, including an unrated Finished book. |

## Dependency graph

```mermaid
flowchart LR
  T001["T-001 backend scaffold"] --> T002["T-002 book data"] --> T003["T-003 domain contracts"]
  T003 --> T004["T-004 add"]
  T003 --> T005["T-005 list"]
  T003 --> T006["T-006 status"]
  T003 --> T007["T-007 rating"]
  T004 --> T008["T-008 controller"]
  T005 --> T008
  T006 --> T008
  T007 --> T008
  T008 --> T009["T-009 errors"] --> T010["T-010 Angular shell and list"]
  T010 --> T011["T-011 add screen"]
  T010 --> T012["T-012 status screen"]
  T010 --> T013["T-013 rating screen"]
  T001 --> T014["T-014 local instructions"]
  T002 --> T014
  T010 --> T014
  T010 --> T015["T-015 Playwright setup"]
  T004 --> T016["T-016 UC-01 E2E"]
  T011 --> T016
  T005 --> T017["T-017 UC-02 E2E"]
  T006 --> T018["T-018 UC-03 E2E"]
  T012 --> T018
  T007 --> T019["T-019 UC-04 E2E"]
  T013 --> T019
  T015 --> T016
  T015 --> T017
  T015 --> T018
  T015 --> T019
```

Each E2E task also depends on T-002 and T-009 as recorded in its task card.

## Coverage

| UC | Acceptance criteria | Tasks | E2E spec | Exists | Covered? |
|---|---:|---|---|---|---|
| READING/UC-01 Add a Book | 4/4 | T-004, T-011, T-016 | `implementation/e2e/reading-uc-01-add-a-book.spec.ts` | Missing | Yes |
| READING/UC-02 View the Book List | 4/4 | T-005, T-010, T-017 | `implementation/e2e/reading-uc-02-view-the-book-list.spec.ts` | Missing | Yes |
| READING/UC-03 Change Reading Status | 3/3 | T-006, T-012, T-018 | `implementation/e2e/reading-uc-03-change-reading-status.spec.ts` | Missing | Yes |
| READING/UC-04 Rate a Finished Book | 3/3 | T-007, T-013, T-019 | `implementation/e2e/reading-uc-04-rate-a-finished-book.spec.ts` | Missing | Yes |

| LLD unit kind | Coverage task(s) | Exists | Covered? |
|---|---|---|---|
| Spring Boot app and build | T-001 | Missing | Yes |
| `book` aggregate, schema setup, repository | T-002 | Missing | Yes |
| Shared domain types and four method blocks | T-003 through T-007 | Missing | Yes |
| API endpoints | T-008 | Missing | Yes |
| Error mapping | T-009 | Missing | Yes |
| Angular component tree and four routes | T-010 through T-013 | Missing | Yes |
| Local setup instructions | T-014 | Missing | Yes |
| Four E2E specs | T-016 through T-019 | Missing | Yes |
| Events, probes, filters, guards, and interim components | None specified for this service | N/A | N/A |

## Existing-code match

| LLD unit group | Result | Code evidence | Confidence | Proposed status |
|---|---|---|---|---|
| Backend app, data model, operations, APIs, errors | Missing | None in configured code root | Unavailable: no source or Git repository | Planned |
| Angular app, components, routes, API client | Missing | None in configured code root | Unavailable: no source or Git repository | Planned |
| E2E specs and runner | Missing | None in configured code root | Unavailable: no source or Git repository | Planned |

No units are marked Adopted. Re-run discovery after configuring the actual code repository.

## Risks

| Task | Risk | Reason |
|---|---|---|
| T-001 | medium | Creates the backend runtime and build setup. |
| T-002 | high | Adds persistence for sensitive personal reading-interest data. |
| T-003 | low | Defines types and interfaces without I/O. |
| T-004 | high | Adds a personal-data write operation. |
| T-005 | low | Read-only list operation. |
| T-006 | high | Changes persisted personal data. |
| T-007 | high | Adds or clears persisted personal data. |
| T-008 | medium | Adds HTTP endpoints with request and response I/O. |
| T-009 | low | Maps exceptions to the fixed response envelope. |
| T-010 | medium | Adds the Angular application and an HTTP-backed screen. |
| T-011 | medium | Adds a UI flow that sends a write request. |
| T-012 | medium | Adds a UI flow that sends a write request. |
| T-013 | medium | Adds a UI flow that sends a write request. |
| T-014 | low | Documentation only. |
| T-015 | low | Test tooling only; does not change production logic. |
| T-016 | low | E2E test only. |
| T-017 | low | E2E test only. |
| T-018 | low | E2E test only. |
| T-019 | low | E2E test only. |

## Planning decisions (local, decided by the tracker)

| # | Decision | Reason |
|---|---|---|
| 1 | Keep the Maven application under `implementation/backend/`, Angular under `implementation/frontend/`, and E2E specs under `implementation/e2e/` relative to the app root. | The LLD specifies distinct Java/Spring and Angular stacks but no repository layout; this keeps build environments separate while retaining the LLD's `e2e/` paths relative to `implementation/`. |

## Gaps and prerequisites

- No application source exists yet; implement under `implementation/` and keep commits at this repository root so tracking and code history stay together.
- BRD TD-01 through TD-04, mockups, and UAT/BAT cases remain unresolved. Confirm screen breakpoints and approved UI behavior before styling or final acceptance.
- The LLD remains Draft with open Confirm/TODO choices. Resolve each choice that affects a task before starting it, especially IDs, duplicate handling, concurrency, database details, and proposed UI structure.
- T-015 through T-019 wait for approval of Playwright, which is only proposed in LLD 16.1 / 03a §6.5.1.
- The LLD retention statement refers to removal/reset, but no scoped API or use case provides those actions; that upstream mismatch remains open.

<!-- BRD anchors: ../brd-reading-list/06a-use-cases-book-owner.md; LLD anchors: ../lld-reading-list/ -->
