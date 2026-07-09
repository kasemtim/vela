# Cookbook: Operator (runtime)

> **Status:** living (S0)  
> **As of:** 2026-07-09  
> **Cloud ops:** still [cloud-run-plan.md](../spec/cloud-run-plan.md) (Gate C blocked)

## Compose day-2

```bash
# logs
docker compose -f deploy/compose/docker-compose.yml logs -f api worker console

# restart one service
docker compose -f deploy/compose/docker-compose.yml restart api

# stop
docker compose -f deploy/compose/docker-compose.yml down
```

## Artifacts (S0)

Named volumes `vela_artifacts` / `vela_render_scratch` are reserved; S0 does not
yet write render outputs. Slice 0 proof artifacts remain under
`spikes/renderer-local/output/`.

## Never do

- Bypass human **Approve** for final render (when that path exists).
- Treat local `arm64` preview as binding production evidence (ADR-0002).
- Commit real `.env` secrets.

## Related

- [local-dev.md](local-dev.md)
- [docs/evidence/README.md](../evidence/README.md)
