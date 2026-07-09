# API / CLI / Console parity matrix

> **Status:** living stub — **As of:** 2026-07-09  
> **Authority:** [vela-console-ux.md §7](vela-console-ux.md),
> [local-docker-implementation-plan.md § API/CLI parity](local-docker-implementation-plan.md)  
> **Audit:** [s0-scaffold-audit-2026-07-09.md](../evidence/s0-scaffold-audit-2026-07-09.md) (E-08)

## Purpose

Track that every **operator job** in readiness §12 can be completed via
**Console UI**, **HTTP API**, and **`vela` CLI** with the same outcomes —
parity of *jobs*, not duplicate UX.

## Matrix (fill per slice)

| Operator job | Console route | API endpoint(s) | CLI command | Slice | Status |
|---|---|---|---|---|---|
| Health check | — (shell only S0) | `GET /health` | `vela health` | S0 | ✅ PROVEN (local smoke) |
| New submission | `/submissions/new` | `POST /submissions` | `vela submit …` | S2+ | ⏳ NOT STARTED |
| List queue | `/` | `GET /submissions` | `vela list` | S2+ | ⏳ NOT STARTED |
| Submission detail | `/submissions/:id` | `GET /submissions/:id` | `vela show :id` | S2+ | ⏳ NOT STARTED |
| Preview review | `/submissions/:id/preview` | `GET …/preview` | `vela preview :id` | S4+ | ⏳ NOT STARTED |
| Approve render | approval UX | `POST …/approve` | `vela approve :id` | S7 | ⏳ NOT STARTED |
| Render status | `/jobs/:id` | `GET /jobs/:id` | `vela job :id` | S5+ | ⏳ NOT STARTED |
| Download output | `/output/:id` | `GET …/artifact` | `vela download :id` | S7 | ⏳ NOT STARTED |
| Audit log | `/audit` | `GET /audit` | `vela audit` | S7 | ⏳ NOT STARTED |

## Acceptance (Gate B)

For each row marked complete:

1. Same domain state transition from all three surfaces.  
2. Same error codes (ADR-0004 envelope) on failure.  
3. **Authenticated** access required (ADR-0005 D14) — parity tests use valid tokens.  
4. Automated test or recorded evidence in `docs/evidence/`.  
5. Console does not bypass API (no direct DB/renderer calls).

## Test harness (planned)

- `vela-app/tests/parity/` — shared fixtures; run job via API + CLI; Playwright
  for console path (S6+).
