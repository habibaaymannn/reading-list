<!--
CHUNK: 07
TITLE: Users & Use Cases Matrix
PROJECT: Reading List
VERSION: 1.0
DEPENDS_ON: 04, 05, 06a
PART OF: BRD - Reading List
PURPOSE: One consolidated view of who is allowed to do what. Every persona from chunk 04 is a column; every use case from chunks 05/06 is a row. The matrix is derived from the Actor fields of the detailed use cases and must never contradict them.
CONSISTENCY RULES: Every active UC ID from chunk 05 appears exactly once as a row. Every persona from chunk 04 appears exactly once as a column. A Yes cell matches the UC's Primary or Supporting Actor. Conditional access gets a numbered footnote.
-->

# Users & Use Cases Matrix

> **How to read.** Rows are the use cases of the system; columns are the users. **Yes** means the user can perform the use case. **-** means the user cannot perform it. External parties are not users and do not appear as columns.

| Use Case | Book Owner |
|----------|:----------:|
| UC-01 Add a Book | Yes |
| UC-02 View the Book List | Yes |
| UC-03 Change Reading Status | Yes |
| UC-04 Rate a Finished Book | Yes |

<!-- MASTER: reading-list-brd-master.md | PREV: 06a-use-cases-book-owner.md | NEXT: 08-integrations.md -->
