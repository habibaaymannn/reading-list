<!--
CHUNK: 03f
TITLE: Requirement Register - Integration
PROJECT: Reading List
VERSION: 1.0
DEPENDS_ON: 00, 01, 02
PART OF: Pre-SDD - Reading List
-->

# 3. Requirement Register

## 3.6 Integration (INT-01 to INT-09)

> How to read the entries: [03a § How to Read the Register](./03a-register-business.md#how-to-read-the-register).

<!-- The engine renders this register group from the project state (`cli.mjs compute`, fragment `03f-register-integration.md`). Paste the fragment unchanged between the markers below, replacing the placeholder rows; never edit it. A wrong value is fixed in the project state through `derive --apply`, then recomputed. The placeholders show the shape the fragment gives: one `### <ROW-ID>` heading per row, in ID order, its bold title, and its entries table. -->

<!-- ENGINE-FRAGMENT: 03f-register-integration.md -->
### INT-01

**Catalogue of upstream/downstream systems, owner, interface, business criticality**

| Entry | Label | Value | Unit | Window | Priority | Kind | Status | Source | Owner | Due |
|---|---|---|---|---|---|---|---|---|---|---|
| INT-01.1 | TBD | N/A: No external integrations are in scope; the BRD lists none. | TBD | TBD | TBD | target | N/A | Answer: Habiba, 2026-12-08 | B+E | TBD |

### INT-02

**Synchronous API vs event/file/batch, update frequency, order and delivery expectations**

| Entry | Label | Value | Unit | Window | Priority | Kind | Status | Source | Owner | Due |
|---|---|---|---|---|---|---|---|---|---|---|
| INT-02.1 | TBD | N/A: No external integrations are in scope; the BRD lists none. | TBD | TBD | TBD | target | N/A | Answer: Habiba, 2026-12-08 | B+E | TBD |

### INT-03

**External API quotas, latencies, SLAs, maintenance and rate limits**

| Entry | Label | Value | Unit | Window | Priority | Kind | Status | Source | Owner | Due |
|---|---|---|---|---|---|---|---|---|---|---|
| INT-03.1 | TBD | N/A: No external integrations are in scope; the BRD lists none. | TBD | TBD | TBD | target | N/A | Answer: Habiba, 2026-12-08 | B+E | TBD |

### INT-04

**Failure behavior: reject, retry, queue, compensate, or manual handling**

| Entry | Label | Value | Unit | Window | Priority | Kind | Status | Source | Owner | Due |
|---|---|---|---|---|---|---|---|---|---|---|
| INT-04.1 | TBD | N/A: No external integrations are in scope; the BRD lists none. | TBD | TBD | TBD | target | N/A | Answer: Habiba, 2026-12-08 | B+E | TBD |

### INT-05

**Consistency and ordering guarantees, duplicate tolerance, maximum delay**

| Entry | Label | Value | Unit | Window | Priority | Kind | Status | Source | Owner | Due |
|---|---|---|---|---|---|---|---|---|---|---|
| INT-05.1 | TBD | N/A: No external integrations are in scope; the BRD lists none. | TBD | TBD | TBD | target | N/A | Answer: Habiba, 2026-12-08 | B+E | TBD |

### INT-06

**Existing public IP, allowlists, firewall change process, proxies, DNS and certificate dependencies**

| Entry | Label | Value | Unit | Window | Priority | Kind | Status | Source | Owner | Due |
|---|---|---|---|---|---|---|---|---|---|---|
| INT-06.1 | TBD | N/A: No external integrations are in scope; the BRD lists none. | TBD | TBD | TBD | target | N/A | Answer: Habiba, 2026-12-08 | E+Sec | TBD |

### INT-07

**Client geography, edge locations, remote branches, IoT and intermittent/offline operation**

| Entry | Label | Value | Unit | Window | Priority | Kind | Status | Source | Owner | Due |
|---|---|---|---|---|---|---|---|---|---|---|
| INT-07.1 | TBD | N/A: No external integrations are in scope; the BRD lists none. | TBD | TBD | TBD | target | N/A | Answer: Habiba, 2026-12-08 | B+E | TBD |

### INT-08

**Address ranges, DNS zones, IP overlap, IPv4/IPv6, routing and private connectivity constraints**

| Entry | Label | Value | Unit | Window | Priority | Kind | Status | Source | Owner | Due |
|---|---|---|---|---|---|---|---|---|---|---|
| INT-08.1 | TBD | N/A: No external integrations are in scope; the BRD lists none. | TBD | TBD | TBD | target | N/A | Answer: Habiba, 2026-12-08 | E | TBD |

| Entry | Factor | Value | Unit | Status | Source |
|---|---|---|---|---|---|
| INT-08.1 | cidrPrefix | TBD | prefix | Open | TBD |

### INT-09

**External SLA dependencies; legal or operational inability to move a peer system**

| Entry | Label | Value | Unit | Window | Priority | Kind | Status | Source | Owner | Due |
|---|---|---|---|---|---|---|---|---|---|---|
| INT-09.1 | TBD | N/A: No external integrations are in scope; the BRD lists none. | TBD | TBD | TBD | target | N/A | Answer: Habiba, 2026-12-08 | B+E | TBD |
<!-- /ENGINE-FRAGMENT -->

<!-- MASTER: reading-list-pre-sdd-master.md | PREV: 03e-register-security.md | NEXT: 03g-register-operations.md -->
