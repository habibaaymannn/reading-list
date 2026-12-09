<!-- TYPE: Decision Log | PROJECT: Reading List | VERSION: 1.1 -->
# Decision Log - Reading List

## Pre-SDD record
**Drafting basis, 2026-12-09:** Habiba accepted loading the matching Pre-SDD v1.1 after G3 approval. It is the locked source for numbers and shape; the SDD retains ownership of its architecture style, detailed design, products, and implementation choices.

## Scope decisions
**Confirmed by Habiba, 2026-12-08:** No authentication, dedicated security design, runtime configuration, or observability is needed. No deployment is planned. The app is for local practice.

## Architecture questionnaire record
Unanswered choices remain unknown. A modular monolith with a single Reading List module is proposed based on the small scope; not yet confirmed.

| Question | State | Evidence |
|---|---|---|
| Stage, team count, load/availability | Unknown | BRD gives no delivery or scale measures. |
| Architecture style | Proposed modular monolith | Four related use cases; no separate module needs are stated. |
| Stack | Confirmed | Habiba kept Java/Spring Boot, Angular standalone, and PostgreSQL. |

## Ecosystem selection
**Confirmed by Habiba, 2026-12-08 (OI-01):** Java/Spring Boot backend, Angular standalone frontend, and PostgreSQL persistence for practice.



**Confirmed by Habiba, 2026-12-08 (OI-02):** Usability remains qualitative: the app should be easy to read and use.


**Confirmed by Habiba, 2026-12-08 (OI-03):** The owner can clear a saved rating; API and module design updated.

**Accepted by Habiba, 2026-12-09 (OI-04):** The rating workflow includes a branch to clear an existing rating while retaining the option to leave an unrated book unchanged.

**Accepted by Habiba, 2026-12-09 (OI-05):** Each of the four proposed browser-to-application routes has its own API contract in §15. Authentication remains out of scope per the existing scope decision.

