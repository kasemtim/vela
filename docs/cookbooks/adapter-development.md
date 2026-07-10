# Cookbook: Adapter development

> **Status:** living  
> **As of:** 2026-07-10  
> **Authority:** [ADR-0001](../adr/0001-platform-foundation.md),
> [ADR-0006](../adr/0006-polyglot-runtime-and-oss-foundation.md)

## Purpose

Vela is **upstream-agnostic**. Integrators and OSS contributors extend the
platform through **adapters**, not by changing public contracts in
`docs/contracts/`.

## Adapter types

| Adapter | Plane | Reference impl | Language |
|---|---|---|---|
| `RendererAdapter` | Render | `vela-app/apps/worker-render` | Node.js 22+ |
| `LLMAdapter` | Generation | `vela-app/adapters/llm-openai` (stub) | Python (optional) |

## RendererAdapter

**Job:** Accept a validated Source Bundle + render profile; produce immutable MP4
and provenance metadata. Preview and final render share lineage per ADR-0001.

**Must:**

- Run outside the API process (dedicated `worker-render` service)
- Receive **no secrets** in the browser/page render context
- Block external network from the page context
- Record renderer image digest, font digests, asset digests in output metadata

**Must not:**

- Leak HyperFrames types into `docs/contracts/` or OpenAPI
- Accept arbitrary executable HTML/JS from callers (compiler emits constrained runtime JS)

**Reference:** [HyperFrames](https://github.com/heygen-com/hyperframes) behind
`packages/renderer-adapter` (used by `apps/worker-render`).

## LLMAdapter (optional)

**Job:** Turn structured intake + Creative IR hints into constrained animation
data for the compiler — not raw page HTML from the model.

**Must:**

- Run as a separate process or container invoked by the orchestrator
- Treat model output as **untrusted** until validated against schema
- Stay swappable (OpenAI, Anthropic, local models) without API contract changes

## Adding a new adapter

1. Implement the port interface in `vela-app/adapters/<name>/`
2. Document inputs/outputs with JSON Schema **in the adapter repo path**, not in public contracts
3. Register adapter ID in worker configuration (environment or config file)
4. Add integration test + evidence row in `docs/evidence/`
5. Update [THIRD_PARTY_LICENSES.md](../../THIRD_PARTY_LICENSES.md) if bundling new deps

## OSS contribution path

| Skill | Start here |
|---|---|
| Media / render | `apps/worker-render/README.md` |
| Backend / orchestration | `apps/worker-orchestrator/README.md` |
| ML / generation | `adapters/llm-openai/README.md` |
| API only | `docs/contracts/` + `apps/api/` |

## Related

- [contracts/README.md](../contracts/README.md)
- [api-cli-console-parity.md](../spec/api-cli-console-parity.md)
- [project-context.md](../../project-context.md)
