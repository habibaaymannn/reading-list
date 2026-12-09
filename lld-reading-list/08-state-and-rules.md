<!--
CHUNK: 08
TITLE: State Machines & Business Rules
PROJECT: Reading List
VERSION: 1.0
DEPENDS_ON: 04
PART OF: LLD - Reading List
-->

# 11. State Machines & Business Rules

## 11.1 Aggregate State Machines

### `Book.status` (table `book`, Reading List module)

**States:** `WANT_TO_READ`, `READING`, `FINISHED`.

```mermaid
stateDiagram-v2
  [*] --> WANT_TO_READ : API-01 add
  WANT_TO_READ --> READING : API-03 change
  WANT_TO_READ --> FINISHED : API-03 change
  READING --> WANT_TO_READ : API-03 change
  READING --> FINISHED : API-03 change
  FINISHED --> WANT_TO_READ : API-03 change
  FINISHED --> READING : API-03 change
```

**Summary:** New books start in `WANT_TO_READ`. API-03 permits any transition among the three named states; a saved rating remains stored when status changes.

**Transition rules:**

| From | Event | To | Guard | Side effect |
|------|-------|----|-------|-------------|
| Not created | API-01 | `WANT_TO_READ` | Valid title and author normalization complete. | Insert Book with null rating. |
| Any named state | API-03 | Any of the three named states | Book exists; supplied status is one of the enum values. | Save status; preserve stored rating. |

> **Invariants enforced at every transition:**
>
> - `title` is nonblank; `author` is non-null and uses `NA` when omitted or blank.
> - `status` is one of `WANT_TO_READ`, `READING`, `FINISHED`.
> - `rating` is null or an integer from 1 to 5.
> - A rating can be set or cleared only while the book is `FINISHED`; changing status does not erase an existing rating.
> - List responses show a saved rating only for a `FINISHED` book.

## 11.2 Cross-Service Business Rules

None - the LLD contains one module and there are no cross-service rules.

> TODO: SDD §17.2 says a book remains until removed or the list is reset, but SDD §§7.3 and 17.3-17.5 define no removal/reset use case or API. Per Habiba's decision, this LLD keeps the four APIs; the SDD owner should reconcile the retention statement and scope before implementation of data removal.

## 11.3 Algorithm Pseudocode (non-trivial only)

None - operations are direct validation, persistence, and response mapping; there is no non-trivial algorithm.

## 11.4 State × Producer × Job Matrix

None - no recurring job selects a state column.

<!-- MASTER: reading-list-lld-master.md | PREV: 07-event-contracts.md | NEXT: 09-cross-cutting.md -->
