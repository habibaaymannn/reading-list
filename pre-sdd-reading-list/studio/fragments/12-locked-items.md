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
