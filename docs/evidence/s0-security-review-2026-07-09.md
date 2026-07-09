# S0 Scaffold Security Review

> **Status:** living audit record  
> **As of:** 2026-07-09  
> **Branch:** `plan/local-docker-app-scaffold`  
> **Scope:** `vela-app/`, `deploy/local/`, `Makefile`, `.env.example`, related ADRs  
> **Stage:** Local PoC / S0 — **not production** (ADR-0004 D11: no auth)  
> **Related:** [SECURITY.md](../../SECURITY.md),
> [vela-implementation-readiness.md §10](../spec/vela-implementation-readiness.md),
> [s0-scaffold-audit-2026-07-09.md](s0-scaffold-audit-2026-07-09.md)

## Summary

| Severity | Count |
|---|---|
| Critical | 0 |
| High | 3 |
| Medium | 5 |
| Low | 4 |
| Informational | 3 |

**Verdict:** Acceptable for **local-only S0 development** with documented
constraints. Do **not** expose this stack to untrusted networks or use default
credentials outside localhost. Several findings become **blocking before S5**
(renderer) or **before any shared/staging deployment**.

## Findings

| Severity | Location | Finding |
|---|---|---|
| High | `deploy/local/compose.yaml:24-26`, `.env.example:7-9` | Postgres exposed on `127.0.0.1:${POSTGRES_PORT:-5433}` with default credentials `vela`/`vela`. Acceptable for local dev; **must not** bind `0.0.0.0` or reuse defaults in shared environments. |
| High | `deploy/local/compose.yaml:63-64`, `vela-app/apps/api/src/server.js:6` | API listens on `0.0.0.0:3000` with **no authentication** (D11). Any process on the host network can call `/health` and future endpoints. Expected for S0; add network policy + auth before non-local deploy. |
| High | `vela-app/Dockerfile` (entire) | All runtime containers run as **root** (no `USER` directive). Before S5 worker processes untrusted render input, switch to non-root `node` user and fix volume permissions. |
| Medium | `vela-app/apps/api/src/server.js:17-19` | Error handler returns `err.message` to clients. Fastify/validation errors may leak internal paths or constraint details. Sanitize or map to stable public messages before S1 public contracts. |
| Medium | `vela-app/apps/console/index.html:63` | Hard-coded `http://localhost:3000/health` link — no secret leak, but encourages cross-origin assumptions. Console should use relative API base or env-injected config when React app lands. |
| Medium | `vela-app/Dockerfile:14` | `pnpm install --no-frozen-lockfile` — supply-chain reproducibility risk; a compromised or drifted dependency resolve could enter images unnoticed. Mitigate with lockfile + `--frozen-lockfile` (see audit G-01). |
| Medium | `vela-app/Dockerfile:17` | Missing `.dockerignore` — risk of copying host `node_modules` or `.env` into image context if present on developer machines. |
| Medium | `deploy/local/compose.yaml:136-142` | Volumes `vela-artifacts` and `vela-render-scratch` declared but **not mounted** to services yet. When mounted, ensure worker cannot read host paths outside intended dirs and artifacts are not world-readable. |
| Low | `vela-app/apps/cli/src/vela.js:6` | `VELA_API_BASE` is attacker-controlled if env is set maliciously in shared CI — CLI only; document trusted-env requirement. |
| Low | `vela-app/Dockerfile.console:1-3` | nginx serves static HTML with **no security headers** (CSP, X-Frame-Options, etc.). Add when console becomes a real SPA handling session tokens. |
| Low | `Makefile:30-31` | `make health` uses `curl` without TLS — fine for localhost; document no TLS termination in S0. |
| Low | `deploy/local/compose.yaml:34-35` | `restart: unless-stopped` can mask crash loops during security incidents — prefer `no` for local dev. |
| Info | `.env.example:14` | Correctly states no production secrets and S0 auth none — good practice. |
| Info | `vela-app/packages/shared/src/index.js` | Error envelope excludes stack traces — aligns with ADR-0004 D12. |
| Info | ADR-0004 D11 | Explicit no-auth for S0 documented — threat model must be revisited at S2+ when intake accepts uploads. |

## Boundary checks (readiness §10)

| Control | S0 state | Notes |
|---|---|---|
| Renderer page has no secrets | N/A — adapter stub only | Re-verify at S5 integration |
| Renderer page has no egress | N/A | seccomp + network policy required before real render |
| No `eval` / dynamic import in generated source | N/A — no compiler yet | Enforce in S3+ validation |
| Append-only artifacts + provenance | N/A — no storage wired | Wire with D3 volumes in S2+ |
| Sanitized audit log | N/A — no audit API | Console screen #10 in MVP |

## Compose / network exposure

```text
Host (developer machine)
  ├── :5433 → vela-postgres (default creds)
  ├── :3000 → vela-api (no auth, 0.0.0.0 in container)
  └── :5173 → vela-console (static nginx)

Internal network vela-net:
  api, worker, postgres, cli (tools profile)
```

**Recommendation:** Keep all `ports:` mappings on `127.0.0.1` explicitly if
Docker Compose version supports it, to prevent LAN exposure. Current compose
uses default bind (all interfaces on some Docker setups).

## Secrets hygiene

| Item | Status |
|---|---|
| `.env.example` contains no real secrets | ✅ |
| Default `vela`/`vela` documented as dev-only | ✅ |
| `DATABASE_URL` built from env in compose | ✅ — not hardcoded in image |
| `.gitignore` excludes `.env` | Verify at repo root (standard) |

## Remediation roadmap

| When | Action |
|---|---|
| **Pre-S1** | Lockfile + `.dockerignore`; CI with frozen deps |
| **S1** | Error message sanitization policy; stable public error codes only |
| **Pre-S2** | Threat model update for file upload / intake |
| **Pre-S5** | Non-root containers; `deploy/local/seccomp/`; mount scratch with correct uid |
| **Pre-Gate B** | Auth for operator endpoints; CSP + security headers on console |
| **Pre-Gate C** | IAM, VPC egress, Cloud Run identity — per ADR-0002 |

## Review method

Automated `security-review` subagent was unavailable (Cursor usage limit).
Findings were produced by manual review of branch diff against `main`, reading
`compose.yaml`, Dockerfiles, API error handler, CLI, console shell, and
`.env.example`, cross-checked with ADR-0004 and readiness §10.

**Next review:** after S1 contracts land or before any non-local deployment.
