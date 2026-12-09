<!--
CHUNK: 09
TITLE: Cross-Cutting Concerns
PROJECT: Reading List
VERSION: 1.0
PART OF: LLD - Reading List
-->

# 12. Cross-Cutting Concerns

## 12.1 Authentication & Tenant Resolution

Not applicable. The application is local and single-owner; authentication, authorization, and tenant resolution are out of scope (SDD §§6, 11.1, 15.1; user scope decision).

## 12.2 Idempotency

Not applicable - Habiba decided not to add idempotency keys, stored responses, or replay behavior to this local single-user app.

## 12.3 Resilience (downstream calls)

Not applicable. The module makes no outbound service or broker calls (SDD §§8, 14, 17.5).

## 12.4 Outbox Pattern

Not applicable. No side effect follows a book mutation; SDD §14 specifies no integration or in-process events.

## 12.5 Saga Pattern

Not applicable. The app has no cross-service transaction or separate service.

## 12.6 Error Model

The REST APIs use the SDD JSON error envelope, `{"error":{"code":"...","message":"...","field":"..."}}`, with `field` omitted for request-wide errors. The endpoint status and error-code mapping is in 04 §7.7 and 06 §9.2 (SDD §15.1).

| Origin | Status | `errorCode` | Mapping |
|--------|--------|-------------|---------|
| Domain validation | 400 | `VALIDATION_ERROR` | `BookApiExceptionHandler` returns the SDD error envelope. |
| Unknown book ID | 404 | `BOOK_NOT_FOUND` | `BookApiExceptionHandler` returns the SDD error envelope. |
| Non-JSON request body | 415 | `UNSUPPORTED_MEDIA_TYPE` | Framework media-type exception maps to the SDD error envelope. |
| Unexpected server failure | 500 | `INTERNAL_ERROR` | Generic message; no internals are returned. |

RFC 9457 Problem Details is not used because it would change the SDD response shape. The conditional Problem Details convention in 03a §6.5.2 is not adopted for this service.

### Filter chain

Not applicable - no custom filters are specified. Spring MVC performs JSON decoding and content-type handling before the controller.

### Framework and container errors

The contract-relevant framework errors are listed above. No custom error controller or container error mapping is specified.

## 12.6a Request Body Limits

No numeric request-body limit is specified in the SDD or API contract. The four requests contain only small JSON book fields; no upload or multipart route exists. Do not add a custom body-limit filter for this scope.

## 12.7 Logging

Not applicable. Dedicated observability and application logging design are out of scope (SDD §11.4; user scope decision). The framework may emit ordinary local development output, but no structured logging, PII policy, retention, or aggregation system is designed here.

## 12.8 Tracing

Not applicable. Tracing, spans, and `@UseCase` runtime attributes are out of scope (SDD §11.4; user scope decision). Use-case traceability remains in the design documents in 04, 14, and 16.

## 12.9 Configuration

Not applicable. The SDD explicitly says no separate configuration or secrets-management design is needed (§11.2); environment-specific configuration is out of scope (§19).

## 12.10 Health & Readiness

Not applicable. No health endpoint, actuator, readiness probe, or monitoring setup is required for the local app.

<!-- MASTER: reading-list-lld-master.md | PREV: 08-state-and-rules.md | NEXT: 10-operations.md -->
