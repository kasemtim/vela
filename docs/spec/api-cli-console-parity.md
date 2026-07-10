# API / CLI / Console parity matrix

> **Status:** living stub — **As of:** 2026-07-10  
> **Verified:** [mvp-readiness-audit-2026-07-10.md](../evidence/mvp-readiness-audit-2026-07-10.md) — 1/11 rows
> **Authority:** [vela-console-ux.md](vela-console-ux.md) (console routes),
> [vela-implementation-readiness.md §7](vela-implementation-readiness.md) (API),
> [local-docker-implementation-plan.md](local-docker-implementation-plan.md) (slices)  
> **Audit:** [s0-scaffold-audit-2026-07-09.md](../evidence/s0-scaffold-audit-2026-07-09.md) (E-08)

## Purpose

Track that every **operator job** in readiness §12 can be completed via
**Console UI**, **HTTP API**, and **`vela` CLI** with the same outcomes —
parity of *jobs*, not duplicate UX.

**Route rule:** console paths use **`/projects/*`** and **`/operations`**
(readiness §12). API paths use **`/v1/...`** (readiness §7). Do not introduce
`/submissions/*` console routes unless readiness is amended.

## Matrix (fill per slice)

| Operator job | Console route | API endpoint(s) | CLI command | Slice | Status |
|---|---|---|---|---|---|
| Health check | — (shell only S0) | `GET /health` (S0); `GET /v1/health/live` (target) | `vela health` | S0 | ✅ PROVEN (local smoke) |
| Dashboard / queues | `/operations`, `/projects` | TBD in S2 (`GET /v1/projects` or operations list API) | `vela list` | S2+ | ⏳ NOT STARTED |
| New submission | `/projects/new` | `POST /v1/submissions` | `vela submit …` | S2+ | ⏳ NOT STARTED |
| Intake / input | `/projects/{id}/input` | `GET /v1/projects/{projectId}` | `vela show :id` | S2+ | ⏳ NOT STARTED |
| Scene plan review | `/projects/{id}/plan` | `POST /v1/projects/{projectId}/generate` (+ reads) | `vela plan :id` | S3+ | ⏳ NOT STARTED |
| Preview + findings | `/projects/{id}/preview` | preview artifact + findings APIs | `vela preview :id` | S4 | ⏳ NOT STARTED |
| **Approve** (hard gate) | `/projects/{id}/preview` (Approve CTA) | `POST /v1/source-revisions/{revisionId}/approve` | `vela approve :id` | **S4** | ⏳ NOT STARTED |
| Render progress | `/projects/{id}/renders` | `GET /v1/render-requests/{renderId}` | `vela render :id` | S5 | ⏳ NOT STARTED |
| Output QA | `/projects/{id}/output` | `GET /v1/outputs/{outputId}` | `vela output :id` | S5–S6 | ⏳ NOT STARTED |
| Deliver / download | `/projects/{id}/output` | `GET /v1/outputs/{outputId}` (+ deliver) | `vela download :id` | S7 | ⏳ NOT STARTED |
| Sanitized audit log | screen §12 #10 / `/operations` | audit read API (define in S6) | `vela audit` | S6 | ⏳ NOT STARTED |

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
