<!--
CHUNK: 09
TITLE: Decisions
PROJECT: Reading List
VERSION: 1.0
DEPENDS_ON: 03a-03h, 04, 05, 07
PART OF: Pre-SDD - Reading List
-->

# 9. Decisions

## 9.1 Requirement-to-Consequence Trace

| Requirements | Issue | Shape consequence | Decision | SDD landing | Verification |
|---|---|---|---|---|---|
| HDR-07.1, HDR-08.1 | New local app target | Greenfield/on-prem path, one workstation | ADR-PLATFORM-001 | Architecture and local run shape | Confirm local run in implementation |
| DAT-01.1, DAT-05.1 | Data model and correctness | Relational store, strong consistency | ADR-DATA-001 | Persistence and transactions | Verify CRUD and transaction behavior |
| REL-03.1 to REL-09.1 | Availability and recovery | No deployment, backup, or recovery commitment | ADR-DR-001 | Local data persistence note | Confirm no backup is provided |
| INT-01.1 to INT-09.1 | External dependencies | None | No ADR required | No integration architecture | Confirm no network integration |
| SEC-01.1 to SEC-08.1 | Dedicated security requirements | Out of scope by owner direction | No security ADR | No auth/security design | Keep local-only scope |

## 9.2 Decision Tree

| Rule | Outcome | Evidence |
|---|---|---|
| DT-01 | Applied: outcome and scope are recorded; Habiba is product owner; sponsor is N/A for this personal app. | HDR-02.1, HDR-03.1, BUS-01.1, BUS-03.1 |
| DT-02 | Not triggered: no latency-critical hosted journey. | CAP-07.1 N/A |
| DT-03 | Not triggered: no recovery commitment; owner accepts rebuilding after data loss. | REL-03.1 and REL-04.1 N/A |
| DT-04 | Not triggered: no residency restriction or hosted placement. | DAT-04.1, SEC-01.1 |
| DT-05 | Not triggered: local single-user practice scope; numeric capacity is N/A. | CAP-01.1 to CAP-12.1 N/A |
| DT-06 | Not triggered: no components span sites or clouds. | HDR-08.1, INT rows N/A |
| DT-07 | Not triggered: no fault-domain survival requirement. | REL-05.1 N/A |
| DT-08 | Not triggered: no replication or RPO target. | REL-04.1 N/A, DAT-05.1 strong |
| DT-09 | Not triggered: no provider constraint; products and versions remain with the SDD. | HDR-08.1, ECO rows N/A |
| DT-10 | Not triggered: no procurement, deployment, or delivery deadline. | BUS-05.1, ECO rows N/A |
| DT-11 | Not triggered: no migration overlay. | HDR-09.1, HDR-10.1 |
| DT-12 | Not triggered: only one option is in scope. | OPT-01 |
| DT-13 | Applied: OPT-01 is the single feasible shape under the local-only, no-deployment direction. | OPT-01, BUS-03.1 |
| DT-14 | Not triggered: no mandatory security or DR test is in scope. | SEC rows and REL recovery rows N/A |
| DT-15 | Pending G3-11: Habiba accepts the local data-loss risk; checklist attestation remains pending. | R-01, G3-11 |

## 9.3 Rule Trace
<!-- ENGINE-FRAGMENT: 09-rule-trace.md -->
| Rule | Title | Trigger | Assessment | Verification | Rows |
|---|---|---|---|---|---|
| ARCH-01 | Classification & hosting | change=greenfield; target=onprem | Route to GF-OP; migration is a separate overlay. | Confirm target-hosting responsibility and hard platform restrictions. | HDR-07, HDR-08 |
| DB-10 | Per-workload data architecture | type=relational; consistency=strong | Recommend logical data-store pattern; compare provider products and failover semantics. | Validate operations, constraints and benchmarks per workload. | DAT-01, DAT-05 |
| SEC-11 | Data sensitivity/residency | classification=sensitive; geographic restrictions=no | Cloud regions, DR copies, data transfers, encryption and access must satisfy applicable controls. | Obtain compliance authority, permitted locations, data lineage and control evidence. | DAT-03, DAT-04 |
| ADR-16 | Architect override active | topology=single; DR=auto | Chosen options override automated candidates for exploration only. Changed diagrams and exports inherit the proposal status. | Document justification, compare alternate risks, record owner and approval. | REL-03, HDR-08 |
<!-- /ENGINE-FRAGMENT -->

## 9.4 Pre-SDD ADRs

### ADR-DR-001: Resilience and recovery
- **Status:** Proposed until G3 sign-off.
- **Owner:** Habiba.
- **Requirements:** REL-01 to REL-09, DAT-06.
- **Context:** Local practice app, no deployment or backup; Habiba accepts rebuilding the list after local data loss.
- **Options:** Local-only with no recovery; add a local or remote backup. The second option is outside current scope.
- **Decision:** No availability, RTO, RPO, failover, or restore commitment.
- **Rationale:** Matches the owner's local-only scope and accepted data-loss behavior.
- **Residual risk:** The list may be permanently lost if local data is lost; see R-01.
- **Review trigger:** Deployment, sharing, or a request for backup/recovery.

### ADR-DATA-001: Data consistency
- **Status:** Proposed until G3 sign-off.
- **Owner:** Habiba.
- **Requirements:** DAT-01.1, DAT-03.1, DAT-05.1, DAT-06.1, REL-10.1.
- **Options:** Strong consistency in one local relational store; distributed or eventual consistency. Only the first fits the current single-user local scope.
- **Decision:** Use strong consistency; no replication.
- **Rationale:** Successful changes should be immediately accurate in a simple personal list.
- **Review trigger:** Multi-user or distributed deployment enters scope.

### ADR-PLATFORM-001: Local target
- **Status:** Proposed until G3 sign-off.
- **Owner:** Habiba.
- **Requirements:** HDR-07.1, HDR-08.1, BUS-03.1.
- **Options:** One local workstation; hosted deployment. Hosted deployment is outside the owner's scope.
- **Decision:** Greenfield app for local use on one workstation; no deployment or remote topology.
- **Left to the SDD:** Application architecture style, products, versions, and local setup details.
- **Review trigger:** Any deployment or multi-user scope change.

Migration ADR: Not applicable; no migration overlay.

## 9.5 SDD Decisions
The SDD owns application architecture style and products. Authentication, dedicated security, integrations, hosting, and operations designs are out of scope. The SDD should cite this Pre-SDD only after G3 is signed.

<!-- MASTER: reading-list-pre-sdd-master.md | PREV: 07-options-and-economics.md | NEXT: 10-validation-risks-unknowns.md -->
