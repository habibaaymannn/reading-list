<!--
CHUNK: 03
TITLE: Definitions & Important Details
PROJECT: Reading List
VERSION: 1.0
DEPENDS_ON: 02
PART OF: BRD - Reading List
LANGUAGE: Business language only. Explain domain concepts as the business understands them - lifecycles, rules, relationships. No data-schema, protocol, or implementation detail; that is owned by the SDD.
-->

# Definitions & Important Details

## Personal Book List

### Overview

The personal book list holds the books the owner wants to track. Each book has a title, an author name, and a reading status. The app records "NA" when the owner omits the author name.

### Reading Status

The owner uses one of three statuses to describe progress:

| Status | Meaning |
|--------|---------|
| Want to read | The owner plans to read the book. |
| Reading | The owner is currently reading the book. |
| Finished | The owner has completed the book. |

The owner can change a book's status among these three choices. The request does not set a required order or restrict which status can follow another. A new book starts as Want to read.

### Rating

After a book is Finished, the owner may give it a rating from 1 to 5. A rating is optional. The owner can change a saved rating. A saved rating stays with its book when its status changes. The book list shows ratings only for books whose status is Finished.

<!-- MASTER: reading-list-brd-master.md | PREV: 02-glossary-assumptions-facts.md | NEXT: 04-scope-and-personas.md -->
