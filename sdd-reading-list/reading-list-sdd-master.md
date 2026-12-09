<!-- TYPE: Master Index | PROJECT: Reading List | VERSION: 1.1 -->
# SDD Master Index - Reading List

**Generation:** parts  
**Intent:** Real solution design derived from the Reading List BRD and G3-approved Pre-SDD v1.1. SDD-owned design proposals remain marked until resolved.  
**Source:** [READING BRD v1.0](../brd-reading-list/reading-list-brd-master.md); [Pre-SDD v1.1](../pre-sdd-reading-list/reading-list-pre-sdd-master.md) is G3 Approved and loaded as locked input.

| Part | Chunks | Status | Completed |
|---|---|---|---|
| 1 | 00-09 | Drafted | 2026-12-08 |
| 2 | 13a, 10, 12, 11 | Drafted | 2026-12-08 |
| 3 | 14-18 | Complete (review, acceptance, and gate check complete) | 2026-12-09 |
| E2E | [19](./19-e2e-system-design.md) | Complete; faithfulness check passed | 2026-12-09 |

**Reconciled:** 1. 2026-12-09, step 6a by author, after the last content edit to all body chunks 00-17 in this update, including final edits to chunks 05, 11, and 13a; event/role/API/data/use-case/diagram checks passed, with no divergences.  
**Review passes:** 2 of 3 (baseline + 1 application). OI-01 through OI-05 are answered and applied.  
**E3 marker inventory:** None. No live `[NEEDS CLARIFICATION: ...]` markers exist in chunks 00-17; no E2E claim has an unresolved required value.  
**E2E gate (chunk 19):** Open - Up to date. E1-E4 passed; Pre-SDD v1.1 is signed and locked.  
**E2E basis:** Chunk 19 v1.1 checked against Reconciled entry 1 (2026-12-09); direct source comparison after step 6a. Faithfulness check found no mismatches.  
**Deck brief (chunk 20):** Not requested.

## Part 1: foundation

| Section | File |
|---|---|
| Cover and lineage | [00](./00-cover-and-changelog.md) |
| Summary, scope, risks, glossary | [01](./01-executive-summary-scope-risks.md) |
| Ecosystem proposals | [02](./02-ecosystem-overview.md) |
| Actors and use cases | [03](./03-users-and-use-cases.md) |
| Architecture style and diagrams | [04](./04-architecture-style-and-diagrams.md) |
| Workflows and sequence | [05](./05-workflows-and-sequences.md) |
| Infrastructure and network | [05a](./05a-infrastructure-and-network.md) |
| Principles and ADRs | [06](./06-principles-and-decisions.md) |
| Cross-cutting concerns | [07](./07-cross-cutting-concerns.md) |
| Integrations | [08](./08-integrations.md) |
| Module decomposition | [09](./09-services-summary.md) |

## Part 2: module and contracts

| Section | File |
|---|---|
| Reading List module | [13a](./13a-service-reading-list.md) |
| Events | [10](./10-events-hub.md) |
| Roles | [12](./12-centralized-user-roles.md) |
| API contracts | [11](./11-api-contracts.md) |

## Part 3: operations and open items

| Section | File |
|---|---|
| Performance and capacity | [14](./14-performance-and-capacity.md) |
| Environments | [15](./15-environments.md) |
| Operations | [16](./16-operations-runbook.md) |
| Appendix and wishlist | [17](./17-appendix-and-wishlist.md) |
| Open items | [18](./18-open-items-and-clarifications.md) |

## Current state
The SDD through chunk 19 is complete as a Draft. OI-01 through OI-05 are resolved and applied. Pre-SDD v1.1 is loaded and locked. The E2E gate is Open - Up to date.

<!-- Specs are owned by lld-unifier, not this SDD. -->




