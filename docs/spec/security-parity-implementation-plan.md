# Security Parity — Implementation Plan

> **Status:** living  
> **As of:** 2026-07-10 (API path: `apps/api` Go; legacy Fastify `apps/api-legacy-node`)  
> **Authority:** [ADR-0005](../adr/0005-security-parity-across-environments.md),
> [ADR-0006](../adr/0006-polyglot-runtime-and-oss-foundation.md)  
> **Related:** [local-docker-implementation-plan.md](local-docker-implementation-plan.md),
> [security-baseline-v1.md](security-baseline-v1.md),
> [s0-scaffold-audit-2026-07-09.md](../evidence/s0-scaffold-audit-2026-07-09.md),
> [s0-security-review-2026-07-09.md](../evidence/s0-security-review-2026-07-09.md)

## 1. Purpose

Implement **behavioral security parity**: the same auth middleware, RBAC
policy, secret abstraction, TLS requirement, container hardening, and CI
contract tests — whether the stack runs on **local Compose** or **Cloud Run**.

**Non-goal:** Running full GCP (IAP, Secret Manager) on every laptop. Local
uses **equivalent controls** with different providers (see ADR-0005 provider
table).

## 2. Current state vs target

| Control | S0 today | Target (`saas-parity`) |
|---|---|---|
| Auth | None (D11 exception) | OIDC + API key; health public only |
| TLS | HTTP localhost | HTTPS at edge (Caddy/Traefik) |
| DB creds | `vela`/`vela` in `.env.example` | SecretProvider; generated per env |
| Container user | root | `node` (non-root) |
| Seccomp / caps | none | profile + `cap_drop: ALL` |
| Postgres host port | 5433 published | internal network only (`saas` profile) |
| CI security gates | none | secret scan, auth contract, non-root, parity job |
| Audit | none | structured schema on mutations (S2+) |
| Renderer egress | N/A | deny default (S5) |

**Verdict:** S0 is **non-compliant** with the new bar until **Slice S0.9**
completes. Do not claim SaaS-ready or Gate B until then.

## 3. Repository layout (security additions)

```text
vela-app/
  packages/
    auth/                 # middleware, oidc, api-key, rbac loader
    secrets/              # SecretProvider: local, gcp
  policies/
    rbac.yaml
    network.yaml
    container.yaml
    renderer.yaml
    README.md
  docker/
    seccomp-default.json
deploy/
  local/
    compose.yaml          # existing; add profiles
    compose.saas.yaml     # overlay: TLS proxy, hardening, no pg host port
    Caddyfile             # or traefik/
    seccomp/
      default.json
    initdb/
      01-roles.sql        # per-service DB users (mirror Cloud SQL)
  cloud-run/
    service.yaml          # template
    secrets.map.yaml      # GSM → env mapping
.github/workflows/
  ci.yml                  # test + build
  security-parity.yml     # G1–G10 gates (Murat matrix)
docs/spec/
  security-baseline-v1.md
  security-parity-implementation-plan.md  # this file
scripts/
  dev-bootstrap.sh        # mkcert, sops decrypt, keygen (future)
```

## 4. Implementation slices

### Slice S0.9 — Security parity uplift (blocks S1)

**Goal:** `make up` (default) runs **`saas-parity`** profile; unauthenticated
API access fails except `/health`.

| # | Deliverable | Path | Acceptance |
|---|---|---|---|
| 0.9.1 | Lockfile + frozen install | `vela-app/pnpm-lock.yaml`, `Dockerfile` | `pnpm install --frozen-lockfile` in image |
| 0.9.2 | `.dockerignore` | `vela-app/.dockerignore` | no host `node_modules` in image |
| 0.9.3 | Env validation | `packages/shared` or `packages/config` | zod fail-fast; `VELA_SECURITY_PROFILE` |
| 0.9.4 | SecretProvider | `packages/secrets/` | `getSecret()`; local file mount |
| 0.9.5 | Auth package | `packages/auth/` | middleware; `AUTH_MODE=api-key` minimum for S0.9 |
| 0.9.6 | Wire API | `apps/api/` (Go) | `registerAuth()` always; health public |
| 0.9.7 | Non-root image | `Dockerfile` | `USER node`; writable dirs only where needed |
| 0.9.8 | Compose `saas` profile | `deploy/local/compose.saas.yaml` | read_only, cap_drop, seccomp, 127.0.0.1 |
| 0.9.9 | TLS edge | `deploy/local/Caddyfile` | `https://api.vela.local` → api |
| 0.9.10 | `dev-insecure` profile | compose profile | opt-in; banner in logs; not default |
| 0.9.11 | CI baseline | `.github/workflows/ci.yml` | frozen install + `pnpm test` |
| 0.9.12 | Secret scan | `.github/workflows/security-parity.yml` | gitleaks; block merge |
| 0.9.13 | Auth contract test | `apps/api/*_test.go` | non-health → 401 without credential |
| 0.9.14 | Makefile | `Makefile` | `up` uses `saas`; `up-insecure` opt-in |
| 0.9.15 | Docs sync | cookbooks, README, ADR-0005 | this plan + baseline v1 |

**Out of scope S0.9:** full OIDC UI login, MinIO, renderer egress, audit DB
table (land in S1–S5).

**Done when:**

```bash
make up && make health   # saas profile
curl -sf https://api.vela.local/health -k   # or documented host
curl -sf https://api.vela.local/api/v1/...  # 401 without key
make test && make auth-test   # new target
```

### Slice S1 — Contracts & domain (security hooks)

Add to existing S1 scope:

| Item | Path | Notes |
|---|---|---|
| RBAC on routes | `policies/rbac.yaml` | map routes → roles |
| Principal on domain types | `packages/domain/` | `actorId` on commands |
| Error sanitization | `apps/api/` (Go) | no raw internal errors to clients |
| OIDC mode | `packages/auth/strategies/oidc.js` | Console-ready |
| CLI token | `apps/cli/` | `vela login` / `VELA_API_KEY` |
| Contract tests | vs `docs/contracts/` | include 401 cases |

### Slice S2 — Intake (audit + DB roles)

| Item | Notes |
|---|---|
| Audit table append-only | triggers or app-level immutability |
| `vela_api`, `vela_worker`, `vela_migrate` DB users | `initdb/01-roles.sql` |
| Audit middleware on POST/PATCH/DELETE | schema per ADR-0005 D18 |
| Upload size limits | intake boundary |

### Slice S3–S4 — Compiler / preview

| Item | Notes |
|---|---|
| CSP headers on console | when React SPA ships |
| Rate limits on mutation endpoints | Go middleware / reverse proxy |
| Approval endpoint | auth + RBAC `operator` minimum |

### Slice S5 — Render (highest risk)

| Item | Notes |
|---|---|
| Renderer network isolation | `renderer-sandbox-net` |
| Egress deny + probe test | G8 in CI |
| HyperFrames pin (D8) | before real adapter |
| seccomp worker profile | stricter than API |
| MinIO signed URLs | same code path as GCS |

### Slice S6–S7 — Console + delivery

| Item | Notes |
|---|---|
| Console OIDC login flow | no API bypass |
| Security headers | CSP, X-Frame-Options, HSTS |
| Webhook HMAC secrets | via SecretProvider |
| Parity matrix | [api-cli-console-parity.md](api-cli-console-parity.md) |

### Slice S8 — Cloud validation

| Item | Notes |
|---|---|
| Deploy same image to Cloud Run | ADR-0002 |
| `PROFILE=cloud-shaped` CI green on GCP staging | parity report |
| IAP + Secret Manager | provider swap only |
| Gate C evidence bundle | per §6 |

## 5. CI security gates (Murat G1–G10)

| ID | Gate | Tool | Profiles |
|---|---|---|---|
| G1 | Secret scanning | gitleaks | all PRs |
| G2 | Non-root | inspect / conftest | compose + cloud-shaped |
| G3 | Seccomp | inspect | compose + cloud-shaped |
| G4 | TLS | curl/testssl | cloud-shaped (+ local saas) |
| G5 | Auth contract | node:test / k6 | compose + cloud-shaped |
| G6 | CSP | HTTP assertions | S6+ |
| G7 | Rate limit | k6 burst | S4+ |
| G8 | Renderer egress | probe from worker net | S5+ |
| G9 | Audit immutability | integration test | S2+ |
| G10 | SBOM + vuln scan | syft + trivy | all PRs |

**Parity job:** `security-parity` fails if compose and cloud-shaped results
differ (except provider-specific skips documented in ADR-0005).

## 6. Evidence artifacts

| Artifact | When |
|---|---|
| `docs/evidence/security-parity-report.json` | Gate C |
| `docs/evidence/auth-contract-results.xml` | Gate B+ |
| `docs/evidence/container-security.json` | Gate C |
| `docs/evidence/secret-scan.sarif` | every green main build |
| `docs/evidence/s0.9-smoke-YYYY-MM-DD.md` | S0.9 complete |

Register in [evidence/README.md](../evidence/README.md).

## 7. Decision timeline

| When | Decision / deliverable |
|---|---|
| **Now (docs)** | ADR-0005 accepted; this plan; baseline v1 |
| **S0.9 (next code PR)** | saas default profile; auth middleware; non-root |
| **Before API freeze** | RBAC matrix frozen in `policies/rbac.yaml` |
| **Gate B exit** | Security Baseline v1 accurate; staging auth ON |
| **Gate C** | parity report; cloud-shaped CI on GCP |
| **Gate D** | pen test; multi-tenant epic if needed |

## 8. Risks

| Risk | Mitigation |
|---|---|
| Dev friction (TLS, login) | `scripts/dev-bootstrap.sh`; document one-command setup |
| `dev-insecure` becomes habit | not default; CI never uses it; remove before Gate C |
| Auth bolted on late | S0.9 before S1 domain code |
| Local/cloud policy drift | single `policies/` bundle + conftest |
| Renderer escape | S5 gates non-negotiable |

## 9. Definition of done (this document)

- [x] ADR-0005 written and linked
- [x] Slice S0.9 defined with acceptance tests
- [x] CI gate matrix documented
- [x] Provider mapping and Gate B/C/D bars aligned
- [ ] S0.9 implemented in `vela-app/` + `deploy/`
- [ ] `security-parity` CI green on both profiles
- [ ] Evidence registered for S0.9 smoke
