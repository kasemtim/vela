# Backend architecture

> **Status:** **DRAFT — NOT CONFIRMED**  
> **As of:** 2026-07-09

## Principles

1. **Same policy local and SaaS** — ADR-0005; no `if (local)` security bypass  
2. **Contracts before handlers** — validate request/response against `docs/contracts/`  
3. **Async by default** — long work returns `202` + `operation_id`  
4. **Append-only revisions** — approve targets `source-revisions`, not projects  

## Request lifecycle

```text
Client → TLS (prod) → Auth middleware → RBAC → Idempotency → Handler
                                                      ↓
                                              Domain service
                                                      ↓
                                              DB / outbox / queue
```

## Layers

| Layer | Responsibility |
|---|---|
| **Transport** | Fastify routes, OpenAPI tags, CORS (console) |
| **Auth** | `packages/auth` — verify token, attach `principal` |
| **Policy** | `authz-matrix` — role × resource checks |
| **Domain** | Projects, submissions, revisions, renders |
| **Persistence** | Postgres (S2+); migrations in `vela-app/db/` |
| **Integration** | Renderer adapter, webhooks, secrets |

## Process model (local)

| Service | Role |
|---|---|
| `api` | HTTP, enqueue outbox |
| `worker` | Outbox poll, render, heartbeat |
| `postgres` | System of record |

## Observability (S0.9+)

- Structured JSON logs (`request_id`, `principal_id`, `operation_id`)  
- `/v1/health/live` — process up  
- `/v1/health/ready` — DB + dependencies (S2)  

## Open questions

- Outbox vs direct queue: document in S2 `outbox.md` (not yet drafted)  
- Webhook signing algorithm: HMAC-SHA256 (proposed, confirm in S7)
