<!--
CHUNK: 14
TITLE: Product Manager To-Do
PROJECT: Reading List
VERSION: 1.0
DEPENDS_ON: all BRD chunks (00 through 13)
PART OF: BRD - Reading List
TYPE: Delivery chunk - living checklist
MERGE: Excluded. Never part of the merged or combined BRD. Not an input to sdd-unifier.
PURPOSE: Prioritised product-manager checklist for closing open items, checking consistency, finalising requirements, preparing mockups, and adding diagrams.
EVIDENCE RULE: Creating this checklist completes none of its steps. A step is Complete only when its Evidence cell names what was checked, when, and by whom.
DELIVERY GATE: Chunks 15, 16, and 17 cannot be generated until all five steps are Complete with evidence and every to-do item is Resolved.
RULES: delivery-chunks.md in the brd-unifier skill.
-->

# Product Manager To-Do

> This checklist records what remains before the BRD is final. Requirements live in chunks 00-13. Diagrams are added to chunks 05 and 06a after the gate opens.

**Last updated:** 2026-12-08 | **BRD version:** 1.0 | **Steps complete:** 1 of 5

**Status values:** Not started / In progress / Blocked (by what) / Pending gate / Complete (evidence required).

## Checklist at a glance

| # | Step | Status | Evidence | Unblocks |
|---|------|--------|----------|----------|
| 1 | Resolve open items and clarifications | In progress | Four open decisions remain in TD-01 to TD-04. | Step 2 |
| 2 | Run a consistency check across all BRD chunks | Complete | Run 1: full 00-13 check and chunk 14 verification; no findings, 2026-12-08. | Step 3 |
| 3 | Finalise requirements with the grill-me skill | Not started | No session has run. | Steps 4 and 5 |
| 4 | Generate mockups in Figma | Pending gate | No mockups generated. | Delivery gate |
| 5 | Add use-case diagrams and flowcharts | Pending gate | No diagrams added; gate is shut. | Delivery gate |

## Delivery gate

> Chunks 15, 16, and 17 stay locked until all five conditions are Met.

| # | Condition | State | What is still open |
|---|-----------|-------|--------------------|
| G1 | Step 1 complete: every TD row resolved, no open OI remains, and no marker remains in chunks 00-12. | Not met | TD-01 to TD-04; proposed values in 04 and 05; NFR-01 measure; screen sizes in 11. |
| G2 | Step 2 complete: the latest check follows the last BRD change and all findings are dispositioned. | Met | No findings remain. |
| G3 | Step 3 complete: the grill-me session ran to its end and its decisions are applied. | Not met | Step 3 has not started. |
| G4 | Step 4 complete: every mockup is approved and the play-through is confirmed. | Not met | MK-01 to MK-04 are pending gate. |
| G5 | Step 5 complete: diagrams and required flowcharts are added and checked. | Not met | One use-case diagram and four flowcharts are pending gate. |

**Gate:** Shut | **Next action:** Resolve TD-01 to TD-04, then run the grill-me session. Steps 4 and 5 can start after steps 1-3 are complete.

## Downstream outputs

| Output | File | State | Waiting for |
|--------|------|-------|-------------|
| Implementation plan | 15-implementation.md | Locked | G1-G5 |
| UAT/BAT test cases | 16-uat-bat-test-cases.md | Locked | The gate, then chunk 15 with no new open item |
| Presentation and video brief | 17-for-ppt.md | Locked | The gate, then chunks 15 and 16 with no new open item |

## Step 1 - Resolve open items and clarifications

| | |
|---|---|
| **Status** | In progress |
| **Required inputs** | Chunk 13, inline markers in chunks 00-12, and assumptions and dependencies in chunk 02. |
| **Expected output** | Every register row is Resolved and points to the updated BRD. |
| **Completion criteria** | Every row is Resolved. No open OI or clarification marker remains in chunks 00-12. |
| **Evidence** | None yet. Four decisions remain open. |

### Open items register

| ID | Priority | Kind | Source (chunk / identifier) | Decision or clarification needed | Blocks | Owner | Status |
|----|----------|------|-----------------------------|----------------------------------|--------|-------|--------|
| TD-01 | P2 | Open question | [04 / In Scope](./04-scope-and-personas.md#in-scope) | Confirm or adjust the proposed Phase 1 label for each In Scope item. | 04 In Scope | Product Manager | Open |
| TD-02 | P2 | Open question | [05 / Use Case Summary](./05-user-journeys-overview.md#use-case-summary) | Confirm or adjust the proposed Phase, Priority, and Complexity for UC-01 to UC-04. | 05 Use Case Summary; 06a UC-01 to UC-04 | Product Manager | Open |
| TD-03 | P2 | Open question | [10 / NFR-01](./10-nfrs.md#non-functional-requirements) | Choose a measure for the expectation that the four core tasks are simple to complete. | NFR-01 | Product Manager | Open |
| TD-04 | P2 | Open question | [11 / Responsive Design](./11-summary-and-uiux.md#uiux-expectations) | Confirm which screen sizes the web app must support. | 11 Responsive Design; MK-01 to MK-04 | Product Manager | Open |

## Step 2 - Run a consistency check across all BRD chunks

| | |
|---|---|
| **Status** | Complete |
| **Required inputs** | Chunks 00-13 and chunk 14 for C10 verification. |
| **Expected output** | Findings are recorded and dispositioned. |
| **Completion criteria** | The full check follows the final BRD edit. Every finding has a disposition. |
| **Evidence** | Run 1 checked chunks 00-13 in full after the user's decisions were applied. Chunk 14 passed its C10 verification afterward. Codex, 2026-12-08. |

**Checks performed:** C1-C8 checked on chunks 00-13. C9 waits for step 5. C10 checked on chunk 14. No findings were raised.

### Check runs

**Checked content and order:** Run 1 followed the applied rating-retention, color, and web decisions and checked chunks 00-13 in full. Chunk 14 was then written and checked for C10. Checker: Codex, 2026-12-08.

| Run | Date | Trigger | Scope | Findings | Still open after run |
|-----|------|---------|-------|----------|----------------------|
| 1 | 2026-12-08 | Initial generation | 00-13, then C10 on 14 | No issue found | TD-01 to TD-04; inline markers remain. |

### Consistency findings

| ID | Check | Affected chunks and identifiers | Finding | Impact | Recommended correction or decision needed | Disposition | Rechecked |
|----|-------|---------------------------------|---------|--------|-------------------------------------------|-------------|-----------|

## Step 3 - Finalise requirements with the grill-me skill

| | |
|---|---|
| **Status** | Not started |
| **Required inputs** | TD-01 to TD-04 and UC-01 to UC-04. |
| **Expected output** | A numbered decision list, with confirmed decisions applied and the consistency check rerun. |
| **Completion criteria** | The Product Manager confirms the session ran to its end and returns the decision list. No question waits for a later round. |
| **Evidence** | None yet. Recommended, not executed. |

**Take into the session**

| What | Items |
|------|-------|
| Open questions and pending decisions | TD-01 to TD-04 |
| Unresolved consistency findings | None |
| Requirements to stress-test | UC-01 to UC-04 and the NFR-01 usability measure |

**Ready-to-use handoff prompt** (recommended; run it yourself with `/grill-me`):

```text
/grill-me Finalise the requirements of the Reading List BRD v1.0 in ./brd-reading-list/.
Read reading-list-brd-master.md first, then 14-todo.md.
Grill me in this order:
1. TD-01: confirm or adjust the proposed Phase 1 labels for the In Scope items.
2. TD-02: confirm or adjust the Phase, Priority, and Complexity proposed for UC-01 to UC-04.
3. TD-03: choose the business measure for the simple-task usability expectation.
4. TD-04: confirm the screen sizes the web app must support.
5. Stress-test UC-01 to UC-04 and NFR-01.
For every decision, name the chunk and section it changes.
Do not edit any file during the session. End with a numbered decision list I can hand back to brd-unifier.
```

After the session, apply confirmed decisions, record them in the decision log, and rerun the consistency check.

## Step 4 - Generate mockups in Figma

| | |
|---|---|
| **Status** | Pending gate |
| **Gate** | Starts after steps 1-3 are Complete and G1-G3 are Met. It runs in parallel with step 5. |
| **Required inputs** | Use cases in 06a, matrix in 07, UI/UX expectations in 11, decisions from steps 1-3. No UI/UX constitution was found; use chunk 11. |
| **Expected output** | A playable prototype for all four flows, reviewed against the BRD. |
| **Completion criteria** | Every row is Approved. The Product Manager confirms the review and dated play-through. Links are added to the owning use cases. |
| **Evidence** | None yet. No play-through has occurred. |

**Approval impact:** No mockup approval exists yet.

**Standard to follow.** Use chunk 11 as the visual baseline. The user chose pink and asked for a simple, creative style with girly colors. Do not assume screen sizes while TD-04 is open. Cover loading, empty, and error states where a use case calls for them.

**Ready-to-use mockup brief** (recommended; run it yourself in Figma):

```text
Use the UI/UX Expectations in 11-summary-and-uiux.md as the visual baseline. No UI/UX constitution was found.
Use the Reading List BRD v1.0 in ./brd-reading-list/. Read reading-list-brd-master.md first, then 14-todo.md.
Create a playable Figma prototype for every row in the Mockup coverage table below.
Use the confirmed pink primary color and the simple, creative style with girly colors. Do not invent behavior.
TD-04 is open: do not assume screen sizes. Wait for confirmed screen sizes before creating breakpoint frames.
Show each UC on its frames. Cover each Main Flow and the user-visible alternate states.
Return a viewable link, frame links, and the play-through result.
```

### Mockup coverage

| Mockup | Screen / flow | Use cases | Requirements and decisions to honour | States to cover | Priority | Playable | Breakpoints delivered | Links and sent URLs | Status | Play-through | Figma link |
|--------|---------------|-----------|--------------------------------------|-----------------|----------|----------|-----------------------|---------------------|--------|--------------|-----------|
| MK-01 | Personal book list | UC-02 | UC-02; ratings appear only for Finished books with ratings; pink primary color; TD-04 | Empty list; populated list; each status; Finished with and without a rating | P1 (proposed; TD-02) | N | Pending TD-04 | None | Pending gate | None | None |
| MK-02 | Add a book | UC-01 | UC-01; optional author recorded as "NA"; new book starts Want to read; TD-04 | Add with author; add without author; missing title | P1 (proposed; TD-02) | N | Pending TD-04 | None | Pending gate | None | None |
| MK-03 | Change reading status | UC-03 | UC-03; any status can follow any other; a saved rating stays with the book and shows only when Finished; TD-04 | Want to read; Reading; Finished; rated book after status change | P1 (proposed; TD-02) | N | Pending TD-04 | None | Pending gate | None | None |
| MK-04 | Rate a finished book | UC-04 | UC-04; optional 1-to-5 rating; saved ratings can change; pink primary color; TD-04 | No rating; saved rating; changed rating | P1 (proposed; TD-02) | N | Pending TD-04 | None | Pending gate | None | None |

**Expected coverage:** Each use case has a mockup row. Rows stay Pending gate until G1-G3 are met.

**Review criteria**

- [ ] Each frame names its use case.
- [ ] Each flow can be played from a named start frame without dead ends.
- [ ] Empty, missing-title, status, and rating states match the use cases.
- [ ] Frames use the confirmed screen sizes after TD-04 is resolved.
- [ ] The pink primary color and simple, creative visual style match chunk 11.
- [ ] The share link opens with view permission and starts at the agreed frame.

## Step 5 - Update the use-case chunks with use-case diagrams and flowcharts

| | |
|---|---|
| **Status** | Pending gate |
| **Gate** | Starts after steps 1-3 are Complete and G1-G3 are Met. It runs in parallel with step 4. |
| **Required inputs** | Final use cases and the tracking tables below. |
| **Expected output** | A use-case diagram in chunk 05 and flowcharts in each qualifying use case. |
| **Completion criteria** | Every qualifying flow has a flowchart. Other flows have a recorded skip reason. The diagrams pass a consistency check. |
| **Evidence** | None yet. No diagrams have been drawn. |

The diagram step is still gated. This checklist tracks diagrams; the diagrams themselves belong in chunks 05 and 06a.

### Use-case diagrams (chunk 05)

| Diagram | Actors | Use cases | Relationships documented in the narratives | Status | Figure |
|---------|--------|-----------|--------------------------------------------|--------|--------|
| Overview | Book Owner | UC-01, UC-02, UC-03, UC-04 | None | Pending gate | - |

### Use-case flowcharts (chunk 06a)

| Use case | Chunk | Main Flow steps | Decision points | Flowchart | Status | Figure |
|----------|-------|-----------------|-----------------|-----------|--------|--------|
| UC-01 Add a Book | [06a](./06a-use-cases-book-owner.md) | 6 | A1 - missing title | Required | Pending gate | - |
| UC-02 View the Book List | [06a](./06a-use-cases-book-owner.md) | 3 | A1 - no books recorded | Required | Pending gate | - |
| UC-03 Change Reading Status | [06a](./06a-use-cases-book-owner.md) | 4 | Status choice and rating display rule | Required | Pending gate | - |
| UC-04 Rate a Finished Book | [06a](./06a-use-cases-book-owner.md) | 4 | A1 - no rating chosen | Required | Pending gate | - |

## Delivery gate summary

Chunks 15, 16, and 17 are locked. G1, G3, G4, and G5 are not met. G2 is met. The current open rows are TD-01 to TD-04. No open OI remains in chunk 13.

<!-- MASTER: reading-list-brd-master.md | PREV: 13-open-items-and-clarifications.md | NEXT: 15-implementation.md -->
