# Vela specification index

> **Status:** living index — **As of:** 2026-07-09  
> **Design review:** [DESIGN-REVIEW.md](DESIGN-REVIEW.md) (**frontend/backend drafts NOT confirmed**)

## Layer model

```text
L0  Intent (living)     vela-console-ux.md, vela-implementation-readiness.md
L1  Contracts          docs/contracts/*.json (+ future openapi/)
L2  Surface specs      frontend/, backend/  ← DRAFT; visual SSOT → cookbooks/console-ui-mockup.md
L3  Plans & ADRs       local-docker-plan, security-parity, ADR-0001–0005
```

## Living (authoritative today)

| Path | Role |
|---|---|
| [vela-implementation-readiness.md](vela-implementation-readiness.md) | Product, API baseline §7, UI §12 |
| [vela-console-ux.md](vela-console-ux.md) | Console behaviour (not implementation) |
| [local-docker-implementation-plan.md](local-docker-implementation-plan.md) | Slices S0–S8 |
| [security-parity-implementation-plan.md](security-parity-implementation-plan.md) | S0.9 security |
| [api-cli-console-parity.md](api-cli-console-parity.md) | Parity matrix (stub) |
| [api-baseline.md](api-baseline.md) | Distilled API MVP (**draft**) |

## Draft — frontend & backend (review)

| Path | Status |
|---|---|
| [frontend/](frontend/README.md) | **DRAFT** |
| [backend/](backend/README.md) | **DRAFT** |
| [openapi/](openapi/README.md) | **DRAFT** |

## Change process

1. Behaviour change → update L0 + parity matrix + screen-api-map  
2. API shape change → `docs/contracts/` + api-baseline + api-surface  
3. Security change → ADR-0005 + authz-matrix + auth-middleware  
