# Vela application source

> **S0 scaffold** — Compose is the system of record.  
> **Security:** [ADR-0005](../docs/adr/0005-security-parity-across-environments.md) —
> Slice **S0.9** adds auth/TLS/hardening before S1.
> See [security-parity-implementation-plan.md](../docs/spec/security-parity-implementation-plan.md).

## Layout

```text
apps/api       Fastify HTTP API
apps/worker    Interim single worker (heartbeat in S0)
apps/console   Operations UI shell (React+Vite target; S0 static shell)
apps/cli       `vela` CLI → API
packages/shared  Error/health contracts
packages/auth    (S0.9) Auth middleware
packages/secrets (S0.9) SecretProvider
policies/        Policy-as-code bundle (ADR-0005)
```

## Run

From **repo root** (Compose project name: **`vela`**):

```bash
cp .env.example .env   # optional
make up
make health
make test
make cli-health
```

Containers: `vela-api`, `vela-worker`, `vela-console`, `vela-postgres`.

Do not treat host `pnpm dev` as the primary path.
