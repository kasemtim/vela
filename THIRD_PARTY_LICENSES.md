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
  runs an upstream HyperFrames image (pinned at version `<HYPERFRAMES_VERSION>`) from a
  separate checkout. No HyperFrames types are exposed in Vela's public
  contracts or domain model.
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

If you add, remove, or change a third-party dependency, update this file and
[NOTICE](NOTICE) in the same change.
