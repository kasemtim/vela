# Screen ↔ API map

> **Status:** **DRAFT — NOT CONFIRMED**  
> **As of:** 2026-07-09  
> **Routes:** readiness §12, [vela-console-ux.md](../vela-console-ux.md)

| Route | Screen | API calls (primary) | Slice |
|---|---|---|---|
| `/` | Dashboard | `GET /v1/projects` | S2/S6 |
| `/projects/new` | New submission | `POST /v1/submissions` | S2 |
| `/projects/:id` | Project detail | `GET /v1/projects/{id}`, `GET …/events` | S2/S6 |
| `/projects/:id/preview` | Preview | `GET /v1/projects/{id}` (embedded preview URL) | S3 |
| `/projects/:id/approve` | Approve gate | `GET /v1/projects/{id}`, `POST …/source-revisions/{rev}/approve` | **S4** |
| `/projects/:id/render` | Render | `POST …/render`, `GET /v1/render-requests/{id}` | S5 |
| `/projects/:id/output` | Output | `GET /v1/outputs/{id}` | S5–S6 |
| `/settings` | Settings | TBD webhooks/tokens (S7) | S7 |
| `/login` | Login | (client-only until OIDC) | S0.9/S6 |

## Parity check

Every row MUST match [api-cli-console-parity.md](../api-cli-console-parity.md) when matrix is filled.

## Polling screens

| Screen | Poll target |
|---|---|
| Project detail (generating) | `GET /v1/operations/{id}` or project GET |
| Render | `GET /v1/render-requests/{id}` |

## Not in MVP console

- Direct `POST /v1/outputs/{id}/approve` UI — S7 unless folded into output screen
