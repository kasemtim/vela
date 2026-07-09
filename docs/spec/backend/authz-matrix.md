# Authorization matrix

> **Status:** **DRAFT — NOT CONFIRMED**  
> **As of:** 2026-07-09  
> **Source:** readiness §7 RBAC footnote, ADR-0005

## Roles

| Role | Description |
|---|---|
| `admin` | Config, integrations, all operator actions |
| `operator` | Full pipeline including **approve** |
| `viewer` | Read-only |

## Matrix

| Resource / action | admin | operator | viewer |
|---|---|---|---|
| `GET /v1/health/*` | ✓ (no auth) | ✓ | ✓ |
| `GET /v1/projects` | ✓ | ✓ | ✓ |
| `GET /v1/projects/{id}` | ✓ | ✓ | ✓ |
| `GET …/events` | ✓ | ✓ | ✓ |
| `POST /v1/submissions` | ✓ | ✓ | ✗ |
| `POST …/generate` | ✓ | ✓ | ✗ |
| `POST …/approve` (source revision) | ✓ | ✓ | ✗ |
| `POST …/render` | ✓ | ✓ | ✗ |
| `POST …/cancel` | ✓ | ✓ | ✗ |
| `GET /v1/outputs/{id}` | ✓ | ✓ | ✓ |
| `POST …/approve` (output) | ✓ | ✓ | ✗ |
| Webhook admin | ✓ | ✗ | ✗ |
| API token management | ✓ | ✗ | ✗ |

## Enforcement

- Deny → `403` + `VELA_FORBIDDEN` ([error-catalog.md](error-catalog.md))  
- Unauthenticated → `401` + `VELA_UNAUTHORIZED`  
- Approve without prior state → `409` + `VELA_INVALID_STATE`  

## Local dev (S0.9)

| Mode | Principal | Notes |
|---|---|---|
| `VELA_AUTH_MODE=none` | **Blocked** after S0.9 | ADR-0005 |
| `VELA_AUTH_MODE=api_key` | Fixed dev principal | `Authorization: Bearer vela_dev_…` |
| `VELA_AUTH_MODE=oidc` | JWT from IdP | Parity with SaaS |

## Review

Confirm three-role model is sufficient for MVP or add `service` role for worker callbacks.
