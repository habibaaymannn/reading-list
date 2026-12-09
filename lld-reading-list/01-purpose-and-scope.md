<!--
CHUNK: 01
TITLE: Purpose, Scope, Assumptions, Glossary
PROJECT: Reading List
VERSION: 1.0
PART OF: LLD - Reading List
-->

# 1. Purpose

Give an implementer the component boundaries, runtime stack, library choices, and coding conventions needed to build the Reading List app from the SDD. Detailed module behavior, data, and API contracts follow in Part 2.

---

# 2. Scope

## 2.1 In Scope

- **Reading List** module (`reading-list`), SDD §17. One browser UI and one backend module; this is the sole module in the SDD and owns all four use cases.
- UI surface: Yes (Angular standalone browser app).
- Local Spring Boot application and its PostgreSQL persistence, intended to run on one local workstation.

## 2.2 Out of Scope

- Authentication, authorization, dedicated security controls, deployment, hosted operations, observability, and external integrations.
- Message broker and cache; the SDD records their absence as Proposed, so see the open flag at 03 §6.4.
- Backup, replication, remote recovery, and multi-user or multi-tenant behavior.
- Any service or module not named in SDD §13 / §17.

---

# 3. Assumptions

| ID | Assumption | Source | Risk if false |
|----|------------|--------|---------------|
| A-01 | This is a greenfield implementation; no existing code or project instruction files constrain the design. | SDD §1; workspace inspection | Existing code or instructions could require different conventions. |
| A-02 | The application remains a single-user, local practice app. | SDD §§1-3, 6 | A multi-user need would change the data and access model. |
| A-03 | The approved practice stack uses Java 21, Spring Boot 3.5+, Maven Wrapper, PostgreSQL 17+, and Angular 17+ standalone. | SDD §6 and Habiba's stack approval recorded in decision-log.md | Tool or runtime availability could require version adjustments. |

---

# 4. Glossary

See the [SDD glossary, §5](../sdd-reading-list/01-executive-summary-scope-risks.md#5-glossary).

| Term | Definition | Source |
|------|------------|--------|
| DTO | Data transfer object: a record used at the API boundary to carry request or response fields. | New in LLD |
| E2E spec | End-to-end browser scenario linked to one BRD use case. | New in LLD; test tooling remains proposed |
| SLO | Service-level objective: a target for a service measure such as latency or availability. | New in LLD; no numeric target is set for this app |

<!-- MASTER: reading-list-lld-master.md | PREV: 00-metadata.md | NEXT: 02-context.md -->
