# Vela policy bundle

> **Status:** scaffold — **As of:** 2026-07-09  
> **Authority:** [ADR-0005](../../docs/adr/0005-security-parity-across-environments.md)

Policy-as-code files in this directory are the **single source of truth** for
security rules in **every environment** (local Compose and Cloud Run).

| File | Purpose | Status |
|---|---|---|
| `rbac.yaml` | Route → role mapping | Planned S0.9/S1 |
| `network.yaml` | Egress allowlist | Planned S5 |
| `container.yaml` | non-root, caps, read_only requirements | Planned S0.9 |
| `renderer.yaml` | CPU/mem/time/output limits | Planned S5 |

CI (`.github/workflows/security-parity.yml`) will validate Compose and
Cloud Run configs against these policies via conftest or equivalent.

Do not fork policies per environment — use [ADR-0005 provider mapping](../../docs/adr/0005-security-parity-across-environments.md).
