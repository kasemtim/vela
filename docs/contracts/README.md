# Vela public contracts (SSOT)

> **Status:** living  
> **As of:** 2026-07-10  
> **Authority:** [ADR-0001](../adr/0001-platform-foundation.md) domain model,
> [ADR-0006](../adr/0006-polyglot-runtime-and-oss-foundation.md) polyglot runtime

## Purpose

**Language-neutral** source of truth for Vela's public domain and HTTP API.
Implementations in Go, TypeScript, Node, and Python **validate against** these
artifacts — they do not redefine types locally.

## Layout

```text
docs/contracts/
  README.md                 # this file
  submission.schema.json    # intake payload
  creative-ir.schema.json   # editable creative plan
  source-bundle.schema.json # immutable executable bundle
  operation.schema.json     # async operation envelope
  fixtures/                 # valid + invalid examples

docs/spec/openapi/
  openapi.yaml              # HTTP /v1 paths + operationIds
  README.md                 # codegen and CI strategy
```

## Versioning

- Schema `$id` URLs use `https://vela.local/schemas/<name>/<version>`.
- Breaking changes require a new schema version and an ADR or decision note.
- OpenAPI `info.version` tracks the **HTTP contract bundle**, not product marketing version.

## Code generation (by consumer)

| Consumer | Source | Tool (target) |
|---|---|---|
| Go API / workers | `openapi.yaml` + schemas | `oapi-codegen` or hand-validated `jsonschema` |
| TypeScript console | `openapi.yaml` | `openapi-typescript` |
| CLI | `openapi.yaml` | Go types from same generator as API |
| Contract tests | `fixtures/` | CI validates all fixtures against schemas |

## Rules

1. **Upstream-agnostic** — no HyperFrames, LLM vendor, or legacy product names in schemas.
2. **Append-only workflow artifacts** — revisions, renders, outputs are new records, not overwrites.
3. **Parity** — every operator job in [api-cli-console-parity.md](../spec/api-cli-console-parity.md)
   maps to an `operationId` in OpenAPI.
4. **Adapters** — renderer/LLM IO types live in adapter packages, not in `docs/contracts/`.

## Related

| Doc | Role |
|---|---|
| [adapter-development.md](../cookbooks/adapter-development.md) | Renderer + LLM adapter ports |
| [glossary.md](../spec/glossary.md) | Domain terms |
| [api-baseline.md](../spec/api-baseline.md) | MVP endpoint inventory |
