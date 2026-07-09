# ADR-0001: Vela Platform Foundation

**Status:** Accepted for PoC implementation — **still in force as of 2026-07-09**

> **Status:** living (decision record)  
> **As of:** 2026-07-09 (reviewed; no decision change)  
> **See also:** [ADR-0002](0002-cloud-run-execution.md), [docs/index.md](../index.md)

## Context

Vela must receive structured business content and assets, create editable
creative plans, compile executable video source, validate it, render a fixed
portrait output, and retain enough evidence to audit every result.

Generated source is untrusted. Rendering is CPU- and memory-intensive and must
not share the API request lifecycle or LLM credentials.

## Decisions

1. `Creative IR` is the canonical editable representation.
2. `Source Bundle` is the immutable executable representation.
3. Render outputs are derived immutable artifacts.
4. PostgreSQL is the authoritative workflow state.
5. Object storage is the authoritative artifact store.
6. Commands and events are at-least-once; handlers are idempotent.
7. A transactional outbox publishes domain events.
8. Generation, validation, preview, and rendering are asynchronous operations.
9. Generation and rendering use separate workers and identities.
10. The renderer page context receives no secrets and has no external network.
11. HyperFrames is isolated behind `RendererAdapter`.
12. The PoC render profile is fixed at 1080x1920, 30 fps, H.264 MP4,
    `yuv420p`, with AAC audio when audio is present.
13. Source revisions, validation reports, previews, render attempts, and
    outputs are append-only.
14. Preview and final render use the same source, asset, font, runtime, and
    renderer-image lineage.
15. Local execution uses Docker Compose. Cloud execution uses Cloud Run
    Services for API/UI and Cloud Run Jobs for validation/render.

## Local topology

- API and operations UI
- orchestration worker
- generation worker
- validation/preview worker
- render worker
- PostgreSQL
- S3-compatible development object storage

> **Interim deployment note (see [ADR-0003](0003-s0-runtime-and-interim-worker.md)):**
> The *roles* above remain the architecture. For early local Compose (S0), a
> **single `worker` process** may host those roles as in-process modules until
> failure domains justify splitting. This does not remove the role boundaries.

Redis is not required for the first vertical slice. Add it only when measured
queue or event fan-out requirements justify it.

## Cloud topology

- Cloud Run Service: API/UI
- Cloud Run Service: orchestration consumer
- Cloud Run Job: validation execution
- Cloud Run Job: render execution
- Cloud SQL for PostgreSQL
- Google Cloud Storage
- Pub/Sub for domain-event fan-out
- Cloud Tasks for callbacks and delayed commands
- Secret Manager and separate service accounts

## Consequences

- Public domain contracts do not expose HyperFrames types.
- Raw JavaScript generation is disabled in the PoC. The compiler emits runtime
  JavaScript from constrained animation data.
- Cloud readiness cannot be claimed from local Docker evidence.
- A different renderer or execution platform can replace the initial adapters
  without changing submission or workflow contracts.
