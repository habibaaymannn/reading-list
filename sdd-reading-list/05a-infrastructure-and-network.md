<!-- CHUNK: 05a | PROJECT: Reading List | VERSION: 1.1 -->
# 8.6 Infrastructure

The intended target is one on-prem local workstation ([PSDD/HDR-08.1](../pre-sdd-reading-list/01-business-brief.md#hdr-08), [PSDD/OPT-01](../pre-sdd-reading-list/07-options-and-economics.md#71-options)). Topology is a single fault zone. No deployed network, backup, replication, restore, or remote recovery is required ([PSDD/INT-08.1](../pre-sdd-reading-list/03f-register-integration.md#int-08), [PSDD/DAT-09.1](../pre-sdd-reading-list/03d-register-data.md#dat-09), [PSDD/REL-04.1](../pre-sdd-reading-list/03c-register-reliability.md#rel-04)). The data store is relational and strongly consistent ([PSDD/DAT-01.1](../pre-sdd-reading-list/03d-register-data.md#dat-01), [PSDD/DAT-05.1](../pre-sdd-reading-list/03d-register-data.md#dat-05)); PostgreSQL remains the confirmed practice product choice.

## 8.6.1 Scaling
No workload or capacity target is stated; no scaling design is needed for the local single-user app.

<!-- MASTER: reading-list-sdd-master.md | PREV: 05-workflows-and-sequences.md | NEXT: 06-principles-and-decisions.md -->
