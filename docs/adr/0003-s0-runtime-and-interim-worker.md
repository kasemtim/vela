# ADR-0003: S0 Runtime Stack and Interim Worker Topology

**Status:** Accepted — **2026-07-09**  
**Superseded in part by:** [ADR-0006](0006-polyglot-runtime-and-oss-foundation.md) (D5 Fastify-only API; interim single-worker as **target** topology)  
**Supersedes:** none  
**Relates to:** [ADR-0001](0001-platform-foundation.md),
[ADR-0002](0002-cloud-run-execution.md),
[local-docker-implementation-plan.md](../spec/local-docker-implementation-plan.md)

> **Status:** living (decision record)  
> **As of:** 2026-07-09  
> **See also:** [docs/index.md](../index.md)

## Context

The local Docker implementation plan is ready to start Slice S0 under
`vela-app/`. Two decisions were still open and blocked a clean scaffold:

1. **D5 — HTTP framework** for the API (and CLI client against it).
2. **Worker process shape** — ADR-0001 lists distinct worker *roles*
   (orchestration, generation, validation/preview, render). The local plan
   starts with a **single worker process** for S0. Teams need an explicit
   interim rule so this is not read as abandoning ADR-0001.

D7 (DB access / migrations tool) remains deferred until schema work in S1/S2.

## Decisions

1. **D5 LOCKED: Fastify** on Node.js 22 for `vela-app/apps/api`.
   - Rationale: TypeScript-first, low ceremony, plugin model fits API + later
     CLI against the same HTTP surface; avoids Nest-scale ceremony for PoC.
   - Alternatives considered: Hono (also fine; Fastify chosen for plugin/ecosystem
     familiarity on long-running Node services), Express (older baseline).

2. **Interim topology (S0+ until split is justified):** one Compose `worker`
   process may host multiple ADR-0001 *roles* as **in-process modules**
   (orchestrator / composer / validator / renderer adapters), dispatched by
   job type from the Postgres outbox.
   - **Module boundaries must remain separate** in source
     (`packages/` or worker modules named by role).
   - **Do not** hard-code “single process forever” into public API contracts.
   - Split into separate processes/containers when failure domains, timeouts,
     or dependency weight (e.g. Chromium in render) justify it — aligning with
     ADR-0001 target topology and ADR-0002 Cloud Run Jobs for heavy work.

3. **D7 DEFERRED:** Prisma vs Drizzle vs SQL migrations — decide before S2
   durable intake schema lands. S0 may use a minimal SQL migrate one-shot
   without locking the long-term tool.

## Consequences

- S0 scaffold uses Fastify; changing framework later is an explicit ADR amend.
- Readiness Compose diagrams that list many worker *services* describe the
  **target** capability map; local S0 Compose uses consolidated `worker`
  per this ADR.
- UX/console work is unaffected by D5; console talks HTTP to the API only.

## Checklist

- [x] D5 Fastify
- [x] Single-worker interim documented
- [x] D7 deferred with trigger (before S2 schema)
