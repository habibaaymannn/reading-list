<!-- CHUNK: 07 | PROJECT: Reading List | VERSION: 1.1 -->
# 11. Cross-Cutting Concerns

## 11.1 Data ownership
One personal list; no accounts or sharing ([READING 04](../brd-reading-list/04-scope-and-personas.md), [PSDD/BUS-07.1](../pre-sdd-reading-list/03a-register-business.md#bus-07)). Application data belongs to the single Book Owner ([PSDD/DAT-07.1](../pre-sdd-reading-list/03d-register-data.md#dat-07)). Reading-interest data is classified sensitive, has no residency restriction, and is retained until the owner removes it or resets the local list ([PSDD/DAT-03.1](../pre-sdd-reading-list/03d-register-data.md#dat-03), [PSDD/DAT-04.1](../pre-sdd-reading-list/03d-register-data.md#dat-04), [PSDD/DAT-06.1](../pre-sdd-reading-list/03d-register-data.md#dat-06)).

## 11.2 Runtime configuration
No separate configuration or secrets management design is needed for this app.

## 11.3 Deployment
Deployment is out of scope. The locked target is one local on-prem workstation ([PSDD/HDR-08.1](../pre-sdd-reading-list/01-business-brief.md#hdr-08)); exact local run instructions belong in implementation documentation.

## 11.4 Observability
Dedicated observability is not needed. No metrics, tracing, alerting, or monitoring stack is proposed.

## 11.5 Security
No authentication or dedicated app security design is needed for this single-user practice app. Sensitive data and the accepted residual privacy exposure remain visible in [R-03](./01-executive-summary-scope-risks.md); keep the app local and revisit if access or sharing scope changes ([PSDD/SEC-01.1](../pre-sdd-reading-list/03e-register-security.md#sec-01), [PSDD/DAT-03.1](../pre-sdd-reading-list/03d-register-data.md#dat-03)).

## 11.6 Data correctness and recovery
Strong consistency is locked for normal saved operations ([PSDD/DAT-05.1](../pre-sdd-reading-list/03d-register-data.md#dat-05), [PSDD/REL-10.1](../pre-sdd-reading-list/03c-register-reliability.md#rel-10)). No backup or recovery is required; permanent local loss and rebuilding are accepted ([PSDD/DAT-09.1](../pre-sdd-reading-list/03d-register-data.md#dat-09)).

<!-- MASTER: reading-list-sdd-master.md | PREV: 06-principles-and-decisions.md | NEXT: 08-integrations.md -->
