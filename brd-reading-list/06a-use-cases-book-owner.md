<!--
CHUNK: 06a
TITLE: Detailed Use Cases - Book Owner
PROJECT: Reading List
VERSION: 1.0
DEPENDS_ON: 04, 05
PART OF: BRD - Reading List
SPLIT RULE: One chunk per persona, in the same persona order as chunk 05. UC IDs stay sequential across the whole BRD.
LANGUAGE: Business language only. Steps describe what the actor does and what the system does for them. No technology names or implementation terminology.
-->

# Detailed Use Cases - Book Owner

## UC-01: Add a Book

| | |
|---|---|
| **Primary Actor** | Book Owner |
| **Supporting Actors** | None |
| **Goal** | Add a book to the personal list with its title and optional author name. |
| **Trigger** | The Book Owner wants to record a book. |
| **Phase** | Phase 1 (proposed) |
| **Priority** | High (proposed) |
| **Complexity** | Low (proposed) |

### Why

The Book Owner needs one place to keep books they plan to read or are reading.

### Preconditions

- None.

### Main Flow

1. The Book Owner chooses to add a book.
2. The system asks for the book's title and author name.
3. The Book Owner enters the title and, optionally, the author name.
4. The system records "NA" if the Book Owner leaves the author name blank.
5. The system sets the book's status to Want to read.
6. The system adds the book to the personal list and shows it there.

### Alternate & Exception Flows

- **A1 - Missing title:** At step 3, if the title is missing, the system tells the Book Owner that the title is needed and does not add the book. The Book Owner can enter the title and submit again.

### Business Rules & Constraints

- Every book has a title.
- The author name is optional. If it is omitted, the system records "NA".
- Every new book starts as Want to read.

### Acceptance Criteria

- [ ] Given a title and author name, when the Book Owner adds a book, then the book appears in the personal list with those details.
- [ ] Given a title and no author name, when the Book Owner adds a book, then the book appears in the personal list with "NA" as the author name.
- [ ] Given a title, when the Book Owner adds a book, then its status is Want to read.
- [ ] Given no title, when the Book Owner submits the book, then the system says the title is needed and does not add the book.

### Future Enhancements

- None identified at this time.

### UI/UX

See the global UI/UX Expectations in chunk 11. Wireframe pending.

---

## UC-02: View the Book List

| | |
|---|---|
| **Primary Actor** | Book Owner |
| **Supporting Actors** | None |
| **Goal** | See the books in the personal list, their reading statuses, and ratings for finished books when provided. |
| **Trigger** | The Book Owner wants to review the list. |
| **Phase** | Phase 1 (proposed) |
| **Priority** | High (proposed) |
| **Complexity** | Low (proposed) |

### Why

The Book Owner needs to see which books they want to read, are reading, and have finished.

### Preconditions

- None.

### Main Flow

1. The Book Owner opens the personal book list.
2. The system shows each recorded book's title, author name, and reading status.
3. The system shows a rating for each finished book that has one.

### Alternate & Exception Flows

- **A1 - No books recorded:** At step 2, if the list has no books, the system shows that the list is empty.

### Business Rules & Constraints

- The list shows the title, author name, and reading status for each recorded book.
- The list shows a rating when a finished book has one.

### Acceptance Criteria

- [ ] Given books in the personal list, when the Book Owner opens it, then each book's title, author name, and status are shown.
- [ ] Given a finished book with a rating, when the Book Owner opens the list, then the list shows the rating with that book.
- [ ] Given a finished book without a rating, when the Book Owner opens the list, then the list shows no rating for that book.
- [ ] Given no books in the personal list, when the Book Owner opens it, then the system shows an empty list.

### Future Enhancements

- None identified at this time.

### UI/UX

See the global UI/UX Expectations in chunk 11. Wireframe pending.

---

## UC-03: Change Reading Status

| | |
|---|---|
| **Primary Actor** | Book Owner |
| **Supporting Actors** | None |
| **Goal** | Change a book's reading status. |
| **Trigger** | The Book Owner's progress with a book changes. |
| **Phase** | Phase 1 (proposed) |
| **Priority** | High (proposed) |
| **Complexity** | Low (proposed) |

### Why

The Book Owner needs the list to reflect whether a book is planned, in progress, or finished.

### Preconditions

- The book appears in the personal list.

### Main Flow

1. The Book Owner selects a book in the personal list.
2. The system shows the book's current status and the three available statuses.
3. The Book Owner chooses Want to read, Reading, or Finished.
4. The system shows the chosen status for that book.

### Alternate & Exception Flows

- None identified at this time.

### Business Rules & Constraints

- The Book Owner can change a book to any of the three statuses. The request sets no required order for changes.
- A saved rating remains with the book when its status changes. See chunk 03, Rating.

### Acceptance Criteria

- [ ] Given a book in the personal list, when the Book Owner chooses any available status, then the list shows the chosen status for that book.
- [ ] Given a book with any current status, when the Book Owner changes its status, then all three status choices are available.
- [ ] Given a book with a saved rating, when the Book Owner changes its status, then the rating stays with the book and appears in the list only while the book is Finished.

### Future Enhancements

- None identified at this time.

### UI/UX

See the global UI/UX Expectations in chunk 11. Wireframe pending.

---

## UC-04: Rate a Finished Book

| | |
|---|---|
| **Primary Actor** | Book Owner |
| **Supporting Actors** | None |
| **Goal** | Optionally give a finished book a rating from 1 to 5. |
| **Trigger** | The Book Owner wants to rate a finished book. |
| **Phase** | Phase 1 (proposed) |
| **Priority** | High (proposed) |
| **Complexity** | Low (proposed) |

### Why

The Book Owner may want to remember how they rated a finished book.

### Preconditions

- The book appears in the personal list with status Finished.

### Main Flow

1. The Book Owner selects a finished book.
2. The system shows the current rating, if one exists, and the 1-to-5 rating choices.
3. The Book Owner chooses a rating from 1 to 5.
4. The system shows the chosen rating with the finished book.

### Alternate & Exception Flows

- **A1 - No rating chosen:** If the book has no saved rating, the Book Owner leaves without choosing one. The book remains Finished without a rating.

### Business Rules & Constraints

- A rating is optional.
- The Book Owner can rate a book after it is Finished.
- The rating scale runs from 1 to 5.
- The Book Owner can change a saved rating.

### Acceptance Criteria

- [ ] Given a finished book, when the Book Owner chooses a rating from 1 to 5, then the system shows that rating with the book.
- [ ] Given a finished book with a saved rating, when the Book Owner chooses a different rating, then the system shows the new rating with the book.
- [ ] Given a finished book, when the Book Owner leaves without choosing a rating, then the book remains Finished without a rating.

### Future Enhancements

- None identified at this time.

### UI/UX

See the global UI/UX Expectations in chunk 11. Wireframe pending.

<!-- MASTER: reading-list-brd-master.md | PREV: 05-user-journeys-overview.md | NEXT: 07-users-use-cases-matrix.md -->
