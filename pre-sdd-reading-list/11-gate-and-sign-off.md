<!--
CHUNK: 11
TITLE: Gate and Sign-off
PROJECT: Reading List
VERSION: 1.0
DEPENDS_ON: 03a-10
PART OF: Pre-SDD - Reading List
-->

# 11. Gate and Sign-off

<!-- Rules: gates-and-signoff.md. The gates are the Standard's: G0 Initiate, G1 Discover, G2 Assess, and G3 Approve, with the 14-line G3 checklist (§ 11.1) and the sign-off register (§ 11.2). G3 is signed in chat only, at the skill's G3 stop, after the write-up and the review; the Studio shows the register read-only. Only a person ticks a checklist line; only a named person, never a stand-in, grants an exception; the skill never signs. Rewrite this chunk from the new fragment after every signing: writing a signature here is not a content change, so it reopens nothing and bumps nothing. -->

## 11.1 Gate Result

<!-- The engine renders the gate from the project state (fragment `11-gate.md`): G0, G1, and G2 with what each still misses; the G3 status (Not signed, Blocked, Review, Approved, or Approved with conditions) and every problem it names; the gate label and whether the SDD is authorized to start; the G3 checklist G3-01 to G3-14, each Done or N/A with its reason, or Open, with who ticked it and when; the sign-off register, one row per applicable role (the migration owner only with the overlay), each with its signer, decision, and UTC time, or not applicable with the reason, or Not signed, and whether it counts, a stand-in marked as one; the conditions COND-NN with owner and due date; and the exceptions EXC-NN with the entry, who granted it, the reason, the expiry, and the review date. Paste it unchanged between the markers. -->

<!-- ENGINE-FRAGMENT: 11-gate.md -->
| Gate | Result | Missing |
|---|---|---|
| G0 Initiate | Met | None |
| G1 Discover | Met | None |
| G2 Assess | shortlist | None |
| G3 Approve | Approved | None |

**Gate label:** G3 Approved

**Authorized to start the SDD:** Yes

**G3 checklist**

| Line | Text | Status | Reason (N/A) | Ticked by | At |
|---|---|---|---|---|---|
| G3-01 | A named business sponsor and product owner approved the problem, scope and success measures. | N/A | Personal practice app has no separate business sponsor; Habiba is the product owner and approved the qualitative outcome and scope. | Habiba | 2026-12-09T09:12:46.626Z |
| G3-02 | The Greenfield/Brownfield × On-prem/Cloud path is recorded (including mixed/hybrid logic where needed). | Done | TBD | Habiba | 2026-12-09T09:12:46.626Z |
| G3-03 | Source-to-target migration direction is explicit, or `N/A` with reason. | N/A | Greenfield app with no source system or migration. | Habiba | 2026-12-09T09:12:46.626Z |
| G3-04 | Every critical journey has measurable capacity and performance outcomes, including measurement methodology. | N/A | Personal local practice app; the approved success outcome is qualitative ease of reading and use, with no numeric capacity or performance targets requested. | Habiba | 2026-12-09T09:12:46.626Z |
| G3-05 | Availability, RTO, RPO, data correctness and tolerated failure scopes have business approval. | Done | TBD | Habiba | 2026-12-09T09:12:46.626Z |
| G3-06 | Security/privacy/legal/data residency requirements are mapped to owners and feasibility checked. | Done | TBD | Habiba | 2026-12-09T09:12:46.626Z |
| G3-07 | Integration/dependency graph and network boundary assumptions are validated. | Done | TBD | Habiba | 2026-12-09T09:12:46.626Z |
| G3-08 | Cost and delivery envelopes, operating model and team capability have owners. | N/A | Personal local practice app with no deployment, procurement, or launch commitment; no financial or delivery envelope applies. Habiba owns the budget and costs/TCO remain TBD. | Habiba | 2026-12-09T09:12:46.626Z |
| G3-09 | For brownfield, baseline metrics, inventory, constraints and major defects are evidenced. | N/A | Greenfield; there is no existing estate to inventory. | Habiba | 2026-12-09T09:12:46.626Z |
| G3-10 | For migrations, per-workload 7R, dependency waves, data path, fallback and no-return point are documented. | N/A | No migration overlay applies. | Habiba | 2026-12-09T09:12:46.626Z |
| G3-11 | All hard-constraint conflicts and high risks have been closed or formally accepted by an empowered owner. | Done | TBD | Habiba | 2026-12-09T09:12:46.626Z |
| G3-12 | The option comparison, recommended path, rationale, open PoCs and proposed ADRs are recorded. | Done | TBD | Habiba | 2026-12-09T09:12:46.626Z |
| G3-13 | SDD acceptance-test matrix and responsibilities are established. | Done | TBD | Habiba | 2026-12-09T09:12:46.626Z |
| G3-14 | Required approvals, dates, conditions and next-review trigger are captured. | Done | TBD | Habiba | 2026-12-09T09:12:46.626Z |

**Sign-off register**

| Role | Name | Decision | At | Comments |
|---|---|---|---|---|
| Business sponsor | Habiba | Not applicable: No business sponsor is assigned; this is a personal practice app, as confirmed in HDR-02. | 2026-12-09T09:25:53.176Z | Not counted |
| Product owner / business process owner | Habiba | Approved | 2026-12-09T09:25:53.176Z | Counted |
| Lead / principal architect | Habiba | Approved | 2026-12-09T09:25:53.176Z | Counted |
| Infrastructure / platform owner | Habiba | Not applicable: No deployment or managed platform is in scope; the target is one local workstation. | 2026-12-09T09:25:53.176Z | Not counted |
| Network owner | Habiba | Not applicable: No deployed network or external integration is in scope. | 2026-12-09T09:25:53.176Z | Not counted |
| Security and privacy/compliance | Habiba | Not applicable: No organizational security or compliance function applies to this local personal practice app; residual privacy exposure is recorded and accepted by Habiba under G3-11. | 2026-12-09T09:25:53.176Z | Not counted |
| Data owner | Habiba | Approved | 2026-12-09T09:25:53.176Z | Counted |
| SRE / operations | Habiba | Not applicable: No deployment or hosted operations are in scope. | 2026-12-09T09:25:53.176Z | Not counted |
| Finance / procurement | Habiba | Not applicable: No procurement or external spend is in scope for this personal local practice app. | 2026-12-09T09:25:53.176Z | Not counted |
| Architecture review authority | Habiba | Approved | 2026-12-09T09:25:53.176Z | Counted |

**Conditions**

None.

**Exceptions**

None.
<!-- /ENGINE-FRAGMENT -->

## 11.2 Acceptance-Test Matrix and Responsibilities

These are planned acceptance checks, not test results. Habiba owns execution during implementation and confirms expected behavior.

| Check | BRD use case | Acceptance outcome | Owner |
|---|---|---|---|
| AT-01 | UC-01 Add a Book | Title is required; omitted author is stored as `NA`; new book starts Want to read. | Habiba |
| AT-02 | UC-02 View the Book List | List displays title, author, and status; rating appears only for finished books when set; empty state is clear. | Habiba |
| AT-03 | UC-03 Change Reading Status | Allowed status changes save; an existing rating remains saved and is shown only while Finished. | Habiba |
| AT-04 | UC-04 Rate a Finished Book | Optional integer rating 1-5 can be set, changed, and cleared. | Habiba |
## 11.3 SDD Initiation Authorized By

<!-- One line, written from the gate fragment after every signing: when the engine reads G3 Approved or Approved with conditions (authorized), the signers by role, the latest signature time, and the conditions the SDD carries; otherwise "Not authorized:" and the G3 status with the problems still named. A quick Pre-SDD claims no gate and authorizes no SDD (this chunk is not written in quick mode). -->

**SDD initiation authorized by:** Habiba, product owner, lead/principal architect, data owner, and architecture review authority; 2026-12-09; no conditions.

<!-- MASTER: reading-list-pre-sdd-master.md | PREV: 10-validation-risks-unknowns.md | NEXT: 12-sdd-handoff-guide.md -->
