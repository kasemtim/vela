# Local Renderer Proof

This fixture proves only local functional compatibility:

- portrait composition discovery
- Thai font shaping in the container font set
- CSS animation capture
- MP4 production
- output metadata inspection

It does not prove Cloud Run compatibility, network isolation, non-root
execution, or linux/amd64 BeginFrame determinism.

## Run

Build the upstream proof image:

```bash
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
