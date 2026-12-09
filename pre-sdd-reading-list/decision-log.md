<!-- TYPE: Decision Log | PROJECT: Reading List | VERSION: 1.0 -->
# Decision Log - Reading List

## Run and source
- Full Pre-SDD, prompt path, author and confirmer Habiba.
- Source: READING BRD v1.0, Draft. The SDD v1.0 exists but did not load the Pre-SDD because G3 was not signed.

## Confirmed by Habiba
- No business sponsor is assigned; HDR-02 is N/A for this personal practice app.
- Habiba is product owner, lead architect, architecture review authority, and business budget owner.
- Greenfield app, local workstation target, no source platform, and no migration.
- All four BRD journeys have equal priority; downtime is temporary inconvenience only, with no financial or safety impact.
- No launch date or hard deadline.
- Reading-list data is sensitive/personal; residency restrictions are no; retain books until the owner removes them or resets the local list.
- If local data is lost, rebuilding is acceptable; no backup or recovery commitment is required.
- Strong consistency is the normal choice for this single-user local app.
- No authentication, dedicated security design, runtime configuration, observability, integrations, deployment, or hosted operations are in scope.
- Java/Spring Boot, Angular standalone, and PostgreSQL remain the SDD practice stack.

## Stage decisions
- G2 review: Habiba approved continuing with OPT-01, one local workstation and one relational store, no remote recovery.
- Stage 4 selected OPT-01 and a single local fault zone. Habiba approved the topology override as architecture review authority at G3 on 2026-12-09.
- Option costs and TCO horizon remain TBD; no local hardware or development cost was supplied. The comparison is unweighted.
- All register items are Confirmed or N/A. There are no registered unknowns or validation blockers.

## Review decisions

### OI-01 - Engine fragment byte mismatch

**Decision record, 2026-12-09:** Habiba accepted the recommended correction. E2E Architect replaced the 17 embedded engine-fragment regions with the matching generated fragment bytes, preserving terminal newlines and marker boundaries. Verification found 17 regions and zero mismatches. Rule home: [Pre-SDD chunk 13, OI-01](./13-open-items-and-clarifications.md#oi-01-engine-fragment-byte-mismatch).

### OI-02 - Chunk 07 footer points to omitted chunk

**Decision record, 2026-12-09:** Habiba accepted the recommended correction. E2E Architect changed chunk 07's predecessor pointer from the omitted chunk 06 to chunk 05. Rule home: [Pre-SDD chunk 13, OI-02](./13-open-items-and-clarifications.md#oi-02-chunk-07-footer-points-to-omitted-chunk).

### OI-03 - SDD-owned choices named in Pre-SDD

**Decision record, 2026-12-09:** Habiba accepted the recommended correction. E2E Architect removed the architecture style and practice stack reference from chunk 09 §9.5; the SDD retains ownership of those choices. Rule home: [Pre-SDD chunk 13, OI-03](./13-open-items-and-clarifications.md#oi-03-sdd-owned-choices-named-in-pre-sdd).

### OI-04 - Decision attribution repeated in content chunks

**Decision record, 2026-12-09:** Habiba accepted the recommended correction. The topology reason is neutralized through the person-only engine `decide` operation; chunk 05's explanatory prose and chunk 07's selected-shape prose no longer repeat the chooser. The generated engine fragment retains its decision provenance metadata. Rule home: [Pre-SDD chunk 13, OI-04](./13-open-items-and-clarifications.md#oi-04-decision-attribution-repeated-in-content-chunks).

### OI-05 - Broken master navigation links

**Decision record, 2026-12-09:** Habiba accepted the recommended correction. E2E Architect corrected the master index's relative BRD links and replaced the SDD slug placeholder with the existing Reading List SDD path. All linked source targets were verified. Rule home: [Pre-SDD chunk 13, OI-05](./13-open-items-and-clarifications.md#oi-05-broken-master-navigation-links).

### OI-06 - Changed chunk headers retain the old version

**Decision record, 2026-12-09:** Habiba accepted the recommended correction. E2E Architect updated the version labels in chunks 05, 10, and 12 to 1.1 to match the Changes Log. Rule home: [Pre-SDD chunk 13, OI-06](./13-open-items-and-clarifications.md#oi-06-changed-chunk-headers-retain-the-old-version).

### OI-07 - Prior G3 acceptance wording is ambiguous during re-review

**Decision record, 2026-12-09:** Habiba accepted the recommended correction. To keep the wording current after signature refresh, chunks 05 and 10 point readers to chunk 11 for the current gate and sign-off status while retaining the recorded G3-11 acceptance and its revisit triggers. Rule home: [Pre-SDD chunk 13, OI-07](./13-open-items-and-clarifications.md#oi-07-prior-g3-acceptance-wording-is-ambiguous-during-re-review).

## G3 sign-off record

Habiba ticked the G3 checklist on 2026-12-09, including formal acceptance of R-01 (permanent local data loss) and R-02 (privacy exposure). The initial v1.0 G3 approval was reopened for a v1.1 documentation correction; the delta review found OI-06 and OI-07, both were accepted and applied, and the applicable roles signed again after the review.

| Role | Signer | Decision |
|---|---|---|
| Business sponsor | Habiba | Not applicable: no sponsor for the personal practice app |
| Product owner / business process owner | Habiba | Approved |
| Lead / principal architect | Habiba | Approved |
| Infrastructure / platform owner | Habiba | Not applicable: no deployment or managed platform |
| Network owner | Habiba | Not applicable: no deployed network or integrations |
| Security and privacy/compliance | Habiba | Not applicable: no organizational function; privacy exposure accepted by owner |
| Data owner | Habiba | Approved |
| SRE / operations | Habiba | Not applicable: no deployment or hosted operations |
| Finance / procurement | Habiba | Not applicable: no procurement or external spend |
| Architecture review authority | Habiba | Approved |

**Refreshed sign-off, 2026-12-09:** G3 Approved; no conditions or exceptions; SDD authorized to load Pre-SDD v1.1.
