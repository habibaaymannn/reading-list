<!-- CHUNK: 14 | PROJECT: Reading List | VERSION: 1.1 -->
# 18. Performance and Capacity

## 18.1 Load estimates
The Pre-SDD leaves numerical workload calculations TBD because this local single-user practice app has no numeric capacity target ([PSDD/CAP-03.1](../pre-sdd-reading-list/03b-register-capacity.md#cap-03), [PSDD/CAP-08.1](../pre-sdd-reading-list/03b-register-capacity.md#cap-08)). The locked values remain open and must not be filled by assumption:

| Locked calculation | Value | Owner | Revisit |
|---|---|---|---|
| [PSDD/CALC-01](../pre-sdd-reading-list/04-targets-and-calculations.md#42-calculations) Average business TPS | TBD | Habiba | No date planned; revisit before any scale or deployment change. |
| [PSDD/CALC-02](../pre-sdd-reading-list/04-targets-and-calculations.md#42-calculations) Peak business TPS | TBD | Habiba | No date planned; revisit before any scale or deployment change. |
| [PSDD/CALC-03](../pre-sdd-reading-list/04-targets-and-calculations.md#42-calculations) Peak API RPS | TBD | Habiba | No date planned; revisit before any scale or deployment change. |
| [PSDD/CALC-04](../pre-sdd-reading-list/04-targets-and-calculations.md#42-calculations) Headroom throughput budget | TBD | Habiba | No date planned; revisit before any scale or deployment change. |
| [PSDD/CALC-05](../pre-sdd-reading-list/04-targets-and-calculations.md#42-calculations) Mean requests in flight | TBD | Habiba | No date planned; revisit before any scale or deployment change. |
| [PSDD/CALC-06](../pre-sdd-reading-list/04-targets-and-calculations.md#42-calculations) Peak inbound network | TBD | Habiba | No date planned; revisit before any network deployment. |
| [PSDD/CALC-07](../pre-sdd-reading-list/04-targets-and-calculations.md#42-calculations) Peak outbound network | TBD | Habiba | No date planned; revisit before any network deployment. |
| [PSDD/CALC-08](../pre-sdd-reading-list/04-targets-and-calculations.md#42-calculations) Combined modeled boundary traffic | TBD | Habiba | No date planned; revisit before any network deployment. |
| [PSDD/CALC-09](../pre-sdd-reading-list/04-targets-and-calculations.md#42-calculations) Daily API payload transfer | TBD | Habiba | No date planned; revisit before any network deployment. |
| [PSDD/CALC-10](../pre-sdd-reading-list/04-targets-and-calculations.md#42-calculations) New logical data per day | TBD | Habiba | No date planned; revisit if data-growth planning is added. |
| [PSDD/CALC-11](../pre-sdd-reading-list/04-targets-and-calculations.md#42-calculations) Retained logical data | TBD | Habiba | No date planned; revisit if data-growth planning is added. |
| [PSDD/CALC-12](../pre-sdd-reading-list/04-targets-and-calculations.md#42-calculations) Planning storage footprint | TBD | Habiba | No date planned; revisit if data-growth planning is added. |
| [PSDD/CALC-13](../pre-sdd-reading-list/04-targets-and-calculations.md#42-calculations) 30-day downtime budget | TBD | Habiba | No date planned; revisit if hosted availability is introduced. |
| [PSDD/CALC-14](../pre-sdd-reading-list/04-targets-and-calculations.md#42-calculations) Annual downtime budget | TBD | Habiba | No date planned; revisit if hosted availability is introduced. |
| [PSDD/CALC-15](../pre-sdd-reading-list/04-targets-and-calculations.md#42-calculations) Hypothetical RPO exposure | TBD | Habiba | No date planned; revisit if backup or recovery is introduced. |
| [PSDD/CALC-16](../pre-sdd-reading-list/04-targets-and-calculations.md#42-calculations) One-year projected peak API RPS | TBD | Habiba | No date planned; revisit before any scale or deployment change. |
| [PSDD/CALC-17](../pre-sdd-reading-list/04-targets-and-calculations.md#42-calculations) Ideal migration bulk transfer | TBD | Habiba | No date planned; migration is out of scope; revisit if migration is introduced. |
| [PSDD/CALC-18](../pre-sdd-reading-list/04-targets-and-calculations.md#42-calculations) Proposed address block count | TBD | Habiba | No date planned; revisit before any network deployment. |
| [PSDD/CALC-19](../pre-sdd-reading-list/04-targets-and-calculations.md#42-calculations) Estimated business read TPS | TBD | Habiba | No date planned; revisit before any scale or deployment change. |
| [PSDD/CALC-20](../pre-sdd-reading-list/04-targets-and-calculations.md#42-calculations) Estimated business write TPS | TBD | Habiba | No date planned; revisit before any scale or deployment change. |

## 18.2 Throughput and latency
No RPS, latency, or availability target is specified ([PSDD/CAP-08.1](../pre-sdd-reading-list/03b-register-capacity.md#cap-08), [PSDD/REL-01.1](../pre-sdd-reading-list/03c-register-reliability.md#rel-01)). NFR-01 is qualitative: the app should be easy to read and use. No numeric performance target is needed for this local practice app.

## 18.3 Peak scenarios
No peak pattern is specified; capacity targets are N/A for the local single-user scope ([PSDD/CAP-03.1](../pre-sdd-reading-list/03b-register-capacity.md#cap-03), [PSDD/DAT-07.1](../pre-sdd-reading-list/03d-register-data.md#dat-07)).

## 18.4 Verification approach
For initial implementation, verify core operations manually or with project-level checks as part of the implementation workflow; load testing is not justified until scale targets exist.

## 18.5 BRD NFR mapping

| BRD NFR | Technical target | Realized in |
|---|---|---|
| READING/NFR-01 | Qualitative: easy to read and use | UI design and content clarity |
| Reliability/data | No hosted availability, RTO, or RPO target; strong consistency during normal saved operations | Local relational store; rebuilding after data loss is accepted ([PSDD/REL-01.1](../pre-sdd-reading-list/03c-register-reliability.md#rel-01), [PSDD/REL-03.1](../pre-sdd-reading-list/03c-register-reliability.md#rel-03), [PSDD/REL-04.1](../pre-sdd-reading-list/03c-register-reliability.md#rel-04), [PSDD/REL-10.1](../pre-sdd-reading-list/03c-register-reliability.md#rel-10)) |

<!-- MASTER: reading-list-sdd-master.md | PREV: 13a-service-reading-list.md | NEXT: 15-environments.md -->

