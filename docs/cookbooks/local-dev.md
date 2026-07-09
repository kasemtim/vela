# Cookbook: Local development (Docker Compose)

> **Status:** living  
> **As of:** 2026-07-09  
> **Plan:** [local-docker-implementation-plan.md](../spec/local-docker-implementation-plan.md)  
> **Stack:** [ADR-0003](../adr/0003-s0-runtime-and-interim-worker.md),
> [ADR-0004](../adr/0004-s0-gap-closures.md)

## Goal

Compose is the system of record for local DX.

## Prerequisites

- Docker Engine + Compose plugin
- Git clone of this repo

## Commands (repo root)

```bash
cp .env.example .env   # optional; compose has defaults
docker compose -f deploy/compose/docker-compose.yml up --build
```

Health:

```bash
curl -sf localhost:3000/health
curl -sf localhost:5173/
docker compose -f deploy/compose/docker-compose.yml run --rm api pnpm --filter @vela/api test
docker compose -f deploy/compose/docker-compose.yml --profile tools run --rm cli health
```

## Services (S0)

| Service | Role |
|---|---|
| `postgres` | PostgreSQL 16 (host port **5433** by default) |
| `migrate` | no-op until S2 schema |
| `api` | Fastify `/health` |
| `worker` | heartbeat loop |
| `console` | static S0 shell (React+Vite target) |
| `cli` | profile `tools` — `vela health` |

## Rules

1. Bind-mount product code only when iterating — default images copy `vela-app/`.
2. If it works on the host but not in Compose, it is **not done**.
3. Do not import `spikes/` from `vela-app/`.
4. S0 auth: **none** (ADR-0004). Do not expose beyond local trust.

## Troubleshooting

| Symptom | Check |
|---|---|
| API unhealthy | `docker compose … logs api`; migrate finished? |
| Console blank | port `5173`? `console` service up? |
| CLI cannot connect | use `--profile tools` and `VELA_API_BASE=http://api:3000` |

## Related

- [vela-app/README.md](../../vela-app/README.md)
- [vela-console-ux.md](../spec/vela-console-ux.md)
