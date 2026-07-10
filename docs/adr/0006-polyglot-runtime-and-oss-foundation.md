# ADR-0006: Polyglot Runtime and Open-Source Foundation

**Status:** Accepted — **2026-07-10**  
**Supersedes:** [ADR-0003](0003-s0-runtime-and-interim-worker.md) decisions **D5** (Fastify-only API) and **interim single-worker** topology as the **target** local/cloud shape  
**Relates to:** [ADR-0001](0001-platform-foundation.md),
[ADR-0002](0002-cloud-run-execution.md),
[ADR-0005](0005-security-parity-across-environments.md)

> **Status:** living (decision record)  
> **As of:** 2026-07-10  
> **See also:** [docs/contracts/README.md](../contracts/README.md),
> [adapter-development.md](../cookbooks/adapter-development.md)

## Context

Vela will be **public and open-source** (Apache-2.0). The team is not rushing
MVP delivery and can invest in a **contract-first, polyglot** implementation that
matches [ADR-0001](0001-platform-foundation.md) worker boundaries from the start
instead of consolidating roles in a single Node process ([ADR-0003](0003-s0-runtime-and-interim-worker.md)).

ADR-0001 already defines language-agnostic boundaries:

- Public HTTP API and domain contracts
- Postgres workflow state + transactional outbox
- Object storage for artifacts
- Separate worker roles and identities
- `RendererAdapter` and LLM adapters behind ports

The reference renderer ([HyperFrames](https://github.com/heygen-com/hyperframes))
requires **Node.js ≥ 22**. That constraint applies only to the **render plane**,
not the entire platform.

## Decisions

### 1. Contract SSOT (language-neutral)

1. **`docs/contracts/`** — JSON Schema for domain artifacts (Creative IR, Source
   Bundle, Submission, Operation, events).
2. **`docs/spec/openapi/openapi.yaml`** — HTTP `/v1` surface; `$ref` domain schemas
   where applicable.
3. **CI** — breaking-change checks on contracts before implementation merges.
4. **No business rules** duplicated across languages without generated types or
   schema validation at boundaries.

### 2. Language per failure domain (polyglot reference stack)

| Plane | Component | Language | Rationale |
|---|---|---|---|
| **Control** | HTTP API | **Go** | OSS infra adoption, Cloud Run efficiency, auth/policy layer |
| **Control** | CLI (`vela`) | **Go** | Single static binary for operators and CI |
| **Control** | Orchestrator worker | **Go** | Outbox consumer, idempotency, concurrency |
| **Control** | Validation worker | **Go** | CPU-bound, sandbox-friendly; split from render |
| **Human** | Operations console | **TypeScript + React** | Web UI; contributor pool |
| **Render** | Render worker + reference `RendererAdapter` | **Node.js 22 + TypeScript** | HyperFrames runtime |
| **Generation** | Reference LLM adapter (optional) | **Python** | Provider ecosystem; **adapter only**, not core |

**Rule:** one primary language per **deployable service**. No mixed-language
business logic inside a single process.

### 3. Topology — ADR-0001 roles from day one

Local Compose and cloud targets use **separate services** per ADR-0001 role
(orchestration, validation, render) instead of a consolidated interim worker.

```text
api (Go) ──► postgres + outbox
worker-orchestrator (Go) ──► claims jobs, dispatches adapters
worker-validate (Go)       ──► validation / preview prep (S4+)
worker-render (Node)       ──► RendererAdapter / HyperFrames
console (TS)               ──► HTTP to API only
```

Legacy Node `apps/api-legacy-node`, `apps/worker-legacy-node`, `apps/cli-legacy-node`
remain in-repo under **legacy-node** Compose profile until removed.

### 4. Adapter extension surface (OSS)

Community and integrators extend Vela via **adapters**, not by forking core:

- `RendererAdapter` — render profile + artifact lineage
- `LLMAdapter` — generation behind constrained compiler output
- Adapter contracts documented in [adapter-development.md](../cookbooks/adapter-development.md)

Public API and domain schemas **must not** expose HyperFrames or provider-specific types.

### 5. ADR-0003 carry-forward

- **D7** (migrations tool) — still deferred until S2 schema; Go services use the
  same Postgres instance and migration job.
- Fastify/Node API was S0 scaffold only; **Go API is the forward path**.

### 6. Repository naming (domain-first)

Folders and Compose **service names** use **capabilities**, not languages:

| Name | Meaning |
|---|---|
| `apps/api` | HTTP API (Go — see README + `go.mod`) |
| `apps/cli` | Operator CLI (Go) |
| `apps/worker-orchestrator` | Orchestration worker (Go) |
| `apps/worker-render` | Render worker (Node — HyperFrames) |
| `apps/*-legacy-node` | Deprecated Node scaffold |

Docker images: `vela/api:local`, not `vela/api-go:local`. Runtime is recorded in
Compose label `com.vela.runtime` (`go`, `node`, `typescript`).

## Consequences

- `vela-app/` uses **domain-first** layout (`apps/api`, `apps/cli`,
  `apps/worker-orchestrator`, `apps/worker-render`, `apps/console`).
  Runtime language is documented per README and Compose labels (`com.vela.runtime`),
  not in folder suffixes. Legacy Node scaffold: `apps/*-legacy-node`.
- CI runs **Go test**, **pnpm test** (console/render), and Compose integration smoke.
- Contributors choose a service via [CONTRIBUTING.md](../../CONTRIBUTING.md) and
  per-app README files.
- Changing the language map requires an ADR amend (not drive-by rewrites).

## Checklist

- [x] Contract SSOT documented (`docs/contracts/README.md`)
- [x] OpenAPI scaffold (`docs/spec/openapi/openapi.yaml`)
- [x] Adapter cookbook (`docs/cookbooks/adapter-development.md`)
- [x] Go API / CLI / orchestrator scaffold
- [x] Node render worker scaffold
- [x] Compose default stack → polyglot services
- [ ] Remove `legacy-node` profile after parity harness passes (future slice)
