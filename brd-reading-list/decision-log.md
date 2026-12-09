<!--
TYPE: Decision Log
PROJECT: Reading List
VERSION: 1.0
PART OF: BRD - Reading List
PURPOSE: Single home for clarification answers and decision history; the content chunks hold the resulting requirements.
MAINTENANCE: New decisions are added here. The chunks carry the resulting rules and current requirements.
-->

# Decision Log - Reading List

## How to read

The numbered chunks hold the current requirements. This companion file records how clarifications were answered.

## Clarification register

All 8 clarification questions in this register have been answered.

### Q-01 - BRD author

**Question:** Who is the BRD author?

**Options considered:** The author was not specified in the initial request.

**Decision record, 2026-12-08:** Habiba is the BRD author. Decided by the user.

**Rule home:** [Cover and author](./00-cover-and-changelog.md#reading-list---business-requirements--high-level-design)

### Q-02 - Rating scale

**Question:** What rating scale should the owner use?

**Options considered:** The initial request said only that a rating was optional.

**Decision record, 2026-12-08:** Use a rating scale from 1 to 5. Decided by the user.

**Rule home:** [Rating](./03-definitions-and-domain-concepts.md#rating)

### Q-03 - Changing a saved rating

**Question:** Can the owner change a rating after saving it?

**Options considered:** Allowing changes lets the owner correct a rating later. A fixed rating avoids changes after entry.

**Decision record, 2026-12-08:** The Book Owner can change a saved rating. Decided by the user.

**Rule home:** [Rating](./03-definitions-and-domain-concepts.md#rating)

### Q-04 - Starting status for a new book

**Question:** Which reading status should a newly added book start with?

**Options considered:** Start each book as Want to read, require the owner to choose a status, or leave the starting status unset. The initial request does not choose among these.

**Decision record, 2026-12-08:** A newly added book starts as Want to read. Decided by the user.

**Rule home:** [Reading Status](./03-definitions-and-domain-concepts.md#reading-status)

### Q-05 - Optional author name

**Question:** Is the author name required when adding a book, and what should the app record when it is absent?

**Options considered:** Require the author name or allow it to be blank. If blank, the app could leave it empty or use a stated value. The user specified that the name is optional and that the app records "NA" when omitted.

**Decision record, 2026-12-08:** The author name is optional. When omitted, the app records "NA". Decided by the user.

**Rule home:** [Add a Book](./06a-use-cases-book-owner.md#uc-01-add-a-book)

### Q-06 - Show ratings in the book list

**Question:** When should a rating appear in the book list?

**Options considered:** The initial request said ratings were optional after finishing a book, but did not state whether the list should show them. The user specified that a rating appears when it has been provided for a finished book.

**Decision record, 2026-12-08:** The list shows a rating for a finished book when the owner has provided one. Decided by the user.

**Rule home:** [View the Book List](./06a-use-cases-book-owner.md#uc-02-view-the-book-list)

### Q-07 - Rating retention after a status change

**Question:** Should a saved rating stay with a book if its status changes from Finished?

**Options considered:** OI-01 offered keeping the rating and showing it only while Finished, or clearing it when the book leaves Finished.

**Decision record, 2026-12-08:** Keep the rating with the book when its status changes. Show the rating in the list only while the book is Finished. Decided by the user. This settles OI-01.

**Rule home:** [Rating](./03-definitions-and-domain-concepts.md#rating)

### Q-08 - Web support

**Question:** Which platform should the app support?

**Options considered:** The user clarified that the app should support the web.

**Decision record, 2026-12-08:** The app must support web use. Decided by the user. Specific screen sizes remain open in chunk 11.

**Rule home:** [Responsive Design](./11-summary-and-uiux.md#uiux-expectations)

## Marker register

### BRD author

**Resolution (2026-12-08):** The user named Habiba as the BRD author.

**Rule home:** [Cover and author](./00-cover-and-changelog.md#reading-list---business-requirements--high-level-design)

### Rating scale

**Resolution (2026-12-08):** The user chose a rating scale from 1 to 5.

**Rule home:** [Rating](./03-definitions-and-domain-concepts.md#rating)

### Changing a saved rating

**Resolution (2026-12-08):** The user confirmed that the Book Owner can change a saved rating.

**Rule home:** [Rating](./03-definitions-and-domain-concepts.md#rating)

### Starting status for a new book

**Resolution (2026-12-08):** The user set Want to read as the starting status for each new book.

**Rule home:** [Reading Status](./03-definitions-and-domain-concepts.md#reading-status)

### Primary color

**Resolution (2026-12-08):** The user chose pink as the primary color.

**Rule home:** [UI/UX Expectations](./11-summary-and-uiux.md#uiux-expectations)

## Walkthrough and delegation history

### Action entries

**Part 2 corrections, 2026-12-08:** The user made author names optional, set "NA" for an omitted author name, asked for provided ratings to appear on finished books in the list, set Want to read as the starting status, and confirmed that saved ratings can be changed. Updated chunks 01-06a to match.

**Part 3 review answers, 2026-12-08:** The user accepted OI-01, chose pink as the lead color, and confirmed that the app must support web use. The usability measure, proposed phases and use-case values, and exact web screen sizes remain open.

<!-- MASTER: reading-list-brd-master.md | COMPANION FILE: decision history; not part of the numbered chunk sequence -->
