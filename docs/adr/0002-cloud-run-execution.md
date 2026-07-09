# ADR-0002: Cloud Run Execution Model

**Status:** Accepted for cloud PoC implementation — **still in force as of 2026-07-09**
**Supersedes:** none
**Relates to:** [ADR-0001](0001-platform-foundation.md),
[Cloud Run plan](../spec/cloud-run-plan.md)

> **Status:** living (decision record)  
> **As of:** 2026-07-09 (reviewed; no decision change)  
> **Gate C:** still **BLOCKED** — no GCP proof environment evidence since
> 2026-06-07. Upstream HyperFrames npm latest `0.7.45` (2026-07-09) does **not**
> by itself reopen this ADR; revisit only if runtime/I/O/license/security
> contracts break Option C / seccomp assumptions.  
> **See also:** [docs/index.md](../index.md), [project-context.md](../../project-context.md)

## Context

Vela's renderer executes **untrusted** generated source and is CPU/memory
intensive. ADR-0001 fixed the trust boundaries and the local Docker proof. We
now target Google Cloud Run as the production execution surface while keeping
local Docker as the day-to-day development surface.

Note on the prior local proof: the 2026-06-07 local Docker render
(see [`spikes/cloud-run-render/EVIDENCE.md`](../../spikes/cloud-run-render/EVIDENCE.md))
used **system Chromium 148 with the screenshot-capture fallback path**, *not*
the BeginFrame path. BeginFrame determinism is therefore **unproven**, and the
version pin to `chrome-headless-shell` 131 is an **intentional path change**:
ARM development selected the system Chromium 148 that was available, whereas the
plan pins `chrome-headless-shell` 131 specifically to obtain the deterministic
BeginFrame capture path.

Two facts drive this ADR:

1. **Architecture split.** Local development happens on `arm64`; Cloud Run runs
   on `linux/amd64`. Deterministic headless-browser capture (BeginFrame) and
   font/codec output can differ across CPU architectures. Evidence produced on
   `arm64` therefore **does not transfer** to the production surface.
2. **Async return.** A render cannot be streamed back synchronously. Output is
   written to object storage and delivered out-of-band.

## Decisions

1. **`linux/amd64` is the source of truth for render correctness.** `arm64`
   local Docker is a development convenience only. No `arm64` output may be used
   as production evidence or as a binding preview.
2. **Images are built for `amd64` in the cloud build service**, not via local
   emulation. Local `docker build` produces `arm64` images for dev iteration
   only; never deploy a locally built image. The render image is layered as a
   thin delta over a **pre-built upstream renderer base pinned by digest**
   (`FROM …@sha256:…`) that is built once and pushed to the registry (the
   "Option C" base-image strategy) — this decouples "can the upstream renderer
   build" from "does our cloud delta (fonts/flags/init/non-root) work".
3. **Rendering runs as a Cloud Run *Job*, never as a *Service* request.**
   Render is asynchronous and may exceed request limits. Jobs provide the right
   timeout/resource envelope.
4. **Binding preview = first pass of the final render**, executed on the same
   pinned `amd64` image digest as the final pass. This closes the
   preview/render gap. See decision 7.
5. **The container image is pinned by digest (`@sha256:…`), never by tag.**
   The pinned digest, config fingerprint, seed, and render profile together
   define reproducibility.
6. **Signing and promotion happen only in the trusted control plane.** The
   render identity may *produce bytes* (upload to its own prefix) and *publish a
   completion claim*; it may **not** mint signed URLs (`signBlob` /
   `serviceAccountTokenCreator`) or read secrets. The trusted orchestrator
   verifies the artifact independently, then signs and delivers.
7. **Two-pass pinned-replay.** Pass 1 renders the binding preview on the pinned
   digest; on approval an Approval Manifest is signed; pass 2 replays the final
   render on the *same* pinned digest; a Preview–Final Parity Gate must pass
   before delivery.
8. **A completion message is an untrusted claim.** Delivered at-least-once over
   the event channel, it is never trusted: the orchestrator re-reads the object
   from storage (pinned by generation), re-checks integrity (crc32c/size), and
   re-computes parity on the trusted side before promotion.
9. **Promotion only after verification; cancel wins at the final gate.** A
   cancelled render is never promoted or delivered, even if a completion message
   races ahead — the authoritative state is re-checked at delivery time.
10. **Defer Cloud SQL and Cloud Tasks for the render PoC.** Render is a
    stateless job (object-store in/out). Use local Postgres in development and
    the existing event/pub-sub primitive for the outbox; add managed SQL at the
    integration checkpoint only.

## Service-account model (trust zones)

Identity is the real boundary. Two distinct service accounts:

| Identity | Zone | May | May NOT |
|---|---|---|---|
| renderer | untrusted | read its job's input prefix; write its job's output prefix; publish a completion claim | read any secret; sign URLs; impersonate; access other prefixes/buckets; reach external network from the page context |
| orchestrator | trusted | read secrets (per-secret); trigger jobs; verify artifacts; sign delivery URLs (keyless `signBlob` on itself); subscribe to completions | — |

Rules: secret grants bind **per-secret**, never project-wide. The render job
must **not** run as a default/broad service account. All resources carry an
`app=vela` label and a `vela-` name prefix for isolation when co-located with
other workloads.

## Render profile and flags

- Fixed profile per ADR-0001: 1080×1920, 30 fps, H.264 MP4, `yuv420p`, AAC when
  audio present, ≤30 s.
- Container constraints: non-root user, read-only root filesystem, in-memory
  scratch (counts against the memory limit — size accordingly).
- Chromium: `--disable-dev-shm-usage` is **mandatory** (there is no
  `--shm-size` knob on Cloud Run; default `/dev/shm` is ~64 MB and will OOM on a
  1080×1920 pixmap). An init process (e.g. `tini`) reaps zombie Chrome
  processes; signals propagate to the whole process tree for hard cancellation.
- The page context retains "no external network" and "no secrets" from
  ADR-0001.

### Sandbox decision

**Decision: keep the Chrome sandbox and apply a seccomp profile from the
start** (including the Slice 0.5 spike) — `--no-sandbox` is **not** used, even
temporarily. The renderer executes untrusted source, so the in-process Chrome
sandbox is retained as the innermost layer, on top of the platform's own
isolation (managed gVisor-style sandbox; privileged mode is never permitted)
and Vela's defense-in-depth (no secrets in the page context, no external
egress, non-root, read-only mount, static policy that strips `eval`/dynamic
import/external scripts, walltime kill).

**Open constraint to verify before the first run:** the managed runtime may
restrict custom seccomp profiles. If a custom profile cannot be supplied, the
fallback is the platform default seccomp **with** the Chrome sandbox kept
(user-namespace based) — still not `--no-sandbox`. Confirm what the runtime
permits as the first step of the spike, and record the result in the evidence
registry. If neither the Chrome sandbox nor a custom profile is possible on the
runtime, escalate the decision rather than silently falling back to
`--no-sandbox`.

## State machine and error taxonomy

The project state machine gains pinning and parity transitions:

```
GENERATING (pin env_digest = D, render pass#1)
  → REVIEW_REQUIRED
  → [approve + sign Approval Manifest] → APPROVED
  → [guard: content & D unchanged] → RENDERING
  → OUTPUT_REVIEW
  → [parity gate: (A) env match, then (B) pixel SSIM] → COMPLETED (sign + deliver)
       | env mismatch → FAILED
       | pixel fail   → REVIEW_REQUIRED
       | stale content/digest → REVIEW_REQUIRED
       | completion unverified → RETRY_WAIT → (budget exhausted → human review)
       | cancel after render  → CANCELLED
```

New error classes:

| Class | Kind | Terminal state | Notes |
|---|---|---|---|
| `ENV_DIGEST_MISMATCH` | terminal + human review | FAILED | structural drift; do not auto-retry (would loop) |
| `PARITY_FAIL` | human review | REVIEW_REQUIRED | system worked; output failed the visual bar |
| `APPROVAL_STALE` | human review | REVIEW_REQUIRED | content changed after approval; manifest void |
| `CANCELLED_AFTER_RENDER` | terminal | CANCELLED | rendered artifact must not be promoted |
| `COMPLETION_UNVERIFIED` | retryable (bounded) | stays OUTPUT_REVIEW | re-verify within budget; never promote meanwhile |

## Provenance additions (append-only)

Three new record types, each chained with `prev_hash`, written atomically with
their state transition via the transactional outbox:

- **ApprovalManifestRecord** — `manifest_digest`, `content_hash`,
  `env_digest`, `preview_artifact_hash`, signer identity, signature, timestamp.
- **ParityReportRecord** — `env_match`, SSIM scores, thresholds used,
  `preview_hash`, `final_hash`, verdict, timestamp.
- **SignedDeliveryRecord** — `final_artifact_hash`, signer = trusted
  orchestrator, URL TTL (never the raw URL/token), referenced `manifest_digest`,
  timestamp.

## Renderer integration decisions (from source inspection)

Confirmed by reading the upstream renderer's source/docs; these are accepted
decisions, not assumptions.

- **Acquire via npm, not a repo clone.** The renderer is a public npm package;
  the repo carries large Git-LFS test baselines that we do not want. The
  Option C base image installs it with `npm ci` from a committed lockfile at an
  **exact** version; a full clone is not used. Read the upstream source on an
  ephemeral dev checkout only (never in the build context).
- **`PUPPETEER_SKIP_DOWNLOAD=1`** during install — the renderer depends on
  Puppeteer, which would otherwise download an unpinned Chromium. The browser is
  provisioned explicitly instead (next point).
- **Chrome is pinned by the renderer.** The renderer pins a specific
  `chrome-headless-shell` build (currently `131.0.6778.85`) and installs it via
  `@puppeteer/browsers`; it is
  not "latest". Pinning the renderer version transitively pins the browser. We
  capture the resolved browser build id + checksum in the fingerprint, and may
  point at a prebuilt binary via the documented browser-path env var.
- **Deterministic capture (BeginFrame) is automatic — no `--docker`.** The
  renderer uses CDP `HeadlessExperimental.beginFrame` when, and only when:
  running on Linux, `chrome-headless-shell` is present, `deviceScaleFactor <= 1`,
  and screenshot capture is not forced. Our container meets all four **without**
  the CLI `--docker` flag (which would spawn docker-in-docker and is unusable in
  a Cloud Run Job). We therefore run the renderer directly in-container, keep
  `deviceScaleFactor = 1`, and **verify the active capture mode is `beginframe`
  in logs on every run** — the fallback (timer/rAF screenshot) is
  non-deterministic and must never be accepted silently.
- **FFmpeg / H.264 = libx264 (GPL), accepted.** The deterministic software
  H.264 path shells out to `ffmpeg -c:v libx264` (`yuv420p`); Cloud Run has no
  GPU so hardware encoders do not apply, and the output profile is fixed to
  H.264 (ADR-0001). We **accept a GPL FFmpeg build**: Vela execs `ffmpeg` as a
  separate process (not linked), so Vela's own code is unaffected by the GPL.
  The GPL obligation attaches only to the distributed `ffmpeg` binary and only
  bites on **distribution to third parties** — internal use within a private
  registry does not trigger the source-offer requirement. Before any external
  distribution, ship the GPL/LGPL license text, a written offer for the
  corresponding source (≥3 years) or the source itself, and a provenance
  manifest. Use a **pinned static FFmpeg build with a recorded checksum** (not
  `apt`, whose version drifts and breaks byte-determinism), and record the
  `ffmpeg` + `libx264` versions in the fingerprint. A CI gate should block any
  image push that lacks the license text + source manifest. (Owner has signed
  off on GPL for the internal PoC; revisit before external distribution.
  H.264 *patent* licensing — MPEG-LA — is separate from the GPL question and is
  a pre-production legal item.)
- **Fonts are embedded, never system, and must not reach the network.** The
  deterministic path embeds `@font-face` woff2 (base64) and deliberately avoids
  host system fonts. It has a **Google Fonts fallback that fetches missing
  weights at render time** — this would violate the renderer's "no external
  network" invariant *and* determinism. Therefore: bundle **every** weight used
  (the chosen fonts ship as npm/woff2), block egress, and **fail-hard** if a
  font/weight is missing — never allow the network fallback.
- **Fonts chosen:** IBM Plex Sans Thai + IBM Plex Sans (weights 400 and 700,
  SIL OFL-1.1), embedded as woff2; the renderer's default Latin (Inter) remains
  only as a stack fallback. Locked before the first determinism baseline (a font
  change is a pixel change).

## Consequences

- The cross-architecture parity question becomes a daily-workflow concern, not a
  one-time gate (dev sees `arm64`, production ships `amd64`).
- Determinism of pass 2 is make-or-break: a CI test must render the same pinned
  digest twice and confirm `SSIM = 1.0` (within tolerance) before production.
- The trust boundary holds even though the renderer runs untrusted source,
  because production-critical actions (sign, promote, verify parity) live only
  in the trusted control plane.
- Cloud SQL/Cloud Tasks are not required to answer the core feasibility
  question and are deferred.
