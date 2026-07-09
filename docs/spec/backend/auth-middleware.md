# Auth middleware

> **Status:** **DRAFT — NOT CONFIRMED**  
> **As of:** 2026-07-09  
> **Slice:** S0.9

## Middleware order

```text
1. request_id
2. logging
3. auth (except health live/ready)
4. rbac
5. idempotency (mutations)
6. route handler
```

## Modes (`VELA_AUTH_MODE`)

| Value | Verify | Principal source |
|---|---|---|
| `api_key` | `Authorization: Bearer <key>` | Key → role map in env/DB |
| `oidc` | JWT via JWKS | `sub` + `roles` claim |

## Package: `packages/auth`

```text
verifyRequest(req) → { principalId, roles[] }
requireRole(roles, allowed[]) → void | throw Forbidden
```

## Secrets: `packages/secrets`

| Env | Local | Cloud Run |
|---|---|---|
| API keys | `.env` / compose | Secret Manager |
| DB URL | compose | Secret Manager |
| OIDC client | `.env` | Secret Manager |

Adapter interface — same call site in API (ADR-0005 D13–D20).

## Health exception

Only `GET /v1/health/live` and `GET /v1/health/ready` skip auth.  
S0 `GET /health` deprecated; remove when console uses `/v1/health/*`.

## Tests (S0.9 DoD)

- [ ] Unauthenticated project GET → 401  
- [ ] Viewer POST approve → 403  
- [ ] `make saas-parity` smoke (when compose.saas.yaml exists)
