<!--
CHUNK: 05
TITLE: Target Shape
PROJECT: Reading List
VERSION: 1.1
DEPENDS_ON: 02, 03a-03h, 04
PART OF: Pre-SDD - Reading List
-->

# 5. Target Shape

## 5.1 Shape
<!-- ENGINE-FRAGMENT: 05-target-shape.md -->
| Aspect | Shape | Basis |
|---|---|---|
| Hosting | onprem | HDR-08.1 |
| Topology | Single fault zone (candidate only) (single) | Override (decisions.topology_override) |
| Data | kind relational, consistency strong, replication TBD | DAT-01.1, DAT-05.1, REL-04.1 |
| Network | TBD | INT-08.1 |
| Override, topology | single | Reason: One local workstation is the intended target; no multi-node deployment or remote failure-domain design is in scope.; decided by Habiba, 2026-12-09T09:02:51.850Z |
<!-- /ENGINE-FRAGMENT -->

The selected option is a single local workstation with one relational data store, strong consistency, and no backup or replication. The fragment's `replication TBD` means no replication target applies because local data loss can be handled by rebuilding the list. `Network TBD` means no deployed network boundary is in scope. The topology override was reviewed during G3; chunk 11 records the current gate and sign-off status.

## 5.2 Logical Data Path
Deployment, network, and disaster-recovery diagrams are omitted because deployment and backup are out of scope. This logical flow describes the app's local data path only:

```mermaid
flowchart LR
  owner([Habiba, Book Owner]) --> ui[Local web interface]
  ui --> app[Reading List application]
  app --> db[(Local relational data store)]
```

The app stores books, reading status, and optional ratings locally. No external system, network service, backup target, or recovery environment is part of this design.

## 5.3 Reading the Shape
Greenfield/on-prem classification routes to GF-OP (ARCH-01). The local single-workstation option passes the engine's hard-constraint filter. Data uses a relational shape with strong consistency (DAT-01.1, DAT-05.1); replication, remote recovery, and numeric service targets are out of scope (REL-03.1, REL-04.1, CAP-01.1, CAP-07.1). Product and version details stay with the SDD.

<!-- MASTER: reading-list-pre-sdd-master.md | PREV: 04-targets-and-calculations.md | NEXT: 07-options-and-economics.md -->
