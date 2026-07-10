# Proof Evidence Registry

> **Status:** living  
> **As of:** 2026-07-10  
> **Last product evidence:** 2026-06-07  
> **See also:** [project-context.md](../../project-context.md), [docs/index.md](../index.md)

Evidence states:

- `PROVEN`: repeatable command plus retained output or report
- `DESIGNED`: test and pass criteria exist, but no passing execution yet
- `BLOCKED`: requires credentials, infrastructure, or implementation not
  available in the workspace
- `ACCEPT_WITH_LIMITS`: executed with retained artifacts, but does not meet the
  full pass bar (limits documented in the linked report)

| Proof | State | Gate |
|---|---|---|
| Upstream source/API inspection (proof commit `29d6f1e…`; npm latest 0.7.45 as of 2026-07-09) | PROVEN (inspection); pin ≠ latest | Implementation |
| Local Docker daemon and arm64 container support | PROVEN | Implementation |
| Local portrait Thai render | PROVEN | Implementation |
| Output profile verification | PROVEN | Implementation |
| Submission contract valid/invalid fixtures | PROVEN | Implementation |
| Local sampled-frame determinism (screenshot fallback, not BeginFrame) | ACCEPT_WITH_LIMITS | Implementation |
| Local BeginFrame determinism (Slice 0.25, arm64) | DESIGNED | Implementation |
| Determinism on linux/amd64 BeginFrame | BLOCKED | Cloud (Gate C) |
| Non-root renderer | DESIGNED | Implementation |
| Page network denial | DESIGNED | Implementation |
| Cloud Run Job render/cancel/retry | BLOCKED | Cloud (Gate C) |
| IAM and VPC egress isolation | BLOCKED | Cloud (Gate C) |
| Preview/final parity | DESIGNED | Implementation |
| Resource and cost envelope | BLOCKED | Cloud (Gate C) |
| S0 Compose scaffold smoke (`make test-all` — containerized) | PROVEN (local) | Implementation |
| S0 scaffold + MVP gap audit (2026-07-09) | PROVEN (doc) | Implementation |
| MVP readiness audit (2026-07-10) | PROVEN (doc + smoke) | Implementation |
| S0 scaffold security review | PROVEN (doc) | Implementation |
| Security parity plan (ADR-0005) | PROVEN (doc) | Implementation |
| S0.9 security uplift (saas-parity default) | DESIGNED | Implementation |
| Security parity CI (dual profile) | DESIGNED | Implementation |

## Gate narrative (mirrored)

| Gate | State (2026-07-10) | Notes |
|---|---|---|
| **A** — Local implementation ready | ✅ PASS | Slice 0 local proof retained |
| **B** — Integration ready | ⏳ NOT YET | S0.9 + S1–S7; see [mvp-readiness-audit](mvp-readiness-audit-2026-07-10.md) |
| **C** — Cloud PoC ready | ⛔ BLOCKED | Needs GCP proof environment; Slice 0.5 scaffolding only |
| **D** — Production ready | ⛔ BLOCKED | Requires Gate C + ops bar |

Do not promote `DESIGNED` or `BLOCKED` claims to `PROVEN` without attaching
commands, environment fingerprint, logs, metrics, and artifact digests.

Reports:

- [local-renderer-proof-2026-06-07.md](local-renderer-proof-2026-06-07.md)
- [s0-scaffold-audit-2026-07-09.md](s0-scaffold-audit-2026-07-09.md)
- [mvp-readiness-audit-2026-07-10.md](mvp-readiness-audit-2026-07-10.md) — post-public launch; S0 done, MVP not started
- [s0-security-review-2026-07-09.md](s0-security-review-2026-07-09.md) — remediated by [ADR-0005](../adr/0005-security-parity-across-environments.md)
- Slice 0.5 evidence *contract* (not a completed run):
  [spikes/cloud-run-render/EVIDENCE.md](../../spikes/cloud-run-render/EVIDENCE.md)
