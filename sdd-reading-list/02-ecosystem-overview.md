<!-- CHUNK: 02 | PROJECT: Reading List | VERSION: 1.1 -->
# 6. Ecosystem Overview
The practice stack is confirmed by Habiba. The Pre-SDD locks the hosting and data shape; the SDD still owns product versions and architecture style.

| Layer | Proposal | Status | Notes |
|---|---|---|---|
| Architecture | Modular monolith, one Reading List module | Proposed | Small app with four related use cases. |
| Backend | Java / Spring Boot | Confirmed by Habiba | Practice stack. |
| Frontend | Angular standalone | Confirmed by Habiba | Practice stack. |
| Persistence | PostgreSQL | Confirmed by Habiba | Practice stack. |
| Data shape | Relational, strongly consistent | Locked | [PSDD/DAT-01.1](../pre-sdd-reading-list/03d-register-data.md#dat-01), [PSDD/DAT-05.1](../pre-sdd-reading-list/03d-register-data.md#dat-05). Product remains PostgreSQL by Habiba's stack choice. |
| Hosting and topology | On-prem local workstation, single fault zone | Locked | [PSDD/HDR-08.1](../pre-sdd-reading-list/01-business-brief.md#hdr-08), [PSDD/OPT-01](../pre-sdd-reading-list/07-options-and-economics.md#71-options). |
| Data classification and retention | Sensitive; single owner; retain until removed or reset | Locked | [PSDD/DAT-03.1](../pre-sdd-reading-list/03d-register-data.md#dat-03), [PSDD/DAT-06.1](../pre-sdd-reading-list/03d-register-data.md#dat-06), [PSDD/DAT-07.1](../pre-sdd-reading-list/03d-register-data.md#dat-07). |
| Messaging/cache | None | Proposed | No current requirement. |
| Deployment, auth, dedicated security, configuration, observability | Not needed | Confirmed scope direction | Local-only, with no hosted operations or external integrations; [PSDD/REL-01.1](../pre-sdd-reading-list/03c-register-reliability.md#rel-01), [PSDD/INT-01.1](../pre-sdd-reading-list/03f-register-integration.md#int-01). |

Keep domain logic separate from adapters. Add no broker, cache, or external integration without a requirement.

**Integration landscape:** None. BRD states no external systems or partners ([READING 08](../brd-reading-list/08-integrations.md)); the Pre-SDD locks no external integration requirement ([PSDD/INT-01.1](../pre-sdd-reading-list/03f-register-integration.md#int-01)).

<!-- MASTER: reading-list-sdd-master.md | PREV: 01-executive-summary-scope-risks.md | NEXT: 03-users-and-use-cases.md -->

