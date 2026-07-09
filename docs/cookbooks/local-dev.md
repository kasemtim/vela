# Cookbook: Local development (Docker Compose)

> **Status:** living  
> **As of:** 2026-07-09  
> **Plan:** [local-docker-implementation-plan.md](../spec/local-docker-implementation-plan.md)  
> **Stack decisions:** [ADR-0003](../adr/0003-s0-runtime-and-interim-worker.md)

## Goal

One path to run Vela locally: **Compose is the system of record**. Host Node is
not the primary DX.

## Prerequisites

- Docker Engine + Compose plugin
- Git clone of this repo
- No GCP required for local S0

## After S0 lands (expected layout)

```text
vela-app/                 # product source
deploy/compose/           # docker-compose.yml
.env.example              # copy to .env (gitignored)
```

Until S0 exists, this cookbook documents the **intended** commands from the
plan — do not invent alternate host workflows.

## Intended commands

```bash
# from repo root
cp .env.example .env   # when file exists
docker compose -f deploy/compose/docker-compose.yml up --build
```

Health checks (ports finalized in compose / `.env.example`):

```bash
curl -sf localhost:3000/health          # api
curl -sf localhost:<console-port>/      # console shell
```

Tests inside Compose:

```bash
docker compose -f deploy/compose/docker-compose.yml run --rm api pnpm test
```

## Services (S0)

| Service | Role |
|---|---|
| `postgres` | system of record |
| `migrate` | one-shot migrations |
| `api` | Fastify HTTP API (ADR-0003) |
| `worker` | interim single process, multi-role modules (ADR-0003) |
| `console` | operations UI shell → full §12 by MVP |

## Rules

1. Bind-mount **`./vela-app` only** — not the whole repo.
2. If it works on the host but not in Compose, it is **not done**.
3. Do not import `spikes/` from `vela-app/`.
4. Secrets stay in gitignored `.env`.

## Troubleshooting (starter)

| Symptom | Check |
|---|---|
| API never healthy | `postgres` healthy? migrate finished? `DATABASE_URL`? |
| Console blank | console service up? correct port in `.env`? |
| Permission / volume | avoid mounting repo root |

## Related

- [vela-console-ux.md](../spec/vela-console-ux.md)
- [project-context.md](../../project-context.md)
