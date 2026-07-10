# OpenAPI strategy

> **Status:** **DRAFT — NOT CONFIRMED**  
> **As of:** 2026-07-10  
> **Slice:** S1  
> **Authority:** [ADR-0006](../../adr/0006-polyglot-runtime-and-oss-foundation.md),
> [contracts/README.md](../../contracts/README.md)

## Goal

Single generated surface for API docs, console client types, and contract tests
across **Go, TypeScript, and Node** implementations.

## Source of truth (OD-1)

**Phase 1:** `docs/spec/openapi/openapi.yaml` with `$ref` to `docs/contracts/*.schema.json`.

**Phase 2:** Optional `packages/contracts` — Zod schemas generate both JSON Schema and OpenAPI.

## Artifact layout

```text
docs/spec/openapi/
  openapi.yaml          # paths + operationIds (scaffold started 2026-07-10)
  README.md             # this file
docs/contracts/         # domain JSON Schema SSOT
vela-app/apps/api/   # Go reference API
vela-app/apps/console/  # TS client (openapi-typescript)
```

## operationId naming

Match [backend/api-surface.md](../backend/api-surface.md) exactly — enables parity matrix automation.

## Generation targets

| Consumer | Tool |
|---|---|
| TypeScript types | `openapi-typescript` |
| Go server stubs | `oapi-codegen` (proposed) |
| API validation | Go handlers + JSON Schema; legacy Node used Fastify+Ajv |
| CLI | shared types package |

## CI (S1)

- Lint OpenAPI  
- Breaking change check on PR  
- Regenerate types; fail if drift  

## Not in S1

- Public developer portal  
- SDK publish  
