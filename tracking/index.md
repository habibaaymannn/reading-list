| ID | Title | Phase | Slice | Layer | Status | depends_on | UC | Agent | Updated |
|---|---|---|---|---|---|---|---|---|---|
| READING/T-001 | Spring Boot application and Maven scaffold | P1 | - | foundation | In progress | - | UC-01, UC-02, UC-03, UC-04 | codex | 2026-12-09 |
| READING/T-002 | Book schema, entity, and repository | P1 | - | data | Planned | T-001 | UC-01, UC-02, UC-03, UC-04 | - | 2026-12-09 |
| READING/T-003 | Shared domain types and service contract | P1 | - | domain | Planned | T-002 | UC-01, UC-02, UC-03, UC-04 | - | 2026-12-09 |
| READING/T-004 | Add book operation | P1 | - | domain | Planned | T-003 | UC-01 | - | 2026-12-09 |
| READING/T-005 | List books operation | P1 | - | domain | Planned | T-003 | UC-02 | - | 2026-12-09 |
| READING/T-006 | Change reading status operation | P1 | - | domain | Planned | T-003 | UC-03 | - | 2026-12-09 |
| READING/T-007 | Set, change, or clear rating operation | P1 | - | domain | Planned | T-003 | UC-04 | - | 2026-12-09 |
| READING/T-008 | Book REST controller and four endpoints | P1 | - | api | Planned | T-004, T-005, T-006, T-007 | UC-01, UC-02, UC-03, UC-04 | - | 2026-12-09 |
| READING/T-009 | SDD JSON error envelope mapping | P1 | - | api | Planned | T-008 | UC-01, UC-02, UC-03, UC-04 | - | 2026-12-09 |
| READING/T-010 | Angular shell, API client, and book list screen | P1 | - | ui | Planned | T-001, T-008, T-009 | UC-02 | - | 2026-12-09 |
| READING/T-011 | Add book form and screen | P1 | - | ui | Planned | T-010 | UC-01 | - | 2026-12-09 |
| READING/T-012 | Status editor and screen | P1 | - | ui | Planned | T-010 | UC-03 | - | 2026-12-09 |
| READING/T-013 | Rating editor and screen | P1 | - | ui | Planned | T-010 | UC-04 | - | 2026-12-09 |
| READING/T-014 | Local setup and start/stop instructions | P1 | - | foundation | Planned | T-001, T-002, T-010 | UC-01, UC-02, UC-03, UC-04 | - | 2026-12-09 |
| READING/T-015 | Playwright setup | P1 | - | e2e | Planned | T-010 | UC-01, UC-02, UC-03, UC-04 | - | 2026-12-09 |
| READING/T-016 | UC-01 add book browser spec | P1 | - | e2e | Planned | T-002, T-004, T-009, T-011, T-015 | UC-01 | - | 2026-12-09 |
| READING/T-017 | UC-02 book list browser spec | P1 | - | e2e | Planned | T-002, T-005, T-009, T-010, T-015 | UC-02 | - | 2026-12-09 |
| READING/T-018 | UC-03 change status browser spec | P1 | - | e2e | Planned | T-002, T-006, T-009, T-012, T-015 | UC-03 | - | 2026-12-09 |
| READING/T-019 | UC-04 rating browser spec | P1 | - | e2e | Planned | T-002, T-007, T-009, T-013, T-015 | UC-04 | - | 2026-12-09 |
