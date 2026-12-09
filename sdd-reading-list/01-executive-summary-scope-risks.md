<!-- CHUNK: 01 | PROJECT: Reading List | VERSION: 1.1 -->
# 1. Executive Summary
Reading List is a personal web app for one Book Owner to record books, view the list, update reading status, and optionally rate finished books ([READING/01](../brd-reading-list/01-executive-summary-and-context.md)). A single-module modular-monolith structure is proposed for the four related use cases. The app is for local practice; deployment, authentication, dedicated security, runtime configuration, and observability are not needed. The Pre-SDD locks the local on-prem target and data shape ([PSDD/HDR-08.1](../pre-sdd-reading-list/01-business-brief.md#hdr-08), [PSDD/DAT-01.1](../pre-sdd-reading-list/03d-register-data.md#dat-01)).

**Project Type:** Greenfield; no existing codebase to extend ([PSDD/HDR-07.1](../pre-sdd-reading-list/01-business-brief.md#hdr-07)).

# 2. Scope
## 2.1 In Scope
- Design the four use cases in [READING/UC-01](../brd-reading-list/06a-use-cases-book-owner.md#uc-01-add-a-book), [READING/UC-02](../brd-reading-list/06a-use-cases-book-owner.md#uc-02-view-the-book-list), [READING/UC-03](../brd-reading-list/06a-use-cases-book-owner.md#uc-03-change-reading-status), and [READING/UC-04](../brd-reading-list/06a-use-cases-book-owner.md#uc-04-rate-a-finished-book).
- Propose a simple module and data boundary.

## 2.2 Out of Scope
- Accounts and list sharing, per [READING 04](../brd-reading-list/04-scope-and-personas.md).
- External business integrations, per [READING 08](../brd-reading-list/08-integrations.md).
- Deployment and hosted operations.
- Dedicated security, auth, runtime configuration, and observability design.

# 3. Assumptions
1. One Book Owner uses the app; the BRD says no accounts or sharing are needed.
2. BRD phase, priority, and complexity labels are proposed, not approved.
3. Unanswered product/design choices remain open.

# 4. Risks
| ID | Risk | Likelihood | Impact | Mitigation | Owner |
|---|---|---|---|---|---|
| R-01 | Usability is intentionally qualitative, so ease of reading and use needs owner review rather than a numeric score. | Possible | Low | Use the qualitative BRD outcome; no numeric KPI is required. | Habiba |
| R-02 | Local data can be permanently lost because no backup or recovery is planned. | Possible | Moderate personal inconvenience | Rebuilding the list is accepted; revisit if backup or deployment enters scope ([PSDD/DAT-09.1](../pre-sdd-reading-list/03d-register-data.md#dat-09)). | Habiba |
| R-03 | The list contains sensitive personal reading interests without dedicated app security. | Unknown | Personal privacy | Keep the app local and single-user; revisit if access or sharing scope changes ([PSDD/DAT-03.1](../pre-sdd-reading-list/03d-register-data.md#dat-03), [PSDD/BUS-07.1](../pre-sdd-reading-list/03a-register-business.md#bus-07)). | Habiba |

# 5. Glossary
| Term | Definition |
|---|---|
| Book Owner | Sole user managing the personal list. |
| Reading status | Want to read, Reading, or Finished. |
| Rating | Optional score from 1 to 5 for a finished book. |
| Modular monolith | One application organized with an internal module boundary; proposed. |

<!-- MASTER: reading-list-sdd-master.md | PREV: 00-cover-and-changelog.md | NEXT: 02-ecosystem-overview.md -->
