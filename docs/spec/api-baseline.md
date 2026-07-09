# API baseline (MVP)

> **Status:** **DRAFT — NOT CONFIRMED**  
> **As of:** 2026-07-09  
> **Source:** [vela-implementation-readiness.md §7](vela-implementation-readiness.md)  
> **Implements in:** [backend/api-surface.md](backend/api-surface.md), OpenAPI (S1)

## Conventions

- Base path: `/v1`
- S0 transitional health: `GET /health` (no version; removed when `/v1/health/*` only)
- Mutating requests: `Idempotency-Key` header required
- Auth: [ADR-0005](../adr/0005-security-parity-across-environments.md) — all except health
- Errors: [ADR-0004](../adr/0004-s0-gap-closures.md) D12 + [error-catalog.md](backend/error-catalog.md)

## Endpoints (MVP)

| Method | Path | Purpose | Slice | Contract / notes |
|---|---|---|---|---|
| GET | `/health` | S0 smoke | S0 | transitional |
| GET | `/v1/health/live` | Liveness | S0.9 | — |
| GET | `/v1/health/ready` | Readiness (DB) | S2 | — |
| GET | `/v1/version` | Build info | S1 | — |
| **GET** | **`/v1/projects`** | **List projects (proposed OD-2)** | **S2** | **TBD schema** |
| POST | `/v1/submissions` | Create submission | S2 | `submission.schema.json` |
| GET | `/v1/projects/{projectId}` | Project detail | S2 | — |
| GET | `/v1/projects/{projectId}/events` | Event stream / audit | S6 | sanitized |
| POST | `/v1/projects/{projectId}/generate` | Start generation | S3 | — |
| POST | `/v1/source-revisions/{revisionId}/approve` | **Approve gate** | **S4** | — |
| POST | `/v1/source-revisions/{revisionId}/repair` | Repair flow | S4+ | optional MVP |
| POST | `/v1/source-revisions/{revisionId}/render` | Queue render | S5 | — |
| GET | `/v1/render-requests/{renderId}` | Render status | S5 | — |
| POST | `/v1/render-requests/{renderId}/cancel` | Cancel render | S5 | — |
| GET | `/v1/outputs/{outputId}` | Output metadata + locator | S5–S6 | — |
| POST | `/v1/outputs/{outputId}/approve` | Output sign-off | S7 | — |
| GET | `/v1/operations/{operationId}` | Async operation poll | S2+ | `operation.schema.json` |
| POST | `/v1/webhook-endpoints` | Register webhook | S7 | — |

## Async pattern

Mutations returning `202`:

```json
{
  "operation_id": "op_…",
  "status": "pending",
  "poll": "/v1/operations/{operationId}"
}
```

## Review questions

1. Confirm **OD-2**: add `GET /v1/projects` for dashboard?  
2. Preview/findings: separate endpoints or embedded in project GET?  
3. Audit log: dedicated `GET /v1/audit` or only `.../events`?
