# Cookbook: Local development (Docker Compose)

> **Status:** living  
> **As of:** 2026-07-09  
> **Compose project:** `vela` (`deploy/local/compose.yaml`)  
> **Plan:** [local-docker-implementation-plan.md](../spec/local-docker-implementation-plan.md)  
> **Stack:** [ADR-0003](../adr/0003-s0-runtime-and-interim-worker.md),
> [ADR-0004](../adr/0004-s0-gap-closures.md)

## Goal

Compose is the system of record for local DX. Prefer **Make** targets from the
repo root.

## Prerequisites

- Docker Engine + Compose plugin
- Git clone of this repo

## Commands (repo root)

```bash
cp .env.example .env   # optional; compose has defaults
make up                # docker compose -f deploy/local/compose.yaml up --build -d
make health
make test
make cli-health
make logs
make down
```

Equivalent raw Compose:

```bash
docker compose -f deploy/local/compose.yaml up --build -d
curl -sf localhost:3000/health
curl -sf localhost:5173/
docker compose -f deploy/local/compose.yaml run --rm api pnpm --filter @vela/api test
docker compose -f deploy/local/compose.yaml --profile tools run --rm cli health
```

Containers appear as `vela-api`, `vela-worker`, `vela-console`, `vela-postgres`
(project name `vela`).

## Services (S0)

| Service | Container | Role |
|---|---|---|
| `postgres` | `vela-postgres` | PostgreSQL 16 (host port **5433** by default) |
| `migrate` | `vela-migrate` | no-op until S2 schema |
| `api` | `vela-api` | Fastify `/health` |
| `worker` | `vela-worker` | heartbeat loop |
| `console` | `vela-console` | static S0 shell (React+Vite target) |
| `cli` | (tools profile) | `vela health` |

Images: `vela/runtime:local` (api/worker/cli), `vela/console:local`.

## Rules

1. Prefer `make up` / `make down` so the project name stays `vela`.
2. If it works on the host but not in Compose, it is **not done**.
3. Do not import `spikes/` from `vela-app/`.
4. S0 auth: **none** (ADR-0004). Do not expose beyond local trust.

## Troubleshooting

| Symptom | Check |
|---|---|
| API unhealthy | `make logs` or `docker compose -f deploy/local/compose.yaml logs api` |
| Console blank | port `5173`? `vela-console` up? |
| CLI cannot connect | `make cli-health` (profile `tools`, `VELA_API_BASE=http://api:3000`) |
| Old `compose-*` containers | `docker compose -f deploy/compose/...` is gone — use `deploy/local` + `make down` on any leftover project |

## Related

- [vela-app/README.md](../../vela-app/README.md)
- [vela-console-ux.md](../spec/vela-console-ux.md)
- [Makefile](../../Makefile)
