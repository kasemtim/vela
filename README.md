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

> **Status:** Vela is at the **local proof-of-concept** stage. The product,
> architecture, security model, and contracts are defined; cloud validation is
> pending a Google Cloud proof environment. See
> [implementation readiness](docs/spec/vela-implementation-readiness.md).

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
| Workflow | One operator role, human approval before final render |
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
docs/
  adr/          Architecture decision records
  spec/         Implementation-readiness, master spec, cloud-run plan
  contracts/    JSON Schemas (source bundle, creative IR, submission,
                operation) + fixtures
  evidence/     Proof evidence registry and reports
  research/     Upstream renderer evaluation
spikes/
  renderer-local/    Runnable local portrait + Thai render proof
  cloud-run-render/  Cloud Run render spike (Slice 0.5) scaffolding
```

## Local renderer proof

A runnable fixture proving local functional compatibility (portrait
composition, Thai font shaping, CSS animation capture, MP4 production, output
metadata inspection) lives in
[`spikes/renderer-local`](spikes/renderer-local/README.md).

> This proof demonstrates **local** functionality only. It does **not** prove
> Cloud Run compatibility, network isolation, non-root execution, or
> linux/amd64 determinism. Those remain blocked on a GCP proof environment.

## Contracts

Draft v1 JSON Schemas are published under
[`docs/contracts/`](docs/contracts/):

- `submission.schema.json` — public submission contract (+ valid/invalid fixtures)
- `creative-ir.schema.json` — canonical editable representation
- `source-bundle.schema.json` — immutable executable representation
- `operation.schema.json` — async operation envelope

## Readiness gates

| Gate | Meaning | State |
|---|---|---|
| **A** — Local implementation ready | Architecture, schemas, state machines, runnable proof | ✅ PASS |
| **B** — Integration ready | Contract/idempotency/webhook/visual tests, audit chain | ⏳ Not yet |
| **C** — Cloud PoC ready | linux/amd64 render, IAM/VPC, cancel/retry on GCP | ⛔ Blocked (needs GCP) |
| **D** — Production ready | Gate C + load, security review, DR, runbooks, cost ceiling | ⛔ Blocked |

Evidence states (`PROVEN` / `DESIGNED` / `BLOCKED`) are tracked in the
[proof evidence registry](docs/evidence/README.md). Do not promote a
`DESIGNED` or `BLOCKED` claim to `PROVEN` without attached commands,
environment fingerprint, logs, metrics, and artifact digests.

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
