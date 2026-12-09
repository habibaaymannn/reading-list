# READING/T-001 - Spring Boot application and Maven scaffold

| Field | Value |
|---|---|
| Status | Done |
| Phase / Layer | P1 / foundation |
| Slice | - |
| depends_on | - |
| Unblocks | READING/T-002, READING/T-014 |
| Size | M (one session) |
| Risk | high (database credential configuration connects the app to personal reading data; P9 detects password configuration) |
| Agent / started / finished | codex / 2026-12-09 / 2026-12-09 |
| Start commit | 3174bd3 |
| Layers to touch | foundation (LLD 6.3) · api (LLD 9.1) |

## Goal
Create the Java 21 / Spring Boot application shell with Maven Wrapper and the approved backend dependencies.

## Realises
- [READING/UC-01](../../../brd-reading-list/06a-use-cases-book-owner.md#uc-01-add-a-book), [UC-02](../../../brd-reading-list/06a-use-cases-book-owner.md#uc-02-view-the-book-list), [UC-03](../../../brd-reading-list/06a-use-cases-book-owner.md#uc-03-change-reading-status), and [UC-04](../../../brd-reading-list/06a-use-cases-book-owner.md#uc-04-rate-a-finished-book): runtime foundation for all four flows.

## Implements (LLD / SDD)
- [LLD 6.3 Runtime Stack](../../../lld-reading-list/03-architecture.md#63-runtime-stack)
- [LLD 6.2a Process and Profile Wiring](../../../lld-reading-list/03-architecture.md#62a-process-and-profile-wiring)
- [SDD §7.3 Use Case Traceability](../../../sdd-reading-list/03-users-and-use-cases.md#73-use-case-traceability)

## Why this way
- Straight implementation of the approved Java 21 / Spring Boot stack in LLD 6.3; the local app remains one long-running application as described in LLD 6.2a.
- Pin Maven Wrapper 3.10.2 using the script-only wrapper distribution, which does not require a wrapper JAR.
- Configure local PostgreSQL defaults with `DB_URL`, `DB_USERNAME`, and `DB_PASSWORD` overrides.
- Use the conventional Java package `com.readinglist` for the named application class; LLD 7.2 leaves package naming to implementation.

## Owns
- file `implementation/backend/pom.xml`
- file `implementation/backend/src/main/resources/application.properties`
- file `implementation/backend/.mvn/wrapper/maven-wrapper.properties`
- file `implementation/backend/mvnw`
- file `implementation/backend/mvnw.cmd`
- class `ReadingListApplication`

## Touches

## Definition of done
- [x] Maven Wrapper scripts and Spring Boot scaffold are present.
- [x] Maven compilation succeeds (reported by user on 2026-12-09).
- [x] Application startup confirmed by user with PostgreSQL running and the `reading_list` database available (2026-12-09).
- [x] Spring Web, Spring Data JPA, and PostgreSQL JDBC dependencies match the approved stack in `pom.xml`.
- [x] Maven Wrapper distribution 3.10.2 is pinned in `maven-wrapper.properties`.
- [x] Commits carry `Task: READING/T-001`.

## Tests
- no test: LLD 16.2 and 16.3 exclude unit and integration tests; browser coverage is tracked separately.

## Evidence
- User reported successful Maven compilation and Spring Boot startup with PostgreSQL database reading_list; independent audit PASS in audits/T-001-audit-1.md.

## History
| Date | Agent | From → To | Reason |
|---|---|---|---|
| 2026-12-09 | codex | - → Planned | plan READING/P1 |
| 2026-12-09 | codex | Planned → In progress | Start scaffold: Java 21 / Spring Boot 3.5+ in implementation/backend. |
| 2026-12-09 | codex | In progress → In review | Audit-mode mechanical checks pass; Docker is not used per user instruction; user reports successful PostgreSQL startup |
| 2026-12-09 | codex | In review -> Done | Independent audit PASS; Docker doctor skipped per user direction |
