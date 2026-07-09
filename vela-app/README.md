# Vela application source

> **S0 scaffold** — Compose is the system of record.
> See [docs/cookbooks/local-dev.md](../docs/cookbooks/local-dev.md) and
> [ADR-0003](../docs/adr/0003-s0-runtime-and-interim-worker.md) /
> [ADR-0004](../docs/adr/0004-s0-gap-closures.md).

## Layout

```text
apps/api       Fastify HTTP API
apps/worker    Interim single worker (heartbeat in S0)
apps/console   Operations UI shell (React+Vite target; S0 static shell)
apps/cli       `vela` CLI → API
packages/shared  Error/health contracts
```

## Run

From **repo root**:

```bash
cp .env.example .env
docker compose -f deploy/compose/docker-compose.yml up --build
```

```bash
curl -sf localhost:3000/health
curl -sf localhost:5173/
docker compose -f deploy/compose/docker-compose.yml run --rm api pnpm test
docker compose -f deploy/compose/docker-compose.yml run --rm cli health
```

Do not treat host `pnpm dev` as the primary path.
