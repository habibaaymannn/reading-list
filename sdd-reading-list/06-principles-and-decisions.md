<!-- CHUNK: 06 | PROJECT: Reading List | VERSION: 1.1 -->
# 9. Architecture Principles
| ID | Principle | Application |
|---|---|---|
| AP-01 | Clear ownership | Reading List module owns list behavior in proposed design. |
| AP-02 | Simple boundaries | Keep one deployable unless a requirement justifies separation. |
| AP-03 | Validate required data | Book title is required; use plain-language errors. |
| AP-04 | Preserve stated behavior | New books start Want to read; ratings are optional for finished books. |
| AP-05 | Avoid unsupported integrations | No external system is specified. |
| AP-06 | Protect user data | Keep the sensitive personal list local and single-user; no dedicated app security design is in scope ([PSDD/DAT-03.1](../pre-sdd-reading-list/03d-register-data.md#dat-03), [PSDD/BUS-07.1](../pre-sdd-reading-list/03a-register-business.md#bus-07)). |

# 10. Architectural Decisions
| ID | Status | Decision | Why | How | Consequences | Alternatives |
|---|---|---|---|---|---|---|
| ADR-01 | Proposed | Modular monolith for practice. | One user and four related use cases; no independent scaling need stated. | One deployable and one Reading List module. | Simple practice scope; hosting and scale unverified. | Unstructured single app or separate services; neither selected. |

ADR-01 is not accepted. Questionnaire answers remain open.

<!-- MASTER: reading-list-sdd-master.md | PREV: 05a-infrastructure-and-network.md | NEXT: 07-cross-cutting-concerns.md -->
