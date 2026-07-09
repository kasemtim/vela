# Slice 0.5 — Evidence Contract

> **Status:** evidence contract (scaffold)  
> **As of:** 2026-07-09  
> **Run status:** **no completed cloud run** — Gate C remains BLOCKED. This
> file pre-declares pass/fail gates; it is not a proof report.
> **See also:** [docs/evidence/README.md](../../docs/evidence/README.md)

Pre-declared so a passing run is *proof*, not a screenshot. Lock these **before**
any run that is meant to count. Calibration values derived from observed natural
variance may be set after run-1/run-2 but must be locked **before** the
determinism experiment (Exp3) and never adjusted after seeing the run they judge.

## What each run legitimately proves

| Run | Proves | Does NOT prove |
|---|---|---|
| Slice 0.25 (local BeginFrame, arm64) | BeginFrame path is deterministic on `arm64` (N≥5, the 2.5 s frame collapses to one variant) | `amd64` exactness, Cloud Run parity |
| Smoke / Exp1 | pipeline runnable end-to-end on `amd64`; one valid output | determinism, cross-arch parity, Thai correctness across runs |
| Exp2 | the output passes the full QA oracle on `amd64` | determinism |
| Exp3 | determinism on `amd64` (5/5 identical under pinned inputs) | cross-arch parity (separate comparison) |

> A passing smoke run **feels** like winning. It only unlocks the right to start
> collecting real evidence. Determinism stays `DESIGNED` until Exp3 passes.

> **Disclaimer (read first).** **All determinism numbers recorded so far come
> from the screenshot-fallback path**, including the 2026-06-07 local proof
> (system Chromium 148, `arm64`) where the Google-Fonts→bundled-font finding was
> first discovered. **BeginFrame determinism is DESIGNED, not PROVEN — zero
> datapoints.** Slice 0.25 (local `arm64` BeginFrame, `chrome-headless-shell`
> 131, `deviceScaleFactor = 1`, `--workers 1`, N≥5, gated on
> `capture_mode == beginframe`) exists to produce the *first* BeginFrame
> datapoint cheaply; a passing Slice 0.25 still does **not** prove `amd64`
> exactness or Cloud Run parity.

## MUST pre-declare now (pass/fail gates)

- **Duration tolerance:** "within 1 frame" = **±33.367 ms** (1/30 s), measured
  from **decoded frame count**, not container metadata.
- **Not-black / not-frozen (numeric):** mean luma `> L_MIN` per sampled frame;
  inter-frame delta `> D_MIN` across frames expected to contain motion. (Set
  `L_MIN`/`D_MIN` to concrete values before run-1.)
- **Audio policy:** declare expected track presence/absence; if present, codec
  (AAC), sample rate, channel layout.
- **Determinism (Exp3):**
  - Primary oracle metric: choose **one** (SSIM | MS-SSIM | PSNR); others are
    diagnostic only. Default proposal: exact byte-equal per sampled frame first,
    else perceptual **SSIM ≥ 0.995**.
  - **Thai-glyph frames: SSIM ≥ 0.998** (stricter — highest cross-arch risk:
    stacked vowels/tone marks, sara-am, mai-han-akat + tone).
  - **Frame sampling plan (fixed, deterministic):** frame 0, 25%, 50%, 75%,
    last, plus every scene-cut. No random sampling without a fixed seed.
  - **Thai-glyph frame set:** enumerate the exact frame indexes containing Thai
    text for the chosen fixture.
  - **Verdict rule:** 5/5 runs must pass every threshold. 1 failure = Exp3 FAIL.
    "Average passes" is not determinism.

## May set after run-1 data (lock before Exp3)

- Acceptable encoder byte-size/bitrate variance across runs.
- Perceptual fallback threshold detail if using "exact-first".
- Loudness (LUFS) tolerance (proposal ±0.5 LU).

## fingerprint.json — required on EVERY run (missing field ⇒ run is VOID)

```jsonc
{
  "run_id": "uuid",
  "timestamp_utc": "...",
  "experiment_id": "smoke|exp1|exp2|exp3",
  "git_commit": "sha", "git_dirty": false,
  "input_source_digest": "sha256:...",        // timeline/template + asset manifest

  "arch": "amd64",                             // re-measured on amd64, never borrowed from arm64
  "os": "...", "kernel": "...",
  "container_image_digest": "sha256:...",      // the image actually run, not a tag
  "renderer_version": "...",                   // pin exact; transitively pins chrome
  "chrome_headless_shell_build": "...",        // resolved build id + checksum
  "ffmpeg_version": "...", "libx264_version": "...", "encoder_build_flags": "...",
  "capture_mode": "beginframe",                // MUST be "beginframe"; "screenshot" = non-deterministic = VOID
  "device_scale_factor": 1,                    // MUST be <= 1 or BeginFrame disables
  "workers": 1,                                // determinism baseline
  "font_lib_version": "freetype/harfbuzz ...", "font_files_digest": "sha256:...",
  "fonts_embedded": true, "google_fonts_fallback_used": false,  // true = egress + non-determinism = VOID
  "cloud_run_revision": "...", "cpu_platform": "...", "vcpu": 0, "memory_limit": "...",

  "seed": "...", "tz": "...", "locale": "...", "lang": "...",
  "source_date_epoch": "...",                  // any null/unpinned here = red flag

  "output_sha256": "...", "byte_size": 0,
  "container": "mp4", "codec": "h264", "pixfmt": "yuv420p",
  "width": 1080, "height": 1920, "fps": 30,
  "frame_count": 0, "duration_ms": 0,
  "audio_present": false,
  "qa_oracle_result": { "container": "pass", "codec": "pass", "...": "..." }  // per-check, not aggregate
}
```

## Renderer-specific gates (verify every run; failure ⇒ VOID, not just fail)

- `capture_mode == "beginframe"` — if it fell back to screenshot, the run is
  non-deterministic; do not use it as a determinism data point.
- `device_scale_factor == 1` and `--workers 1` for the determinism baseline.
- `google_fonts_fallback_used == false` and no network egress occurred — a
  network-fetched font breaks both the "no external network" invariant and
  determinism. Bundle all weights; fail-hard on a missing font.
- `ffmpeg_version` + `libx264_version` + encode args recorded and unchanged
  across the runs being compared (a different libx264 build changes bytes).
- `chrome_headless_shell_build` identical across compared runs.

**Retention (both required):** heavy artifacts (output MP4, sampled-frame PNGs,
raw logs, `fingerprint.json`) to the evidence bucket at
`<EVIDENCE_BUCKET>/<experiment>/<run_id>/`; and a committed pointer (fingerprint
digest + bucket path + verdict) in [`docs/evidence/`](../../docs/evidence/README.md).
A claim whose evidence link or fingerprint is missing auto-downgrades to
`DESIGNED`.

## Open questions that make the verdict ambiguous if unanswered

Resolve before Exp3 (and capture the answers as pinned fields above):

1. **Is the renderer seedable?** If randomness (particles, transitions,
   dithering) cannot be seeded, determinism is impossible by construction.
2. **Non-deterministic inputs to pin:** system time, timezone, locale/`LANG`,
   `SOURCE_DATE_EPOCH`, RNG seed, encoder thread count / parallelism order,
   GPU-vs-CPU path.
3. **Encoder determinism:** is x264 bit-exact with fixed threads/preset/params,
   or must the oracle be perceptual rather than byte-exact?
4. **Font/shaping stability:** identical `font_files_digest` across runs/arch.
5. **CPU platform variance:** the runtime may schedule different CPU platforms
   (Intel vs AMD); capture `cpu_platform` and decide whether to pin it or treat
   it as a variable.
