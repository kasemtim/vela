# ADR-0005: Security Parity Across Environments

**Status:** Accepted — **2026-07-09**  
**Supersedes:** D11 scope in [ADR-0004](0004-s0-gap-closures.md) (partial — see § Sunset)  
**Relates to:** [ADR-0001](0001-platform-foundation.md),
[ADR-0002](0002-cloud-run-execution.md),
[ADR-0004](0004-s0-gap-closures.md),
[security-parity-implementation-plan.md](../spec/security-parity-implementation-plan.md),
[s0-security-review-2026-07-09.md](../evidence/s0-security-review-2026-07-09.md)

> **Status:** living (decision record)  
> **As of:** 2026-07-09

## Context

Party Mode security audit (2026-07-09) elevated the bar: Vela must be
**Cloud Run / SaaS deployable** with **the same security posture** whether
running on a developer laptop, staging, or production. ADR-0004 D11 allowed
no authentication for S0 local Compose only — that exception is **time-boxed**
and incompatible with Gate B deployable MVP.

**North star:** *Same policy, different provider — never weaker locally.*

## Decision

### D13 — Security profiles — **LOCKED**

| Profile | Env var | Default? | Meaning |
|---|---|---|---|
| `saas-parity` | `VELA_SECURITY_PROFILE=saas-parity` | **Yes** after S0.9 | Auth on, TLS at edge, secrets via provider, non-root containers, fail-closed boot |
| `s0-insecure` | `VELA_SECURITY_PROFILE=s0-insecure` | Opt-in only | Legacy S0: no auth, plain HTTP to API — **deprecated**; removed before Gate C |

Boot rule: if `saas-parity` and `AUTH_ENABLED=false` (or equivalent) → **process exit 1**.

### D14 — Authentication & authorization — **LOCKED**

- **Single auth middleware** in `vela-app/packages/auth/` — same code path in
  every environment. **No** `if (development) skip auth` in application code.
- **Public routes:** `GET /health` only (and OIDC callback paths when wired).
- **Modes** (`AUTH_MODE`):
  - `oidc` — Bearer JWT validated against configured issuer/audience (Console,
    human operators)
  - `api-key` — `X-API-Key` or `Authorization: Bearer <pat>` for CLI/automation
  - `none` — allowed **only** when `VELA_SECURITY_PROFILE=s0-insecure` or
    `NODE_ENV=test` in CI unit tests
- **RBAC (Gate B minimum):** `admin`, `operator`, `viewer` — policy file
  `vela-app/policies/rbac.yaml` (single source; not forked per env).
- **Prod / Cloud Run:** Google OIDC + IAP at edge where applicable.
- **Local parity:** dev IdP (Keycloak realm `vela-dev` or Google OAuth test
  app) — **not** disabled auth.

### D15 — Secrets — **LOCKED**

- Application code reads secrets **only** through `SecretProvider`
  (`vela-app/packages/secrets/`).
- **Cloud:** Google Secret Manager + workload identity.
- **Local:** SOPS-encrypted files or Docker secrets mounted at
  `/run/secrets/` — **no** committed plaintext passwords after S0.9.
- Naming: `vela/{environment}/{secret_name}`.
- **Sunset:** default `vela`/`vela` Postgres credentials in tracked
  `.env.example` — dev-only note until S0.9 replaces with generated secrets.

### D16 — TLS & network — **LOCKED**

- **TLS terminates at the edge** (not optional on operator-facing URLs after
  S0.9):
  - Local: Caddy or Traefik (`deploy/local/`) with `mkcert` / internal CA
  - Cloud Run: HTTPS load balancer + managed certs + IAP
- Postgres **not** published to host in `saas-parity` profile; access via
  internal network only.
- Host port bindings: `127.0.0.1` only when a port must be published locally.
- Renderer service (S5+): isolated network; **default deny egress**; object
  access via signed URLs (GCS prod, MinIO local) — same flow, different
  provider.

### D17 — Container hardening — **LOCKED**

Same **runtime image** for local Compose and Cloud Run:

- `USER node` (non-root, uid 1000+)
- `read_only: true` root filesystem + `tmpfs` for `/tmp`
- `cap_drop: [ALL]`, `no-new-privileges:true`
- `seccomp` profile at `deploy/local/seccomp/default.json` (worker may use
  stricter profile)
- Compose `saas` profile must mirror Cloud Run security context — no root
  override files.

### D18 — Audit logging — **LOCKED (schema); implementation S2+)**

Structured JSON audit events with fixed schema (actor, resource, decision,
`correlation_id`, `env`). Mutating API calls log through audit middleware.
Sink differs by provider (Cloud Logging vs local file/Loki) — **schema must
not differ**.

### D19 — Policy-as-code & CI — **LOCKED**

- Policy bundle under `vela-app/policies/` (RBAC, network egress, container,
  secrets, renderer limits).
- CI job `security-parity` runs the **same contract tests** against:
  - `PROFILE=compose` (local stack)
  - `PROFILE=cloud-shaped` (Cloud Run–like constraints)
- No `if local: skip` for auth, TLS, non-root, or secret scan gates.

### D20 — Tenancy model (Gate B vs D) — **LOCKED**

- **Gate B:** **single-tenant** SaaS-ready (one org per deployment).
- **Gate D:** multi-tenant isolation (separate epic; not a Gate B blocker).

## Sunset of ADR-0004 D11

D11 (“no authentication on local Compose S0”) remains **historically true**
for the initial S0 smoke (commit through S0 merge) but is **superseded** for
all work after **Slice S0.9 (Security parity uplift)**:

| Milestone | Auth requirement |
|---|---|
| S0 scaffold (done) | `s0-insecure` only — documented exception |
| S0.9 complete | `saas-parity` is default `make up` path |
| Gate B | Auth + RBAC + secrets + TLS — **no exception** |
| Gate C/D | + audit immutability, renderer sandbox, egress policy |

## Provider mapping

| Control | Cloud Run / GCP | Local parity equivalent |
|---|---|---|
| Identity edge | IAP + Google OIDC | Traefik/Caddy + same OIDC or Keycloak |
| Secrets | Secret Manager | SOPS + `/run/secrets/` |
| Object store | GCS signed URLs | MinIO signed URLs |
| Audit sink | Cloud Logging | stdout → file/Loki (same schema) |
| DB | Cloud SQL SSL | Postgres SSL + per-service roles |
| Renderer | gen2 + sandbox/seccomp | Compose isolated network + seccomp |

## Gate criteria (security)

| Gate | Security bar |
|---|---|
| **B** | `saas-parity` default; auth+RBAC; secrets provider; TLS; non-root; CI secret scan + auth contract tests |
| **C** | + audit schema live; container/seccomp CI; egress probe; parity report compose = cloud-shaped |
| **D** | + pen test; DR; customer Security Baseline v1; multi-tenant only if product requires |

## Consequences

- [security-parity-implementation-plan.md](../spec/security-parity-implementation-plan.md)
  is the executable plan — slices S0.9 woven before S1 feature work.
- [local-docker-implementation-plan.md](../spec/local-docker-implementation-plan.md)
  stack matrix gains D13–D20.
- Cookbooks and Makefile gain `saas` profile documentation (implementation in
  S0.9).
- S0 security review findings marked with remediation tied to this ADR.

## References

- Party Mode audit 2026-07-09 (Winston, Murat, Amelia, John)
- [security-baseline-v1.md](../spec/security-baseline-v1.md) — customer-facing Gate B summary
