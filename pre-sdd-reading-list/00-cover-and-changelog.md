<!--
CHUNK: 00
TITLE: Cover, Changelog & Indexes
PROJECT: Reading List
VERSION: 1.1
DEPENDS_ON: none
PART OF: Pre-SDD - Reading List
-->

# Reading List: Pre-SDD (Pre-Solution Design)

**Project / Product Name:** Reading List <!-- HDR-01, as chunk 01 holds it. -->
**Version:** 1.1 <!-- The current Pre-SDD version (project.pre_sdd_version); the master carries the same. -->
**Mode:** full <!-- As the master's Generation line records it. -->
**Gate:** G2 <!-- Copied from the gate fragment in chunk 11 (quick mode: from the engine's gate result, which reads Discovery). Never written from memory. -->
**Engine:** pre-sdd-engine [3.0.0], skill pre-sdd-unifier [1.0.0] <!-- As `cli.mjs --version` prints them. -->
**Author:** Habiba
**Confirmer:** Habiba
**Signers:** Habiba (product owner, lead/principal architect, data owner, architecture review authority) <!-- From chunk 11; writing a signature here bumps nothing. -->
**Date:** 2026-12-08
**Lineage:** [Document Lineage](#document-lineage) (source BRDs and the consuming SDD)

---

## Document Lineage

<!-- One Pre-SDD per system. Its parent BRDs are the ones the SDD will have. The project state holds the same list (project.brds), written by `cli.mjs new --brd` and later by the set-brd op. -->

### Source BRDs (parents)

<!-- One row per source BRD, in the project state's order. Key: the short capital key given at intake (REFUNDS, WALLET), stable once seen; every BRD reference in this Pre-SDD carries it (REFUNDS/NFR-03). Version: the BRD version this Pre-SDD was built from or last updated against. Status: the BRD cover's Status at that version; a BRD that is not Approved is named in the handoff summary, and the answer to "go on?" is in decision-log.md. Link: the BRD master (chunked) or combined file, relative to this folder. -->

| Key | BRD | Version | Status | Link | Covers |
|-----|-----|---------|--------|------|--------|
| READING | Reading List BRD | 1.0 | Draft | [reading-list-brd-master.md](../brd-reading-list/reading-list-brd-master.md) | Business goals, scope, use cases, requirements, and technical inputs |

### Consuming SDD (child)

<!-- The SDD that loads this Pre-SDD (sdd-unifier). This skill never writes into the SDD: it fills this row from the SDD's own chunk 00, whose Source Pre-SDD row names this Pre-SDD, the first time it finds one beside this folder. Filling the row adds a link, which is not a content change: it bumps nothing. Before any SDD exists: one row "None yet". -->

| SDD | Version | Pre-SDD version it loaded | Link |
|-----|---------|---------------------------|------|
| Reading List SDD | 1.0 | Loaded v1.1; G3 Approved | [SDD master](../sdd-reading-list/reading-list-sdd-master.md) |

---

## Changes Log

<!-- One update, one version (SKILL.md § Output conventions, Versions). The first build is 1.0 and its row ends with "Chunks: none (initial build)". A later update's first content change bumps the version one minor step (the set-version op) and opens one row, which every later change in the update joins; the row ends with "Chunks:" and the number of every chunk whose content changed. Sign-offs, gate and status lines, board rows, links, footers, and index rows bump nothing. Reviewed By: the cleared-context reviewer pass (chunk 13). Approved By: the G3 signers of that version, from chunk 11; filling it bumps nothing. -->

| Version | Updated Date | Updated By | Reviewed By | Approved By | Update Summary |
|---------|--------------|------------|-------------|-------------|----------------|
| 1.0     | 2026-12-08 | Habiba     | Cleared-context baseline review | Not signed | Initial draft from READING v1.0. Chunks: 00-05, 07, 09-12 |
| 1.1     | 2026-12-09 | Habiba     | Delta review complete; OI-06 and OI-07 applied | Habiba (4 roles) | Corrected post-approval risk and topology wording and handoff placeholders. Chunks: 05, 10, 12, 13 |

---

## Indexes

### Table of Contents

<!-- One row per chunk this Pre-SDD holds. An omitted chunk (06 without brownfield or mixed, 08 without the overlay, 04 to 09 and 11 to 13 in quick mode) has no row. -->

| Section | Chunk |
|---------|-------|
| 1. Business Brief | [01-business-brief.md](./01-business-brief.md) |
| 2. Classification and Path | [02-classification-and-path.md](./02-classification-and-path.md) |
| 3. Requirement Register | [03a](./03a-register-business.md) to [03h](./03h-register-economics.md) |
| 4. Targets and Calculations | [04-targets-and-calculations.md](./04-targets-and-calculations.md) |
| 5. Target Shape | [05-target-shape.md](./05-target-shape.md) |

| 7. Options and Economics | [07-options-and-economics.md](./07-options-and-economics.md) |

| 9. Decisions | [09-decisions.md](./09-decisions.md) |
| 10. Validation, Risks and Unknowns | [10-validation-risks-unknowns.md](./10-validation-risks-unknowns.md) |
| 11. Gate and Sign-off | [11-gate-and-sign-off.md](./11-gate-and-sign-off.md) |
| 12. SDD Handoff Guide | [12-sdd-handoff-guide.md](./12-sdd-handoff-guide.md) |


### Register Index

<!-- Where each register row lives, so a `PSDD/<ID>` link resolves. Each row is a `### <ROW-ID>` heading in its chunk. -->

| Rows | Group | Chunk |
|------|-------|-------|
| HDR-01 to HDR-10 | Project header | [01 § 1.1](./01-business-brief.md#11-project-header) |
| BUS-01 to BUS-08 | Business | [03a](./03a-register-business.md) |
| CAP-01 to CAP-12 | Capacity | [03b](./03b-register-capacity.md) |
| REL-01 to REL-10 | Reliability | [03c](./03c-register-reliability.md) |
| DAT-01 to DAT-09 | Data | [03d](./03d-register-data.md) |
| SEC-01 to SEC-08 | Security | [03e](./03e-register-security.md) |
| INT-01 to INT-09 | Integration | [03f](./03f-register-integration.md) |
| OPS-01 to OPS-08 | Operations | [03g](./03g-register-operations.md) |
| ECO-01 to ECO-06 | Economics | [03h](./03h-register-economics.md) |
| OVL-01 to OVL-12, per workload `WL-NN` | Migration overlay (only when it applies) | [08 § 8.1](./08-migration-overlay.md#81-overlay-register) |

### ID Index

| IDs | What | Chunk |
|-----|------|-------|
| `CALC-NN` (`CALC-21@OPT-NN`, `CALC-22@OPT-NN`) | Calculations; option TCO and weighted score | [04 § 4.2](./04-targets-and-calculations.md#42-calculations), [07 § 7.1](./07-options-and-economics.md#71-options) |
| `OPT-NN` | Options (shapes, never products) | [07 § 7.1](./07-options-and-economics.md#71-options) |
| `DT-01` to `DT-15` | Decision rules | [09 § 9.2](./09-decisions.md#92-decision-tree) |
| `ADR-<AREA>-NNN` | Pre-SDD ADRs | [09 § 9.4](./09-decisions.md#94-pre-sdd-adrs) |
| `QD-NN` | Unknowns | [10 § 10.1](./10-validation-risks-unknowns.md#101-validation-and-unknowns) |
| `R-NN` | Risks | [10 § 10.2](./10-validation-risks-unknowns.md#102-risks) |
| `G3-01` to `G3-14`, `COND-NN`, `EXC-NN` | G3 checklist, conditions, exceptions | [11 § 11.1](./11-gate-and-sign-off.md#111-gate-result) |


### Figures

| Figure # | Title | Section |
|----------|-------|---------|
| - | No figures beyond generated diagrams | - |

### Tables

| Table # | Title | Section |
|---------|-------|---------|
| - | No additional tables indexed | - |

<!-- MASTER: reading-list-pre-sdd-master.md | PREV: none | NEXT: 01-business-brief.md -->
