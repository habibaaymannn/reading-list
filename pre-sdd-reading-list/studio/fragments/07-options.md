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
