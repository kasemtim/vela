# Vela application source

> **Polyglot monorepo** — [ADR-0006](../docs/adr/0006-polyglot-runtime-and-oss-foundation.md)  
> Compose is the system of record. **Domain-first naming** — runtime in labels/README, not folder suffixes.

## Layout

```text
apps/
  api/                      HTTP API (Go)
  cli/                      Operator CLI (Go)
  worker-orchestrator/      Outbox orchestrator (Go)
  worker-render/            Render worker + RendererAdapter (Node.js 22+)
  console/                  Operations UI (TypeScript / React)
  api-legacy-node/          Deprecated Fastify scaffold (profile legacy-node)
  worker-legacy-node/       Deprecated Node worker
  cli-legacy-node/          Deprecated Node CLI
adapters/
  llm-openai/               Optional LLM adapter (Python stub)
packages/
  shared/                   Shared JS types (legacy / console)
  renderer-adapter/         RendererAdapter port
policies/                   Policy-as-code (ADR-0005)
go.work                     Go workspace
```

## Contract SSOT

- Domain: `docs/contracts/`
- HTTP: `docs/spec/openapi/openapi.yaml`
- Adapters: `docs/cookbooks/adapter-development.md`

## Run

From **repo root** (Compose project name: **`vela`**):

```bash
cp .env.example .env   # optional
make up
make health
make test
make cli-health
```

Default containers: `vela-api`, `vela-worker-orchestrator`, `vela-worker-render`,
`vela-console`, `vela-postgres`.

Legacy Node: `docker compose -f deploy/local/compose.yaml --profile legacy-node up`

Do not treat host `pnpm dev` as the primary path.
