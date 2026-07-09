# Cookbook: Operator (runtime)

> **Status:** living (S0)  
> **As of:** 2026-07-09  
> **Compose project:** `vela`  
> **Cloud ops:** still [cloud-run-plan.md](../spec/cloud-run-plan.md) (Gate C blocked)

## Day-2 (prefer Make)

```bash
make logs          # api worker console
make down
make up
```

Raw Compose:

```bash
docker compose -f deploy/local/compose.yaml logs -f api worker console
docker compose -f deploy/local/compose.yaml restart api
docker compose -f deploy/local/compose.yaml down
```

## Artifacts (S0)

Named volumes `vela-artifacts` / `vela-render-scratch` are reserved; S0 does not
yet write render outputs. Slice 0 proof artifacts remain under
`spikes/renderer-local/output/`.

## Never do

- Bypass human **Approve** for final render (when that path exists).
- Treat local `arm64` preview as binding production evidence (ADR-0002).
- Commit real `.env` secrets.

## Related

- [local-dev.md](local-dev.md)
- [docs/evidence/README.md](../evidence/README.md)
