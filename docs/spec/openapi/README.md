# OpenAPI strategy

> **Status:** **DRAFT — NOT CONFIRMED**  
> **As of:** 2026-07-09  
> **Slice:** S1

## Goal

Single generated surface for API docs, console client types, and contract tests.

## Source of truth (OD-1)

**Phase 1 (proposed):** Hand-maintain `docs/spec/openapi/openapi.yaml` with `$ref` to `docs/contracts/*.schema.json`.

**Phase 2:** `packages/contracts` — Zod schemas generate both JSON Schema and OpenAPI.

## Artifact layout

```text
docs/spec/openapi/
  openapi.yaml          # paths + operationIds
  README.md             # this file
vela-app/packages/contracts/   # S1 generated types
```

## operationId naming

Match [backend/api-surface.md](../backend/api-surface.md) exactly — enables parity matrix automation.

## Generation targets

| Consumer | Tool |
|---|---|
| TypeScript types | `openapi-typescript` |
| API validation | Fastify `@fastify/swagger` + Ajv |
| CLI | shared types package |

## CI (S1)

- Lint OpenAPI  
- Breaking change check on PR  
- Regenerate types; fail if drift  

## Not in S1

- Public developer portal  
- SDK publish  
