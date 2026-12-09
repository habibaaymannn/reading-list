# Implementation history

Rebuilt by `preflight.py --history` from git `Task:` trailers, the start clock, task cards, pre-flight and audit reports, lessons.md and gaps.md. Do not edit: every run rebuilds it. Each fact links to its source.

- **Span**: start → last commit with the task's trailer. Start is the `start` clock when stamped (`clock`), else the task's first commit (`first commit`: time spent before that commit is not seen).
- **Active**: span minus pauses longer than 30 min between recorded events. Elapsed time, not focused time.
- **Over**: span above 20 min (`History threshold (min)` in config.md).

## Speed

Per ISO week (the Monday): tasks by their start, pre-flight reports by their date. A report is one pre-flight run that reached the tests. Compare the weeks after a change to the skill with those before.

| Week | Tasks | Median active | Pre-flights / task | Audits / task | First audit passed | Pre-flight reports | Suites deferred | Suite runs | Suite rows reused | Mutation reused |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-07 | 1 | 41m | 1.00 | 1.00 | 100% (1 of 1) | - | - | - | - | - |
| **All** | 1 | 41m | 1.00 | 1.00 | 100% (1 of 1) | 0 | - | 0 | - | - |
| Last 20 tasks | 1 | 41m | 1.00 | 1.00 | 100% (1 of 1) | - | - | - | - | - |

## Tasks

| Task | Slice / phase | Risk | Size | Status | Start (source) | Span | Active | Over | Commits | Audits | Pre-flight (FAIL) | Lessons | Gaps |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [READING/T-001](READING/tasks/T-001-spring-boot-scaffold.md) | - | high | M (one session) | Done | 2026-12-09 16:37 (clock) | 72m | 41m | **yes** | 5 | [PASS](READING/audits/T-001-audit-1.md) | 1 (0) | - | 0 |

## Over 20 min: recorded signals

Counted from the files above; the cause of each signal is in the linked report or lesson.

| Task | Span | Active | Signals |
|---|---|---|---|
| READING/T-001 | 72m | 41m | paused ×1 (31m) |

## Problems per task

Audit FAILs, pre-flight FAIL checks, and the lessons whose trigger cites the task (root cause and the rule adopted as the solution, with how often it recurred).

## Root causes across tasks

From the lessons.md Root cause column; counted, not judged.

| Root cause | Tasks | Count |
|---|---|---|
