# ADR-0004: S0-Ready Gap Closures

**Status:** Accepted — **2026-07-09**  
**Supersedes:** none  
**Relates to:** [ADR-0003](0003-s0-runtime-and-interim-worker.md),
[local-docker-implementation-plan.md](../spec/local-docker-implementation-plan.md),
[vela-console-ux.md](../spec/vela-console-ux.md)

> **Status:** living (decision record)  
> **As of:** 2026-07-09

## Context

Pre-S0 audit required remaining PROPOSED items and missing contracts
(auth, errors, CLI path, console framework, Compose names) to be locked or
explicitly deferred so scaffold can start without silent assumptions.

## Decisions

### D3 — Local object store — **LOCKED**

- **S0–S1:** filesystem volume (`vela_artifacts` / scratch dirs) only.
- **MinIO (S3 API):** add when a slice needs presigned/S3-shaped APIs (expected
  S2+). Not in S0 Compose.

### D4 — Queue / async — **LOCKED**

- **Postgres transactional outbox + `SKIP LOCKED`** (ADR-0001).
- S0 worker may run an **idle / heartbeat loop** with no real outbox rows yet;
  schema lands with S2. Do not introduce Redis for S0.

### D8 — HyperFrames version pin — **DEFERRED (explicit)**

- **Out of S0.** Pin an exact npm version in the lockfile **before** the real
  `RendererAdapter` integration (S5). Until then, adapter remains an interface
  stub. Do not use floating `latest`.

### D9 — Console framework — **LOCKED**

- **React + Vite** for `vela-app/apps/console`.
- S0 may ship a **static shell** (placeholder home) served from the console
  image; Vite/React app structure is the target and may land in the same tree
  immediately after health shell.

### D10 — CLI location — **LOCKED**

- **`vela-app/apps/cli`** — thin HTTP client against the API (same jobs as
  console). Binary name: `vela` (via package `bin` when published locally).

### D11 — PoC auth (single operator) — **LOCKED for S0; SUPERSEDED by ADR-0005**

- **Historical (S0 smoke only):** no authentication on local Compose API.
- **Current (2026-07-09):** superseded by [ADR-0005](0005-security-parity-across-environments.md).
  Default profile after Slice **S0.9** is `saas-parity` (auth on). Legacy
  `s0-insecure` is opt-in only until removed before Gate C.
- Gate B and deployable MVP **require** auth — see
  [security-baseline-v1.md](../spec/security-baseline-v1.md).

### D12 — API error JSON shape — **LOCKED**

| Stable error body (API replies and CLI parsing):

```json
{
  "error": {
    "code": "string_snake_case",
    "message": "human-readable",
    "details": null,
    "request_id": "string-or-null"
  }
}
```

Success health:

```json
{ "ok": true, "service": "api", "version": "0.0.0-s0" }
```

### Compose project & service names — **LOCKED**

- **Project name:** `vela` (`name: vela` in `deploy/local/compose.yaml`)
- **Containers:** `vela-postgres`, `vela-api`, `vela-worker`, `vela-console`, …
- **Network:** `vela-net` · **Volumes:** `vela-pg-data`, `vela-artifacts`, …

| Compose service | Role |
|---|---|
| `postgres` | PostgreSQL 16 |
| `migrate` | one-shot migrate (no-op OK in S0) |
| `api` | HTTP API (Go per ADR-0006; was Fastify in S0) |
| `worker` | interim multi-role worker (ADR-0003) |
| `console` | operations UI shell |
| `cli` | tools profile — `vela health` |

Published ports (defaults in `.env.example`): API `3000`, console `5173`,
Postgres host `5433` → container `5432`.

## Consequences

- S0 scaffold may proceed under `vela-app/` + `deploy/local/`.
- Cookbook stubs for API/operator fill as endpoints exist; local-dev cookbook
  must match real paths after this ADR.
- D7 remains deferred (ADR-0003) until S1/S2 schema tooling choice.
