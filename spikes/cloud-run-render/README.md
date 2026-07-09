# Cloud Run Render Spike (Slice 0.5)

> **Status:** living spike README  
> **As of:** 2026-07-09  
> **Gate C:** BLOCKED — this directory is **scaffolding + evidence contract**
> only. No completed Cloud Run / Cloud Build run is claimed.

A **throwaway** spike that answers one question: *can we build an `amd64` image
in the cloud, render the portrait + Thai fixture as a Cloud Run Job, and return
the MP4?* It also produces the determinism verdict that gates the rest of the
plan. See [the plan](../../docs/spec/cloud-run-plan.md) and
[ADR-0002](../../docs/adr/0002-cloud-run-execution.md).

> **Public-repo note:** every file here uses placeholders for environment
> values — `<PROJECT_ID>`, `<REGION>`, `<AR_REPO>`, `<RENDER_BUCKET>`,
> `<BUILD_BUCKET>`, `<RENDER_SA>`. **Do not commit real values.** Provide them
> via your shell environment or a local, git-ignored `env.local` (not tracked).

## What it does NOT prove

Same caveats as [`spikes/renderer-local`](../renderer-local/README.md), plus:
this spike alone does not prove output QA or determinism — those require the
experiments in the plan (§9) with retained fingerprints.

## Files

| File | Purpose |
|---|---|
| `Dockerfile.render` | delta over the base: IBM Plex woff2 (embedded, not system fonts), `tini`, non-root, Cloud-Run-safe Chrome flags (`--disable-dev-shm-usage --disable-gpu`, no `--no-sandbox`), `LANG` |
| `render-entry.sh` | one entrypoint; switches local vs cloud by `VELA_MODE` |
| `cloudbuild.yaml` | build a native `amd64` image in the cloud build service |
| `smoke-cloud.sh` | end-to-end: build → upload fixture → deploy/execute Job → verify MP4 |

## Local dev loop (arm64) — mimics Cloud Run

```bash
docker build -f Dockerfile.render -t vela-render:local .

# deliberately NO --shm-size, read-only, non-root, no network — like Cloud Run
docker run --rm \
  --read-only --tmpfs /tmp:rw,size=2g \
  --user 10001:10001 --network none \
  -e VELA_MODE=local \
  -e VELA_INPUT_DIR=/work/in -e VELA_OUTPUT_DIR=/work/out \
  -v "$PWD/sample/project:/work/in:ro" -v "$PWD/out:/work/out" \
  vela-render:local
```

## Cloud smoke test

Set placeholders in your shell first (do not commit them), then:

```bash
export PROJECT_ID=...  REGION=...  AR_REPO=vela
export RENDER_BUCKET=...  BUILD_BUCKET=...  RENDER_SA=...
./smoke-cloud.sh
```

PASS when `ffprobe` reports `1080x1920 / h264 / 30/1` for the returned file.

## Image / SA expectations (see ADR-0002)

- Build for `amd64` in the cloud build service — never deploy a locally built
  `arm64` image.
- **Base image: Option C** — build the upstream renderer once for `amd64`, push
  it to the registry, and pin it by digest in the `FROM` line. This delta only
  layers fonts/init/flags on top.
- **Sandbox: keep the Chrome sandbox + seccomp; do NOT use `--no-sandbox`.** The
  first spike step is to verify the runtime permits the sandbox / a custom
  seccomp profile; if it does not, escalate (see ADR-0002) — do not silently
  fall back.
- The render service account has object access to its prefixes only and
  **no secret access and no signing capability**. Signing/delivery happen in the
  trusted control plane, not in this job.

## Before the first run counts as evidence

A passing smoke run only proves the pipeline is **runnable** on `amd64` and that
one output is valid — it is **not** determinism, cross-arch, or round-trip
proof. Before any run is treated as evidence, the pass/fail thresholds and the
`fingerprint.json` schema must be locked — see [EVIDENCE.md](EVIDENCE.md).
