# Cookbook: API usage (PoC)

> **Status:** living (S0 minimal)  
> **As of:** 2026-07-09  
> **Auth:** S0 transitional — no auth on default `make up` until **Slice S0.9**;
> target is [ADR-0005](../adr/0005-security-parity-across-environments.md) D14
> (`saas-parity` profile).  
> **Errors:** ADR-0004 D12

## Base URL

### Current (S0)

```text
http://localhost:3000
```

Inside Compose network: `http://api:3000`

### Target (after S0.9 — saas-parity)

```text
https://api.vela.local   # TLS at edge (Caddy/Traefik)
```

All non-health `/v1/*` routes require authentication (readiness §7).

## S0 endpoints

### `GET /health`

```bash
curl -sf localhost:3000/health
```

```json
{ "ok": true, "service": "api", "version": "0.0.0-s0" }
```

Public in all profiles (ADR-0005 D14).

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

## API baseline (readiness §7 — not implemented yet)

```text
POST /v1/submissions
GET  /v1/projects/{projectId}
POST /v1/source-revisions/{revisionId}/approve
…
```

See [vela-implementation-readiness.md](../spec/vela-implementation-readiness.md) §7.

## Not yet (post-S0)

- [ ] Auth middleware (S0.9)
- [ ] Create submission (S2)
- [ ] Approve preview (S4)
- [ ] Fetch operation + artifact locator (S5+)

## Related

- [vela-console-ux.md](../spec/vela-console-ux.md) §7 parity
- [api-cli-console-parity.md](../spec/api-cli-console-parity.md)
- [docs/contracts/](../contracts/)
