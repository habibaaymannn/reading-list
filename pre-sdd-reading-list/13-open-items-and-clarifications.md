<!--
CHUNK: 13
TITLE: Open Items & Clarifications
PROJECT: Reading List
VERSION: 1.1
DEPENDS_ON: all preceding Pre-SDD chunks (00 through 12)
PART OF: Pre-SDD - Reading List
PURPOSE: Output of the cleared-context reviewer pass, capturing findings before G3.
GENERATED_BY: pre-sdd-unifier reviewer (cleared-context baseline review)
-->

# 13. Open Items & Clarifications

> This backlog records findings from the independent baseline review. Each item awaits Habiba's decision.

## Open Items

### OI-01: Engine fragment byte mismatch

- **Where:** Global, engine-fragment regions in chunks 01, 02, 03a-03h, 04, 05, 07, 09, 10, 11, and 12
- **Type:** Fragment mismatch
- **Concern:** Each extracted region differs from its corresponding studio/fragments file at the terminal newline; chunk 02 also places payload and closing marker on one line. This fails the byte-for-byte fragment requirement even though displayed values align.
- **Options:**
  - **A.** Replace affected regions from their fragment files with terminal LF preserved; exact generated content is restored.
  - **B.** Keep current text; byte-level engine fidelity remains unverified.
- **Recommended Answer:** Option A. E2E Architect replaces each affected region with the exact bytes from its matching fragment file, including the terminal LF and marker boundary, without changing state or values.
- **Why:** The reviewer compared 17 regions directly with the engine outputs.
- **Status:** Accepted - applied
- **Resolution:** [Chunks 01, 02, 03a-03h, 04, 05, 07, 09, 10, 11, and 12](./01-business-brief.md) now embed the matching generated fragments byte for byte, including terminal newlines and marker boundaries.

### OI-02: Chunk 07 footer points to omitted chunk

- **Where:** 07 footer
- **Type:** ID error
- **Concern:** Greenfield scope omits chunk 06, but chunk 07 names it as its predecessor, breaking the chunk chain.
- **Options:**
  - **A.** Point the footer to chunk 05; preserves the correct greenfield chain.
  - **B.** Add an empty chunk 06; violates the mode and path rules.
- **Recommended Answer:** Option A. E2E Architect sets the footer to `<!-- MASTER: reading-list-pre-sdd-master.md | PREV: 05-target-shape.md | NEXT: 09-decisions.md -->`.
- **Why:** The master omits chunk 06, and the footer should identify chunk 05 as the predecessor when 06 is omitted.
- **Status:** Accepted - applied
- **Resolution:** [07-options-and-economics.md](./07-options-and-economics.md) now points to 05-target-shape.md as its predecessor, and the master no longer indexes the omitted chunk 06.

### OI-03: SDD-owned choices named in Pre-SDD

- **Where:** 09 §9.5
- **Type:** Product named
- **Concern:** The section names an architecture style and specific stack although the Pre-SDD settles shape and leaves architecture style/products to the SDD.
- **Options:**
  - **A.** Remove those details; keeps the handoff boundary clear.
  - **B.** Keep them; records SDD decisions in this document.
- **Recommended Answer:** Option A. E2E Architect replaces §9.5 with: `The SDD owns application architecture style and products. Authentication, dedicated security, integrations, hosting, and operations designs are out of scope. The SDD should cite this Pre-SDD only after G3 is signed.`
- **Why:** Current §9.5 and chunk 12.4 both place these decisions in the SDD.
- **Status:** Accepted - applied
- **Resolution:** [09-decisions.md §9.5](./09-decisions.md#95-sdd-decisions) now leaves application style and products to the SDD.

### OI-04: Decision attribution repeated in content chunks

- **Where:** 05 §5.1 and 07 §7.2
- **Type:** Duplication
- **Concern:** Chunk 05's topology override text and chunk 07's selected-option text narrate who chose the option; decision history belongs in decision-log.md.
- **Options:**
  - **A.** Remove attribution from content while retaining the decision log; keeps the chunks focused on settled outcomes.
  - **B.** Retain the repeated history; makes the content chunks narrate the decision process.
- **Recommended Answer:** Option A. Habiba runs the person-only `decide` op on `decisions` to replace topology `overrideReason` with the existing neutral rationale, retaining topology `single`; E2E Architect recomputes and rewrites 05, and changes the 07 §7.2 line to `- **Selected shape:** OPT-01, one local workstation and a relational store.`
- **Why:** The decision log already records the chooser and review; the content chunks should state outcomes only.
- **Status:** Accepted - applied
- **Resolution:** [05-target-shape.md](./05-target-shape.md) states the neutral topology rationale; [07-options-and-economics.md](./07-options-and-economics.md#72-reading-the-comparison) states OPT-01 without chooser attribution. The generated topology fragment retains engine decision provenance.

### OI-05: Broken master navigation links

- **Where:** Master cross-document navigation
- **Type:** ID error
- **Concern:** Several relative BRD links resolve to nonexistent paths and the SDD link contains a placeholder slug, preventing navigation and lineage verification.
- **Options:**
  - **A.** Correct links to existing sibling paths; restores navigation.
  - **B.** Remove unavailable rows; loses cross-document navigation.
- **Recommended Answer:** Option A. E2E Architect corrects the master links: BRD 04/08/10 targets from `../reading-list/brd-reading-list/...` to `../brd-reading-list/...`; the appendix target from `../brd-brd-reading-list/12-appendix-and-wishlist.md` to `../brd-reading-list/12-appendix-and-wishlist.md`; and the SDD target from `../sdd-[sdd-slug]/00-cover-and-changelog.md` to `../sdd-reading-list/00-cover-and-changelog.md`. Verify all master relative targets after editing.
- **Why:** The corrected target paths exist in the workspace; the current paths do not.
- **Status:** Accepted - applied
- **Resolution:** [Master index](./reading-list-pre-sdd-master.md#cross-document-navigation-brd---pre-sdd---sdd) now points to the existing BRD and SDD files.

### OI-06: Changed chunk headers retain the old version

- **Where:** Chunks 05, 10, and 12 front matter
- **Type:** Ambiguity
- **Concern:** The v1.1 Changes Log lists chunks 05, 10, and 12 as changed, but their headers still say version 1.0. Readers cannot tell which version of those chunks carries the updated content.
- **Options:**
  - **A.** Set the three headers to 1.1; matches the change record and current document version.
  - **B.** Leave 1.0; preserves the old labels but conflicts with the change record.
- **Recommended Answer:** Option A. E2E Architect changes `VERSION: 1.0` to `VERSION: 1.1` in chunks 05, 10, and 12; no project-state operation is needed.
- **Why:** The v1.1 Changes Log lists these chunks, and the current project state and master are version 1.1.
- **Status:** Accepted - applied
- **Resolution:** Chunks 05, 10, and 12 now identify their changed content as version 1.1.

### OI-07: Prior G3 acceptance wording is ambiguous during re-review

- **Where:** 05 §5.1 and 10 §10.2 R-01/R-02
- **Type:** Risk
- **Concern:** Chunk 05 and the risk rows say the override and risks are accepted without clarifying that G3 was reopened and the prior signatures no longer count. This could mislead the SDD reader while the current gate is Review.
- **Options:**
  - **A.** State that the prior approval occurred and refreshed G3 sign-off is pending; accurately reflects the current gate.
  - **B.** Keep the concise accepted wording; risks appearing to be currently approved.
- **Recommended Answer:** Option A. E2E Architect changes the chunk 05 sentence to `The topology override was reviewed during G3; chunk 11 records the current gate and sign-off status.` In each risk mitigation cell, state that Habiba's G3-11 acceptance is recorded and direct readers to chunk 11 for the current gate and sign-off status, keeping each existing revisit trigger. This wording remains accurate after refreshed signatures.
- **Why:** The engine records G3 as Review after reopening and requires every role to sign again; the previous approval no longer authorizes the SDD.
- **Status:** Accepted - applied
- **Resolution:** [05-target-shape.md](./05-target-shape.md) and [10-validation-risks-unknowns.md](./10-validation-risks-unknowns.md) refer readers to chunk 11 for the current gate and sign-off status, so the wording remains accurate after refreshed signatures.

## Resolution Log

| ID | Resolution Date | Resolved In | Outcome |
|----|----------------|-------------|---------|
| OI-01 | 2026-12-09 | Engine fragment regions in chunks 01, 02, 03a-03h, 04, 05, 07, 09, 10, 11, and 12 | Accepted recommendation; exact fragment bytes applied and verified. |
| OI-02 | 2026-12-09 | 07 footer | Accepted recommendation; predecessor points to 05-target-shape.md. |
| OI-03 | 2026-12-09 | 09 §9.5 | Accepted recommendation; application style and products are assigned to the SDD. |
| OI-04 | 2026-12-09 | 05 §5.1 and 7 §7.2 | Accepted recommendation; prose no longer repeats who selected the shape. |
| OI-05 | 2026-12-09 | Master cross-document navigation | Accepted recommendation; all listed BRD and SDD paths corrected and verified. |
| OI-06 | 2026-12-09 | Chunks 05, 10, and 12 headers | Accepted recommendation; chunk versions match the v1.1 update record. |
| OI-07 | 2026-12-09 | 05 §5.1 and 10 §10.2 | Adjusted: status-neutral wording distinguishes recorded acceptance and points to chunk 11 for current G3 status. |

## Reviewer Notes

| Check | Checked | Findings | Notes |
|---|---|---|---|
| Every value has a source | Confirmed/Estimated entries and sources | No issue found | Confirmed values identify Habiba or the cited BRD; no unsupported values found. |
| No business number was guessed | Business figures and person-only facts | No issue found | Costs remain TBD; no person-only fact was supplied by policy. |
| Numbers equal fragments | 17 embedded engine regions compared with fragment files | 1 finding (OI-01) | Values align; terminal newline/marker formatting differs. |
| Shape only, never a product | Chunks 05, 07, 09 | 1 finding (OI-03) | §9.5 names an architecture style and stack. |
| Hard Open items | All hard register entries | No issue found | No hard Open entries remain. |
| Conflicts | Engine validation and chunk 10 | No issue found | No conflicts were smoothed over. |
| Lock list complete | Chunk 12 and handoff map | No issue found | Lock fragment and landing map align; no conditions, exceptions, or QD unknowns remain. |
| IDs and links | Register IDs and cross-document paths | 1 finding (OI-05) | Master includes broken BRD paths and an SDD slug placeholder. |
| Chunks and structure | Chunk set, footer chain, gate/version | 1 finding (OI-02) | Chunk 07 points to omitted chunk 06. |
| Decision story | Content chunks and decision log | 1 finding (OI-04) | Decision attribution appears in chunks 05 and 07. |
| No dash characters | All chunks, master, decision log | No issue found | No em dash or en dash found. |
| [2026-12-09] application check: OI-01 (v1.0) | Compared all 17 embedded regions with their fragment files | No new finding | 17 regions match byte for byte. |
| [2026-12-09] application check: OI-02 (v1.0) | Chunk 07 footer and master index | No new finding | 07 points to 05; omitted chunk 06 is not indexed. |
| [2026-12-09] application check: OI-03 (v1.0) | 09 §9.5 | No new finding | Style and products remain SDD-owned. |
| [2026-12-09] application check: OI-04 (v1.0) | 05, 07, generated 05 fragment | No new finding | Prose has no chooser narration; generated audit provenance is retained. |
| [2026-12-09] application check: OI-05 (v1.0) | All relative links in master | No new finding | 43 links checked; all existing targets resolve. |
| [2026-12-09] delta: chunks 05, 10, 12 (v1.1) | Checked post-approval state wording, handoff, versions, and affected fragments | 2 findings (OI-06, OI-07) | Both findings applied; G3 is Review until signatures are refreshed. |
| [2026-12-09] application check: OI-06 (v1.1) | Changed chunk headers against 00 and master version | No new finding | Chunks 05, 10, and 12 now say v1.1. |
| [2026-12-09] application check: OI-07 (v1.1) | Topology and risk statements against current gate | No new finding | Prior acceptance is recorded; chunk 11 supplies current gate status. |

- Baseline review performed with cleared context. No files other than this chunk were changed by the reviewer.
- All five findings were accepted and applied by Habiba or under her explicit direction; G3 checklist attestations are recorded and role signatures await refreshed sign-off.
- [2026-12-09] delta review findings OI-06 and OI-07 were accepted and applied; refreshed G3 signatures remain pending.

<!-- MASTER: reading-list-pre-sdd-master.md | PREV: 12-sdd-handoff-guide.md | NEXT: none -->
