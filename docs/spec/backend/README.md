# Backend implementation spec (draft)

> **Status:** **DRAFT — NOT CONFIRMED**  
> **As of:** 2026-07-09  
> **Review:** [../DESIGN-REVIEW.md](../DESIGN-REVIEW.md)

## Scope

Fastify API + worker in `vela-app/` — local Docker first, Cloud Run parity per ADR-0005.

## Documents

| Doc | Slice focus |
|---|---|
| [architecture.md](architecture.md) | Layers, packages, lifecycle |
| [api-surface.md](api-surface.md) | Endpoint table + contracts |
| [authz-matrix.md](authz-matrix.md) | RBAC matrix |
| [error-catalog.md](error-catalog.md) | Stable error codes |
| [auth-middleware.md](auth-middleware.md) | Auth modes S0.9+ |

## Package map (target)

```text
vela-app/
  apps/api/           Fastify HTTP
  apps/worker/        Outbox consumer, render
  apps/cli/           vela CLI (parity)
  packages/shared/    Types, constants
  packages/auth/      JWT/API-key, RBAC (S0.9)
  packages/secrets/   Env + Secret Manager adapter (S0.9)
  packages/contracts/ Generated from schemas (S1)
```

## Phase alignment

| Phase | Backend deliverable |
|---|---|
| S0.9 | auth middleware, error catalog, `/v1/health/*`, secrets adapter |
| S1 | OpenAPI, contracts package, `/v1/version` |
| S2 | Postgres, submissions, projects, operations |
| S3–S7 | Domain slices per local-docker plan |
