### CAP-01

**Transactions by type: normal and peak TPS, and define what a transaction counts**

| Entry | Label | Value | Unit | Window | Priority | Kind | Status | Source | Owner | Due |
|---|---|---|---|---|---|---|---|---|---|---|
| CAP-01.1 | TBD | N/A: Local single-user practice app with no deployment; platform-scale capacity and numeric performance targets are out of scope. | transactions/day | TBD | TBD | forecast | N/A | Answer: Habiba, 2026-12-08 | B+E | TBD |

### CAP-02

**API request rate (RPS), reads/writes, retries, fan-out, requests per business transaction**

| Entry | Label | Value | Unit | Window | Priority | Kind | Status | Source | Owner | Due |
|---|---|---|---|---|---|---|---|---|---|---|
| CAP-02.1 | TBD | N/A: Local single-user practice app with no deployment; platform-scale capacity and numeric performance targets are out of scope. | req/s | TBD | TBD | target | N/A | Answer: Habiba, 2026-12-08 | B+E | TBD |

| Entry | Factor | Value | Unit | Status | Source |
|---|---|---|---|---|---|
| CAP-02.1 | callsPerTxn | 3 | calls/txn | Estimated | Default: policy appendix v1 |
| CAP-02.1 | requestFactor | 1.1 | × | Estimated | Default: policy appendix v1 |

### CAP-03

**DAU/MAU, peak simultaneously active users, sessions and session duration**

| Entry | Label | Value | Unit | Window | Priority | Kind | Status | Source | Owner | Due |
|---|---|---|---|---|---|---|---|---|---|---|
| CAP-03.1 | TBD | N/A: Local single-user practice app with no deployment; platform-scale capacity and numeric performance targets are out of scope. | TBD | TBD | TBD | forecast | N/A | Answer: Habiba, 2026-12-08 | B+E | TBD |

### CAP-04

**Hourly/daily/weekly peaks, seasonality, campaign and burst size/duration**

| Entry | Label | Value | Unit | Window | Priority | Kind | Status | Source | Owner | Due |
|---|---|---|---|---|---|---|---|---|---|---|
| CAP-04.1 | TBD | N/A: Local single-user practice app with no deployment; platform-scale capacity and numeric performance targets are out of scope. | × | TBD | TBD | forecast | N/A | Answer: Habiba, 2026-12-08 | B+E | TBD |

| Entry | Factor | Value | Unit | Status | Source |
|---|---|---|---|---|---|
| CAP-04.1 | utilization | 0.65 | ratio | Estimated | Default: policy appendix v1 |

### CAP-05

**Forecasted growth by period and confidence, major future feature/product launches**

| Entry | Label | Value | Unit | Window | Priority | Kind | Status | Source | Owner | Due |
|---|---|---|---|---|---|---|---|---|---|---|
| CAP-05.1 | TBD | N/A: Local single-user practice app with no deployment; platform-scale capacity and numeric performance targets are out of scope. | %/yr | TBD | TBD | forecast | N/A | Answer: Habiba, 2026-12-08 | B | TBD |

### CAP-06

**Payload/request/response sizes, file/object sizes, compression assumptions**

| Entry | Label | Value | Unit | Window | Priority | Kind | Status | Source | Owner | Due |
|---|---|---|---|---|---|---|---|---|---|---|
| CAP-06.1 | TBD | N/A: Local single-user practice app with no deployment; platform-scale capacity and numeric performance targets are out of scope. | TBD | TBD | TBD | forecast | N/A | Answer: Habiba, 2026-12-08 | B+E | TBD |

| Entry | Factor | Value | Unit | Status | Source |
|---|---|---|---|---|---|
| CAP-06.1 | requestKB | TBD | KB/request | Open | TBD |
| CAP-06.1 | responseKB | TBD | KB/response | Open | TBD |
| CAP-06.1 | networkOverhead | 1.2 | × | Estimated | Default: policy appendix v1 |

### CAP-07

**p50, p95, p99 (and p99.9 if justified) per critical journey; units and observation window**

| Entry | Label | Value | Unit | Window | Priority | Kind | Status | Source | Owner | Due |
|---|---|---|---|---|---|---|---|---|---|---|
| CAP-07.1 | TBD | N/A: Local single-user practice app with no deployment; platform-scale capacity and numeric performance targets are out of scope. | ms | TBD | TBD | target | N/A | Answer: Habiba, 2026-12-08 | B+E | TBD |

| Entry | Factor | Value | Unit | Status | Source |
|---|---|---|---|---|---|
| CAP-07.1 | meanLatencyMs | 120 | ms | Estimated | Default: policy appendix v1 |

### CAP-08

**Define where latency is measured (client end-to-end, ingress, service, batch completion) and what counts as failure**

| Entry | Label | Value | Unit | Window | Priority | Kind | Status | Source | Owner | Due |
|---|---|---|---|---|---|---|---|---|---|---|
| CAP-08.1 | TBD | N/A: Local single-user practice app with no deployment; platform-scale capacity and numeric performance targets are out of scope. | TBD | TBD | TBD | assumption | N/A | Answer: Habiba, 2026-12-08 | B+E | TBD |

### CAP-09

**Max queue age, processing deadline, freshness, end-to-end batch completion and backlog recovery target**

| Entry | Label | Value | Unit | Window | Priority | Kind | Status | Source | Owner | Due |
|---|---|---|---|---|---|---|---|---|---|---|
| CAP-09.1 | TBD | N/A: Local single-user practice app with no deployment; platform-scale capacity and numeric performance targets are out of scope. | TBD | TBD | TBD | target | N/A | Answer: Habiba, 2026-12-08 | B+E | TBD |

### CAP-10

**Read/write mix, hot keys, expensive operations, query/report schedules**

| Entry | Label | Value | Unit | Window | Priority | Kind | Status | Source | Owner | Due |
|---|---|---|---|---|---|---|---|---|---|---|
| CAP-10.1 | TBD | N/A: Local single-user practice app with no deployment; platform-scale capacity and numeric performance targets are out of scope. | % | TBD | TBD | forecast | N/A | Answer: Habiba, 2026-12-08 | B+E | TBD |

| Entry | Factor | Value | Unit | Status | Source |
|---|---|---|---|---|---|
| CAP-10.1 | queryShape | TBD | TBD | Open | TBD |

### CAP-11

**Expected request failures/timeouts/retry behavior at dependencies and load-shedding tolerance**

| Entry | Label | Value | Unit | Window | Priority | Kind | Status | Source | Owner | Due |
|---|---|---|---|---|---|---|---|---|---|---|
| CAP-11.1 | TBD | N/A: Local single-user practice app with no deployment; platform-scale capacity and numeric performance targets are out of scope. | TBD | TBD | TBD | target | N/A | Answer: Habiba, 2026-12-08 | B+E | TBD |

### CAP-12

**Resource-intensive AI/ML/media jobs if in scope: model size, token/compute demand, jobs and deadlines**

| Entry | Label | Value | Unit | Window | Priority | Kind | Status | Source | Owner | Due |
|---|---|---|---|---|---|---|---|---|---|---|
| CAP-12.1 | TBD | N/A: Local single-user practice app with no deployment; platform-scale capacity and numeric performance targets are out of scope. | TBD | TBD | TBD | forecast | N/A | Answer: Habiba, 2026-12-08 | B+E | TBD |
