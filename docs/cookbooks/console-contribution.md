# Cookbook: Console contribution

> **Status:** living (S0)  
> **As of:** 2026-07-09  
> **UX contract:** [vela-console-ux.md](../spec/vela-console-ux.md)  
> **Patterns:** [console-screen-patterns.md](console-screen-patterns.md)  
> **Framework:** React + Vite (ADR-0004); S0 ships static `index.html` shell.

## Layout

```text
vela-app/apps/console/
  index.html      # S0 shell (served by nginx in Dockerfile.console)
  package.json
```

## Rules

1. Console talks to the API over HTTP only — no direct DB/storage.
2. Do not add routes outside readiness §12 without a decision record.
3. Every screen needs loading / empty / error / success (UX spec).
4. Approve is a hard gate (UX §6.4 / cloud-run-plan §8).

## Run

```bash
make up
curl -sf localhost:5173/
# or: docker compose -f deploy/local/compose.yaml up --build -d console
```

## PR checklist

- [ ] States covered for touched screens
- [ ] Approve gate unchanged unless intentional
- [ ] No screens outside §12
- [ ] Verified via Compose (`make up`), not host-only
