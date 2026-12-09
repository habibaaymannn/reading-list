<!--
CHUNK: 04
TITLE: Targets and Calculations
PROJECT: Reading List
VERSION: 1.0
DEPENDS_ON: 03a-03h
PART OF: Pre-SDD - Reading List
-->

# 4. Targets and Calculations

<!-- Every number in this chunk comes from the engine: the register fragments (03a to 03h) and the calculations fragment below. None is worked out by hand or in prose. A value with an Open input reads TBD, never zero. -->

## 4.1 Targets

<!-- The settled targets, by entry ID, one table per kind: the service level objectives (REL-01 per journey, REL-02), the latency budgets (CAP-07 per journey, measured where CAP-08 says), the recovery targets (REL-03 and REL-04 per scope, journey, and dataset; REL-05 per failure scope), and the capacity drivers (CAP-01, CAP-03, CAP-04, CAP-05, DAT-02). Copy each value with its unit and status from the register fragment; write TBD where the fragment does. -->

| Target | Entry | Value | Status | Register |
|--------|-------|-------|--------|----------|
| Availability target, journey | REL-01.1 | TBD | Open | [03c](./03c-register-reliability.md#rel-01) |
| P99 latency, journey | CAP-07.1 | TBD | Open | [03b](./03b-register-capacity.md#cap-07) |
| RTO, scope and journey | REL-03.1 | TBD | Open | [03c](./03c-register-reliability.md#rel-03) |
| RPO, scope and dataset | REL-04.1 | TBD | Open | [03c](./03c-register-reliability.md#rel-04) |
| Peak transactions, type | CAP-01.1 | TBD | Open | [03b](./03b-register-capacity.md#cap-01) |

## 4.2 Calculations

<!-- The engine renders every calculation CALC-01 to CALC-20 with its formula, inputs (by entry ID), result, and status (fragment `04-calculations.md`). The option rows CALC-21@OPT-NN (TCO) and CALC-22@OPT-NN (weighted score) are in chunk 07. Paste the fragment unchanged between the markers. -->

<!-- ENGINE-FRAGMENT: 04-calculations.md -->
| ID | Calculation | Formula | Inputs | Result | Status |
|---|---|---|---|---|---|
| CALC-01 | Average business TPS | daily_transactions / 86400 | CAP-01.1 | TBD | Open |
| CALC-02 | Peak business TPS | average_TPS × peak_factor | CAP-01.1, CAP-04.1 | TBD | Open |
| CALC-03 | Peak API RPS | peak_TPS × calls_per_txn × request_amplification | CAP-01.1, CAP-04.1, CAP-02.1.callsPerTxn, CAP-02.1.requestFactor | TBD | Open |
| CALC-04 | Headroom throughput budget | peak_API_RPS / utilization_fraction | CAP-01.1, CAP-04.1, CAP-02.1.callsPerTxn, CAP-02.1.requestFactor, CAP-04.1.utilization | TBD | Open |
| CALC-05 | Mean requests in flight | peak_API_RPS × mean_latency_ms / 1000 | CAP-01.1, CAP-04.1, CAP-02.1.callsPerTxn, CAP-02.1.requestFactor, CAP-07.1.meanLatencyMs | TBD | Open |
| CALC-06 | Peak inbound network | peak_RPS × request_KB × 8 / 1000 × overhead | CAP-01.1, CAP-04.1, CAP-02.1.callsPerTxn, CAP-02.1.requestFactor, CAP-06.1.requestKB, CAP-06.1.networkOverhead | TBD | Open |
| CALC-07 | Peak outbound network | peak_RPS × response_KB × 8 / 1000 × overhead | CAP-01.1, CAP-04.1, CAP-02.1.callsPerTxn, CAP-02.1.requestFactor, CAP-06.1.responseKB, CAP-06.1.networkOverhead | TBD | Open |
| CALC-08 | Combined modeled boundary traffic | inbound_Mbps + outbound_Mbps | CAP-01.1, CAP-04.1, CAP-02.1.callsPerTxn, CAP-02.1.requestFactor, CAP-06.1.requestKB, CAP-06.1.responseKB, CAP-06.1.networkOverhead | TBD | Open |
| CALC-09 | Daily API payload transfer | avg_API_RPS × 86400 × (request_KB + response_KB) / 1e6 | CAP-01.1, CAP-02.1.callsPerTxn, CAP-02.1.requestFactor, CAP-06.1.requestKB, CAP-06.1.responseKB | TBD | Open |
| CALC-10 | New logical data per day | daily_txn × stored_KB_per_txn / 1e6 | CAP-01.1, DAT-02.1.storedKB | TBD | Open |
| CALC-11 | Retained logical data | starting_GB + daily_new_GB × retention_days | CAP-01.1, DAT-02.1.storedKB, DAT-02.1.initialGB, DAT-02.1.retentionDays | TBD | Open |
| CALC-12 | Planning storage footprint | logical_GB × index_factor × modeled_copies | CAP-01.1, DAT-02.1.storedKB, DAT-02.1.initialGB, DAT-02.1.retentionDays, DAT-02.1.indexFactor, DAT-02.1.copies | TBD | Open |
| CALC-13 | 30-day downtime budget | (1 − availability_pct/100) × 30 × 86400 | REL-01.1 | TBD | Open |
| CALC-14 | Annual downtime budget | (1 − availability_pct/100) × 365 × 86400 | REL-01.1 | TBD | Open |
| CALC-15 | Hypothetical RPO exposure | peak_TPS × RPO_seconds | CAP-01.1, CAP-04.1, REL-04.1 | TBD | Open |
| CALC-16 | One-year projected peak API RPS | peak_RPS × (1 + growth_pct/100) | CAP-01.1, CAP-04.1, CAP-02.1.callsPerTxn, CAP-02.1.requestFactor, CAP-05.1 | TBD | Open |
| CALC-17 | Ideal migration bulk transfer | migration_GB × 8000 / (effective_Mbps × 3600) | none | TBD | Open |
| CALC-18 | Proposed address block count | 2 ^ (32 − prefix) | INT-08.1.cidrPrefix | TBD | Open |
| CALC-19 | Estimated business read TPS | peak_business_TPS × read_percent / 100 | CAP-01.1, CAP-04.1, CAP-10.1 | TBD | Open |
| CALC-20 | Estimated business write TPS | peak_business_TPS × (100 − read_percent) / 100 | CAP-01.1, CAP-04.1, CAP-10.1 | TBD | Open |
<!-- /ENGINE-FRAGMENT -->

## 4.3 What the Numbers Mean

<!-- Two to six sentences per topic on what the targets and results mean for the shape: headroom, burst handling, the error budget, the recovery window, storage growth, bandwidth. Cite each value by its ID (CALC-03, REL-03.2) and state no number the fragments do not hold. Shape words only: never a product, a version, or the architecture style. A result that reads TBD names the Open entry that holds it back. -->

- **Capacity:** [Meaning, citing CALC-NN]
- **Latency:** [Meaning, citing CAP-07.n and CALC-NN]
- **Availability and recovery:** [Meaning, citing REL-01.n, REL-03.n, REL-04.n]
- **Data growth and bandwidth:** [Meaning, citing CALC-NN]

<!-- MASTER: reading-list-pre-sdd-master.md | PREV: 03h-register-economics.md | NEXT: 05-target-shape.md -->
