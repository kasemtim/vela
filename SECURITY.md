# Security Policy

> **Status:** living — **As of:** 2026-07-09  
> PoC stage: `vela-app/` S0 scaffold + docs; security parity per
> [ADR-0005](docs/adr/0005-security-parity-across-environments.md).
> No production Cloud Run deployment yet (Gate C blocked).

Vela's threat model treats **all generated source and externally supplied
content as untrusted**. Security is a first-class concern even at the
proof-of-concept stage. See the
[security model](docs/spec/vela-implementation-readiness.md#10-security-model)
for the full set of controls.

## Supported versions

Vela is at the local proof-of-concept stage and has no released versions yet.
Security reports are accepted against the `main` branch.

| Version | Supported |
|---|---|
| `main` (PoC) | ✅ |

## Reporting a vulnerability

**Please do not open a public issue for security vulnerabilities.**

Instead, report privately via GitHub's
[private vulnerability reporting](https://docs.github.com/en/code-security/security-advisories/guidance-on-reporting-and-writing-information-about-vulnerabilities/privately-reporting-a-security-vulnerability):

1. Go to the **Security** tab of this repository.
2. Click **Report a vulnerability**.
3. Describe the issue, affected component, and reproduction steps.

If private reporting is unavailable, contact the repository owner
([@kasemtim](https://github.com/kasemtim)) directly.

### What to include

- Affected component or boundary (API, composer, validator, renderer, etc.)
- A clear description of the impact
- Steps to reproduce or a proof of concept
- Any relevant logs, digests, or environment details (with secrets redacted)

### Our commitment

- We aim to acknowledge a report within a few business days.
- We will work with you on a fix or mitigation and coordinate disclosure.
- We will credit reporters who wish to be acknowledged.

## Scope notes

Vela's security guarantees depend on its boundaries being preserved:

- The renderer page context receives **no secrets** and has **no external
  network access**.
- No `eval`, dynamic import, external scripts, navigation, or downloads in
  rendered source.
- Renderer identity cannot read LLM or application secrets.
- All artifacts are append-only with full provenance.

Reports that demonstrate a way to break any of these boundaries are
especially valuable.

## S0 scaffold review (2026-07-09)

Local Compose + `vela-app/` S0 scaffold was reviewed on branch
`plan/local-docker-app-scaffold`. **Remediation:** [ADR-0005](docs/adr/0005-security-parity-across-environments.md)
and [security-parity-implementation-plan.md](docs/spec/security-parity-implementation-plan.md)
(Slice S0.9). Customer summary: [security-baseline-v1.md](docs/spec/security-baseline-v1.md).

Prior findings (no auth, root containers, default creds) are **accepted only
under `s0-insecure` profile** until S0.9 completes; default path becomes
`saas-parity`.
