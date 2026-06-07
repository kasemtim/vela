# Proof Evidence Registry

Evidence states:

- `PROVEN`: repeatable command plus retained output or report
- `DESIGNED`: test and pass criteria exist, but no passing execution yet
- `BLOCKED`: requires credentials, infrastructure, or implementation not
  available in the workspace

| Proof | State | Gate |
|---|---|---|
| Upstream source/API inspection at <HYPERFRAMES_VERSION> | PROVEN | Implementation |
| Local Docker daemon and arm64 container support | PROVEN | Implementation |
| Local portrait Thai render | PROVEN | Implementation |
| Output profile verification | PROVEN | Implementation |
| Submission contract valid/invalid fixtures | PROVEN | Implementation |
| Local sampled-frame determinism (screenshot fallback, not BeginFrame) | ACCEPT_WITH_LIMITS | Implementation |
| Local BeginFrame determinism (Slice 0.25, arm64) | DESIGNED | Implementation |
| Determinism on linux/amd64 BeginFrame | BLOCKED | Cloud |
| Non-root renderer | DESIGNED | Implementation |
| Page network denial | DESIGNED | Implementation |
| Cloud Run Job render/cancel/retry | BLOCKED | Cloud |
| IAM and VPC egress isolation | BLOCKED | Cloud |
| Preview/final parity | DESIGNED | Implementation |
| Resource and cost envelope | BLOCKED | Cloud |

Do not promote `DESIGNED` or `BLOCKED` claims to `PROVEN` without attaching
commands, environment fingerprint, logs, metrics, and artifact digests.
