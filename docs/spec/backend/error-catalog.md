# Error catalog

> **Status:** **DRAFT — NOT CONFIRMED**  
> **As of:** 2026-07-09  
> **ADR:** [0004 D12](../adr/0004-s0-gap-closures.md)

## Envelope

```json
{
  "error": {
    "code": "VELA_FORBIDDEN",
    "message": "Human-readable summary",
    "details": [],
    "request_id": "req_…"
  }
}
```

## Codes

| Code | HTTP | When |
|---|---|---|
| `VELA_UNAUTHORIZED` | 401 | Missing/invalid auth |
| `VELA_FORBIDDEN` | 403 | RBAC deny |
| `VELA_NOT_FOUND` | 404 | Unknown resource id |
| `VELA_VALIDATION_FAILED` | 422 | Schema/business validation |
| `VELA_INVALID_STATE` | 409 | Wrong lifecycle (e.g. render before approve) |
| `VELA_IDEMPOTENCY_CONFLICT` | 409 | Same key, different body |
| `VELA_RATE_LIMITED` | 429 | Throttle |
| `VELA_INTERNAL` | 500 | Unhandled (no stack in response) |

## Approval gate errors (S4)

| Code | HTTP | When |
|---|---|---|
| `VELA_APPROVAL_REQUIRED` | 409 | Render attempted without approve |
| `VELA_REVISION_SUPERSEDED` | 409 | Approve on non-latest revision |
| `VELA_APPROVAL_ALREADY_RECORDED` | 409 | Duplicate approve (idempotent replay OK) |

## Console mapping

Frontend maps `code` → user copy per [../frontend/04-screen-states.md](../frontend/04-screen-states.md).

## CLI mapping

Exit codes: `1` validation, `2` auth, `3` not found, `4` conflict, `10` internal.
