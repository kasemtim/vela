# Vela documentation index

> **Status:** living  
> **As of:** 2026-07-09  
> **Doc sync:** single pass aligning living docs, gate narrative, and upstream
> facts; historical evidence left as dated snapshots.

## Start here

| Doc | Role |
|---|---|
| [../project-context.md](../project-context.md) | Onboarding + gate narrative + upstream pin |
| [../README.md](../README.md) | Public overview |

## Living (authoritative)

| Path | As of | Notes |
|---|---|---|
| [adr/0001-platform-foundation.md](adr/0001-platform-foundation.md) | 2026-07-09 review | Still in force |
| [adr/0002-cloud-run-execution.md](adr/0002-cloud-run-execution.md) | 2026-07-09 review | Still in force; cloud PoC decisions |
| [spec/vela-implementation-readiness.md](spec/vela-implementation-readiness.md) | 2026-07-09 | Gates A–D + slices |
| [spec/cloud-run-plan.md](spec/cloud-run-plan.md) | 2026-07-09 | Dual-track plan; Exp1–3 |
| [spec/local-docker-implementation-plan.md](spec/local-docker-implementation-plan.md) | 2026-07-09 | Local-all-Docker plan; product root **`vela-app/`**; MVP = PoC UX/UI (§12) + API/CLI |
| [evidence/README.md](evidence/README.md) | 2026-07-09 | Proof registry (PROVEN / DESIGNED / BLOCKED) |
| [contracts/](contracts/) | 2026-06-07 | Draft v1 schemas + fixtures (unchanged this sync) |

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

## Doc sync completed 2026-07-09

- Added `project-context.md` and this index
- Filled HyperFrames version placeholders with verified npm / proof-commit facts
- Confirmed gate narrative still matches tree (no new GCP evidence)
- Marked historical research/spec/evidence with review banners
- Intentionally **did not** rewrite dated evidence bodies or reopen ADR decisions
