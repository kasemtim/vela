# Cookbook: Local development (Docker Compose)

> **Status:** living  
> **As of:** 2026-07-10  
> **Compose project:** `vela` (`deploy/local/compose.yaml`)  
> **Plan:** [local-docker-implementation-plan.md](../spec/local-docker-implementation-plan.md)  
> **Security:** [ADR-0005](../adr/0005-security-parity-across-environments.md),
> [security-parity-implementation-plan.md](../spec/security-parity-implementation-plan.md)  
> **Stack:** [ADR-0006](../adr/0006-polyglot-runtime-and-oss-foundation.md),
> [ADR-0004](../adr/0004-s0-gap-closures.md)

## Goal

Compose is the system of record for local DX. Prefer **Make** targets from the
repo root.

**Security target (ADR-0005, post-S0.9):** default `make up` will use the
**`saas-parity`** profile — same auth, TLS, and hardening policy as Cloud Run.
Until S0.9 lands, **Current** commands below use transitional S0 (HTTP, no auth).
Legacy **`dev-insecure`** remains opt-in only after S0.9.

## Prerequisites

- Docker Engine + Compose plugin
- Git clone of this repo
- (S0.9+) `mkcert` or documented TLS bootstrap for `https://api.vela.local`

## Commands (repo root)

### Current (S0 — transitional)

```bash
cp .env.example .env   # optional; compose has defaults
make up                # S0: plain HTTP, no auth (until S0.9)
make health
make test              # Go + legacy Node unit tests (containers; no stack required)
make test-all          # test + health + cli-health (stack must be up)
make cli-health
make logs
make down
```

### Target (after Slice S0.9)

```bash
make secrets-bootstrap # decrypt/generate local secrets (planned)
make up                # saas-parity profile (default)
make health            # TLS + auth-aware checks
make auth-test         # contract: 401 without credential
make up-insecure       # explicit s0-insecure opt-in only
```

Equivalent raw Compose (S0):

```bash
docker compose -f deploy/local/compose.yaml up --build -d
curl -sf localhost:3000/health
```

Containers: `vela-api`, `vela-worker-orchestrator`, `vela-worker-render`, `vela-console`, `vela-postgres`.

## Services (polyglot — ADR-0006)

| Service | Container | Role |
|---|---|---|
| `postgres` | `vela-postgres` | PostgreSQL 16 (host **5433**) |
| `migrate` | `vela-migrate` | no-op until S2 schema |
| `api` | `vela-api` | Go `/health`, `/v1/health/live` |
| `worker-orchestrator` | `vela-worker-orchestrator` | Go outbox stub / heartbeat |
| `worker-render` | `vela-worker-render` | Node RendererAdapter stub |
| `console` | `vela-console` | static S0 shell (React+Vite target) |
| `cli` | (tools profile) | Go `vela health` |

Images: `vela/api:local`, `vela/worker-orchestrator:local`, `vela/worker-render:local`, `vela/console:local`.

Legacy Node API/worker: Compose profile `legacy-node`.

## Rules

1. Prefer `make up` / `make down` so the project name stays `vela`.
2. If it works on the host but not in Compose, it is **not done**.
3. Do not import `spikes/` from `vela-app/`.
4. **Do not** rely on no-auth outside `dev-insecure` profile (ADR-0005).
5. Do not expose the stack beyond localhost without TLS and auth (S0.9+).

## Troubleshooting

| Symptom | Check |
|---|---|
| API unhealthy | `make logs` |
| Console blank | port `5173`? `vela-console` up? |
| CLI cannot connect | `make cli-health` (profile `tools`) |
| 401 after S0.9 | set `VELA_API_KEY` or run `vela login` |
| TLS errors | trust local CA / `mkcert` install |

## Related

- [vela-app/README.md](../../vela-app/README.md)
- [security-baseline-v1.md](../spec/security-baseline-v1.md)
- [vela-console-ux.md](../spec/vela-console-ux.md)
- [Makefile](../../Makefile)
