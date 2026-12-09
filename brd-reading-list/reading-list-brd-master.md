<!--
TYPE: Master Index
PROJECT: Reading List
VERSION: 1.0
PART OF: BRD - Reading List
PURPOSE: Navigation graph for AI agents and human readers. Load this file first, then follow links to the chunks you need.
VERSIONING: One update, one version. This master and chunk 00 carry the current BRD version; every other chunk carries the version in which its content last changed.
MAINTENANCE: When adding or removing chunks, update the tables below, the dependency graph, and the reading-order table.
PARTS: In parts generation this file is written in part 1 and updated at the end of every part. A chunk that is not written yet is listed as Pending.
LANGUAGE: The whole BRD is business language only - the WHAT. Technical stack, terminology, and the HOW are owned by the SDD.
STYLE: Plain language in every chunk: simple, clear, precise, easy to understand.
-->

# BRD Master Index - Reading List

> **How to use:** This file is the entry point. Each section maps to a chunk file containing the full content. Links are relative to this directory.

---

## Generation Progress

**Generation:** parts  
**Source:** conversation

| Part | Chunks | Status | Completed |
|------|--------|--------|-----------|
| 1 | 00-05 | Complete | 2026-12-08 |
| 2 | 06a+, 07 | Complete | 2026-12-08 |
| 3 | 08-14 | Complete | 2026-12-08 |

## Document Metadata & History

| Section | Chunk |
|---------|-------|
| Title block, Version, Author, Date, Status | [00 Cover](./00-cover-and-changelog.md) |
| Changes Log and Table of Contents | [00 Cover](./00-cover-and-changelog.md) |

## Strategic Context

| Section | Chunk |
|---------|-------|
| Executive Summary and Business Objectives | [01 Executive Summary](./01-executive-summary-and-context.md) |
| Background and Context / Problem Statement | [01 Executive Summary](./01-executive-summary-and-context.md) |

## Domain Knowledge

| Section | Chunk |
|---------|-------|
| Glossary, Assumptions, Facts, Challenges, Dependencies | [02 Glossary and Context](./02-glossary-assumptions-facts.md) |
| Definitions & Important Details | [03 Definitions](./03-definitions-and-domain-concepts.md) |

## Scope & Actors

| Section | Chunk |
|---------|-------|
| Project Scope and Personas | [04 Scope and Personas](./04-scope-and-personas.md) |

## User Journeys & Use Cases

| Section | Chunk |
|---------|-------|
| User Journey and Use Case Summary | [05 User Journeys](./05-user-journeys-overview.md) |
| Detailed Use Cases - Book Owner | [06a Detailed Use Cases - Book Owner](./06a-use-cases-book-owner.md) |
| Users & Use Cases Matrix | [07 Users & Use Cases Matrix](./07-users-use-cases-matrix.md) |

## Integrations & Data

| Section | Chunk |
|---------|-------|
| Integrations | [08 Integrations](./08-integrations.md) |
| Reporting / Analytics | [09 Reporting / Analytics](./09-reporting-and-analytics.md) |

## Quality & Standards

| Section | Chunk |
|---------|-------|
| Non-Functional Requirements | [10 NFRs](./10-nfrs.md) |
| Summary and UI/UX Expectations | [11 Summary and UI/UX](./11-summary-and-uiux.md) |

## Appendices and Review

| Section | Chunk |
|---------|-------|
| Appendix and Wishlist | [12 Appendix and Wishlist](./12-appendix-and-wishlist.md) |
| Open Items & Clarifications | [13 Open Items & Clarifications](./13-open-items-and-clarifications.md) |
| Decision history | [Decision Log](./decision-log.md) |

## Delivery Chunks

| Section | Chunk | State |
|---------|-------|-------|
| Product Manager To-Do | [14 Product Manager To-Do](./14-todo.md) | Living checklist |
| Implementation Plan | Not created; delivery gate is closed | Locked |
| UAT/BAT Test Cases | Not created; delivery gate is closed | Locked |
| Presentation & Video Brief | Not created; delivery gate is closed | Locked |

## Chunk Dependency Graph

```text
reading-list-brd-master.md
+-- 00-cover-and-changelog.md
+-- 01-executive-summary-and-context.md
+-- 02-glossary-assumptions-facts.md
+-- 03-definitions-and-domain-concepts.md
+-- 04-scope-and-personas.md
+-- 05-user-journeys-overview.md
|   +-- 06a-use-cases-book-owner.md
|   +-- 07-users-use-cases-matrix.md
+-- 08-integrations.md (part 3)
+-- 09-reporting-and-analytics.md (part 3)
+-- 10-nfrs.md (part 3)
+-- 11-summary-and-uiux.md (part 3)
+-- 12-appendix-and-wishlist.md (part 3)
+-- 13-open-items-and-clarifications.md (part 3)
+-- 14-todo.md (part 3)
```

<!-- MASTER: reading-list-brd-master.md | COMPANION FILE: decision-log.md -->
