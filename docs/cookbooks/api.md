# Cookbook: API usage (PoC)

> **Status:** living (S0 minimal)  
> **As of:** 2026-07-09  
> **Auth:** none on local Compose (ADR-0004 D11)  
> **Errors:** ADR-0004 D12

## Base URL

```text
http://localhost:3000
```

Inside Compose network: `http://api:3000`

## S0 endpoints

### `GET /health`

```bash
curl -sf localhost:3000/health
```

```json
{ "ok": true, "service": "api", "version": "0.0.0-s0" }
```

### Error shape (example 404)

```json
{
  "error": {
    "code": "not_found",
    "message": "Route GET /nope not found",
    "details": null,
    "request_id": "req-1"
  }
}
```

## Not yet (post-S0)

- [ ] Create submission
- [ ] Approve preview
- [ ] Fetch operation + artifact locator

## Related

- [vela-console-ux.md](../spec/vela-console-ux.md) §7 parity
- [docs/contracts/](../contracts/)
