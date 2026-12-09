<!--
CHUNK: 14
TITLE: Frontend
PROJECT: Reading List
VERSION: 1.0
PART OF: LLD - Reading List
-->

# 17. Frontend

> **Stack:** Angular standalone 17+ with built-in components and CSS; no additional UI component or state library is approved (03a §6.5.1).

## 17.1 Module / Component Tree

```text
AppComponent
  └── BookListPageComponent
      ├── BookListComponent
      │   └── BookListItemComponent
      ├── AddBookFormComponent
      ├── StatusEditorComponent
      └── RatingEditorComponent
```

**Summary:** One page presents the book list and its add, status, and rating actions. The child components keep each use-case form small and readable.

> Confirm: Component names and the single-page composition are implementation proposals; confirm during frontend implementation.

## 17.2 State Management Boundaries

| Boundary | Mechanism | Examples |
|----------|-----------|----------|
| Form-local state | Angular component state | Add-book fields, selected status, selected rating. |
| Display state | `BookListPageComponent` state | Current books and request state for initial list load. |
| HTTP operations | `BookApiService` using Angular `HttpClient` | List, add, status update, and rating update. |

No shared-state library or client-side cache is proposed. HTTP responses update the visible book list after successful writes.

## 17.3 Routing

| Route | Component | Screen (BRD) | Use cases (BRD) | Guards | Lazy-loaded? |
|-------|-----------|--------------|-----------------|--------|--------------|
| `/books` | `BookListPageComponent` | [READING/MK-01](../brd-reading-list/14-todo.md#mockup-coverage) | [READING/UC-02](../brd-reading-list/06a-use-cases-book-owner.md#uc-02-view-the-book-list) | None - no precondition. | No - single page. |
| `/books/new` | `BookListPageComponent` with add form active | [READING/MK-02](../brd-reading-list/14-todo.md#mockup-coverage) | [READING/UC-01](../brd-reading-list/06a-use-cases-book-owner.md#uc-01-add-a-book) | None - no precondition. | No - single page. |
| `/books/:bookId/status` | `BookListPageComponent` with status editor active | [READING/MK-03](../brd-reading-list/14-todo.md#mockup-coverage) | [READING/UC-03](../brd-reading-list/06a-use-cases-book-owner.md#uc-03-change-reading-status) | None - no precondition. | No - single page. |
| `/books/:bookId/rating` | `BookListPageComponent` with rating editor active | [READING/MK-04](../brd-reading-list/14-todo.md#mockup-coverage) | [READING/UC-04](../brd-reading-list/06a-use-cases-book-owner.md#uc-04-rate-a-finished-book) | Book must be Finished, per BRD UC-04. | No - single page. |

Unknown paths redirect to `/books`.

> Confirm: These route paths and route-driven editor states are LLD proposals; the BRD mockups are still gated. Confirm them when the screens are reviewed.
>
> TODO: BRD TD-04 remains open for supported screen sizes. Do not set breakpoint widths until the BRD owner resolves it.

## 17.3a Inbound Links

None - the BRD lists no inbound links in mockups or sent messages.

## 17.3b Async Action States

| Action | State | UI behavior | Copy source | Focus / announcement |
|--------|-------|--------------|-------------|-----------------------|
| Load book list | Loading | Keep page structure visible and show a simple loading message. | Proposed client copy. | Polite status message. |
| Load book list | Failure | Show a plain-language error and a retry action. | Proposed client copy; wording to align with BRD plain-language requirement. | Focus error heading; assertive message. |
| Add book | Sending | Disable submit while request is pending; retain entered values. | Proposed client copy. | Polite status message. |
| Add book | Validation refusal | Show the message for the title field and keep values. | SDD API-01 error envelope; plain-language message. | Focus title field; assertive message. |
| Add book | Success | Return to list and show the created book. | BRD UC-01 step 6. | Focus list heading; polite announcement. |
| Status update | Sending | Disable status action while request is pending. | Proposed client copy. | Polite status message. |
| Status update | Refused or failure | Keep the last confirmed status and show a plain-language message. | SDD API-03 error envelope or proposed client copy for network failure. | Focus error message; assertive announcement. |
| Rating update | Sending | Disable rating choices while request is pending. | Proposed client copy. | Polite status message. |
| Rating update | Refused or failure | Keep the last confirmed rating and show a plain-language message. | SDD API-04 error envelope or proposed client copy for network failure. | Focus error message; assertive announcement. |

The exact client copy and retry presentation are proposals; visible errors must remain plain-language and omit technical codes (BRD §11).

## 17.3c Idempotent Submissions

None - no endpoint accepts an idempotency key, and the client does not create or send one.

## 17.4 PrimeNG Components Used

None. No PrimeNG dependency is selected; use native Angular templates and CSS.

## 17.5 Theming

| Concern | Choice |
|---------|--------|
| Design tokens | CSS custom properties in the app stylesheet. |
| Primary color | Pink; exact shade is not specified in the BRD. |
| Dark mode | Not specified. |

> Confirm: Keep the visual style simple and creative with a pink primary color; choose the exact pink shade and dark-mode behavior during mockup review (BRD §11).

## 17.6 i18n

English is the only specified language. No i18n dependency or multi-language support is added (BRD §11).

## 17.7 Accessibility

Use semantic HTML controls, labels for form fields, keyboard-operable buttons and status controls, and visible focus. These basic choices support the BRD's ease-of-use expectation.

> Confirm: The BRD does not define a formal accessibility standard or target; confirm whether one is required before implementation.

## 17.8 Form Conventions

- Mark title as required and author as optional, matching API-01.
- Validate title before submission and show the plain-language message required by BRD UC-01.
- Offer only the three SDD status values in the status editor.
- Offer rating values 1-5 and an explicit clear action for Finished books; do not write when the owner leaves an unrated book unchanged.

## 17.9 Component Architecture

Keep HTTP calls and response handling in `BookApiService`; keep display and form composition in Angular components. Use built-in Angular features and CSS without an added component or state library.

## 17.10 Client Mirrors of Server Rules

Not applicable - the UI has no server-enforced time limit, expiry, or countdown.

<!-- MASTER: reading-list-lld-master.md | PREV: 13-testing.md | NEXT: 15-open-questions.md -->
