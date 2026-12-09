<!--
CHUNK: 05
TITLE: Data Model
PROJECT: Reading List
VERSION: 1.0
DEPENDS_ON: 04
PART OF: LLD - Reading List
-->

# 8. Data Model

## 8.1 Entity Relationship (system-wide)

```mermaid
erDiagram
  BOOK {
    uuid id PK
    string title
    string author
    string status
    integer rating
  }
```

**Summary:** One `Book` entity represents each saved book. No owner, tenant, audit, or related entity is required for the single-owner list.

## 8.2 Tables (per service)

### Service: `Reading List` - module-owned PostgreSQL data

**Table name:** `book`

**Table purpose:** Holds each saved book in the owner's personal list. [SDD §17.2](../sdd-reading-list/13a-service-reading-list.md#172-data-model-proposal)

**Column details:**

| Column name | Data type | Required or optional | Description | Constraints | Source |
|-------------|-----------|----------------------|-------------|-------------|--------|
| `id` | `uuid` | Required | Opaque identifier to API clients; UUIDv4 representation is an LLD proposal. | Primary key; generated with JDK UUID support per [03a §6.5.3](./03a-libraries-and-conventions.md#653-per-service-deltas). | [SDD §17.2](../sdd-reading-list/13a-service-reading-list.md#172-data-model-proposal); representation open in [SDD §15.6](../sdd-reading-list/11-api-contracts.md#156-api-details-not-fixed) |
| `title` | `text` | Required | Required, nonblank book title. | `CHECK (length(trim(title)) > 0)` | [SDD §17.2](../sdd-reading-list/13a-service-reading-list.md#172-data-model-proposal) |
| `author` | `text` | Required | Author name; store `NA` when omitted, null, or blank. | `NOT NULL` | [SDD §17.2](../sdd-reading-list/13a-service-reading-list.md#172-data-model-proposal) |
| `status` | `varchar(32)` | Required | One of `WANT_TO_READ`, `READING`, or `FINISHED`. | `CHECK (status IN ('WANT_TO_READ', 'READING', 'FINISHED'))` | [SDD §17.2](../sdd-reading-list/13a-service-reading-list.md#172-data-model-proposal) |
| `rating` | `smallint` | Optional | Nullable rating from 1 to 5; retained when status changes, but exposed only when status is `FINISHED`. | `CHECK (rating IS NULL OR rating BETWEEN 1 AND 5)` | [SDD §17.2](../sdd-reading-list/13a-service-reading-list.md#172-data-model-proposal) |

**Indexes:** `book_pkey` on `id`; no secondary or unique index is specified.

> TODO: The SDD leaves ID representation open in §15.6. Best guess: use UUID text over the API and a UUID column in PostgreSQL, generated with the JDK; verify the format before implementation.
>
> Confirm: The SDD does not name a physical table or SQL column types. The proposed table is `book`, with PostgreSQL `text`, `varchar`, `smallint`, and `uuid` columns.
>
> TODO: Duplicate-book handling is open in SDD §15.6. The proposed schema permits duplicate title/author combinations; verify whether duplicates should be accepted or rejected.

## 8.3 Indexes

| Index | Table | Columns | Type | Rationale |
|-------|-------|---------|------|-----------|
| `book_pkey` | `book` | `(id)` | btree primary key | Locates a book for status and rating updates. |

No secondary index is proposed for the local personal list; SDD defines no filtering or pagination requirement.

## 8.4 Multi-Tenancy Strategy

Not applicable - the app has one local owner and no account, tenant, or sharing model (SDD §§11.1, 16.1).

## 8.5 Schema Setup Plan (no migration tool)

| File | Purpose | Apply method | Status |
|------|---------|--------------|--------|
| `schema.sql` | Create the initial `book` table and its constraints/indexes. | Apply once to the local PostgreSQL database before starting the app; no migration runner or versioned migration tool. | Planned |

No Flyway or other migration dependency is used. For future schema changes, update the checked-in SQL setup instructions as part of implementation; the detailed local procedure belongs to implementation documentation.

## 8.6 Retention & Archival

| Store | Hot retention | Archival destination | Restore SLA |
|-------|---------------|---------------------|-------------|
| `book` | Until the owner removes the row or resets the list. | None. | Not applicable; backup/recovery is out of scope. |

**Personal-data inventory:**

| Store | Kind | User data held | Owner key | Deletion participant | Presence answer | Retention | Orphan sweep |
|-------|------|----------------|-----------|----------------------|-----------------|-----------|--------------|
| `book` | Table | `title`, `author`, `status`, `rating` | None - table contains the sole owner's list. | No scoped API; direct local database removal only until the SDD gap is resolved. | Not applicable - single-owner local data. | Indefinite until owner removal or list reset. | None - no dependent rows. |

> TODO: The SDD's retention statement promises removal/reset, but no use case or API supports either operation. Per Habiba's decision, this LLD keeps the four APIs and leaves removal/reset as an upstream scope gap; see 08 §11.2.

## 8.7 Encryption

| Concern | Approach |
|---------|----------|
| At rest | No application-managed encryption design; data stays on the local workstation. |
| In transit | No inter-service network; local browser-to-app and app-to-PostgreSQL transport details are not specified. |
| Key management | Not applicable - no app-managed encryption keys. |
| PII columns | No PII columns are identified in the SDD; the book list is classified as sensitive personal reading-interest data. |

<!-- MASTER: reading-list-lld-master.md | PREV: 04-implementation/reading-list.md | NEXT: 06-api-contracts.md -->
