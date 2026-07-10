# Vela Video Platform

[![License: Apache 2.0](https://img.shields.io/badge/License-Apache_2.0-blue.svg)](LICENSE)
[![Status: PoC](https://img.shields.io/badge/status-local%20PoC-orange.svg)](docs/spec/vela-implementation-readiness.md)

Vela is a standalone operations platform that turns structured content and
digital assets into reviewed, verified **9:16 portrait video** outputs.

Vela's public contracts and domain model are deliberately decoupled from any
*specific* upstream content system, AI provider, or rendering engine — each sits
behind a private adapter and never appears in the public API or domain model.
The reference integration evaluates a pluggable rendering engine
([HyperFrames](https://github.com/heygen-com/hyperframes)) behind the renderer
adapter boundary; it can be swapped without changing the public contracts.

> **Status:** living overview — **As of:** 2026-07-09  
> Vela is at the **local proof-of-concept** stage. Product code lives under
> **`vela-app/`** (S0 scaffold); security parity across local and Cloud Run is
> defined in [ADR-0005](docs/adr/0005-security-parity-across-environments.md).
> Cloud validation remains **blocked** on a Google Cloud proof environment
> (Gate C).  
> See [implementation readiness](docs/spec/vela-implementation-readiness.md),
> [security baseline v1](docs/spec/security-baseline-v1.md),
> [project context](project-context.md), and [docs index](docs/index.md).

## What Vela does

Vela owns the pipeline from a submission to a delivered, QA-verified video:

```text
Submission
  -> Intake & asset normalization
  -> Creative planning
  -> Source generation
  -> Validation & inspection
  -> Preview & human review
  -> Rendering
  -> Output QA
  -> Delivery
```

Every artifact in this chain is append-only and fully provenance-tracked
(parent IDs, SHA-256 digests, schema versions, renderer image digest, asset and
font digests, locale, seed, and render profile). No revision or render attempt
is ever overwritten.

## PoC scope

| Aspect | Constraint |
|---|---|
| Output profile | `portrait-h264-v1` |
| Canvas | 1080 × 1920 |
| Frame rate | 30 fps |
| Codec | H.264 MP4, `yuv420p`, AAC when audio is present |
| Max duration | 30 seconds |
| Languages | Thai and English |
| Assets | Images, short clips, audio, captions, bundled fonts |
| Providers | One LLM provider, one renderer adapter |
| Workflow | One human operator (RBAC `operator`; [ADR-0005](docs/adr/0005-security-parity-across-environments.md)), human approval before final render |
| Execution | Local Docker Compose; Google Cloud Run (validation pending) |

**Non-goals (PoC):** general-purpose video editor, raw JavaScript authoring by
external callers or the LLM, multiple aspect ratios, multi-tenant billing,
template marketplace, social publishing, real-time collaboration, autonomous
publishing, multiple production renderers, and production DR/HA.

## Architecture at a glance

```text
External System / Console
        |
        v
      Vela API ──► PostgreSQL (workflow & provenance authority)
        |          Transactional outbox ──► domain events
        v
   Orchestrator
   ├─ Composer        (Creative IR -> immutable source bundle)
   ├─ Validator       (static policy, browser inspection, preview)
   ├─ Render Executor (immutable bundle -> staged media)
   └─ Output Verifier (media integrity & QA)
        |
        v
   Artifact Store (immutable object persistence)
```

Key boundaries:

- **`Creative IR`** is the canonical editable representation.
- **`Source Bundle`** is the immutable executable representation.
- The renderer page context receives **no secrets** and has **no external
  network access**. Generated source is treated as untrusted.
- HyperFrames is isolated behind `RendererAdapter`; a different renderer can
  replace it without changing submission or workflow contracts.

See [ADR-0001](docs/adr/0001-platform-foundation.md) for the full set of
foundational decisions, and [ADR-0002](docs/adr/0002-cloud-run-execution.md)
for the Cloud Run execution model.

## Repository layout

```text
project-context.md   AI/human onboarding + gate narrative
docs/
  index.md      Documentation map
  adr/          Architecture decision records
  spec/         Implementation-readiness, cloud-run plan, local Docker plan,
                security parity plan, security baseline v1
  contracts/    JSON Schemas (source bundle, creative IR, submission,
                operation) + fixtures
  evidence/     Proof evidence registry and reports
  research/     Upstream renderer evaluation (dated snapshot)
spikes/
  renderer-local/    Runnable local portrait + Thai render proof (Slice 0)
  cloud-run-render/  Cloud Run render spike (Slice 0.5) scaffolding
vela-app/            Product source — polyglot (ADR-0006): api, workers, console, cli
deploy/local/      Local stack (`compose.yaml`, project name **vela**)
Makefile           `make up` / `make health` / `make test`
docs/contracts/    JSON Schema SSOT + OpenAPI in docs/spec/openapi/
```

> **MVP note (2026-07-09):** local PoC must deliver readiness §12 operations
> UX/UI **and** API/CLI job parity under Docker Compose, with **the same
> security policy as Cloud Run** ([ADR-0005](docs/adr/0005-security-parity-across-environments.md)).
> Product code belongs in `vela-app/` only. Slice **S0.9** (security uplift)
> precedes feature work (S1+).
>
> ```bash
> make up && make health
> ```

## Local renderer proof

A runnable fixture proving local functional compatibility (portrait
composition, Thai font shaping, CSS animation capture, MP4 production, output
metadata inspection) lives in
[`spikes/renderer-local`](spikes/renderer-local/README.md). Retained outputs
are under `spikes/renderer-local/output/`. Evidence report:
[`docs/evidence/local-renderer-proof-2026-06-07.md`](docs/evidence/local-renderer-proof-2026-06-07.md).

> This proof demonstrates **local** functionality only (`arm64`, screenshot
> fallback). It does **not** prove Cloud Run compatibility, network isolation,
> non-root execution, or linux/amd64 BeginFrame determinism. Those remain
> blocked on a GCP proof environment (Gate C).

## Contracts

Draft v1 JSON Schemas are published under
[`docs/contracts/`](docs/contracts/):

- `submission.schema.json` — public submission contract (+ valid/invalid fixtures)
- `creative-ir.schema.json` — canonical editable representation
- `source-bundle.schema.json` — immutable executable representation
- `operation.schema.json` — async operation envelope

## Readiness gates

| Gate | Meaning | State (as of 2026-07-09) |
|---|---|---|
| **A** — Local implementation ready | Architecture, schemas, state machines, runnable proof | ✅ PASS |
| **B** — Integration ready | Contract tests, audit chain, security baseline v1 | ⏳ Not yet (S0.9 + S1–S7) |
| **C** — Cloud PoC ready | linux/amd64 render, IAM/VPC, cancel/retry on GCP | ⛔ Blocked (needs GCP) |
| **D** — Production ready | Gate C + load, security review, DR, runbooks, cost ceiling | ⛔ Blocked |

Slice snapshot: **0** PROVEN (2026-06-07) · **0.25** DESIGNED · **0.5** DESIGNED
(scaffolding only).

Evidence states (`PROVEN` / `DESIGNED` / `BLOCKED`) are tracked in the
[proof evidence registry](docs/evidence/README.md). Do not promote a
`DESIGNED` or `BLOCKED` claim to `PROVEN` without attached commands,
environment fingerprint, logs, metrics, and artifact digests.

## Upstream renderer note

HyperFrames npm latest as of this sync: **0.7.45** (2026-07-09). The local
proof is pinned to git commit `29d6f1e…` (package semver was not recorded at
capture). See [project-context.md](project-context.md).

## Contributing

Contributions are welcome — see [CONTRIBUTING.md](CONTRIBUTING.md) for the
workflow and the project rules (boundaries, append-only artifacts, provenance,
and evidence honesty) that keep Vela's guarantees intact.

## Security

Vela treats all generated source and external content as untrusted. To report a
vulnerability, see [SECURITY.md](SECURITY.md) — please do not open a public
issue for security problems.

## License

Vela is licensed under the **Apache License 2.0** — see [LICENSE](LICENSE).

This repository references and bundles third-party works (HyperFrames under
Apache-2.0; fonts under the SIL Open Font License 1.1 — **Noto Sans Thai** is
bundled for the historical 2026-06-07 local render proof, while **IBM Plex Sans
Thai + IBM Plex Sans** are the fonts chosen for the render pipeline per
[ADR-0002](docs/adr/0002-cloud-run-execution.md)). Full attribution is in
[NOTICE](NOTICE) and [THIRD_PARTY_LICENSES.md](THIRD_PARTY_LICENSES.md).
