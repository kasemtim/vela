# Vela Cloud Run Implementation Plan

**Status:** Planning — local Docker development first, Cloud Run as the
production target  
**As of (review):** 2026-07-09  
**Relates to:** [ADR-0002](../adr/0002-cloud-run-execution.md),
[implementation readiness](vela-implementation-readiness.md),
[cloud render spike](../../spikes/cloud-run-render/README.md)

> **Status:** living  
> **As of:** 2026-07-09  
> **Gate C:** still **BLOCKED** (no GCP proof environment). Slice 0.5 files under
> `spikes/cloud-run-render/` are **scaffolding + evidence contract**, not a
> completed cloud run.  
> **Public-repo note:** This document uses placeholders for all
> environment-specific values (`<PROJECT_ID>`, `<REGION>`, `<AR_REPO>`,
> `<RENDER_BUCKET>`, `<EVIDENCE_BUCKET>`, `<RENDER_SA>`, `<ORCH_SA>`). Never
> commit real project IDs, account emails, service-account emails, or bucket
> names.  
> **See also:** [docs/index.md](../index.md), [project-context.md](../../project-context.md)

## 1. Goal

Answer, with evidence, the question: **"If we run on Cloud Run, can we produce
a video and return it?"** — and leave the codebase Cloud-Run-ready while
developing locally with Docker first.

Short answer from the design review: **Yes — with conditions.** Producing and
returning a video is well within Cloud Run's limits; the real bar is producing
a **verified, deterministic** video on `linux/amd64` whose preview matches what
ships. The remaining risk is determinism/parity on `amd64`, because the current
proof is `arm64` and does not transfer.

**Already proven (baseline).** A local Docker render was demonstrated on
2026-06-07 (see [`spikes/cloud-run-render/EVIDENCE.md`](../../spikes/cloud-run-render/EVIDENCE.md)):
the pipeline produced a valid portrait Thai MP4 end-to-end. That proof used
**system Chromium 148 with the screenshot-capture fallback path**, on `arm64`.
So basic rendering is *not* the open question. What remains **open and at
zero datapoints** is (a) **BeginFrame determinism** — the plan pins
`chrome-headless-shell` 131 and depends on the BeginFrame capture path, which
the 2026-06-07 proof never exercised — and (b) **portability** of any
determinism result to `amd64` / Cloud Run. Determinism is therefore
**DESIGNED, not PROVEN**.

## 2. Dual-track development model

| Track | Surface | Purpose | Authority |
|---|---|---|---|
| Dev | local Docker, `arm64` | fast iteration | convenience only — never evidence |
| Prod | Cloud Run Job, `linux/amd64` | real renders + all evidence | **source of truth** |

**Working agreement:** dev locally with the *same image and entrypoint* that
deploys to the cloud; only environment config (endpoints, buckets, mode) may
differ — never the base image, renderer/codec version, fonts, or locale. The
image that deploys must be built for `amd64` in the cloud build service (see
ADR-0002). Local builds are `arm64` and for iteration only.

To keep local ≈ cloud, the local run deliberately mimics Cloud Run constraints:
read-only root, in-memory `/tmp`, non-root UID, no external network, and **no
`--shm-size`** (so the `--disable-dev-shm-usage` path is exercised locally).

## 3. Target resources (placeholders)

To be created in the chosen GCP project/region. Names use a `vela-` prefix and
an `app=vela` label so Vela is isolated when co-located with other workloads.

| Resource | Placeholder | Notes |
|---|---|---|
| Artifact Registry repo | `<AR_REPO>` (e.g. `vela`) | **separate** repo — do not reuse another app's repo (blast-radius/IAM isolation) |
| Render bucket | `<RENDER_BUCKET>` | input bundles + output; **same region** as the Job |
| Evidence bucket | `<EVIDENCE_BUCKET>` | retained proofs (`<run_id>/`) |
| Build staging bucket | `<BUILD_BUCKET>` | same region (avoid cross-region build staging) |
| Renderer SA | `<RENDER_SA>` | storage on its prefixes only; **no secrets, no signing** |
| Orchestrator SA | `<ORCH_SA>` | per-secret access, job trigger, signing, subscribe |

**Cross-region caution:** the Job, its buckets, and the build staging bucket
must be co-located in one region. Reading/writing a bucket in another region on
every render adds egress cost and latency and creates a new failure mode.

**APIs:** the render PoC needs the container/build, registry, object storage,
and event APIs. **Cloud SQL and Cloud Tasks are deferred** — use local Postgres
in development and the existing event primitive for the outbox; enable managed
SQL only at the integration checkpoint.

## 4. Architecture flow

```
caller ──► API (202) ──► orchestrator (trusted)
                              │ trigger Cloud Run Job (render SA, untrusted)
                              ▼
                      Render Job (amd64, pinned @sha256)
                        1. download bundle from <RENDER_BUCKET>/bundles/<id>/
                        2. render (Chromium --disable-dev-shm-usage, non-root)
                        3. ffprobe verify profile (arg array, no shell)
                        4. atomic finalize: write final.mp4 + done.marker
                        5. publish completion CLAIM to event channel
                              │
        orchestrator ◄────────┘ (claim is untrusted)
            re-read object (pinned generation) + verify crc32c/size
            re-check image digest == Approval Manifest digest
            re-compute Preview–Final Parity (trusted side)
            promotion only after verify; cancel wins at this gate
                              │ sign V4 URL (keyless signBlob, orchestrator)
                              ▼
                   signed webhook (asymmetric sig + kid + timestamp/nonce)
```

Return is async: the Job uploads and emits a `gs://`-style pointer; the trusted
orchestrator signs and delivers. Signed-URL TTL is short (≈15 minutes);
re-fetch goes through an auditable orchestrator endpoint, not a long-lived URL.

## 5. Two-pass pinned-replay (preview = first pass)

1. **Pass 1 (binding preview):** render on pinned `<IMAGE_DIGEST>` through the
   *same pipeline* as final (same fonts/shaping), at a preview profile. Capture
   `preview_frame_digests[]` and `thai_glyph_frame_index[]`.
2. **Approve:** sign an **Approval Manifest** pinning everything that defines
   determinism: `container_image_digest`, `input_spec_digest`,
   `config_fingerprint` (fonts, shaping lib, codec params, color space, fps,
   resolution), `seed`, `render_profile`, the preview frame digests, and the
   Thai glyph frame indexes. The operator approves this digest.
3. **Pass 2 (final):** replay on the *same* pinned digest at the final profile.
4. **Parity Gate (at delivery, trusted side):**
   - **Precondition (hard fail if any mismatch):** `image_digest`,
     `config_fingerprint`, `render_profile` of the final must equal the
     manifest's. On mismatch → `ENV_DIGEST_MISMATCH` (do not compare pixels).
   - **Pixel oracle:** normalize sampled frames, then `SSIM`:
     - global ≥ **0.995** on every sampled frame (use **min**, not mean)
     - Thai-glyph frames ≥ **0.998** (stricter — highest cross-arch risk)
   - On pixel fail → `PARITY_FAIL` → back to human review with a diff heatmap.

Rationale: pass 2 spends final-quality compute only on *approved* work and
yields the parity report as a real attestation. Byte equality of the MP4 is
**not** the oracle (run-to-run timing/subpixel differences exist even on the
same arch); decoded-frame SSIM is.

## 6. Idempotency, retry, cancellation

- **Idempotency key** = hash of `(approval_manifest_digest, render_profile,
  attempt)`; output path is derived from it, so retries overwrite in place
  instead of forking files.
- **Ordering rule:** `render → write temp → validate → atomic finalize
  (final.mp4 + done.marker) → publish` — publish is always last. On retry,
  presence of `done.marker` short-circuits to publish-only.
- **Duplicate delivery** is prevented twice: producer checks `done.marker`;
  consumer dedupes by business idempotency key in a delivery ledger (the event
  channel is at-least-once, so dedup cannot rely on message id).
- **Cancellation:** cooperative cancel via a control object the render loop
  polls; hard cancel via an init process that propagates `SIGTERM` to the whole
  process group (otherwise `ffmpeg`/Chrome orphan and burn budget). A cancelled
  render never writes `done.marker` and never publishes. The orchestrator also
  re-checks authoritative state before signing — **cancel wins at the final
  gate** even if a completion message races ahead.

## 7. Completion claim (schema shape) and re-verification

The completion message is a pointer + claim, never proof:

```json
{
  "schema_version": "1",
  "event": "render.completed",
  "idempotency_key": "sha256:...",
  "approval_manifest_digest": "sha256:...",
  "render_profile": "final",
  "container_image_digest": "sha256:...",
  "output": { "bucket": "<RENDER_BUCKET>", "object": "renders/<id>/final.mp4",
              "generation": 0, "crc32c": "...", "size_bytes": 0 }
}
```

The orchestrator MUST: (1) confirm the key is unseen and state ≠ cancelled;
(2) read the object itself (pinned by generation) and verify crc32c/size from
storage, not from the payload; (3) confirm `container_image_digest` equals the
signed manifest; (4) **re-compute parity on the trusted side** (never trust
SSIM values in the payload); (5) confirm `render_profile`. Only then mint the
signed URL and deliver, recording it in the ledger.

## 8. Human-approval UX (preview/render parity)

The approval gate must guarantee *"you approve what ships, or you don't approve
at all."* Because the binding preview is the first pass of the final render on
the pinned digest, the operator reviews the production engine's own output.

Screen states: `PREVIEW_PENDING` (approve disabled, with reason) →
`READY_BINDING` (shows "this is the exact frame that will ship", production-
engine badge with build hash, parity score, freshness) → `STALE` (content
changed → approve blocked) → optional `ARM64_DRAFT` (clearly non-binding,
neutral styling, approve disabled).

Hard-blocked approvals: dev/`arm64` preview, stale preview, parity below
threshold, or engine-version skew between preview and final.

Confidence signals must map to evidence (no theatre): "production engine ✓"
only after the image digest is verified; "what you approve is what ships" is a
*captured-manifest* statement at approve time and a *verified-match* statement
(with the real SSIM) only after the parity gate passes at delivery.

**Thai-specific reviewer aids:** automated glyph-clip detection (stacked
diacritics), visible font-fallback indicator, overflow/line-break checks (Thai
has no word spacing), and a zoom-to-text affordance (subpixel tone-mark
differences are invisible at thumbnail size).

## 9. Evidence and gates

Every cloud run emits a `fingerprint.json` before any assertion; a run with an
incomplete fingerprint is **void** (not failed — simply not evidence). Required
fields include: image digest (`sha256`, not tag), Chromium version, renderer
version (pinned), cpu platform, architecture (`amd64`), vCPU/memory, build
provenance, region/project/revision (kept out of the public repo), ffmpeg
version, run id, timestamp, manifest digest.

Three experiments map to Gate C items:

| Experiment | Proves | Flips to PROVEN when |
|---|---|---|
| 1 — round-trip | a video is produced and returned | job exits 0, MP4 retrievable, signature valid, fingerprint retained, repeatable command recorded |
| 2 — output QA on `amd64` | the output passes the full QA oracle | all profile/decode/audio/not-black-or-frozen checks pass on an `amd64` artifact |
| 3 — determinism on `amd64` | output is deterministic on the prod surface | 5/5 runs within pre-declared thresholds; BeginFrame fingerprint identical; cross-arch comparison recorded separately |

Guard rails (do not declare prematurely): "deployed" ≠ "works"; never carry
`arm64` proof into an `amd64` PROVEN claim; never claim determinism from a single
run; an `arm64` preview is not a binding approval; "Thai supported" is not proven
by a bare deploy; no PROVEN without retained fingerprint/evidence.

Evidence is retained in `<EVIDENCE_BUCKET>/<run_id>/` (raw artifacts, reports)
and indexed in [`docs/evidence/`](../evidence/README.md) with a repeatable
command, run id, and fingerprint digest per claim. A claim whose evidence link
or fingerprint is missing auto-downgrades to `DESIGNED`.

## 10. Sequenced milestones

```
Slice 0    Proof harness (arm64 local)              done
Slice 0.25 LOCAL BEGINFRAME RE-RUN (arm64, free)    ← cheapest next step
Slice 0.5  CLOUD SMOKE TEST (amd64, cloud build)    ← then this
   ↓ DECISION GATE: determinism contract (amd64-only vs cross-arch parity)
Slice 1–4  Contracts / intake / IR / validation     local (+ local Postgres)
Slice 5    Render + output QA                        local Docker == cloud image
   ↓ INTEGRATION CHECKPOINT A: deploy 1–5 to Cloud Run; enable managed SQL here
Slice 6–7  Console + delivery                        local + short cloud checkpoint
Slice 8    Cloud validation                          reduced to hardening
```

**This week (the cheapest next step):** run **Slice 0.25** first — a *free*
local `arm64` re-run on the BeginFrame path to get a real determinism
datapoint before spending any cloud budget. Re-render the same scene used in
the 2026-06-07 proof (including the 2.5 s frame that previously split), this
time with `chrome-headless-shell` + BeginFrame + `deviceScaleFactor = 1` +
`--workers 1`; do **N ≥ 5** runs; gate every run on `capture_mode == beginframe`
(a screenshot-fallback run is VOID). **Pass** = the 2.5 s frame collapses to a
single variant across all runs (or meets the pre-agreed PSNR/SSIM bar).
**Scope (hard limit):** a local `arm64` BeginFrame result does **not** prove
`amd64` exactness or Cloud Run parity — it only proves the BeginFrame path is
deterministic on `arm64`.

**Then run Slice 0.5** — build an `amd64` image in the cloud build service, run
the existing portrait + Thai fixture as a Cloud Run Job, return the MP4, and
produce a determinism verdict
(bit-identical / perceptually-identical / unacceptable).

## 11. Renderer integration (resolved from source inspection)

See [ADR-0002 → Renderer integration decisions](../adr/0002-cloud-run-execution.md#renderer-integration-decisions-from-source-inspection)
for the authoritative list. Summary:

- **Acquire via npm `npm ci` at an exact version** (no repo clone);
  `PUPPETEER_SKIP_DOWNLOAD=1`; provision `chrome-headless-shell` explicitly
  (the renderer pins its build — reproducible).
- **BeginFrame determinism is automatic** on Linux + `chrome-headless-shell` +
  `deviceScaleFactor = 1` + not-forced-screenshot — run the renderer directly,
  **without `--docker`**; verify `capture mode == beginframe` every run;
  baseline at `--workers 1`.
- **FFmpeg `libx264` (GPL) accepted** (exec-not-link; obligation bites only on
  external distribution). Pin a static FFmpeg by checksum; record
  `ffmpeg`/`libx264` versions in the fingerprint.
- **Fonts: IBM Plex Sans Thai + IBM Plex Sans (400/700, OFL), embedded woff2;**
  bundle every weight, block egress, fail-hard — never use the renderer's
  Google-Fonts network fallback.

## 12. Decision points

Resolved:
- ✅ **Sandbox posture** — keep the Chrome sandbox + seccomp; no `--no-sandbox`
  (verify it works on the runtime first; escalate, don't fall back).
- ✅ **Font** — IBM Plex Sans Thai + IBM Plex Sans (locked before baseline).
- ✅ **FFmpeg/H.264** — accept GPL `libx264` for the internal PoC.

Still open:
- **Determinism contract** — `amd64`-only reproducibility vs cross-arch parity
  with `arm64`. Decide **after** Slice 0.5 data; dictates perceptual/structural
  vs byte-equality oracle. (Recommend `amd64`-cloud canonical, `arm64` dev-only.)
- **Managed SQL timing** — enable at Integration Checkpoint A.
- **Co-tenancy** — keep Vela isolated (separate SA, buckets, registry repo,
  `vela-` prefix) when sharing a project.
- **Pre-production legal** — GPL written-offer wording + H.264 (MPEG-LA) patent
  stance; revisit before any external distribution.
