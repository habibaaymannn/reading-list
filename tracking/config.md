# Tracking config

| Key | Value |
|---|---|
| Code root | . |
| Docs root | .. |
| Board | ../unifier-status.md |
| Current phase | READING: P1 |
| Commit trailer | Task: <KEY/T-NNN>; tracking-only commits of no single task: Tracking: <reason> |

> Init note: this repository currently contains design documents and tracking files; application source will live under `implementation/`. The Git repository is initialized, but no application source or build files exist yet. Resolve the listed document prerequisites before starting affected tasks.

## Audit checks

| Check | Command | Layer |
|---|---|---|
| Migrations valid | - (no migration tool or app source found) | db |
| API spec diff | - (no API spec or app source found) | api |
| Frontend types | - (no frontend package/build files found) | ui |
| Log/security rules | - (no app source or security scanner config found) | logs, security |

## Preflight

| Item | Value |
|---|---|
| Compose file | - |

## Always-run tests

| Test class | Why |
|---|---|

## Verify worktree

| Item | Value |
|---|---|
| Path | - (no Git repository found) |

## Delivery

| Item | Value |
|---|---|
| Push after Done | ask |

## Doc updates (doc-impact-rules.md § 4)

| Item | Value |
|---|---|
| LLD | auto |
| SDD | auto |
| BRD | ask |
| SoW | ask |
| Docs repo | .. (worker commits there with `Docs: KEY/DU-NNN`; never pushes) |

## Features

| Key | BRD master | SDD §7.3 | LLD master | LLD 04-implementation | Baseline (BRD / SDD / LLD) | Mode |
|---|---|---|---|---|---|---|
| READING | ../reading-list/brd-reading-list/reading-list-brd-master.md | ../reading-list/sdd-reading-list/03-users-and-use-cases.md#73-use-case-traceability | ../reading-list/lld-reading-list/reading-list-lld-master.md | ../reading-list/lld-reading-list/04-implementation/reading-list.md | v1.0 / v1.1 / v1.0 | layer |
