<!--
CHUNK: 07
TITLE: Options and Economics
PROJECT: Reading List
VERSION: 1.0
DEPENDS_ON: 03a-03h, 04, 05
PART OF: Pre-SDD - Reading List
-->

# 7. Options and Economics

<!-- Rules: options-and-economics.md. Each option is a shape, never a product (for example "one region, multi-AZ" against "two regions, warm standby"). The Standard's § 9.4 worksheet: first the hard-constraint filter, then a comparison with weights a person approved, never invented ones. Scores (1 to 5 per criterion) are proposed by the E2E Architect as Estimated, each with a one-line reason, and a person confirms them; the one-time and monthly costs, the TCO horizon (ECO-03), and the weights come from a person. A light run compares the recommended shape with one alternative and gives no weighted comparison unless the weights are already approved; the fragment lists every option in the project state and stands as the engine wrote it, and only the prose follows the light run. -->

## 7.1 Options

<!-- The engine renders the options from the project state (fragment `07-options.md`): each OPT-NN with its shape, the hard-constraint result (pass, fail, or cannot run yet, with the failing check; an option a person excluded with the exclude-option op fails the check `excluded`, naming the entry it breaks), the criterion scores with status and reason, the costs, and for each score and cost who last set or confirmed it and when (UTC), the TCO (CALC-21@OPT-NN), the weighted score (CALC-22@OPT-NN), the weights with who approved them, the flags (UNWEIGHTED when no weights are approved), and the chosen option. An option that breaks a hard entry or a conflict is never ranked. A missing cost gives TBD and an unknown. Paste the fragment unchanged between the markers. -->

<!-- ENGINE-FRAGMENT: 07-options.md -->
| Option | Shape | Hard constraints | TCO (CALC-21) | Weighted score (CALC-22) | Status |
|---|---|---|---|---|---|
| OPT-01 | Single local workstation, one relational store, no remote recovery (hosting onprem, topology single, dr TBD, data local relational data, strongly consistent; no backup or replication, network private) | pass | TBD | UNWEIGHTED | chosen |

**Weights**

None approved: the comparison is unweighted (UNWEIGHTED).

**TCO horizon (ECO-03):** TBD

**Flags:** UNWEIGHTED

**Scores and costs**

None.

**Unknowns**

| Option | Unknown |
|---|---|
| OPT-01 | One-time cost (OPT-01.one_time) |
| OPT-01 | Monthly cost (OPT-01.monthly) |
| OPT-01 | TCO horizon in months (ECO-03) |

**Calculations**

| ID | Formula | Substitution | Result |
|---|---|---|---|
| CALC-21@OPT-01 | one_time_cost + horizon_months × monthly_cost | TBD + TBD × TBD | TBD |
| CALC-22@OPT-01 | sum(weight × score) / sum(weight) | TBD / TBD | TBD |

**Chosen option:** OPT-01 (Single local workstation, one relational store, no remote recovery)
<!-- /ENGINE-FRAGMENT -->

## 7.2 Reading the Comparison

- **Hard-constraint filter:** OPT-01 passes. The selected scope is greenfield, local, single-user, with no deployment, integrations, backup, or numeric capacity target.
- **Weights:** None approved; the comparison is unweighted. No ranking is claimed.
- **TCO:** One-time and monthly costs and the horizon remain TBD; no hosted or deployment costs are in scope, and no additional local hardware cost was supplied.
- **Selected shape:** OPT-01, one local workstation and a relational store.
- **Reversal condition:** Reopen the choice if deployment, sharing, external integration, backup, or multi-user access enters scope.
- **Pilots and PoCs needed:** None for the current local practice scope.
<!-- Footer: when chunk 06 is omitted (not brownfield or mixed), PREV is 05-target-shape.md; when chunk 08 is omitted (no overlay), NEXT is 09-decisions.md. -->
<!-- MASTER: reading-list-pre-sdd-master.md | PREV: 05-target-shape.md | NEXT: 09-decisions.md -->
