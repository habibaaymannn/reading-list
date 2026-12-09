<!--
CHUNK: 17
TITLE: Specs
PROJECT: Reading List
VERSION: 1.0
PART OF: LLD - Reading List
-->

# Specs

## 1. Mission

Reading List is a personal local web app for recording books the owner wants to read, is reading, or has finished. It lets the owner keep a simple list, update reading status, and optionally rate finished books.

## 2. Tech Stack

- **Backend:** Java 21, Spring Boot 3.5+.
- **Build:** Maven Wrapper; wrapper distribution version remains open in 03 §6.3.
- **Frontend:** Angular 17+ standalone; built-in Angular features and CSS, no additional UI component library.
- **Data:** PostgreSQL 17+.
- **Messaging:** Not applicable - no broker or events are in scope.
- **Cache:** Not applicable - no cache is selected.
- **Database migration tool:** Not applicable - Flyway was declined; use the checked-in `schema.sql` setup.

Spring Data JPA, PostgreSQL JDBC driver, and Spring Boot Web starter are approved. Idempotency is excluded by Habiba's recorded scope decision. Browser E2E tooling remains proposed; see 15.

## 3. Roadmap

| Phase | Scope (one line) | Services / UC IDs |
|-------|------------------|-------------------|
| P1 - Personal Reading List | Build the single local app with the list, add-book, status, and rating flows as one coherent practice release. | Reading List module; READING/UC-01, READING/UC-02, READING/UC-03, READING/UC-04 |

The four use cases have equal priority in the product decisions. P1 is a delivery grouping, not a priority ranking.

## 4. Project Type

- [x] **Greenfield** - new product, no pre-existing codebase to honour.
- [ ] **Brownfield** - extending or re-architecting an existing codebase.

**Selected:** Greenfield

**Justification:** The SDD and workspace record no existing application code.

**LLD direction taken:** from-sdd

<!-- MASTER: reading-list-lld-master.md | PREV: 16-references.md | NEXT: 18-open-items-and-clarifications.md -->
