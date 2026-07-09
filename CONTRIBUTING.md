# Contributing to Vela

Thanks for your interest in Vela. This document explains how to propose
changes and the rules that keep the project's contracts, provenance, and
security guarantees intact.

> **Status:** living — **As of:** 2026-07-09  
> **Project stage:** Vela has an **S0 scaffold** under `vela-app/` plus docs and
> proofs. **Slice S0.9** (security parity per
> [ADR-0005](docs/adr/0005-security-parity-across-environments.md)) precedes
> feature work. Gate **A** PASS · **B** NOT YET · **C/D** BLOCKED (GCP).
> See [project-context.md](project-context.md),
> [implementation readiness](docs/spec/vela-implementation-readiness.md), and
> [ADR-0001](docs/adr/0001-platform-foundation.md) before proposing structural
> changes.

## Ways to contribute

- **Docs & specs** — clarify architecture, contracts, or readiness criteria.
- **Contracts** — refine the JSON Schemas in [`docs/contracts/`](docs/contracts/)
  and their fixtures.
- **Proofs** — extend the render proof in
  [`spikes/renderer-local`](spikes/renderer-local/) (Thai stress fixtures,
  malicious-source corpus, output-verifier checks).
- **Bugs & ideas** — open an issue describing the problem and the evidence.

## Before you start

1. **Open an issue first** for anything beyond a typo or small doc fix, so the
   approach can be agreed before work begins.
2. **Read the affected ADR/spec.** Vela's value is in its boundaries — changes
   that cross them need a matching decision record.

## Development workflow

1. Fork and create a branch off `main`:
   `git checkout -b <type>/<short-description>` (e.g. `docs/clarify-webhooks`,
   `fix/submission-schema`).
2. Make focused commits. One logical change per commit.
3. Open a pull request against `main` with a clear description of *what* and
   *why*, and link the issue it resolves.

### Commit messages

- Use a concise, imperative subject line (e.g. "Add Thai clipping fixture").
- Explain the reasoning in the body when it is not obvious.

## Project rules that must not be broken

These reflect [ADR-0001](docs/adr/0001-platform-foundation.md) and the
[security model](docs/spec/vela-implementation-readiness.md#10-security-model):

- **No upstream leakage.** Public contracts and the domain model must not
  expose the renderer (HyperFrames) or LLM provider types. Keep them behind
  their adapters.
- **Artifacts are append-only.** Never overwrite a revision, validation run,
  render attempt, or output. Add a new one.
- **Provenance is mandatory.** Any new artifact must carry its parent IDs,
  schema version, SHA-256 digest, and the rest of the provenance fields.
- **Generated and external content is untrusted.** No `eval`, dynamic import,
  external scripts, network access, or secrets in the renderer page context.
- **Evidence honesty.** Do not promote a `DESIGNED` or `BLOCKED` proof to
  `PROVEN` without attaching commands, environment fingerprint, logs, metrics,
  and artifact digests. See the
  [evidence registry](docs/evidence/README.md).

## Changing contracts

If you modify a schema in [`docs/contracts/`](docs/contracts/):

- Update the matching fixtures (valid **and** invalid).
- Bump the schema version rather than silently changing meaning.
- Note the change in your PR description and, if it affects a decision, add or
  update an ADR.

## Third-party dependencies

If you add, remove, or change a third-party dependency or bundled asset, update
both [NOTICE](NOTICE) and [THIRD_PARTY_LICENSES.md](THIRD_PARTY_LICENSES.md) in
the same change. Bundled fonts/assets must ship their license text.

## License of contributions

By contributing, you agree that your contributions are licensed under the
[Apache License 2.0](LICENSE), the same license as the project. Per Apache-2.0
§5, contributions you submit are provided under that license unless you state
otherwise.
