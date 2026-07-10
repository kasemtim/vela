# MVP Readiness Audit

> **Status:** living audit record  
> **As of:** 2026-07-10  
> **Branch:** `audit/mvp-readiness` (post-public launch on `main` @ `20ca4a9`)  
> **Method:** repo verification + `make test-all` smoke — not assumptions  
> **Supersedes (for current state):** verification portions of
> [s0-scaffold-audit-2026-07-09.md](s0-scaffold-audit-2026-07-09.md) §Executive summary  
> **Related:** [local-docker-implementation-plan.md](../spec/local-docker-implementation-plan.md),
> [security-parity-implementation-plan.md](../spec/security-parity-implementation-plan.md),
> [api-cli-console-parity.md](../spec/api-cli-console-parity.md),
> [ADR-0006](../adr/0006-polyglot-runtime-and-oss-foundation.md)

## Executive summary

| Area | Verdict |
|---|---|
| **Public OSS launch** | ✅ DONE — repo public; `main` protected (2026-07-10) |
| **Gate A** — local implementation ready | ✅ PASS — unchanged |
| **S0 scaffold** — Compose + `vela-app/` | ✅ DONE — containerized `make test-all` passed |
| **Gate B / MVP** — readiness §12 + API/CLI parity | ⏳ **NOT YET** — ~5% of product scope implemented |
| **Ready to start S1** | ⚠️ **NO** — S0.9 + engineering blockers G-01–G-04 remain |

**Bottom line:** Foundation is strong enough to **begin MVP implementation**, but
the repo is **not MVP-shippable**. Complete **Slice S0.9** (security parity),
then **S1–S7** per [local-docker plan §8](../spec/local-docker-implementation-plan.md).

## Verification commands (2026-07-10)

```bash
git checkout main   # @ 20ca4a9 or later
make test-all       # Go API tests + legacy Node tests + health + cli-health
```

Result: **PASS** — all containerized unit tests and smoke checks green.

## Current product baseline

| Component | Path | Implemented today |
|---|---|---|
| API (primary) | `vela-app/apps/api/` | Go — `GET /health`, `GET /v1/health/live` only |
| Orchestrator | `vela-app/apps/worker-orchestrator/` | Go heartbeat stub |
| Render worker | `vela-app/apps/worker-render/` | Node `RendererAdapter` interface stub |
| CLI (primary) | `vela-app/apps/cli/` | Go `vela health` |
| Console | `vela-app/apps/console/` | Static HTML S0 shell (not React §12 screens) |
| DB migrate | `deploy/local/migrate.sh` | No-op until S2 |
| Legacy Node | `*-legacy-node` apps | Fastify scaffold (profile `legacy-node`) |
| Contracts SoT | `docs/contracts/*.schema.json` | 4 schemas + fixtures — **not codegen'd** |
| Parity matrix | `docs/spec/api-cli-console-parity.md` | 1/11 rows proven (health only) |

## Slice progress

| Slice | Scope | Progress | Blocks |
|---|---|---|---|
| **S0** | Scaffold + health | ✅ 100% | — |
| **S0.9** | Security parity (ADR-0005) | ❌ 0% | **Blocks S1** |
| **S0.25** | BeginFrame determinism | DESIGNED | optional |
| **S1** | Contracts codegen + domain | ❌ 0% | G-01–G-04, S0.9 |
| **S2** | Intake + outbox + DB | ❌ 0% | S1 |
| **S3** | Creative IR + compiler | ❌ 0% | S2 |
| **S4** | Validation + preview + **Approve** | ❌ 0% | S3 |
| **S5** | HyperFrames render + output QA | ❌ 0% | S4, D8 pin |
| **S6** | Full console §12 surfaces | ❌ 0% | S4–S5 |
| **S7** | Webhooks + delivery | ❌ 0% | S5–S6 |
| **S8** | Cloud validation | BLOCKED | Gate C / GCP |

## MVP Definition of Done (Gate B) — checklist

From [local-docker plan §7](../spec/local-docker-implementation-plan.md):

| # | Criterion | Status |
|---|---|---|
| 1 | Submit job via Console UI | ❌ |
| 2 | Plan produced + validated (UI + API) | ❌ |
| 3 | Human **Approve** hard gate before render | ❌ |
| 4 | Render produces 9:16 portrait artifact | ❌ (spike proof only — not wired) |
| 5 | Minimum QA in UI + API | ❌ |
| 6 | Deliver — artifact on local path + Console link | ❌ |
| 7 | Same job via API/CLI with equivalent terminal state | ❌ |
| 8 | Happy path via Compose (`api` + workers + `console` + `postgres`) | ❌ |
| 9 | Product code under `vela-app/` only | ✅ |

## Engineering blockers (verified missing in repo)

| ID | Gap | Verified | Priority |
|---|---|---|---|
| G-01 | No `vela-app/pnpm-lock.yaml`; Dockerfile not frozen | `ls` — file absent | BLOCKER-S1 |
| G-02 | No `vela-app/.dockerignore` | file absent | BLOCKER-S1 |
| G-03 | No `.github/workflows/` | directory absent | BLOCKER-S1 |
| G-04 | TS vs JS decision unresolved | `tsconfig.base.json` unused; sources `.js`/`.go` | BLOCKER-S1 |
| G-05 | Containers run as root | Dockerfiles — no `USER` | BEFORE-S5 |
| G-06 | No `deploy/local/seccomp/` | directory absent | BEFORE-S5 |
| G-07 | No `packages/contracts/` or `scripts/generate-contracts.sh` | absent | S1 deliverable |
| G-08 | No dev hot-reload in Compose | no `develop.watch` | NICE (S1 DX) |

## S0.9 deliverables (0/15 complete)

Per [security-parity plan §4](../spec/security-parity-implementation-plan.md):

| # | Deliverable | Status |
|---|---|---|
| 0.9.1 | Lockfile + frozen install | ❌ |
| 0.9.2 | `.dockerignore` | ❌ |
| 0.9.3 | Env validation (`VELA_SECURITY_PROFILE`) | ❌ |
| 0.9.4 | `packages/secrets/` SecretProvider | ❌ |
| 0.9.5 | `packages/auth/` middleware | ❌ |
| 0.9.6 | Auth wired in Go API | ❌ |
| 0.9.7 | Non-root images | ❌ |
| 0.9.8 | Compose `saas` profile | ❌ |
| 0.9.9 | TLS edge (Caddyfile) | ❌ |
| 0.9.10 | `dev-insecure` opt-in profile | ❌ |
| 0.9.11 | CI baseline (`ci.yml`) | ❌ |
| 0.9.12 | Secret scan (`security-parity.yml`) | ❌ |
| 0.9.13 | Auth contract test (401 without credential) | ❌ |
| 0.9.14 | Makefile `up` → saas default | ❌ |
| 0.9.15 | Docs sync | partial (this audit) |

## Test pyramid (current)

```text
        /\
       /  \     E2E / parity / a11y — 0 automated
      /----\
     /      \   Integration — manual `make test-all` only
    /--------\
   /          \ Unit — Go 2 tests + legacy Node 2 tests
  /--------------\
```

## Documentation gaps

| ID | Gap | Status |
|---|---|---|
| D-01 | S0 smoke in proof registry | ✅ closed by containerized `make test-all` |
| D-02 | `docs/spec/s1-contracts-acceptance.md` | ❌ not created |
| D-03 | Full §12 UI — visual SSOT exists (Canvas); implementation not started | ⚠️ design ready, code not |
| D-04 | Parity matrix | stub exists — 1/11 rows |
| D-05 | Sprint/story tracking | optional |

## Public OSS readiness (2026-07-10)

| Check | Status |
|---|---|
| License / NOTICE / THIRD_PARTY | ✅ |
| Legacy naming isolated to `docs/archive/` | ✅ |
| No secrets in git | ✅ |
| `make test-all` green | ✅ |
| CI on PR | ❌ (recommended before heavy S1 traffic) |
| Go module path `github.com/vela-video/vela` vs remote `kasemtim/vela` | ⚠️ align when org transfers |

## Recommended execution order

```text
1. S0.9  — G-01..G-04 + auth + saas profile + CI + secret scan
2. S1    — contracts codegen, domain, s1-contracts-acceptance.md
3. S2    — DB schema, outbox, intake API, console screens 1–2
4. S3–S4 — generation, preview, Approve gate
5. S5    — HyperFrames adapter (D8 pin), render QA
6. S6–S7 — console completion, webhooks/delivery
7. Gate B evidence — parity matrix 11/11 + automated tests
```

## Layer readiness summary

| Layer | MVP-ready? |
|---|---|
| Product vision & gates | ✅ |
| Architecture & ADRs | ✅ |
| Design (Canvas mockup) | ✅ visual SSOT |
| Security policy (ADR-0005) | ✅ defined / ❌ implemented |
| Runnable product | ❌ ~5% of MVP scope |
| Automated tests | ❌ minimal |
| CI/CD | ❌ none |
