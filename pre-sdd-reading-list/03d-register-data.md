<!--
CHUNK: 03d
TITLE: Requirement Register - Data
PROJECT: Reading List
VERSION: 1.0
DEPENDS_ON: 00, 01, 02
PART OF: Pre-SDD - Reading List
-->

# 3. Requirement Register

## 3.4 Data (DAT-01 to DAT-09)

> How to read the entries: [03a § How to Read the Register](./03a-register-business.md#how-to-read-the-register).

<!-- The engine renders this register group from the project state (`cli.mjs compute`, fragment `03d-register-data.md`). Paste the fragment unchanged between the markers below, replacing the placeholder rows; never edit it. A wrong value is fixed in the project state through `derive --apply`, then recomputed. The placeholders show the shape the fragment gives: one `### <ROW-ID>` heading per row, in ID order, its bold title, and its entries table. -->

<!-- ENGINE-FRAGMENT: 03d-register-data.md -->
### DAT-01

**Business entities, system of record, ownership and data contracts**

| Entry | Label | Value | Unit | Window | Priority | Kind | Status | Source | Owner | Due |
|---|---|---|---|---|---|---|---|---|---|---|
| DAT-01.1 | TBD | The Book Owner maintains one personal list of books. Each book has a title, optional author recorded as NA when omitted, reading status, and optional rating from 1 to 5 after finishing. | TBD | TBD | TBD | target | Confirmed (Habiba, 2026-12-08T14:54:13.534Z) | BRD: READING 03 | D+B | TBD |

| Entry | Factor | Value | Unit | Status | Source |
|---|---|---|---|---|---|
| DAT-01.1 | storeKind | relational | TBD | Confirmed (Habiba, 2026-12-08T15:14:36.465Z) | Answer: Habiba, 2026-12-08 |

### DAT-02

**Starting volume; records/day, GB/day, object size, peak writes and retention horizon**

| Entry | Label | Value | Unit | Window | Priority | Kind | Status | Source | Owner | Due |
|---|---|---|---|---|---|---|---|---|---|---|
| DAT-02.1 | TBD | N/A: No storage sizing or growth forecast is needed for a local practice app; no capacity plan is in scope. | GB/day | TBD | TBD | forecast | N/A | Answer: Habiba, 2026-12-08 | D+B | TBD |

| Entry | Factor | Value | Unit | Status | Source |
|---|---|---|---|---|---|
| DAT-02.1 | storedKB | TBD | KB/txn | Open | TBD |
| DAT-02.1 | initialGB | TBD | GB | Open | TBD |
| DAT-02.1 | retentionDays | TBD | days | Open | TBD |
| DAT-02.1 | indexFactor | 1.4 | × | Estimated | Default: policy appendix v1 |
| DAT-02.1 | copies | 2 | × | Estimated | Default: policy appendix v1 |

### DAT-03

**Sensitivity classification: PII, financial, confidential, secrets, public**

| Entry | Label | Value | Unit | Window | Priority | Kind | Status | Source | Owner | Due |
|---|---|---|---|---|---|---|---|---|---|---|
| DAT-03.1 | TBD | sensitive | TBD | TBD | TBD | hard | Confirmed (Habiba, 2026-12-08T14:55:18.590Z) | Answer: Habiba, 2026-12-08 | D+Sec | TBD |

### DAT-04

**Residency, allowed processing/storage/backup locations and cross-border restrictions**

| Entry | Label | Value | Unit | Window | Priority | Kind | Status | Source | Owner | Due |
|---|---|---|---|---|---|---|---|---|---|---|
| DAT-04.1 | TBD | no | TBD | TBD | TBD | hard | Confirmed (Habiba, 2026-12-08T14:54:13.534Z) | Answer: Habiba, 2026-12-08 | D+Legal | TBD |

| Entry | Factor | Value | Unit | Status | Source |
|---|---|---|---|---|---|
| DAT-04.1 | primaryLocation | TBD | TBD | Open | TBD |
| DAT-04.1 | recoveryLocation | TBD | TBD | Open | TBD |

### DAT-05

**Consistency, freshness, correctness, ordering and atomicity by operation**

| Entry | Label | Value | Unit | Window | Priority | Kind | Status | Source | Owner | Due |
|---|---|---|---|---|---|---|---|---|---|---|
| DAT-05.1 | TBD | strong | TBD | TBD | TBD | target | Confirmed (Habiba, 2026-12-08T15:12:10.386Z) | Answer: Habiba, 2026-12-08 | B+D | TBD |

| Entry | Factor | Value | Unit | Status | Source |
|---|---|---|---|---|---|
| DAT-05.1 | transactionNeed | TBD | TBD | Open | TBD |

### DAT-06

**Retention, records hold, archive, deletion, portability and right-to-erasure requirements**

| Entry | Label | Value | Unit | Window | Priority | Kind | Status | Source | Owner | Due |
|---|---|---|---|---|---|---|---|---|---|---|
| DAT-06.1 | TBD | Retain each book until the owner removes it or resets the local list; no automatic expiry or legal archive. | TBD | TBD | TBD | hard | Confirmed (Habiba, 2026-12-08T14:55:55.564Z) | Answer: Habiba, 2026-12-08 | D | TBD |

### DAT-07

**Multi-tenancy model, tenant isolation level, noisy-neighbor tolerance, tenants and growth**

| Entry | Label | Value | Unit | Window | Priority | Kind | Status | Source | Owner | Due |
|---|---|---|---|---|---|---|---|---|---|---|
| DAT-07.1 | TBD | single | TBD | TBD | TBD | target | Confirmed (Habiba, 2026-12-08T14:54:13.534Z) | BRD: READING 02 | B+D | TBD |

### DAT-08

**Reporting, analytics, batch exports, reconciliation frequency and data latency**

| Entry | Label | Value | Unit | Window | Priority | Kind | Status | Source | Owner | Due |
|---|---|---|---|---|---|---|---|---|---|---|
| DAT-08.1 | TBD | N/A: No reporting, analytics, batch export, or reconciliation use case is in the BRD. | TBD | TBD | TBD | target | N/A | Answer: Habiba, 2026-12-08 | B+D | TBD |

### DAT-09

**Restore granularity (tenant/table/whole system), point-in-time needs and recovery verification**

| Entry | Label | Value | Unit | Window | Priority | Kind | Status | Source | Owner | Due |
|---|---|---|---|---|---|---|---|---|---|---|
| DAT-09.1 | TBD | N/A: No backup or restore is required; Habiba accepts rebuilding the list if local data is lost. | TBD | TBD | TBD | target | N/A | Answer: Habiba, 2026-12-08 | D+Ops | TBD |
<!-- /ENGINE-FRAGMENT -->

<!-- MASTER: reading-list-pre-sdd-master.md | PREV: 03c-register-reliability.md | NEXT: 03e-register-security.md -->
