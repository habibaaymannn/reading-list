<!--
CHUNK: 13
TITLE: Testing
PROJECT: Reading List
VERSION: 1.0
PART OF: LLD - Reading List
-->

# 16. Testing

> **Scope:** no unit or integration tests are planned, per Habiba. This section retains the proposed browser end-to-end trace only. No test files were added or tests run during LLD drafting. BRD chunk 16 remains locked and unwritten.

## 16.1 Test Pyramid (per service)

| Tier | Tooling | Scope | Speed target |
|------|---------|-------|--------------|
| Contract | Manual comparison against 06 §9.2 until a contract-test tool is selected. | Four browser-facing APIs and their JSON/error envelopes. | Not applicable. |
| End-to-end | Proposed Playwright | One browser flow per BRD use case; spec names and use-case tags in §16.8. | No target set. |

> Confirm: Playwright is a proposed test dependency, not an approved dependency. If selected, add its dependency through the stack-approval route in 03a §6.5.1.

## 16.2 Unit Test Conventions

Not applicable - unit tests are not planned per Habiba's instruction.

## 16.3 Integration Test Conventions

Not applicable - integration tests are not planned per Habiba's instruction.

## 16.4 Contract Tests

No contract-test framework is selected. Until one is approved, compare request and response behavior to the four blocks in 06 §9.2 during implementation verification.

## 16.5 Frontend Tests (if applicable)

The proposed browser end-to-end flows verify user-visible loading, success, validation, and server-error states against 14 §17.3b. Component-level unit tests are not planned. Accessibility automation is not included in the current scope.

## 16.6 Test Data Strategy

For proposed browser end-to-end flows, use a short, clearly named book fixture. Cover omitted author, each reading status, finished books with and without ratings, and invalid rating input. No tenant or user-account fixtures are needed.

## 16.7 CI Gates

Not applicable - no CI or deployment pipeline is in scope (SDD §19).

## 16.8 E2E Spec Traceability

The spec names below are proposed. Each spec is tagged by its keyed use case. BRD test-case IDs remain `Pending (BRD 16 not written)` because the delivery gate is shut.

| Spec | Use cases (BRD) | UAT/BAT test cases (BRD) | Parts covered | Runner | Runs from |
|------|-----------------|--------------------------|---------------|--------|-----------|
| `e2e/reading-uc-01-add-a-book.spec.ts` | [READING/UC-01](../brd-reading-list/06a-use-cases-book-owner.md#uc-01-add-a-book) | Pending (BRD 16 not written) | steps 1-6, A1 | Proposed Playwright | [P1](./17-specs.md#3-roadmap) |
| `e2e/reading-uc-02-view-the-book-list.spec.ts` | [READING/UC-02](../brd-reading-list/06a-use-cases-book-owner.md#uc-02-view-the-book-list) | Pending (BRD 16 not written) | steps 1-3, A1 | Proposed Playwright | [P1](./17-specs.md#3-roadmap) |
| `e2e/reading-uc-03-change-reading-status.spec.ts` | [READING/UC-03](../brd-reading-list/06a-use-cases-book-owner.md#uc-03-change-reading-status) | Pending (BRD 16 not written) | steps 1-4 | Proposed Playwright | [P1](./17-specs.md#3-roadmap) |
| `e2e/reading-uc-04-rate-a-finished-book.spec.ts` | [READING/UC-04](../brd-reading-list/06a-use-cases-book-owner.md#uc-04-rate-a-finished-book) | Pending (BRD 16 not written) | steps 1-4, A1 | Proposed Playwright | [P1](./17-specs.md#3-roadmap) |

**Not automated:** Pending (BRD 16 not written).

**Deferred to a later phase:** None.

## 16.9 External Dependency Stand-ins

None - no external dependencies (SDD §§8, 14). PostgreSQL is the app's local primary store, not an external provider.

<!-- MASTER: reading-list-lld-master.md | PREV: 12-performance.md | NEXT: 14-frontend.md -->
