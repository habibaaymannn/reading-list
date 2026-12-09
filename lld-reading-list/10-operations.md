<!--
CHUNK: 10
TITLE: Operations
PROJECT: Reading List
VERSION: 1.0
DEPENDS_ON: 09
PART OF: LLD - Reading List
-->

# 13. Operations

## 13.1 Configuration (per service)

Not applicable. No separately managed runtime configuration is required (SDD §11.2). The database connection is established by local implementation setup; exact local values belong in the implementation instructions, not a configuration-management design.

## 13.1a Environment-Varying Values

None - only a local development environment is in scope (SDD §19).

## 13.2 Health & Readiness

Not applicable - no health or readiness endpoint is required.

## 13.3 Metrics

Not applicable - metrics and monitoring are out of scope (SDD §11.4).

## 13.4 Logs

Not applicable - log aggregation, retention, and operational triage are out of scope (SDD §11.4).

## 13.5 Tracing

Not applicable - distributed tracing is out of scope (SDD §11.4).

## 13.6 Dashboards

Not applicable - the app is not deployed or monitored.

## 13.7 Alerts

Not applicable - no monitoring or on-call operation is required.

## 13.8 Runbook Procedures

Not applicable - hosted operations, incident procedures, backup, and recovery are out of scope (SDD §20). For local development, use the commands documented with the eventual application setup.

> TODO: Record the exact local start and stop commands when the backend, frontend, and PostgreSQL setup instructions are created during implementation.

## 13.9 On-Call

Not applicable - there is no deployed service or on-call rotation.

<!-- MASTER: reading-list-lld-master.md | PREV: 09-cross-cutting.md | NEXT: 11-security.md -->
