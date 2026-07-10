# S0 Scaffold + MVP Readiness Audit

> **Status:** living audit record  
> **As of:** 2026-07-09  
> **Branch:** `plan/local-docker-app-scaffold`  
> **Method:** BMAD Party Mode roundtable (Winston, Amelia, Mary, Murat) + repo
> verification — not assumptions  
> **Related:** [local-docker-implementation-plan.md](../spec/local-docker-implementation-plan.md),
> [security-parity-implementation-plan.md](../spec/security-parity-implementation-plan.md),
> [ADR-0005](../adr/0005-security-parity-across-environments.md),
> [s0-security-review-2026-07-09.md](s0-security-review-2026-07-09.md),
> [ADR-0003](../adr/0003-s0-runtime-and-interim-worker.md),
> [ADR-0004](../adr/0004-s0-gap-closures.md)

> **Superseded in part (2026-07-10):** [ADR-0006](../adr/0006-polyglot-runtime-and-oss-foundation.md) —
> primary API is **Go** at `vela-app/apps/api/`; legacy Fastify at `apps/api-legacy-node/`.
> See **§Current baseline** below for paths that changed since this audit.  
> **Latest verification:** [mvp-readiness-audit-2026-07-10.md](mvp-readiness-audit-2026-07-10.md)
> (post-public launch; containerized `make test-all`).

## Executive summary

| Area | Verdict |
|---|---|
| Gate A (local implementation ready) | ✅ PASS — unchanged |
| S0 scaffold (Compose + `vela-app/`) | ✅ Smoke-passed (`make up`, `health`, `test`, `cli-health`) |
| Gate B / MVP (readiness §12 + API/CLI parity) | ⏳ NOT YET — large implementation + evidence gap remains |
| Ready to start S1 (contracts/domain) | ⚠️ **S0.9 + 4 blockers** — see §3 and [security-parity plan](../spec/security-parity-implementation-plan.md) |

**Bottom line:** Plans and ADRs are aligned after doc-consistency pass
(2026-07-09). **ADR-0006 (2026-07-10)** moved the default stack to Go API +
split workers. **Slice S0.9** (security parity) plus engineering blockers G-01–G-04
must complete before S1. MVP (Gate B) still requires S0.9 + S1–S7 + §12 UI +
parity evidence.

## Current baseline (2026-07-10 — ADR-0006)

| Component | Path | State |
|---|---|---|
| API (primary) | `vela-app/apps/api/` | Go; `/health`, `/v1/health/live` |
| Orchestrator | `vela-app/apps/worker-orchestrator/` | Go heartbeat stub |
| Render worker | `vela-app/apps/worker-render/` | Node RendererAdapter stub |
| CLI (primary) | `vela-app/apps/cli/` | Go `vela health` |
| Legacy API | `vela-app/apps/api-legacy-node/` | Fastify (profile `legacy-node`) |
| Compose images | `vela/api:local`, etc. | Domain-first names (no `-go` suffix) |

## Verified baseline (2026-07-09 — historical snapshot)

### What exists and was smoke-tested

| Component | Path | State |
|---|---|---|
| Compose stack | `deploy/local/compose.yaml` | Project `vela`; containers `vela-*`; Postgres host port **5433** |
| Makefile | `Makefile` | `up`, `down`, `health`, `test`, `cli-health`, `rebuild` |
| API | `vela-app/apps/api/` | Fastify; `GET /health`; ADR-0004 error envelope |
| Worker | `vela-app/apps/worker/` | Heartbeat loop only |
| CLI | `vela-app/apps/cli/` | `vela health` → `VELA_API_BASE/health` |
| Console | `vela-app/apps/console/` | Static S0 shell via `Dockerfile.console` (nginx) |
| Shared | `vela-app/packages/shared/` | `errorBody`, `healthBody` |
| Renderer adapter | `vela-app/packages/renderer-adapter/` | Interface stub |
| Tests | `vela-app/apps/api/test/health.test.js` | 2 tests only |
| ADRs | `docs/adr/0003`–`0005` | D1–D6, D9–D20; D7/D8 deferred |

### Locked vs deferred decisions

| ID | Topic | State |
|---|---|---|
| D1 | TypeScript / Node 22 | LOCKED — **code is JS; see gap G-04** |
| D2 | `vela-app/` layout | LOCKED |
| D3 | FS volumes (S0–S1) | LOCKED |
| D4 | PG outbox | LOCKED (schema in S2) |
| D5 | Fastify | LOCKED |
| D6 | Compose-first local DX | LOCKED |
| D7 | DB access / migrations | DEFERRED → S1/S2 |
| D8 | HyperFrames pin | DEFERRED → before S5 |
| D9 | React + Vite console | LOCKED (S0 static shell OK) |
| D10 | CLI in `apps/cli` | LOCKED |
| D11 | PoC auth (S0 only) | **SUPERSEDED** by ADR-0005 D14 — see S0.9 |
| D12 | Error JSON shape | LOCKED |
| D13–D20 | Security parity | LOCKED (ADR-0005) — implementation S0.9+ |

## 1. Architecture audit (Winston)

### Must fix before S1

| ID | Gap | Evidence | Acceptance |
|---|---|---|---|
| G-01 | No `pnpm-lock.yaml`; Dockerfile uses `--no-frozen-lockfile` | `vela-app/Dockerfile:14` | `pnpm install` once; commit lockfile; switch to `--frozen-lockfile` |
| G-02 | No `.dockerignore` — `COPY . .` can pull host `node_modules` | `vela-app/Dockerfile:17` | Add `.dockerignore` (`node_modules`, `dist`, `.git`, `*.md`, …) |
| G-03 | No CI workflow | No `.github/workflows/` | Job: Node 22, frozen install, `pnpm test`, `docker compose build` |
| G-04 | D1 says TypeScript; all sources are `.js`; `tsconfig.base.json` unused | `vela-app/apps/*/src/*.js` | **Choose before first contract:** (A) amend D1 to JS+JSDoc+zod, or (B) start TS at `packages/shared` + `packages/contracts` |

### Must fix before S5 (render QA)

| ID | Gap | Notes |
|---|---|---|
| G-05 | Containers run as root | Add `USER node` in `vela-app/Dockerfile`; chown `vela-render-scratch` volume |
| G-06 | No seccomp / hardening dir | `deploy/local/seccomp/` + `security_opt` on worker before untrusted render input |
| G-07 | No contracts codegen | `vela-app/scripts/generate-contracts.sh` and `packages/contracts/` missing | Add script + package before S1 writes first contract |
| G-08 | No dev hot-reload loop | `develop.watch` in Compose (≥ 2.22) or bind-mount `src/` only — S1–S4 iterate heavily |

### Nice-to-have (do not block slices)

| ID | Gap | When |
|---|---|---|
| G-09 | No resource limits in Compose | After first render workload metrics (S5+) |
| G-10 | Single runtime Dockerfile installs all workspaces including console | Split when console has real build toolchain (S6) |
| G-11 | `restart: unless-stopped` on local dev | Preference: `no` on dev to surface crash loops |

## 2. Engineering checklist (Amelia)

| ID | Item | Path / action | Deadline | Priority |
|---|---|---|---|---|
| E-01 | Lockfile + frozen install | `vela-app/pnpm-lock.yaml`, `Dockerfile` | Before S1 commit 1 | BLOCKER-S1 |
| E-02 | `.dockerignore` | `vela-app/.dockerignore` | With E-01 | BLOCKER-S1 |
| E-03 | CI smoke | `.github/workflows/ci.yml` | Before S1 merge | BLOCKER-S1 |
| E-04 | TS/JS decision | ADR amendment or `packages/contracts` TS | Before first contract | BLOCKER-S1 |
| E-05 | Contracts package + codegen | `vela-app/packages/contracts/`, `vela-app/scripts/generate-contracts.sh` | S1 deliverable | BEFORE-MVP |
| E-06 | Worker test | `vela-app/apps/worker/test/` | S2+ | BEFORE-MVP |
| E-07 | CLI test | `vela-app/apps/cli/test/` | S4+ | BEFORE-MVP |
| E-08 | Parity matrix skeleton | `docs/spec/api-cli-console-parity.md` (new) | Before S6 console | BEFORE-MVP |
| E-09 | Console healthcheck | `deploy/local/compose.yaml` `console` service | S1 | NICE |
| E-10 | Worker healthcheck | compose `worker` service | S2 | NICE |
| E-11 | Seccomp placeholder | `deploy/local/seccomp/` | Before S5 | BEFORE-MVP |
| E-12 | Compose watch / bind mount | `deploy/local/compose.yaml` | Early S1 | NICE (high DX value) |

## 3. Documentation & evidence gaps (Mary)

| ID | Gap | Blocker |
|---|---|---|
| D-01 | S0 smoke evidence not in proof registry | Before claiming “S0 complete” in evidence — **this document closes the audit gap; add smoke log when CI lands** |
| D-02 | No S1 acceptance criteria doc | BLOCKER-S1 — create `docs/spec/s1-contracts-acceptance.md` when S1 starts |
| D-03 | UX spec has no wireframes / design tokens | BEFORE-MVP — required before building full §12 UI (not S0 shell) |
| D-04 | API ↔ CLI ↔ Console parity matrix missing | BEFORE-MVP — see E-08 |
| D-05 | No sprint/story tracking | NICE — optional `docs/sprint/` or external tracker |
| D-06 | Plan §2 still implied “no product source” at earlier sync | Fixed in plan cross-ref; scaffold is **started** |

## 4. Test strategy (Murat)

### Current pyramid (S0)

```
        /\
       /  \     E2E / parity / a11y — 0 automated
      /----\
     /      \   Integration (Compose smoke) — manual via Makefile only
    /--------\
   /          \ Unit — 2 tests (API health)
  /--------------\
```

### Gaps

| ID | Gap | Severity |
|---|---|---|
| T-01 | No CI — regression caught by humans only | HIGH |
| T-02 | No contract tests vs `docs/contracts/` schemas | HIGH (S1) |
| T-03 | No UI ↔ API ↔ CLI parity test matrix | HIGH (S6) |
| T-04 | Compose smoke not in CI | MEDIUM |
| T-05 | No a11y / Thai i18n test plan | MEDIUM (before Gate B) |
| T-06 | No worker/console health assertions in CI | LOW |

### Minimal pyramid to add (S1 → MVP)

| Phase | Automate first |
|---|---|
| **S1** | JSON Schema / zod validation against `docs/contracts/` fixtures; CI runs `pnpm test` + frozen lockfile |
| **S2** | Outbox claim integration test (Postgres in CI service container) |
| **S3–S4** | IR/compiler unit tests; validation error shape tests |
| **S5** | Renderer adapter contract tests (mocked); seccomp smoke |
| **S6** | Parity matrix: same operator job via API, CLI, and one console E2E path |
| **Gate B** | Thai content fixture; approval hard-gate; sanitized audit log snapshot test |

## 5. MVP structure — what is still missing

MVP = readiness **§12** full console routes **+** same operator jobs via
**API/CLI** (ADR-0004, console UX §7).

### Implementation slices (not done)

| Slice | Scope | Status |
|---|---|---|
| S0 | Scaffold + health | ✅ Done (this audit) |
| S0.25 | BeginFrame determinism re-run | DESIGNED — zero datapoints |
| S0.5 | Cloud smoke | BLOCKED / scaffolding only |
| S1 | Contracts + domain models | Not started — **blocked by G-01–G-04** |
| S2 | Intake + outbox | Not started |
| S3 | IR + compiler | Not started |
| S4 | Validation + preview | Not started |
| S5 | Render QA + adapter | Not started — D8 pin required |
| S6 | Full console (§12) | Not started — D-03 wireframes |
| S7 | Delivery + approval | Not started |
| S8 | Cloud alignment | BLOCKED (Gate C) |

### Console screens (readiness §12) — all NOT BUILT except S0 shell

1. Dashboard / queue  
2. New submission  
3. Submission detail  
4. Revision compare  
5. Preview review  
6. Render job monitor  
7. Output / delivery  
8. Settings (engine pin, thresholds)  
9. Operator help / runbook links  
10. Sanitized audit log  

See [vela-console-ux.md](../spec/vela-console-ux.md) for route contracts.

### Infrastructure / packages not yet created

| Path | Purpose |
|---|---|
| `vela-app/packages/contracts/` | Generated types / OpenAPI clients |
| `vela-app/scripts/generate-contracts.sh` | Codegen from `docs/contracts/` |
| `deploy/local/seccomp/` | Worker sandbox profiles |
| `.github/workflows/ci.yml` | Automated gate |
| `docs/spec/api-cli-console-parity.md` | Parity matrix |
| `docs/spec/s1-contracts-acceptance.md` | S1 DoD |

## 6. Recommended closure order

```text
S0.9 (security parity — ADR-0005, blocks S1):
  Auth middleware + SecretProvider + saas compose profile + TLS edge
  G-01 → G-02 → G-03 → G-04 + auth contract test + secret scan CI

S1:
  E-05 contracts package + D-02 acceptance doc + RBAC on routes

S2–S4:
  Outbox, IR, validation tests (T-02); audit table

Before S5:
  G-05, G-06, G-07 (pin D8), G-08 egress

Before Gate B / MVP:
  S6 all §12 screens + D-03 design tokens
  E-08 parity matrix + T-03
  security-baseline-v1 evidence + full audit chain per readiness §9
```

## 8. Security parity uplift (2026-07-09 Party Mode)

User requirement: **same security posture local and Cloud Run / SaaS** — no
weaker dev mode.

| Document | Role |
|---|---|
| [ADR-0005](../adr/0005-security-parity-across-environments.md) | D13–D20 locked |
| [security-parity-implementation-plan.md](../spec/security-parity-implementation-plan.md) | Slice S0.9 executable plan |
| [security-baseline-v1.md](../spec/security-baseline-v1.md) | Gate B customer summary |

**S0 is non-compliant** with the new bar until S0.9 completes. D11 (no auth)
superseded — `saas-parity` becomes default `make up`.

## 7. Audit sign-off

| Reviewer | Role | Outcome |
|---|---|---|
| Winston | Architecture | 4 blockers before S1; 4 before S5 — see §1 |
| Amelia | Engineering | Checklist §2 |
| Mary | Evidence / docs | Gaps §3 |
| Murat | Test strategy | Pyramid §4 |

**Gate A:** unchanged PASS.  
**S0 scaffold:** acceptable to merge after blockers are tracked (this doc).  
**Gate B:** do not claim until S0.9 + §5 slices + security baseline evidence exist.

## Update 2026-07-10 (D-03 visual SSOT)

**D-03** visual gap partially closed: [console-ui-mockup.md](../cookbooks/console-ui-mockup.md)
(Canvas — 14 screens, EN/TH, dark/light) + [05-design-tokens.md](../spec/frontend/05-design-tokens.md).
Implementation in `vela-app/apps/console` still pending (S6).
