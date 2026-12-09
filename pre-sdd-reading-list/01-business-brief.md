<!--
CHUNK: 01
TITLE: Business Brief
PROJECT: Reading List
VERSION: 1.0
DEPENDS_ON: 00
PART OF: Pre-SDD - Reading List
-->

# 1. Business Brief

## 1.1 Project Header

<!-- ENGINE-FRAGMENT: 01-header.md -->
### HDR-01

**Solution name**

| Entry | Label | Value | Unit | Window | Priority | Kind | Status | Source | Owner | Due |
|---|---|---|---|---|---|---|---|---|---|---|
| HDR-01.1 | TBD | Reading List | TBD | TBD | TBD | target | Confirmed (Habiba, 2026-12-08T14:43:48.776Z) | Answer: Habiba, 2026-12-08 | TBD | TBD |

### HDR-02

**Business sponsor**

| Entry | Label | Value | Unit | Window | Priority | Kind | Status | Source | Owner | Due |
|---|---|---|---|---|---|---|---|---|---|---|
| HDR-02.1 | TBD | N/A: Not applicable: this is a personal practice app with no business sponsor. | TBD | TBD | TBD | target | N/A | Answer: Habiba, 2026-12-08 | TBD | TBD |

### HDR-03

**Product owner**

| Entry | Label | Value | Unit | Window | Priority | Kind | Status | Source | Owner | Due |
|---|---|---|---|---|---|---|---|---|---|---|
| HDR-03.1 | TBD | Habiba | TBD | TBD | TBD | target | Confirmed (Habiba, 2026-12-08T14:44:47.016Z) | Answer: Habiba, 2026-12-08 | TBD | TBD |

### HDR-04

**Lead architect**

| Entry | Label | Value | Unit | Window | Priority | Kind | Status | Source | Owner | Due |
|---|---|---|---|---|---|---|---|---|---|---|
| HDR-04.1 | TBD | Habiba | TBD | TBD | TBD | target | Confirmed (Habiba, 2026-12-08T14:43:00.624Z) | Answer: Habiba, 2026-12-08 | TBD | TBD |

### HDR-05

**Architecture review authority**

| Entry | Label | Value | Unit | Window | Priority | Kind | Status | Source | Owner | Due |
|---|---|---|---|---|---|---|---|---|---|---|
| HDR-05.1 | TBD | Habiba | TBD | TBD | TBD | target | Confirmed (Habiba, 2026-12-08T14:45:35.425Z) | Answer: Habiba, 2026-12-08 | TBD | TBD |

### HDR-06

**Business budget owner**

| Entry | Label | Value | Unit | Window | Priority | Kind | Status | Source | Owner | Due |
|---|---|---|---|---|---|---|---|---|---|---|
| HDR-06.1 | TBD | Habiba | TBD | TBD | TBD | target | Confirmed (Habiba, 2026-12-08T14:45:35.425Z) | Answer: Habiba, 2026-12-08 | TBD | TBD |

### HDR-07

**Change type**

| Entry | Label | Value | Unit | Window | Priority | Kind | Status | Source | Owner | Due |
|---|---|---|---|---|---|---|---|---|---|---|
| HDR-07.1 | TBD | greenfield | TBD | TBD | TBD | target | Confirmed (Habiba, 2026-12-08T14:46:25.342Z) | Answer: Habiba, 2026-12-08 | TBD | TBD |

### HDR-08

**Intended target**

| Entry | Label | Value | Unit | Window | Priority | Kind | Status | Source | Owner | Due |
|---|---|---|---|---|---|---|---|---|---|---|
| HDR-08.1 | TBD | onprem | TBD | TBD | TBD | target | Confirmed (Habiba, 2026-12-08T14:47:08.308Z) | Answer: Habiba, 2026-12-08 | TBD | TBD |

### HDR-09

**Source platforms**

| Entry | Label | Value | Unit | Window | Priority | Kind | Status | Source | Owner | Due |
|---|---|---|---|---|---|---|---|---|---|---|
| HDR-09.1 | TBD | N/A: Greenfield local app; no existing source platform. | TBD | TBD | TBD | target | N/A | Answer: Habiba, 2026-12-08 | TBD | TBD |

### HDR-10

**Migration direction**

| Entry | Label | Value | Unit | Window | Priority | Kind | Status | Source | Owner | Due |
|---|---|---|---|---|---|---|---|---|---|---|
| HDR-10.1 | TBD | none | TBD | TBD | TBD | target | Confirmed (Habiba, 2026-12-08T14:47:08.308Z) | Answer: Habiba, 2026-12-08 | TBD | TBD |
<!-- /ENGINE-FRAGMENT -->

## 1.2 Outcome and Why
Reading List is a personal app and a practice project for the BRD-to-implementation builder flow. Habiba wants it to be easy to read and use; no numeric KPI is needed for this local practice project. See BUS-01.1 and [READING/01](../brd-reading-list/01-executive-summary-and-context.md).

## 1.3 Scope
The app covers adding a book, viewing the personal list, changing reading status, and optionally rating finished books. Accounts, sharing, external integrations, deployment, authentication, dedicated security, runtime configuration, and observability are out of scope. Sources: [READING 04](../brd-reading-list/04-scope-and-personas.md), [READING 08](../brd-reading-list/08-integrations.md), and Habiba's recorded answers in the decision log.

## 1.4 Critical Journeys

| Journey | Entry | Failure impact | Priority | Targets |
|---|---|---|---|---|
| Add a Book | BUS-02.1 | Temporary inconvenience only | Equal | No numeric capacity target; CAP-07.1 is N/A |
| View the List | BUS-02.1 | Temporary inconvenience only | Equal | No numeric capacity target; CAP-07.1 is N/A |
| Change Status | BUS-02.1 | Temporary inconvenience only | Equal | No numeric capacity target; CAP-07.1 is N/A |
| Rate a Finished Book | BUS-02.1 | Temporary inconvenience only | Equal | No numeric capacity target; CAP-07.1 is N/A |

## 1.5 Business Constraints and Obligations
- **Prohibitions:** No accounts or sharing, per [READING 04](../brd-reading-list/04-scope-and-personas.md) and BUS-07.1.
- **Commercial obligations:** N/A for this personal app with no customers or partners, per BUS-08.1.
- **Dates and windows:** No launch date or hard deadline, per BUS-05.1.

<!-- MASTER: reading-list-pre-sdd-master.md | PREV: 00-cover-and-changelog.md | NEXT: 02-classification-and-path.md -->