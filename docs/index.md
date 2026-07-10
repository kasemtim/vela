# Vela documentation index

> **Status:** living  
> **As of:** 2026-07-10  
> **Doc sync:** ADR-0006 polyglot; Canvas UI SSOT; terminology cleanup (general Vela naming)

## Start here

| Doc | Role |
|---|---|
| [../project-context.md](../project-context.md) | Onboarding + gate narrative + upstream pin |
| [../README.md](../README.md) | Public overview |
| [cookbooks/local-dev.md](cookbooks/local-dev.md) | How to run locally (`make up`, project **vela**) |
| [spec/security-baseline-v1.md](spec/security-baseline-v1.md) | Gate B security summary (operators / customers) |

## Living (authoritative)

| Path | As of | Notes |
|---|---|---|
| [adr/0001-platform-foundation.md](adr/0001-platform-foundation.md) | 2026-07-09 | Still in force; interim worker note → ADR-0003 |
| [adr/0002-cloud-run-execution.md](adr/0002-cloud-run-execution.md) | 2026-07-09 | Still in force; cloud PoC decisions |
| [adr/0003-s0-runtime-and-interim-worker.md](adr/0003-s0-runtime-and-interim-worker.md) | 2026-07-09 | S0 history; **D5 superseded** → ADR-0006 |
| [adr/0004-s0-gap-closures.md](adr/0004-s0-gap-closures.md) | 2026-07-09 | D3/D4/D8–D12; D11 superseded → ADR-0005 |
| [adr/0005-security-parity-across-environments.md](adr/0005-security-parity-across-environments.md) | 2026-07-09 | **Security parity** D13–D20; local = SaaS policy |
| [adr/0006-polyglot-runtime-and-oss-foundation.md](adr/0006-polyglot-runtime-and-oss-foundation.md) | 2026-07-10 | **Go API/CLI/orchestrator** + Node render + contract SSOT |
| [spec/vela-implementation-readiness.md](spec/vela-implementation-readiness.md) | 2026-07-09 | Gates A–D + slices; §12 UI inventory |
| [spec/vela-console-ux.md](spec/vela-console-ux.md) | 2026-07-10 | **Console UX contract** (behaviour; visual → mockup cookbook) |
| [spec/cloud-run-plan.md](spec/cloud-run-plan.md) | 2026-07-09 | Dual-track plan; Exp1–3; §8 approval UX |
| [spec/local-docker-implementation-plan.md](spec/local-docker-implementation-plan.md) | 2026-07-10 | Local-all-Docker; **`vela-app/`**; MVP + S0.9 |
| [spec/security-parity-implementation-plan.md](spec/security-parity-implementation-plan.md) | 2026-07-09 | **Executable** security uplift (S0.9, CI gates) |
| [spec/security-baseline-v1.md](spec/security-baseline-v1.md) | 2026-07-09 | Customer/operator security baseline (Gate B) |
| [spec/api-cli-console-parity.md](spec/api-cli-console-parity.md) | 2026-07-09 | Parity matrix stub (Console ↔ API ↔ CLI) |
| [spec/DESIGN-REVIEW.md](spec/DESIGN-REVIEW.md) | 2026-07-09 | **Frontend/backend draft package — NOT CONFIRMED** |
| [spec/README.md](spec/README.md) | 2026-07-09 | Spec layer model (L0–L3) |
| [spec/frontend/](spec/frontend/README.md) | 2026-07-10 | **DRAFT** — implementation spec; visual → mockup cookbook |
| [design/canvas/](design/canvas/README.md) | 2026-07-10 | Canvas mockup mirror (git-tracked) |
| [spec/backend/](spec/backend/README.md) | 2026-07-09 | **DRAFT** — API implementation spec |
| [spec/openapi/](spec/openapi/README.md) | 2026-07-09 | **DRAFT** — OpenAPI strategy (S1) |
| [evidence/README.md](evidence/README.md) | 2026-07-09 | Proof registry (PROVEN / DESIGNED / BLOCKED) |
| [evidence/s0-scaffold-audit-2026-07-09.md](evidence/s0-scaffold-audit-2026-07-09.md) | 2026-07-09 | S0 + MVP gap audit (historical; see 2026-07-10) |
| [evidence/mvp-readiness-audit-2026-07-10.md](evidence/mvp-readiness-audit-2026-07-10.md) | 2026-07-10 | **Latest** — post-public; S0 ✅, MVP ⏳, S0.9 blocks S1 |
| [evidence/s0-security-review-2026-07-09.md](evidence/s0-security-review-2026-07-09.md) | 2026-07-09 | S0 security review → remediated by ADR-0005 |
| [contracts/](contracts/) | 2026-07-10 | **SSOT** — JSON Schema + [README](contracts/README.md) |

## Cookbooks

| Path | Role |
|---|---|
| [cookbooks/local-dev.md](cookbooks/local-dev.md) | Compose-first local DX (S0 current / S0.9 saas target) |
| [cookbooks/console-ui-mockup.md](cookbooks/console-ui-mockup.md) | **Visual SSOT** — Canvas mockup (EN/TH, dark/light, mobile) |
| [cookbooks/console-screen-patterns.md](cookbooks/console-screen-patterns.md) | UI pattern catalog for §12 screens |
| [cookbooks/api.md](cookbooks/api.md) | API examples (stub until S1+) |
| [cookbooks/console-contribution.md](cookbooks/console-contribution.md) | Console contributor guide |
| [cookbooks/adapter-development.md](cookbooks/adapter-development.md) | Renderer + LLM adapter ports (OSS) |
| [cookbooks/operator.md](cookbooks/operator.md) | Day-2 operator recipes (stub) |

## Historical / archive

| Path | Snapshot date | Notes |
|---|---|---|
| [archive/](archive/README.md) | 2026-06-07 | **Pre-Vela snapshots** — not authoritative |
| [evidence/local-renderer-proof-2026-06-07.md](evidence/local-renderer-proof-2026-06-07.md) | 2026-06-07 | Slice 0 proof — do not rewrite |

## Spikes

| Path | Status |
|---|---|
| [../spikes/renderer-local/](../spikes/renderer-local/) | Slice 0 — PROVEN (local arm64) |
| [../spikes/cloud-run-render/](../spikes/cloud-run-render/) | Slice 0.5 — scaffolding only |

## Gate narrative (summary)

| Gate | State (2026-07-10) |
|---|---|
| A — Local implementation ready | ✅ PASS |
| B — Integration ready (MVP) | ⏳ NOT YET — [mvp-readiness-audit](evidence/mvp-readiness-audit-2026-07-10.md) |
| C — Cloud PoC ready | ⛔ BLOCKED (needs GCP) |
| D — Production ready | ⛔ BLOCKED |

## Design review — console mockup SSOT (2026-07-10)

- **[console-ui-mockup.md](cookbooks/console-ui-mockup.md)** — visual SSOT cookbook (14 screens, **product goal**, demo path, mobile)
- **Canvas:** `vela-saas-console-mockup` — interactive; repo mirror at [design/canvas/](design/canvas/vela-saas-console-mockup.canvas.tsx)
- **Themes:** dark (ops) + light (pitch) — [05-design-tokens.md](spec/frontend/05-design-tokens.md)
- **Viewport:** Desktop / Mobile (390px, bottom nav, 9 critical screens)
- **Languages:** EN / TH — toggle in Canvas toolbar; copy in `COPY.en` / `COPY.th`
- Draft specs still **NOT CONFIRMED** — [DESIGN-REVIEW.md](spec/DESIGN-REVIEW.md)
- ASCII wireframes **superseded** (archival only)

## Doc sync completed 2026-07-09 (security parity pass)

- [ADR-0005](adr/0005-security-parity-across-environments.md) — same policy local & Cloud Run
- [security-parity-implementation-plan.md](spec/security-parity-implementation-plan.md) — Slice S0.9 + CI gates
- [security-baseline-v1.md](spec/security-baseline-v1.md) — Gate B customer summary
- ADR-0004 D11 superseded; local-docker plan slices + matrix D13–D20
- Doc consistency pass (Paige audit fixes): parity routes, readiness sync, baseline current/target
- Paige round-2 nits: `.env.example`, local-dev goal tone, readiness RBAC footnote
- Policy scaffold: `vela-app/policies/`
- **2026-07-10:** Canvas mobile viewport — 390px frame, bottom nav, 9 critical screens, goal line in toolbar
- **2026-07-10:** Domain-first naming — `apps/api` (Go), legacy `*-legacy-node`; ADR-0006 §6
- **2026-07-10:** ADR-0006 polyglot — Go API/CLI/orchestrator, Node render worker, contract SSOT
- **2026-07-10:** Public launch — repo public; `main` protected; merge `plan/local-docker-app-scaffold`
- **2026-07-10:** MVP readiness audit — S0 complete, S0.9 blocks S1, Gate B not started
