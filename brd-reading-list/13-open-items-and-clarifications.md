<!--
CHUNK: 13
TITLE: Open Items & Clarifications
PROJECT: Reading List
VERSION: 1.0
DEPENDS_ON: all preceding chunks (00 through 12)
PART OF: BRD - Reading List
PURPOSE: Findings from the post-generation review. Each open item states the concern, options, recommended answer, and why.
GENERATED_BY: brd-unifier post-generation review.
WORKFLOW: Open items are presented to the owner for a decision. Accepted answers are applied to the BRD and recorded in decision-log.md.
REGISTER: The full decision story is in decision-log.md. This chunk shows current open items and their statuses.
DELIVERY GATE: Chunks 15, 16, and 17 remain locked while an item is Open, Deferred, or Decided - pending application.
-->

# Open Items & Clarifications

> **What this section is.** It records questions found during the review that need a business decision. Inline clarification markers remain in their owning chunks.

## How to read each item

| Field | Meaning |
|-------|---------|
| **ID** | OI-NN. Stable across revisions. |
| **Where** | The section or use case affected. |
| **Type** | The kind of gap or concern. |
| **Concern** | What is unclear and why it matters. |
| **Options** | The choices and their tradeoffs. |
| **Recommended Answer** | The proposed resolution text, ready to apply. |
| **Why** | The evidence and tradeoff behind the recommendation. |
| **Status** | Open, Deferred, Decided - pending application, Accepted - applied, Adjusted - applied, or Rejected. |

---

## Open Items

### OI-01: Keep or clear a rating when a book leaves Finished

- **Status:** Accepted - applied
- **Resolution:** [Resolution Log](#resolution-log)

---

## Resolution Log

| ID | Resolution Date | Resolved In | Outcome |
|----|----------------|-------------|---------|
| OI-01 | 2026-12-08 | [03 / Rating](./03-definitions-and-domain-concepts.md#rating) and [06a / UC-03](./06a-use-cases-book-owner.md#uc-03-change-reading-status) | Accepted recommendation |

---

## Reviewer Notes

| Risk area | Checked | Findings | Notes |
|-----------|---------|----------|-------|
| Scope | Checked every In Scope item against UC-01 to UC-04. | No issue found | Each requested capability has a use case. |
| Use-case exception coverage | Checked missing title, empty list, optional rating, and status changes. | No issue found | Open questions about rating data are listed as OI-01 and inline markers. |
| Matrix consistency | Checked UC actors against all matrix cells. | No issue found | Book Owner is the only actor and has Yes for all four use cases. |
| NFRs | Checked the usability expectation and measure. | No issue found | The missing measure is marked in chunk 10. |
| Integrations | Checked whether a use case needs an outside party. | No issue found | No integration is in scope. |
| Security / privacy | Checked the one-person scope, accounts, and sharing. | No issue found | The user does not request accounts or sharing. |
| Data lifecycle | Checked rating and status changes. | 1 finding (OI-01) | OI-01 was accepted and applied. |

<!-- MASTER: reading-list-brd-master.md | PREV: 12-appendix-and-wishlist.md | NEXT: 14-todo.md -->
