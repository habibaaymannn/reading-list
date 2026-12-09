<!--
CHUNK: 11
TITLE: Security
PROJECT: Reading List
VERSION: 1.0
PART OF: LLD - Reading List
-->

# 14. Security

> **Scope:** authentication and dedicated application security controls are excluded for this local single-user practice app (SDD §§6, 11.5, 15.1; user scope decision).

## 14.1 Data Classification

| Class | Description | Examples in this LLD | Handling |
|-------|-------------|----------------------|----------|
| Sensitive personal reading-interest data | Book titles, author names, status, and ratings associated with the sole owner's interests. | `book.title`, `book.author`, `book.status`, `book.rating`. | Kept in the local PostgreSQL store; no application-managed encryption or access-control design is added. SDD §11.1 and Pre-SDD DAT-03.1. |

## 14.2 PII Inventory

No direct personal identifiers are stored. Book details are classified as sensitive reading-interest data by the SDD; see 05 §8.6 for the personal-data inventory and retention note.

## 14.3 Secrets Management

Not applicable. No application secret or separate secrets-management system is required (SDD §11.2).

## 14.3a Deployable Permissions

Not applicable - no deployed environment or managed infrastructure exists.

## 14.4 Authentication / Authorisation Decisions

Authentication and authorization are not used. The browser APIs are local and public within the app boundary, as recorded in SDD §§15.1 and 16.

## 14.4a HTTP Security Headers

No dedicated HTTP security-header policy is specified for this scope.

## 14.5 Threat Notes

No dedicated threat model is required by the SDD (§21). The known privacy exposure is that any person with access to the local workstation and app can view the saved list; this is accepted for the single-user local practice scope (Pre-SDD SEC-01.1 and SDD §11.5). Revisit if remote access, accounts, or sharing are introduced.

## 14.6 Compliance

No regulatory or compliance requirement is identified in the SDD or Pre-SDD.

<!-- MASTER: reading-list-lld-master.md | PREV: 10-operations.md | NEXT: 12-performance.md -->
