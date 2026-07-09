# Local Renderer Proof - 2026-06-07

> **Status:** evidence (dated snapshot)  
> **Evidence captured:** 2026-06-07  
> **Reviewed unchanged:** 2026-07-09  
> **See also:** [evidence registry](README.md), [project-context.md](../../project-context.md)
>
> Do not rewrite this report. New runs belong in a new dated evidence file.

## Decision

`ACCEPT_WITH_LIMITS`

HyperFrames (proof pin: git commit `29d6f1eac9915f435a6dd72cf9ed96431c6afaf8`;
package semver was **not recorded** at capture — npm near that date was in the
`0.6.x` line) can render a local bundled Thai portrait composition to the
required media profile. Local ARM screenshot fallback is not exact at all
sampled frames and is not evidence for Cloud Run linux/amd64 determinism.

## Environment

- Host: macOS with Docker Desktop 29.5.2
- Docker engine architecture: `aarch64`
- Node on host: 26.0.0
- Upstream commit: `29d6f1eac9915f435a6dd72cf9ed96431c6afaf8`
- HyperFrames package version: **not recorded at capture** (use commit pin above;
  do not backfill a guessed semver). npm latest as of 2026-07-09 doc sync:
  `0.7.45` — **not** the proof pin.
- Container architecture: `arm64`
- Node in container: `22.22.3`
- Chromium: `148.0.7778.215`
- FFmpeg: `5.1.9`
- Proof image ID:
  `sha256:cd28451f2361da9649c62c72ad6336caebd1842f815610f81ea82c044d811d1d`

The upstream image has no configured `USER`, so it defaults to root. The PoC
must produce its own non-root runtime image before the isolation gate can pass.

## Architecture finding

The upstream Dockerfile declares `ARG TARGETARCH=amd64`. Building for ARM
without explicitly passing `--build-arg TARGETARCH=arm64` downloaded and
selected a browser binary with the wrong architecture. The first execution
failed with:

```text
rosetta error: failed to open elf at /lib64/ld-linux-x86-64.so.2
```

Passing the architecture explicitly caused the image to use system Chromium.
System Chromium does not expose the optimized BeginFrame path, so capture used
screenshot fallback.

## Font finding

Referencing `Noto Sans Thai` by family name caused the compiler to fetch Google
Fonts. The proof was changed to bundle `NotoSansThai-Regular.ttf` and load it
through a local `@font-face`. The successful runs did not require a remote font.

> Note: `Noto Sans Thai` was the font used in *this* proof only. The font chosen
> for the render pipeline is **IBM Plex Sans Thai + IBM Plex Sans** (embedded
> woff2) — see [ADR-0002](../adr/0002-cloud-run-execution.md). This
> Google-Fonts-fetch observation is the empirical origin of the later
> "embed every weight, block egress, fail-hard" requirement.

Font SHA-256:

```text
dfbd5ed0f1e68c3cbc51aa08f646d1ab0e68e7c4ceab70a69e465225ff701f93
```

## Output verification

`ffprobe` reported:

```json
{
  "codec_name": "h264",
  "width": 1080,
  "height": 1920,
  "pix_fmt": "yuv420p",
  "r_frame_rate": "30/1",
  "duration": "3.000000",
  "nb_read_frames": "90",
  "size": "480189"
}
```

Visual inspection of the 1.5-second frame confirmed that Thai letters,
combining marks, line wrapping, price text, and CTA were present without
visible clipping.

## Timing

- Initial run without timeline registration: 53.6 seconds
- Corrected run with an explicit timeline registration: 8.7 seconds

The 45-second difference came from waiting for the composition timeline
registration. The compiler must always emit the required timeline registry
entry even when motion is driven by CSS.

## Determinism sample

Five corrected renders were produced. MP4 binary hashes were different, which
confirms that binary equality is not an appropriate acceptance rule.

PNG samples:

| Time | Result across five runs |
|---|---|
| 0.5 seconds | exact SHA-256 match |
| 1.5 seconds | exact SHA-256 match |
| 2.5 seconds | two exact-hash groups |

The two 2.5-second variants had average PSNR `48.328515 dB`. This is a small
visual difference, but it means ARM screenshot fallback does not pass a strict
exact-frame determinism gate.

## Proven

- Composition metadata resolves to 1080x1920 and three seconds.
- Bundled Thai font renders correctly in the inspected fixture.
- CSS motion renders into a valid H.264/yuv420p MP4.
- Output contains exactly 90 frames at 30 fps.
- A local asset path avoids remote font fetching.
- A timeline registration is operationally required for fast startup.

## Not proven

- Non-root execution
- Page-level and container-level network denial
- linux/amd64 BeginFrame exactness
- Cloud Run compatibility
- Cloud Run cancellation and retry semantics
- preview/final parity
- memory and scratch-space envelope for 30-second mixed-media jobs
- audio correctness

These remain explicit implementation or cloud validation gates.
