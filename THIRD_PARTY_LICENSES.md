# Third-Party Licenses

Vela depends on, references, or bundles third-party works. This file records
attribution and the applicable license for each. Vela's own source is licensed
under Apache-2.0 (see [LICENSE](LICENSE)).

---

## HyperFrames

- **Project:** `heygen-com/hyperframes`
- **Source:** https://github.com/heygen-com/hyperframes
- **License:** Apache License 2.0
  (https://github.com/heygen-com/hyperframes/blob/main/LICENSE)
- **Usage in Vela:** Evaluated as the initial rendering engine behind the
  `RendererAdapter` boundary. HyperFrames is **not** vendored into this
  repository. The local renderer proof (`spikes/renderer-local`) builds and
  runs an upstream HyperFrames image from a separate checkout, pinned at git
  commit `29d6f1eac9915f435a6dd72cf9ed96431c6afaf8` (package semver was not
  recorded at capture on 2026-06-07). npm package `hyperframes` latest as of
  2026-07-09 doc sync: **0.7.45** — use an explicit pin in any future
  lockfile/image; do not treat latest as the proof pin. No HyperFrames types
  are exposed in Vela's public contracts or domain model.
- **Obligations honored:** Apache-2.0 permits commercial use, modification,
  distribution, and embedding, provided license and NOTICE attributions are
  retained. This attribution satisfies the notice requirement; the Apache-2.0
  patent termination clause applies as usual.

---

## Noto Sans Thai

- **File:** `spikes/renderer-local/assets/NotoSansThai-Regular.ttf`
- **Project:** Noto Sans Thai (Google Noto Fonts)
- **License:** SIL Open Font License, Version 1.1
- **Full text:** [spikes/renderer-local/assets/LICENSE-NotoSansThai.txt](spikes/renderer-local/assets/LICENSE-NotoSansThai.txt)
- **Usage in Vela:** Bundled to prove Thai font shaping in the container font
  set during the local render proof.
- **Obligations honored:** The OFL-1.1 font is redistributed with its license
  text and without the font being sold by itself. The Reserved Font Name
  ("Noto") is not used on any modified version.

---

## Render image components (planned — Cloud Run render base)

The Cloud Run render base image (see [ADR-0002](docs/adr/0002-cloud-run-execution.md))
will bundle the following. When that image is built and **distributed** (pushed
to a registry), each component's notice obligations apply. A
`THIRD_PARTY_NOTICES` file generated from the lockfile + binary manifest must
ship inside the image, and a CI gate should block a push that lacks it.

| Component | License | Obligation when distributed |
|---|---|---|
| HyperFrames (npm) | Apache-2.0 | retain LICENSE + propagate upstream NOTICE |
| chrome-headless-shell / Chromium | BSD-style + many bundled third-party licenses | ship the full Chromium credits/license bundle, not just "BSD" |
| **FFmpeg + libx264** | **GPL** (libx264 is GPLv2+) | ship GPL/LGPL license text **and** a written offer for the corresponding source (≥3 years) or the source itself, plus a build-provenance manifest (versions, commits, configure flags, checksums) |
| IBM Plex Sans Thai, IBM Plex Sans | SIL OFL-1.1 | retain copyright + license; not sold standalone |
| Inter (renderer default, fallback) | SIL OFL-1.1 | retain copyright + license |
| Node.js | MIT-style + bundled (V8, OpenSSL, libuv, …) | retain license bundle |

**FFmpeg/GPL note:** Vela invokes `ffmpeg` as a **separate process (exec), not
linked**, so Vela's own source is **not** subject to the GPL. The GPL obligation
attaches only to the distributed `ffmpeg` binary and is triggered only by
**distribution to third parties** — internal use within a private registry does
not trigger the source-offer requirement. The owner has accepted GPL `libx264`
for the internal PoC; licensing (and the separate H.264 / MPEG-LA *patent*
question) must be revisited before any external distribution. Use a pinned
static FFmpeg build with a recorded checksum and mirror its corresponding
source.

---

If you add, remove, or change a third-party dependency, update this file and
[NOTICE](NOTICE) in the same change.
