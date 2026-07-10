# Backend implementation spec (draft)

> **Status:** **DRAFT — NOT CONFIRMED**  
> **As of:** 2026-07-10  
> **Review:** [../DESIGN-REVIEW.md](../DESIGN-REVIEW.md)  
> **Runtime:** [ADR-0006](../../adr/0006-polyglot-runtime-and-oss-foundation.md)

## Scope

Polyglot backend in `vela-app/` — **Go API + orchestrator**, **Node render worker**,
local Docker first, Cloud Run parity per ADR-0005.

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
  apps/api/                    Go HTTP API
  apps/worker-orchestrator/    Go outbox orchestrator
  apps/worker-render/          Node RendererAdapter host
  apps/cli/                    Go CLI
  apps/api-legacy-node/        Deprecated Fastify (profile legacy-node)
  apps/worker-legacy-node/     Deprecated Node worker
  packages/shared/             Types, constants (console / legacy)
  packages/auth/               JWT/API-key, RBAC (S0.9)
  packages/secrets/            Env + Secret Manager adapter (S0.9)
  packages/renderer-adapter/   Renderer port
  packages/contracts/        Generated from schemas (S1)
```

## Phase alignment

| Phase | Backend deliverable |
|---|---|
| S0.9 | auth middleware, error catalog, `/v1/health/*`, secrets adapter |
| S1 | OpenAPI, contracts package, `/v1/version` |
| S2 | Postgres, submissions, projects, operations |
| S3–S7 | Domain slices per local-docker plan |
