<!--
CHUNK: 03a
TITLE: Requirement Register - Business
PROJECT: Reading List
VERSION: 1.0
DEPENDS_ON: 00, 01, 02
PART OF: Pre-SDD - Reading List
-->

# 3. Requirement Register

## How to Read the Register

<!-- Written once, here in 03a; the other register chunks link this section. Rules: register-and-entries.md. -->

Each register row is a `### <ROW-ID>` heading, its title in bold (the Standard's wording), and its entries table. A row the Standard answers per journey, transaction type, failure scope, dataset, workload, or external system holds several entries; `.1` is the primary entry, which every row has. Downstream documents cite a row or an entry as `PSDD/<ID>` (`PSDD/REL-03.2`), linked to the row heading (`#rel-03`).

| Field | Meaning |
|---|---|
| **Entry** | The row ID, a dot, and the entry number (`REL-03.2`). |
| **Label** | The journey, transaction type, failure scope, dataset, workload, or external system the entry answers; blank for a row with one entry. |
| **Value, Unit, Window** | The value with its unit and observation window. A value the sources do not give reads `TBD`, never zero. |
| **Priority** | Must, Should, or Could. |
| **Kind** | `hard` (a guardrail), `target` (negotiable), `forecast`, or `assumption`. An `Open` hard entry blocks the gate unless a named person grants a time-bound exception (chunk 11). |
| **Status** | `Open`, `Estimated`, `Confirmed` (with who and when), or `N/A` (with a reason). |
| **Source** | `BRD: KEY/ID`, `Derived: CALC-NN from <items>`, `Answer: <who>, <UTC date>`, `Default: <appendix or rule>`, a policy label, or `Import: Studio v2.2`. |
| **Owner, Due** | The owner code (B, E, D, Sec, Ops, Fin, Legal) and, for an `Open` entry, the owner's name and the due date. |

The sizing factors that refine a row (for example the calls per transaction under CAP-02) are listed under that row with their own status and source. The header rows `HDR-01` to `HDR-10` are in chunk 01, and the migration overlay rows `OVL-01` to `OVL-12` in chunk 08.


## 3.1 Business (BUS-01 to BUS-08)

<!-- The engine renders this register group from the project state (`cli.mjs compute`, fragment `03a-register-business.md`). Paste the fragment unchanged between the markers below, replacing the placeholder rows; never edit it. A wrong value is fixed in the project state through `derive --apply`, then recomputed. The placeholders show the shape the fragment gives: one `### <ROW-ID>` heading per row, in ID order, its bold title, and its entries table. -->

<!-- ENGINE-FRAGMENT: 03a-register-business.md -->
### BUS-01

**Problem, business outcome and KPI with baseline, target, deadline**

| Entry | Label | Value | Unit | Window | Priority | Kind | Status | Source | Owner | Due |
|---|---|---|---|---|---|---|---|---|---|---|
| BUS-01.1 | TBD | Build a simple personal Reading List app to practice the builder skills across BRD, Pre-SDD, SDD, LLD, and implementation unifiers. The app should be easy to read and use; no numeric success KPI is needed for this local practice project. | TBD | TBD | TBD | target | Confirmed (Habiba, 2026-12-08T15:23:59.012Z) | Answer: Habiba, 2026-12-08 | B | TBD |

### BUS-02

**Critical user journeys, failure impact and journey priorities**

| Entry | Label | Value | Unit | Window | Priority | Kind | Status | Source | Owner | Due |
|---|---|---|---|---|---|---|---|---|---|---|
| BUS-02.1 | TBD | All four core journeys (Add a Book, View List, Change Status, Rate Finished Book) have equal priority. App unavailability causes temporary inconvenience only; no safety or financial impact. | TBD | TBD | TBD | target | Confirmed (Habiba, 2026-12-08T14:48:50.080Z) | Answer: Habiba, 2026-12-08 | B | TBD |

### BUS-03

**In/out of scope; dependencies; MVP versus later phases**

| Entry | Label | Value | Unit | Window | Priority | Kind | Status | Source | Owner | Due |
|---|---|---|---|---|---|---|---|---|---|---|
| BUS-03.1 | TBD | In scope: add books, view the personal list, change reading status, and optionally rate finished books. Out of scope: accounts and sharing. | TBD | TBD | TBD | target | Confirmed (Habiba, 2026-12-08T14:53:09.786Z) | BRD: READING 04 | B | TBD |

### BUS-04

**Revenue/loss or safety impact per outage and per degraded minute**

| Entry | Label | Value | Unit | Window | Priority | Kind | Status | Source | Owner | Due |
|---|---|---|---|---|---|---|---|---|---|---|
| BUS-04.1 | TBD | No financial or safety impact. If the local app is unavailable, the owner experiences temporary inconvenience only. | TBD | TBD | TBD | target | Confirmed (Habiba, 2026-12-08T14:50:25.028Z) | Answer: Habiba, 2026-12-08 | B | TBD |

### BUS-05

**Launch date, hard deadlines, blackout/change windows**

| Entry | Label | Value | Unit | Window | Priority | Kind | Status | Source | Owner | Due |
|---|---|---|---|---|---|---|---|---|---|---|
| BUS-05.1 | TBD | No launch date or hard deadline. This is a local practice app with no deployment. | TBD | TBD | TBD | target | Confirmed (Habiba, 2026-12-08T14:51:41.121Z) | Answer: Habiba, 2026-12-08 | B | TBD |

### BUS-06

**Countries, users, contracts and accessibility/localization commitments**

| Entry | Label | Value | Unit | Window | Priority | Kind | Status | Source | Owner | Due |
|---|---|---|---|---|---|---|---|---|---|---|
| BUS-06.1 | TBD | One owner. English book details and status labels. Geography and accessibility or localization commitments are not specified. | TBD | TBD | TBD | target | Confirmed (Habiba, 2026-12-08T14:53:09.786Z) | BRD: READING 02 | B | TBD |

### BUS-07

**Explicit prohibitions / non-goals (e.g., forbidden data movement)**

| Entry | Label | Value | Unit | Window | Priority | Kind | Status | Source | Owner | Due |
|---|---|---|---|---|---|---|---|---|---|---|
| BUS-07.1 | TBD | No user accounts and no sharing with other people. | TBD | TBD | TBD | hard | Confirmed (Habiba, 2026-12-08T14:53:09.786Z) | BRD: READING 04 | B | TBD |

### BUS-08

**Commercial/legal obligations to customers and penalty conditions**

| Entry | Label | Value | Unit | Window | Priority | Kind | Status | Source | Owner | Due |
|---|---|---|---|---|---|---|---|---|---|---|
| BUS-08.1 | TBD | N/A: No customer, partner, or commercial obligations apply to this personal local practice app. | TBD | TBD | TBD | hard | N/A | Answer: Habiba, 2026-12-08 | B | TBD |
<!-- /ENGINE-FRAGMENT -->

<!-- MASTER: reading-list-pre-sdd-master.md | PREV: 02-classification-and-path.md | NEXT: 03b-register-capacity.md -->
