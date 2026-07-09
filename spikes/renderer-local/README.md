# Local Renderer Proof

> **Status:** living spike README  
> **As of:** 2026-07-09  
> **Evidence:** [docs/evidence/local-renderer-proof-2026-06-07.md](../../docs/evidence/local-renderer-proof-2026-06-07.md)

This fixture proves only local functional compatibility:

- portrait composition discovery
- Thai font shaping in the container font set
- CSS animation capture
- MP4 production
- output metadata inspection

It does not prove Cloud Run compatibility, network isolation, non-root
execution, or linux/amd64 BeginFrame determinism.

**Proof pin (2026-06-07):** upstream git commit
`29d6f1eac9915f435a6dd72cf9ed96431c6afaf8`. Package semver was not recorded at
capture. npm `hyperframes` latest as of 2026-07-09 is `0.7.45` — that is **not**
the proof pin. Set `HYPERFRAMES_VERSION` only when you intentionally rebuild
against a chosen npm tag; for reproducing the retained artifacts, prefer the
commit pin and the files under `output/`.

## Run

Build the upstream proof image:

```bash
# Replace <HYPERFRAMES_VERSION> with an explicit npm tag you intend to test
# (e.g. 0.7.45), or build from a git checkout at the proof commit above.
docker build --platform linux/arm64 \
  --build-arg TARGETARCH=arm64 \
  --build-arg HYPERFRAMES_VERSION=<HYPERFRAMES_VERSION> \
  -t vela-hyperframes-proof:<HYPERFRAMES_VERSION>-arm64 \
  -f /path/to/hyperframes/packages/cli/src/docker/Dockerfile.render \
  /path/to/hyperframes
```

Render:

```bash
mkdir -p output
docker run --rm --platform linux/arm64 --shm-size=2g \
  -v "$PWD:/project:ro" \
  -v "$PWD/output:/output" \
  vela-hyperframes-proof:<HYPERFRAMES_VERSION>-arm64 \
  /project --output /output/vela-thai-proof.mp4 \
  --fps 30 --quality draft --format mp4 --workers 1 --no-browser-gpu
```

Inspect:

```bash
docker run --rm -v "$PWD/output:/output:ro" linuxserver/ffmpeg \
  -i /output/vela-thai-proof.mp4
```
