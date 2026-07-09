# Vela documentation index

> **Status:** living  
> **As of:** 2026-07-09  
> **Doc sync:** plans + ADR-0003 + console UX spec + cookbooks; historical
> evidence unchanged.

## Start here

| Doc | Role |
|---|---|
| [../project-context.md](../project-context.md) | Onboarding + gate narrative + upstream pin |
| [../README.md](../README.md) | Public overview |
| [cookbooks/local-dev.md](cookbooks/local-dev.md) | How to run locally (`make up`, project **vela**) |

## Living (authoritative)

| Path | As of | Notes |
|---|---|---|
| [adr/0001-platform-foundation.md](adr/0001-platform-foundation.md) | 2026-07-09 | Still in force; interim worker note → ADR-0003 |
| [adr/0002-cloud-run-execution.md](adr/0002-cloud-run-execution.md) | 2026-07-09 | Still in force; cloud PoC decisions |
| [adr/0003-s0-runtime-and-interim-worker.md](adr/0003-s0-runtime-and-interim-worker.md) | 2026-07-09 | **Fastify**; single-worker interim; D7 deferred |
| [adr/0004-s0-gap-closures.md](adr/0004-s0-gap-closures.md) | 2026-07-09 | D3/D4/D8–D12; Compose names; auth/errors/CLI/console FW |
| [spec/vela-implementation-readiness.md](spec/vela-implementation-readiness.md) | 2026-07-09 | Gates A–D + slices; §12 UI inventory |
| [spec/vela-console-ux.md](spec/vela-console-ux.md) | 2026-07-09 | **Console UX contract** (from §12 + approval states) |
| [spec/cloud-run-plan.md](spec/cloud-run-plan.md) | 2026-07-09 | Dual-track plan; Exp1–3; §8 approval UX |
| [spec/local-docker-implementation-plan.md](spec/local-docker-implementation-plan.md) | 2026-07-09 | Local-all-Docker; **`vela-app/`**; MVP UI + API/CLI |
| [spec/api-cli-console-parity.md](spec/api-cli-console-parity.md) | 2026-07-09 | Parity matrix stub (Console ↔ API ↔ CLI) |
| [evidence/README.md](evidence/README.md) | 2026-07-09 | Proof registry (PROVEN / DESIGNED / BLOCKED) |
| [evidence/s0-scaffold-audit-2026-07-09.md](evidence/s0-scaffold-audit-2026-07-09.md) | 2026-07-09 | S0 + MVP gap audit (Party Mode) |
| [evidence/s0-security-review-2026-07-09.md](evidence/s0-security-review-2026-07-09.md) | 2026-07-09 | S0 scaffold security review |
| [contracts/](contracts/) | 2026-06-07 | Draft v1 schemas + fixtures |

## Cookbooks

| Path | Role |
|---|---|
| [cookbooks/local-dev.md](cookbooks/local-dev.md) | Compose-first local DX |
| [cookbooks/console-screen-patterns.md](cookbooks/console-screen-patterns.md) | UI pattern catalog for §12 screens |
| [cookbooks/api.md](cookbooks/api.md) | API examples (stub until S1+) |
| [cookbooks/console-contribution.md](cookbooks/console-contribution.md) | Console contributor guide (stub until scaffold) |
| [cookbooks/operator.md](cookbooks/operator.md) | Day-2 operator recipes (stub) |

## Historical / dated snapshots

| Path | Snapshot date | Notes |
|---|---|---|
| [spec/hyperframes-poc-master-spec.md](spec/hyperframes-poc-master-spec.md) | 2026-06-07 | SUPERSEDED — Docker Compose–era PoC |
| [research/technical-upstream-renderer-research-2026-06-07.md](research/technical-upstream-renderer-research-2026-06-07.md) | 2026-06-07 | Research archive; refresh note 2026-07-09 |
| [evidence/local-renderer-proof-2026-06-07.md](evidence/local-renderer-proof-2026-06-07.md) | 2026-06-07 | Slice 0 proof — do not rewrite |

## Spikes

| Path | Status |
|---|---|
| [../spikes/renderer-local/](../spikes/renderer-local/) | Slice 0 — PROVEN (local arm64) |
| [../spikes/cloud-run-render/](../spikes/cloud-run-render/) | Slice 0.5 — scaffolding / evidence contract only |

## Gate narrative (summary)

| Gate | State (2026-07-09) |
|---|---|
| A — Local implementation ready | ✅ PASS |
| B — Integration ready | ⏳ NOT YET |
| C — Cloud PoC ready | ⛔ BLOCKED (needs GCP) |
| D — Production ready | ⛔ BLOCKED |

## Doc sync completed 2026-07-09 (later pass)

- Locked D5 Fastify + interim worker topology ([ADR-0003](adr/0003-s0-runtime-and-interim-worker.md))
- Added console UX spec + cookbooks (spec vs cookbook split)
- S0 scaffold + MVP gap audit + security review ([evidence/](evidence/))
- Parity matrix stub ([api-cli-console-parity.md](spec/api-cli-console-parity.md))
- Earlier: `project-context.md`, gate narrative, HyperFrames pins, local Docker plan
