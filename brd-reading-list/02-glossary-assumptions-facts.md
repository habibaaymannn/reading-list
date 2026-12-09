<!--
CHUNK: 02
TITLE: Glossary, Assumptions, Facts, Challenges & Dependencies
PROJECT: Reading List
VERSION: 1.0
DEPENDS_ON: 01
PART OF: BRD - Reading List
-->

# Glossary

| Term | Definition |
|------|-----------|
| Book | An item in the personal list, identified by title and author name. If the owner omits the author name, the app records "NA". |
| Reading status | The book's place in the owner's reading progress: Want to read, Reading, or Finished. |
| Rating | An optional value from 1 to 5 that the owner gives a book after finishing it. |

---

# Assumptions / Constraints

1. **One owner**; one person uses the app to manage their own list.
2. **Book details**; each new book has a title. The author name is optional. If omitted, the app records "NA".
3. **Three statuses**; the app uses Want to read, Reading, and Finished.
4. **Starting status**; every new book starts as Want to read.
5. **Optional rating**; the owner may rate a book after marking it Finished, using the 1-to-5 scale. The owner can change a saved rating.
6. **No accounts or sharing**; the app does not need user accounts or shared lists.

---

# Facts

1. The requested app is for one person and must support web use.
2. Each book has a title. The author name is optional and is recorded as "NA" when omitted.
3. The requested statuses are Want to read, Reading, and Finished.
4. A new book starts as Want to read.
5. A rating is optional, applies after a book is finished, uses a 1-to-5 scale, and can be changed.
6. Accounts and sharing are not needed.

---

# Challenges

1. Not applicable for this release.

---

# Dependencies

| Dependency | Type | Owner | Status | Needed before | Notes |
|-----------|------|-------|--------|---------------|-------|
| None identified | - | - | - | - | The requested app has no stated external dependency. |

<!-- MASTER: reading-list-brd-master.md | PREV: 01-executive-summary-and-context.md | NEXT: 03-definitions-and-domain-concepts.md -->
