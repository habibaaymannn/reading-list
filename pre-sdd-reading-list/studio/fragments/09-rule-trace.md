| Rule | Title | Trigger | Assessment | Verification | Rows |
|---|---|---|---|---|---|
| ARCH-01 | Classification & hosting | change=greenfield; target=onprem | Route to GF-OP; migration is a separate overlay. | Confirm target-hosting responsibility and hard platform restrictions. | HDR-07, HDR-08 |
| DB-10 | Per-workload data architecture | type=relational; consistency=strong | Recommend logical data-store pattern; compare provider products and failover semantics. | Validate operations, constraints and benchmarks per workload. | DAT-01, DAT-05 |
| SEC-11 | Data sensitivity/residency | classification=sensitive; geographic restrictions=no | Cloud regions, DR copies, data transfers, encryption and access must satisfy applicable controls. | Obtain compliance authority, permitted locations, data lineage and control evidence. | DAT-03, DAT-04 |
| ADR-16 | Architect override active | topology=single; DR=auto | Chosen options override automated candidates for exploration only. Changed diagrams and exports inherit the proposal status. | Document justification, compare alternate risks, record owner and approval. | REL-03, HDR-08 |
