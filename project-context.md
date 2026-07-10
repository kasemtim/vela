# Vela — Project Context

> **Status:** living  
> **As of:** 2026-07-10  
> **Last product evidence:** 2026-06-07 (local Thai render proof)  
> **Last doc sync:** 2026-07-10 (public OSS launch; MVP readiness audit)

## What this is

Vela is a **docs-first / PoC** operations platform that turns structured content
and digital assets into reviewed, verified **9:16 portrait video**. Product
source lives under **`vela-app/`** (S0 scaffold); contracts, ADRs, specs,
evidence, and spikes remain under `docs/` and `spikes/`.

## Hard boundaries

- Public contracts and the domain model are **upstream-agnostic** (no specific
  content system, LLM, or renderer in the public API).
- [HyperFrames](https://github.com/heygen-com/hyperframes) is evaluated only
  behind a private `RendererAdapter`.
- Artifacts are **append-only** with full provenance.
- Generated source is **untrusted** (no secrets, no egress in the page context).

## Authoritative docs (read in this order)

1. [docs/index.md](docs/index.md) — map of the documentation set
2. [ADR-0001](docs/adr/0001-platform-foundation.md) — platform foundation
3. [ADR-0002](docs/adr/0002-cloud-run-execution.md) — Cloud Run execution
4. [ADR-0005](docs/adr/0005-security-parity-across-environments.md) — security parity (local = SaaS policy)
5. [ADR-0006](docs/adr/0006-polyglot-runtime-and-oss-foundation.md) — polyglot runtime + OSS foundation
6. [vela-implementation-readiness.md](docs/spec/vela-implementation-readiness.md)
7. [cloud-run-plan.md](docs/spec/cloud-run-plan.md)
8. [security-parity-implementation-plan.md](docs/spec/security-parity-implementation-plan.md)
9. [docs/evidence/README.md](docs/evidence/README.md) — proof registry

Historical / superseded: [docs/archive/](docs/archive/README.md) (pre-Vela snapshots only).

## PoC status (gate narrative)

| Gate | Meaning | State (as of 2026-07-10) |
|---|---|---|
| **A** — Local implementation ready | Architecture, schemas, runnable local proof | ✅ PASS |
| **B** — Integration ready | Contract/idempotency/webhook/visual tests, audit chain, **security baseline v1** | ⏳ NOT YET (~5% product scope; S0.9 + S1–S7) |
| **C** — Cloud PoC ready | linux/amd64 render, IAM/VPC, cancel/retry on GCP | ⛔ BLOCKED (needs GCP proof environment) |
| **D** — Production ready | Gate C + load, security, DR, runbooks, cost ceiling | ⛔ BLOCKED |

Slice status:

- **Slice 0** — local portrait + Thai proof: **PROVEN** 2026-06-07 (`arm64`,
  screenshot-fallback path) → `spikes/renderer-local/`,
  `docs/evidence/local-renderer-proof-2026-06-07.md`
- **Slice 0.25** — local BeginFrame re-run: **DESIGNED** (zero datapoints)
- **Slice 0.5** — Cloud Run smoke: **DESIGNED** / scaffolding only →
  `spikes/cloud-run-render/`

## Upstream renderer (verified 2026-07-09)

| Fact | Value | Source |
|---|---|---|
| npm package | `hyperframes` | https://www.npmjs.com/package/hyperframes |
| Latest npm (as of sync) | **0.7.45** (published 2026-07-09) | npm registry |
| Runtime | Node.js `>=22` | upstream README |
| License | Apache-2.0 | upstream LICENSE |
| Docs | https://hyperframes.heygen.com/ | upstream README |
| Local proof pin | git commit `29d6f1eac9915f435a6dd72cf9ed96431c6afaf8` | evidence report (package semver was not recorded at capture) |

HyperFrames remains on a `0.x` line and publishes frequently — pin explicitly
in any future image/lockfile; do not treat “latest” as a proof pin.

## What this repo is not

- Not a general-purpose video editor
- Not a production Cloud Run deployment (Gate C blocked)
- Not a vendored copy of HyperFrames
- Not BMAD-installed in-tree (`_bmad` lives in the sibling `agent-workflow`
  workspace when using Party Mode / skills)

## Application source

Product code lives under **`vela-app/`** (polyglot monorepo per ADR-0006), orchestrated by
**`deploy/local/`** for all local development (`api`, `worker-orchestrator`,
`worker-render`, `console`, `postgres`, `cli` tools profile). See
[docs/spec/local-docker-implementation-plan.md](docs/spec/local-docker-implementation-plan.md)
and [docs/cookbooks/local-dev.md](docs/cookbooks/local-dev.md).

**MVP (feeds Gate B):** full PoC operations UX/UI per readiness §12 **and** the
same operator job completable via **Console UI + API/CLI**. Do not place
runnable product source under `docs/` or `spikes/`.

**Locked decisions (2026-07-09):** D1–D6, D9–D12 (ADR-0003 / ADR-0004).
**D11 superseded** by [ADR-0005](docs/adr/0005-security-parity-across-environments.md)
(D13–D20: security parity local = Cloud Run / SaaS policy).
D7 deferred (S1/S2). D8 HyperFrames pin deferred until S5.
S0 scaffold **complete** (containerized `make test-all`); **Slice S0.9 blocks S1**.
Repo is **public** on GitHub (`kasemtim/vela`); `main` is branch-protected.

**UX / cookbooks:** [docs/spec/vela-console-ux.md](docs/spec/vela-console-ux.md) (behaviour),
[docs/cookbooks/console-ui-mockup.md](docs/cookbooks/console-ui-mockup.md) (visual SSOT — Canvas EN/TH, dark/light),
[docs/cookbooks/](docs/cookbooks/).

**Latest audits (2026-07-10):** [MVP readiness](docs/evidence/mvp-readiness-audit-2026-07-10.md),
[S0 scaffold + MVP gaps](docs/evidence/s0-scaffold-audit-2026-07-09.md),
[security review](docs/evidence/s0-security-review-2026-07-09.md),
[security parity plan](docs/spec/security-parity-implementation-plan.md),
[security baseline v1](docs/spec/security-baseline-v1.md).

## Spikes

| Path | Role |
|---|---|
| `spikes/renderer-local/` | Runnable local proof + retained MP4/PNG outputs |
| `spikes/cloud-run-render/` | Slice 0.5 scaffolding (Dockerfile, Cloud Build, smoke script, evidence *contract*) — not a completed cloud run |
