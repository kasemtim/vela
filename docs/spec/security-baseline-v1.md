# Vela Security Baseline v1 (Gate B)

> **Status:** living  
> **As of:** 2026-07-09  
> **Authority:** [ADR-0005](../adr/0005-security-parity-across-environments.md)  
> **Audience:** operators, security reviewers, B2B customers (pre-SOC2)  
> **Implementation:** [security-parity-implementation-plan.md](security-parity-implementation-plan.md)

## Summary

Vela treats **local, staging, and production** with the **same security
policy** once **Slice S0.9** is complete. Differences are only in
**infrastructure providers** (e.g. Google Secret Manager vs encrypted local
secrets), not in whether authentication or TLS apply.

**Tenancy (Gate B):** single organization per deployment (single-tenant
SaaS-ready).

## Current vs target

| | **Current (S0 transitional)** | **Target (Gate B — post-S0.9)** |
|---|---|---|
| `make up` | Plain HTTP, no auth (`deploy/local/compose.yaml`) | `saas-parity` profile: TLS, auth, hardening |
| Public API | `GET /health` only | `GET /health` or `/v1/health/live` only |
| Secrets | `.env.example` dev defaults | `SecretProvider`; no plaintext in repo |
| Containers | root user | non-root + seccomp + read-only rootfs |
| Evidence | S0 smoke manual | CI `security-parity` + baseline attestation |

This document describes the **target** baseline. Do not claim Gate B until
the target column is implemented and evidenced.

## Authentication

| Surface | Method |
|---|---|
| Console | OpenID Connect (Google or enterprise IdP) |
| HTTP API | Bearer JWT (OIDC) or API key / PAT for automation |
| CLI | `vela login` or `VELA_API_KEY` — same API auth |
| Worker | Service identity (Workload Identity / dedicated SA) |

**Public endpoints:** `GET /health` only.

**Not supported in Gate B:** anonymous API access in deployable environments.

## Authorization

Role-based access control (minimum):

| Role | Capabilities |
|---|---|
| `admin` | Configuration, integrations, user/token management |
| `operator` | Full job pipeline including approve/render/deliver |
| `viewer` | Read-only: status, artifacts, audit |

Policy source: `vela-app/policies/rbac.yaml` (same file in all environments).

## Secrets & credentials

- No production secrets in git or plain-text compose files.
- Secrets loaded via `SecretProvider` (Secret Manager or encrypted local mount).
- Database: per-service users; no shared superuser in application paths.
- API keys: stored hashed; rotatable; never logged.

## Transport security

- HTTPS for all operator-facing URLs (TLS at load balancer / reverse proxy).
- Database connections use TLS where supported (`sslmode=verify-full` or
  equivalent).

## Application & container

- Containers run as **non-root**.
- Read-only root filesystem; minimal capabilities; seccomp profile applied.
- Dependency installs use **frozen lockfile** in CI and release images.
- Container images scanned for vulnerabilities (policy threshold in CI).

## Data & audit

- Artifacts append-only with provenance (hashes, parent IDs).
- Mutating operations emit **structured audit events** (actor, resource,
  decision, correlation ID).
- Audit log exposed in Console (sanitized — no secret fields).

## Renderer boundary

- Untrusted generated source: no secrets in page context; no arbitrary egress.
- Render workloads isolated from API; egress deny-by-default with allowlist.
- HyperFrames accessed only via `RendererAdapter`.

## Local development

**Target:** default `make up` uses the **`saas-parity`** Compose profile and
matches this baseline.

**Current:** S0 `make up` is transitional (HTTP, no auth) until Slice S0.9
lands. A legacy **`dev-insecure`** profile remains **opt-in only** for
debugging and is **not** used in CI, staging, or production.

## Compliance posture (honest)

| Claim | Gate B | Gate D |
|---|---|---|
| Security Baseline v1 (this doc) | Target | Maintained |
| SOC 2 Type II | No | Roadmap |
| Multi-tenant SaaS | No (single-tenant deploy) | Optional epic |
| Penetration test | No | Required |

## Reporting vulnerabilities

See [SECURITY.md](../../SECURITY.md).
