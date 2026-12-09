<!--
CHUNK: 12
TITLE: SDD Handoff Guide
PROJECT: Reading List
VERSION: 1.1
DEPENDS_ON: 03a-11
PART OF: Pre-SDD - Reading List
AUDIENCE: sdd-unifier (the Software Architect). It reads this chunk first, then the master's gate line, then chunk 11, and never this skill's rule files, so the guide is self-contained.
-->

# 12. SDD Handoff Guide

> **What this guide is.** The contract between this Pre-SDD and the SDD that builds on it. The Pre-SDD settles numbers and shape (TPS and RPS, latency budgets, availability, RTO and RPO, data growth, bandwidth, cost; hosting target, fault scope, DR strategy, topology, data-store shape). Once G3 is signed, every item in § 12.2 is **locked** for the SDD: the SDD cites it and designs to it, and never changes it. The SDD picks the products, versions, architecture style, and detailed design (§ 12.4).

<!-- Rules for writing this chunk: handoff-guide.md. Rewrite it after every compute and after every signing (§ 12.1 and § 12.5 change with the gate; writing a signature bumps nothing). Every value comes from the engine fragments; none is restated from memory. -->

## 12.1 Pre-SDD, Gate and Signers

<!-- Copied from the master, chunk 00, and the gate fragment in chunk 11. The Gate row holds the engine's gate label only, as the master's gate line opens with it; the G3 status and the authorization have their own rows, and the master keeps the full gate line. -->

| Item | Value |
|------|-------|
| Pre-SDD | Reading List, version 1.1 ([master link](./reading-list-pre-sdd-master.md)) |
| Source BRDs | READING v1.0 (Draft) |
| Gate | G2 |
| G3 status | Approved |
| Authorized to start the SDD | Yes |
| Signers | Habiba: product owner, lead/principal architect, data owner, architecture review authority; 2026-12-09. |
| Engine | pre-sdd-engine [3.0.0], skill pre-sdd-unifier [1.0.0] |

**How the SDD reads this gate:**

- **G3 Approved or Approved with conditions** (authorized `Yes`, and the master's gate line does not read `Review`): load this Pre-SDD and lock every item in § 12.2.
- **Any other G3 status** (`Not signed`, `Blocked`, or `Review`): the Pre-SDD is not signed. Do not load it. Stop, and raise a handoff request to the E2E Architect (`pre-sdd-unifier`) on `unifier-status.md` that lists what G3 still needs (chunk 11 § 11.1).
- A content change after G3 sends G3 back to `Review` until every applicable role signs again; until then the SDD treats the new version as not signed: a new SDD waits, and an SDD that loaded an earlier signed version keeps that version locked.

## 12.2 Locked Items

<!-- The engine renders the lock list (fragment `12-locked-items.md`): one row per entry of every row in the landing map, in register order, with the entry ID, what it measures (the row's title and the entry's label or scope, in the register's words), the value with its unit (TBD when it has none) and, for a data workload (DAT-01), its store kind, the status, the owner (as the register prints it; the row's owner when the entry has none), and where it lands in the SDD; then the calculations: each `CALC-NN` of chunk 04 with what it measures and its value with its unit (TBD when it is open), in chunk 04's words, which §18 cites; then the target-shape decisions: hosting, topology, the DR strategy per failure scope, the data shape (store kind and consistency), and the chosen option when one is set; then the landing table: each SDD place with the rows that land there, in register order, from the engine's landing map. Paste it unchanged between the markers. -->

<!-- ENGINE-FRAGMENT: 12-locked-items.md -->
| ID | Measures | Value | Status | Owner | Lands in the SDD |
|---|---|---|---|---|---|
| HDR-07.1 | Change type | greenfield | Confirmed | TBD | Project Type |
| HDR-08.1 | Intended target | onprem | Confirmed | TBD | Q8, §8.3, §8.6 |
| BUS-07.1 | Explicit prohibitions / non-goals (e.g., forbidden data movement) | No user accounts and no sharing with other people. | Confirmed | B | §11 |
| BUS-08.1 | Commercial/legal obligations to customers and penalty conditions | N/A: No customer, partner, or commercial obligations apply to this personal local practice app. | N/A | B | §11 |
| CAP-01.1 | Transactions by type: normal and peak TPS, and define what a transaction counts | N/A: Local single-user practice app with no deployment; platform-scale capacity and numeric performance targets are out of scope. | N/A | B+E | §18, Q3 |
| CAP-02.1 | API request rate (RPS), reads/writes, retries, fan-out, requests per business transaction | N/A: Local single-user practice app with no deployment; platform-scale capacity and numeric performance targets are out of scope. | N/A | B+E | §18, Q3 |
| CAP-03.1 | DAU/MAU, peak simultaneously active users, sessions and session duration | N/A: Local single-user practice app with no deployment; platform-scale capacity and numeric performance targets are out of scope. | N/A | B+E | §18, Q3 |
| CAP-04.1 | Hourly/daily/weekly peaks, seasonality, campaign and burst size/duration | N/A: Local single-user practice app with no deployment; platform-scale capacity and numeric performance targets are out of scope. | N/A | B+E | §18, Q3 |
| CAP-05.1 | Forecasted growth by period and confidence, major future feature/product launches | N/A: Local single-user practice app with no deployment; platform-scale capacity and numeric performance targets are out of scope. | N/A | B | §18, Q3 |
| CAP-06.1 | Payload/request/response sizes, file/object sizes, compression assumptions | N/A: Local single-user practice app with no deployment; platform-scale capacity and numeric performance targets are out of scope. | N/A | B+E | §18, Q3 |
| CAP-07.1 | p50, p95, p99 (and p99.9 if justified) per critical journey; units and observation window | N/A: Local single-user practice app with no deployment; platform-scale capacity and numeric performance targets are out of scope. | N/A | B+E | §18, Q3 |
| CAP-08.1 | Define where latency is measured (client end-to-end, ingress, service, batch completion) and what counts as failure | N/A: Local single-user practice app with no deployment; platform-scale capacity and numeric performance targets are out of scope. | N/A | B+E | §18, §18.5 |
| CAP-09.1 | Max queue age, processing deadline, freshness, end-to-end batch completion and backlog recovery target | N/A: Local single-user practice app with no deployment; platform-scale capacity and numeric performance targets are out of scope. | N/A | B+E | §18, Q3 |
| CAP-10.1 | Read/write mix, hot keys, expensive operations, query/report schedules | N/A: Local single-user practice app with no deployment; platform-scale capacity and numeric performance targets are out of scope. | N/A | B+E | §18, Q3 |
| REL-01.1 | Availability SLO per user journey; denominator, service window, and measurement period | N/A: Habiba confirmed this is a local practice app with no deployment; recovery, hosted availability, and restore objectives are out of scope. | N/A | B | §8.6, §18.5, Q3 |
| REL-02.1 | SLA to customers vs internal SLO; what failures/exclusions count; penalties | N/A: Habiba confirmed this is a local practice app with no deployment; recovery, hosted availability, and restore objectives are out of scope. | N/A | B | §18.5, Q3 |
| REL-03.1 | RTO per service/journey and disaster scenario: acceptable elapsed time to restored usable service | N/A: Habiba confirmed this is a local practice app with no deployment; recovery, hosted availability, and restore objectives are out of scope. | N/A | B | §8.6, §11, §18.5, §19, §20 |
| REL-04.1 | RPO per dataset/transaction and disaster scenario: acceptable age of last recoverable data point | N/A: Habiba confirmed this is a local practice app with no deployment; recovery, hosted availability, and restore objectives are out of scope. | N/A | B+D | §8.6, §11, §18.5, §19, §20 |
| REL-05.1 | Scope of recoverable failure: process, node, rack, site, AZ, region, ransomware, vendor failure | N/A: Habiba confirmed this is a local practice app with no deployment; recovery, hosted availability, and restore objectives are out of scope. | N/A | B+Ops | §8.6, §11, §18.5, §19, §20 |
| REL-06.1 | Maximum tolerable business interruption, minimum service during degradation, manual fallback and reconciliation | N/A: Habiba confirmed this is a local practice app with no deployment; recovery, hosted availability, and restore objectives are out of scope. | N/A | B | §20 |
| REL-07.1 | Recovery sequence and dependencies: authentication, payments, ledger, reporting, etc. | N/A: Habiba confirmed this is a local practice app with no deployment; recovery, hosted availability, and restore objectives are out of scope. | N/A | B+Ops | §20 |
| REL-10.1 | Data durability and correctness expectations distinct from availability | During normal local operation, saved book details, statuses, and ratings must remain correct. Loss of the local data is acceptable and no recovery commitment is made. | Confirmed | B+E | §8.6, §11, §18.5 |
| DAT-01.1 | Business entities, system of record, ownership and data contracts | The Book Owner maintains one personal list of books. Each book has a title, optional author recorded as NA when omitted, reading status, and optional rating from 1 to 5 after finishing (storeKind: relational) | Confirmed | D+B | §6 Notes, §8.3 |
| DAT-02.1 | Starting volume; records/day, GB/day, object size, peak writes and retention horizon | N/A: No storage sizing or growth forecast is needed for a local practice app; no capacity plan is in scope. | N/A | D+B | §18, Q3 |
| DAT-03.1 | Sensitivity classification: PII, financial, confidential, secrets, public | sensitive | Confirmed | D+Sec | §11, §6 Notes |
| DAT-04.1 | Residency, allowed processing/storage/backup locations and cross-border restrictions | no | Confirmed | D+Legal | §8.6, §8.7, §11, §6 Notes |
| DAT-05.1 | Consistency, freshness, correctness, ordering and atomicity by operation | strong | Confirmed | B+D | §6 Notes, §8.3 |
| DAT-06.1 | Retention, records hold, archive, deletion, portability and right-to-erasure requirements | Retain each book until the owner removes it or resets the local list; no automatic expiry or legal archive. | Confirmed | D | §11, §6 Notes |
| DAT-07.1 | Multi-tenancy model, tenant isolation level, noisy-neighbor tolerance, tenants and growth | single | Confirmed | B+D | Q7, §11 |
| DAT-08.1 | Reporting, analytics, batch exports, reconciliation frequency and data latency | N/A: No reporting, analytics, batch export, or reconciliation use case is in the BRD. | N/A | B+D | §18, Q3 |
| DAT-09.1 | Restore granularity (tenant/table/whole system), point-in-time needs and recovery verification | N/A: No backup or restore is required; Habiba accepts rebuilding the list if local data is lost. | N/A | D+Ops | §8.6, §20 |
| SEC-01.1 | Laws, contracts, certifications and organization policies actually applicable; control mappings | N/A: Habiba confirmed dedicated security requirements are out of scope for the local practice app. | N/A | Sec+D | §11, §6 Notes |
| SEC-02.1 | Actors, partner identities, workforce, machine principals, customer identity sources | N/A: Habiba confirmed dedicated security requirements are out of scope for the local practice app. | N/A | B+Sec | §11, §6 Notes |
| SEC-03.1 | Threat/risk classification, acceptable residual risk and adversary concerns | N/A: Habiba confirmed dedicated security requirements are out of scope for the local practice app. | N/A | Sec | §8.7, §11, §6 Notes |
| SEC-04.1 | Encryption at rest/in transit, BYOK/HYOK, key custody, rotation, certificate requirements | N/A: Habiba confirmed dedicated security requirements are out of scope for the local practice app. | N/A | Sec+D | §8.7, §11, §6 Notes |
| SEC-05.1 | Audit events, non-repudiation, investigation and evidence retention | N/A: Habiba confirmed dedicated security requirements are out of scope for the local practice app. | N/A | D+Sec | §11, §6 Notes |
| SEC-06.1 | Vulnerability, patch, pen-test, SBOM/supply-chain and incident reporting obligations | N/A: Habiba confirmed dedicated security requirements are out of scope for the local practice app. | N/A | Sec+Ops | §11, §6 Notes |
| SEC-07.1 | Required separation of duties, privileged access, break glass and tenant/customer administration | N/A: Habiba confirmed dedicated security requirements are out of scope for the local practice app. | N/A | Sec | §8.7, §11, §6 Notes |
| SEC-08.1 | Third-party processor/subprocessor and vendor risk restrictions | N/A: Habiba confirmed dedicated security requirements are out of scope for the local practice app. | N/A | B+Sec | §11, §6 Notes |
| INT-02.1 | Synchronous API vs event/file/batch, update frequency, order and delivery expectations | N/A: No external integrations are in scope; the BRD lists none. | N/A | B+E | §6 Notes, §8.3 |
| INT-03.1 | External API quotas, latencies, SLAs, maintenance and rate limits | N/A: No external integrations are in scope; the BRD lists none. | N/A | B+E | §8.3, §18 |
| INT-04.1 | Failure behavior: reject, retry, queue, compensate, or manual handling | N/A: No external integrations are in scope; the BRD lists none. | N/A | B+E | §6 Notes, §8.3 |
| INT-05.1 | Consistency and ordering guarantees, duplicate tolerance, maximum delay | N/A: No external integrations are in scope; the BRD lists none. | N/A | B+E | §6 Notes, §8.3 |
| INT-06.1 | Existing public IP, allowlists, firewall change process, proxies, DNS and certificate dependencies | N/A: No external integrations are in scope; the BRD lists none. | N/A | E+Sec | §8.7 |
| INT-07.1 | Client geography, edge locations, remote branches, IoT and intermittent/offline operation | N/A: No external integrations are in scope; the BRD lists none. | N/A | B+E | §8.6, §8.7 |
| INT-08.1 | Address ranges, DNS zones, IP overlap, IPv4/IPv6, routing and private connectivity constraints | N/A: No external integrations are in scope; the BRD lists none. | N/A | E | §8.3, §8.7, §11 |
| OPS-04.1 | Environments needed: dev, test, perf, stage, prod, DR; isolation and test data rules | N/A: Hosted operations are out of scope because no deployment is planned. | N/A | Ops | §19 |
| OPS-06.1 | Business continuity runbooks, escalation matrix and authority to invoke failover | N/A: Hosted operations are out of scope because no deployment is planned. | N/A | B+Ops | §20 |
| ECO-01.1 | One-time implementation/migration budget and recurring annual/monthly run-cost envelope | N/A: No deployment, procurement, or commercial operation is planned for this local practice app. | N/A | B+Fin | §6 Notes |
| ECO-03.1 | TCO horizon and required benefits (cost, speed, risk, flexibility) | N/A: No deployment, procurement, or commercial operation is planned for this local practice app. | N/A | B+Fin | §6 Notes |

| ID | Measures | Value |
|---|---|---|
| CALC-01 | Average business TPS | TBD |
| CALC-02 | Peak business TPS | TBD |
| CALC-03 | Peak API RPS | TBD |
| CALC-04 | Headroom throughput budget | TBD |
| CALC-05 | Mean requests in flight | TBD |
| CALC-06 | Peak inbound network | TBD |
| CALC-07 | Peak outbound network | TBD |
| CALC-08 | Combined modeled boundary traffic | TBD |
| CALC-09 | Daily API payload transfer | TBD |
| CALC-10 | New logical data per day | TBD |
| CALC-11 | Retained logical data | TBD |
| CALC-12 | Planning storage footprint | TBD |
| CALC-13 | 30-day downtime budget | TBD |
| CALC-14 | Annual downtime budget | TBD |
| CALC-15 | Hypothetical RPO exposure | TBD |
| CALC-16 | One-year projected peak API RPS | TBD |
| CALC-17 | Ideal migration bulk transfer | TBD |
| CALC-18 | Proposed address block count | TBD |
| CALC-19 | Estimated business read TPS | TBD |
| CALC-20 | Estimated business write TPS | TBD |

| Decision | Value |
|---|---|
| Hosting | onprem |
| Topology | Single fault zone (candidate only) (single) |
| Data | kind relational, consistency strong |
| Chosen option | OPT-01 (Single local workstation, one relational store, no remote recovery) |

| Lands in the SDD | Rows |
|---|---|
| Project Type | HDR-07 |
| Q3 | CAP-01, CAP-02, CAP-03, CAP-04, CAP-05, CAP-06, CAP-07, CAP-09, CAP-10, REL-01, REL-02, DAT-02, DAT-08 |
| Q7 | DAT-07 |
| Q8 | HDR-08 |
| §6 Notes | DAT-01, DAT-03, DAT-04, DAT-05, DAT-06, SEC-01, SEC-02, SEC-03, SEC-04, SEC-05, SEC-06, SEC-07, SEC-08, INT-02, INT-04, INT-05, ECO-01, ECO-03 |
| §8.3 | HDR-08, DAT-01, DAT-05, INT-02, INT-03, INT-04, INT-05, INT-08 |
| §8.6 | HDR-08, REL-01, REL-03, REL-04, REL-05, REL-10, DAT-04, DAT-09, INT-07 |
| §8.7 | DAT-04, SEC-03, SEC-04, SEC-07, INT-06, INT-07, INT-08 |
| §11 | BUS-07, BUS-08, REL-03, REL-04, REL-05, REL-10, DAT-03, DAT-04, DAT-06, DAT-07, SEC-01, SEC-02, SEC-03, SEC-04, SEC-05, SEC-06, SEC-07, SEC-08, INT-08 |
| §18 | CAP-01, CAP-02, CAP-03, CAP-04, CAP-05, CAP-06, CAP-07, CAP-08, CAP-09, CAP-10, DAT-02, DAT-08, INT-03 |
| §18.5 | CAP-08, REL-01, REL-02, REL-03, REL-04, REL-05, REL-10 |
| §19 | REL-03, REL-04, REL-05, OPS-04 |
| §20 | REL-03, REL-04, REL-05, REL-06, REL-07, DAT-09, OPS-06 |
<!-- /ENGINE-FRAGMENT -->

An item that reads `TBD` or `Open` is locked as open: the SDD carries it as an open question that says what it measures and names its owner (the Measures and Owner columns), links it to its register row through its `PSDD/<ID>` link (where its due date stands), and never fills it.

## 12.3 Where Each Item Lands in the SDD

The lock is on numbers and shape, never on the SDD's own questions. Which rows land in each place is the landing table of the locked-items fragment in § 12.2, which the engine renders from its landing map; this section never copies it. How the SDD applies what lands in each place:

| SDD place | How the SDD applies it |
|-----------|------------------------|
| Project Type | Pre-fills the Project Type question with the change type (HDR-07). The Standard's brownfield means a workload or state to preserve; the SDD's means a codebase to extend. When this Pre-SDD is brownfield with no codebase to extend (for example a rewrite with a data migration), the SDD answers Greenfield and carries the migration context. |
| Q3 (load and availability) | The evidence for Q3, cited as `PSDD/<ID>`. Q3 stays the SDD's choice. |
| Q7 (multi-tenancy model) | Q7 is chosen within the isolation level of DAT-07 (tenancy model and isolation level): `single` allows Single tenant; `shared-logical` allows shared schema with `tenant_id`, schema per tenant, or database per tenant; `schema-isolated` allows schema per tenant or database per tenant; `database-isolated` and `deployment-isolated` allow database per tenant. |
| Q8 (deployment target) | The hosting target (cloud, on-prem, or hybrid; a provider only when the business made it a hard constraint) is locked. The runtime option is the SDD's. |
| §6 Notes | Each affected §6 row carries the constraint in its Notes; the data-store row carries the store kind of each data workload (DAT-01), and the product stays the SDD's. A product that breaks a constraint becomes an open item (§ 12.6). |
| §8.3 (high-level architecture) | The diagram follows the hosting, data, integration, and network shape: the data workloads and their store kind (DAT-01), and the external dependencies with the partner quotas, latencies, SLAs, maintenance windows, and rate limits they impose (INT-03). |
| §8.6 (infrastructure architecture) | The deployment topology follows the hosting target, the topology, the availability targets, the failure scopes, the residency, and the client and edge locations: the regions or sites, the zones, and the redundancy cite them as `PSDD/<ID>`. §8.6.4 (backup and disaster recovery) is the home of the RTO and RPO per failure scope, with the DR strategy of each scope and the restore granularity; the §18.5 row of a recovery NFR links there and restates neither figure. The storage redundancy and replication meet the durability and correctness targets (REL-10). |
| §8.7 (network architecture) | The zones, the ingress and egress paths, TLS termination, the network policies, and administrative access follow the network constraints: address ranges and private connectivity, allow-lists, firewall, DNS and proxy dependencies, client and edge locations, where residency lets data flow, the threat posture, encryption in transit, and privileged access, each cited as `PSDD/<ID>`. |
| §11 (cross-cutting concerns) | The defaults follow the DR strategy, the data classification, residency and retention, the isolation level, the security obligations, the business prohibitions and obligations (BUS-07, BUS-08), and the durability and correctness targets (REL-10). |
| §18 (performance and capacity) | §18 cites the `PSDD/CALC-NN` values from the calculations table of § 12.2, each linked to its chunk 04 anchor (§ 12.7), and never recomputes them. It sizes within the partner quotas and latencies (INT-03) and for the peak simultaneously active users (CAP-03), which no calculation reads, and its latency targets are measured where CAP-08 says, with what counts as a failure. |
| §18.5 (NFR targets) | The settled targets; each BRD NFR row cites the entry that quantifies it. A latency target states its measurement point and what counts as a failure (CAP-08); a durability or correctness NFR takes its target from REL-10. |
| §19 (environments) | The environments follow the DR strategy and the environment list. |
| §20 (operations runbook) | The runbook follows the DR strategy, the recovery sequence, the failover authority, and the restore granularity. |

## 12.4 Left to the SDD

The Pre-SDD settles nothing below; the SDD decides each, within the locked items:

- **Products and versions** for every layer, and managed or self-managed.
- **The architecture style** (Q4), **communication** (Q5), and **data ownership** (Q6). The Pre-SDD gives only their drivers.
- **The provider**, when the business did not make one a hard constraint.
- **Detailed DR procedures**, failover mechanics, and the environment layout.
- **Per-service sizing**, the per-service breakdown, and caching.
- **The schema strategy** per service (Q7, within the isolation level), partitioning, and ERDs.
- **The integration mechanism** (broker, outbox, synchronous calls) and the contracts.
- **The identity product** and the authorization model; the network design, firewall rules, and routes; the cost per component.
- **The SDD ADRs** ADR-PERF-001 (workload processing model), ADR-INT-001 (integration reliability), and ADR-IAM-001 (identity and tenancy), each citing the Pre-SDD answers that drive it ([09 § 9.5](./09-decisions.md#95-sdd-adrs-driven-by-this-pre-sdd)). The Pre-SDD ADRs ADR-DR-001, ADR-DATA-001, and the hosting part of ADR-PLATFORM-001 are locked, and so is ADR-MIG-001 (workload 7R and transition) when the migration overlay applies ([09 § 9.4](./09-decisions.md#94-pre-sdd-adrs)).

## 12.5 Conditions, Exceptions and Unknowns

<!-- Copied from the gate fragment (chunk 11) and the validation fragment (chunk 10): every condition of an Approved with conditions sign-off, every time-bound exception, and every unknown that did not block G3, each with its owner and due date. Write "None" under a heading with none. -->

**Conditions** (the SDD shows each open condition as a §4 risk citing `PSDD/COND-NN`):

| ID | Condition | Owner | Due |
|----|-----------|-------|-----|
| None | No conditions recorded. | - | - |

**Exceptions** (an `Open` hard entry that a named person let pass G3 until its expiry; the person who granted it owns it, and the expiry is its due date):

| ID | Entry | Granted by (owner) | Expires (due) | Review |
|----|-------|--------------------|---------------|--------|
| None | No exceptions granted. | - | - | - |

**Unknowns** (open questions the SDD carries, never fills):

| ID | Question | Entry | Owner | Due |
|----|----------|-------|-------|-----|
| None | No registered unknowns remain. | - | - |

## 12.6 When the SDD Disagrees

The SDD never edits a locked item, and never edits this Pre-SDD. When it finds a locked item wrong, or in conflict with a source or a design need:

1. It raises an open item in its chunk 18, with `Owner: E2E Architect (pre-sdd-unifier)`, citing the item as `PSDD/<ID>`. Its e2e gate treats the item like any other open item.
2. It raises a handoff request to the E2E Architect on `unifier-status.md`, naming the open item.
3. The E2E Architect decides with the owner: change the item, or keep it with the reason. A change runs one Pre-SDD update with a new version, a review, and the G3 sign-off again.
4. The E2E Architect raises a handoff request back to the Software Architect: "Pre-SDD has a new version", naming the open item, or the decision to keep the item with its reason. The SDD closes its open item on its next run.

## 12.7 Citing This Pre-SDD

Cite every Pre-SDD ID as `PSDD/<ID>`, with a link to where it lives (there is one Pre-SDD per SDD):

- a register row or entry links to its row heading: [PSDD/REL-03.2](../pre-sdd-reading-list/03c-register-reliability.md#rel-03);
- a header row or entry links to its row heading in chunk 01 § 1.1, where the header rows stand: [PSDD/HDR-07.1](../pre-sdd-reading-list/01-business-brief.md#hdr-07);
- a calculation links to [04 § 4.2](../pre-sdd-reading-list/04-targets-and-calculations.md#42-calculations) (`PSDD/CALC-03`), and an option's rows to [07 § 7.1](../pre-sdd-reading-list/07-options-and-economics.md#71-options) (`PSDD/CALC-21@OPT-02`);
- a condition or an exception links to [11 § 11.1](../pre-sdd-reading-list/11-gate-and-sign-off.md#111-gate-result) (`PSDD/COND-01`, `PSDD/EXC-01`);
- an unknown links to [10 § 10.1](../pre-sdd-reading-list/10-validation-risks-unknowns.md#101-validation-and-unknowns) (`PSDD/QD-03`);
- a Pre-SDD ADR links to [09 § 9.4](../pre-sdd-reading-list/09-decisions.md#94-pre-sdd-adrs) (`PSDD/ADR-DR-001`), and a decision rule to [09 § 9.2](../pre-sdd-reading-list/09-decisions.md#92-decision-tree) (`PSDD/DT-07`).

Entry IDs are the row ID, a dot, and the entry number (`REL-03.2`; `.1` is the primary entry). BRD IDs keep their BRD key (`REFUNDS/NFR-03`). An ID is never renumbered or reused.

<!-- In COMBINED mode, the links point into PRE-SDD-[ProjectName]-vX.Y.md (`../PRE-SDD-[ProjectName]-vX.Y.md#rel-03`). -->

<!-- MASTER: reading-list-pre-sdd-master.md | PREV: 11-gate-and-sign-off.md | NEXT: none -->
