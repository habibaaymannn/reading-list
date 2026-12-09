<!--
CHUNK: 12
TITLE: Performance & Capacity
PROJECT: Reading List
VERSION: 1.0
PART OF: LLD - Reading List
-->

# 15. Performance & Capacity

## 15.1 SLOs (per service)

| Service | Measure | Target | Source |
|---------|---------|--------|--------|
| Reading List | Latency, throughput, availability | No numeric target; qualitative usability only. | SDD §18.2 and §18.5. |

## 15.2 Caching Strategy

No cache. The SDD and approved practice stack specify no cache; list contents are read directly from PostgreSQL.

## 15.3 Hot-Path Indexes

The only index is the `book` primary key listed in 05 §8.3. No filtering, pagination, or read-volume target requires a further index (SDD §15.2, §18.2).

## 15.4 Bulkhead & Concurrency

Not applicable for downstream calls. One local application instance serves one owner and calls no external services (SDD §§8.6, 17.5).

### 15.4a Pool Sizing

No worker, broker-consumer, or outbound-client pool is used. Database connection-pool sizing is not specified by the SDD and remains a local implementation default.

### 15.4b Derived Timeouts

Not applicable - no outbound call or job deadline is specified.

### 15.4c Outbound Clients

None - no outbound HTTP client is in scope.

## 15.5 Peak Scenarios

No peak pattern or capacity target is specified. The locked product is a local single-user app, and modeled capacity calculations remain TBD in SDD §18.1. Revisit these values only if the app's scale or deployment scope changes.

## 15.6 Load-Test Strategy

Load testing is not justified for the current local single-user scope (SDD §18.4). Reconsider it if a numeric capacity target or shared deployment is introduced.

<!-- MASTER: reading-list-lld-master.md | PREV: 11-security.md | NEXT: 13-testing.md -->
