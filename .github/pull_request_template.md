<!-- Thanks for contributing to Vela. Please fill this out so reviews are fast. -->

## What & why

<!-- What does this PR change, and why? Link the issue it resolves. -->

Resolves #

## Type of change

- [ ] Documentation / spec
- [ ] Contract / JSON Schema (+ fixtures updated)
- [ ] Render proof / spike
- [ ] Governance / tooling
- [ ] Other:

## Project-invariant checklist

<!-- See CONTRIBUTING.md. Tick all that apply; explain anything left unchecked. -->

- [ ] No upstream renderer/LLM types leak into public contracts or the domain model
- [ ] Artifacts remain append-only (no overwrites)
- [ ] Provenance fields preserved for any new artifact
- [ ] No untrusted execution paths introduced (`eval`, external scripts, network in renderer)
- [ ] Evidence claims not promoted to `PROVEN` without attached proof
- [ ] If a schema changed: fixtures (valid + invalid) updated and version bumped
- [ ] If a dependency/bundled asset changed: `NOTICE` and `THIRD_PARTY_LICENSES.md` updated

## Notes for reviewers

<!-- Anything reviewers should focus on, trade-offs, or follow-ups. -->
