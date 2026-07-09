# Cookbook: API usage (PoC)

> **Status:** living stub  
> **As of:** 2026-07-09  
> **Fill when:** S1+ endpoints exist under `vela-app/apps/api` (Fastify, ADR-0003).

## Intent

Repeatable examples for the same operator jobs the console uses: submit, status,
approve, fetch output. Until the API exists, follow contracts in
`docs/contracts/` and the local plan DoD.

## Placeholder checklist

- [ ] Base URL from Compose
- [ ] Auth for PoC (single operator) documented
- [ ] Example: create submission
- [ ] Example: approve preview
- [ ] Example: fetch operation + artifact locator
- [ ] Error shape convention (stable JSON)

## Related

- [vela-console-ux.md](../spec/vela-console-ux.md) §7 parity
- [docs/contracts/](../contracts/)
