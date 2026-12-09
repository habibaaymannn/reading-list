<!-- CHUNK: 16 | PROJECT: Reading List | VERSION: 1.1 -->
# 20. Operations Runbook

Hosted operations are out of scope because the app is not being deployed ([PSDD/OPS-04.1](../pre-sdd-reading-list/03g-register-operations.md#ops-04)). Dedicated on-call, monitoring, backup/restore, failover, secret rotation, and incident procedures are not needed for the current local practice app. Local data loss is accepted; the list can be rebuilt if needed ([PSDD/DAT-09.1](../pre-sdd-reading-list/03d-register-data.md#dat-09), [PSDD/REL-03.1](../pre-sdd-reading-list/03c-register-reliability.md#rel-03), [PSDD/REL-04.1](../pre-sdd-reading-list/03c-register-reliability.md#rel-04), [PSDD/OPS-06.1](../pre-sdd-reading-list/03g-register-operations.md#ops-06)).

For local development, start and stop the app using the commands documented by the implementation/build setup. Those commands will be captured when implementation choices are finalized.

<!-- MASTER: reading-list-sdd-master.md | PREV: 15-environments.md | NEXT: 17-appendix-and-wishlist.md -->
