<!-- CHUNK: 05 | PROJECT: Reading List | VERSION: 1.1 -->
# 8.4 Workflows

## 8.4.1 Add a Book
Source: [READING/UC-01](../brd-reading-list/06a-use-cases-book-owner.md#uc-01-add-a-book).
```mermaid
flowchart TD
  A[Enter title and optional author] --> B{Title present?}
  B -- No --> C[Show plain-language error]
  B -- Yes --> D[Use NA if author omitted]
  D --> E[Set Want to read]
  E --> F[Save and show in list]
```

## 8.4.2 View the Book List
Source: [READING/UC-02](../brd-reading-list/06a-use-cases-book-owner.md#uc-02-view-the-book-list).
```mermaid
flowchart TD
  A[Open list] --> B{Any books?}
  B -- No --> C[Show empty state]
  B -- Yes --> D[Show title, author, status]
  D --> E[Show rating for finished books when present]
```

## 8.4.3 Change Reading Status
Source: [READING/UC-03](../brd-reading-list/06a-use-cases-book-owner.md#uc-03-change-reading-status).
```mermaid
flowchart TD
  A[Select book] --> B[Choose one of three statuses]
  B --> C[Save status]
  C --> D[Show updated status; retain rating]
```

## 8.4.4 Rate a Finished Book
Source: [READING/UC-04](../brd-reading-list/06a-use-cases-book-owner.md#uc-04-rate-a-finished-book).
```mermaid
flowchart TD
  A[Select finished book] --> B{Already has a rating?}
  B -- Yes --> C{Choose 1 to 5 or clear?}
  C -- Rating --> D[Save or replace rating]
  C -- Clear --> E[Remove saved rating]
  B -- No --> F{Choose rating 1 to 5?}
  F -- Yes --> D
  F -- No --> G[Leave unrated]
```

# 8.5 Sequence
```mermaid
sequenceDiagram
  actor Owner as Book Owner
  participant Web as Web interface
  participant App as Reading List module
  participant Store as PostgreSQL relational store
  Owner->>Web: Select an action
  alt Add a book
    Web->>App: API-01 POST /api/books
  else View the list
    Web->>App: API-02 GET /api/books
  else Change status
    Web->>App: API-03 PATCH /api/books/{bookId}/status
  else Set or clear rating
    Web->>App: API-04 PUT /api/books/{bookId}/rating
  end
  App->>Store: Read or save
  Store-->>App: Result
  App-->>Web: Outcome
  Web-->>Owner: Updated list or message
```
**Summary:** Proposed single-module flow; detailed API contracts are part 2.

<!-- MASTER: reading-list-sdd-master.md | PREV: 04-architecture-style-and-diagrams.md | NEXT: 05a-infrastructure-and-network.md -->
