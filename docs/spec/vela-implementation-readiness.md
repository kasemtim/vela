# Vela Video Platform - Implementation Readiness Specification

**Status:** Ready for local PoC implementation; cloud validation pending  
**Date:** 2026-06-07  
**As of (review):** 2026-07-09  
**Working project name:** Vela  
**Repository name:** `vela`

> **Status:** living  
> **As of:** 2026-07-09  
> **Last product evidence:** 2026-06-07  
> **Authority note.** This document is the product / domain / API / security
> readiness baseline. For **cloud execution, the renderer integration (fonts,
> FFmpeg, BeginFrame determinism, sandbox/seccomp posture, Option C base
> image), and slice sequencing**, the newer
> [ADR-0002](../adr/0002-cloud-run-execution.md) and
> [cloud-run-plan.md](cloud-run-plan.md) are authoritative and supersede the
> cloud-specific details below. Evidence states are owned by
> [docs/evidence/README.md](../evidence/README.md).
>
> **2026-07-09 sync:** Gate narrative unchanged — **A PASS**, **B NOT YET**,
> **C BLOCKED** (no GCP), **D BLOCKED**. Product source: **`vela-app/`** S0
> scaffold (Compose smoke-passed); **Slice S0.9** (security parity) blocks S1.
> HyperFrames npm latest `0.7.45` in [project-context.md](../../project-context.md).
> **Platform security** (auth, TLS, secrets parity): [ADR-0005](../adr/0005-security-parity-across-environments.md)
> supersedes S0 no-auth; see [security-baseline-v1.md](security-baseline-v1.md).

## 1. Product definition

Vela is an upstream-agnostic operations platform that converts structured
content and approved digital assets into reviewed and verified portrait video.

Vela owns:

```text
Submission
-> Intake and asset normalization
-> Creative planning
-> Source generation
-> Validation and inspection
-> Preview and review
-> Rendering
-> Output QA
-> Delivery
```

The rendering engine and LLM provider are private adapters. Neither appears in
the public API or domain model.

## 2. PoC constraints

- One output profile: `portrait-h264-v1`
- 1080x1920 canvas
- 30 fps
- H.264 MP4, `yuv420p`
- AAC when audio is present
- Maximum target duration: 30 seconds
- Thai and English text
- Images, short video clips, audio, captions, and bundled fonts
- One LLM provider
- One renderer adapter
- One operator role (human PoC); API enforcement uses RBAC per
  [ADR-0005](../adr/0005-security-parity-across-environments.md) D14
  (`admin` / `operator` / `viewer`) — typically one human holds `operator`
- Human approval before final render
- Local Docker Compose and Google Cloud Run validation

## 3. Non-goals

- General-purpose video editor
- Raw JavaScript authoring by an external caller or LLM
- Multiple aspect ratios
- Multi-tenant billing
- Template marketplace
- Social publishing
- Real-time collaboration
- Fully autonomous repair or publishing
- Multiple production renderer implementations
- Production disaster recovery and high availability

## 4. Architecture

```mermaid
flowchart LR
  EXT["External System"] --> API["Vela API"]
  UI["Vela Console"] --> API
  API --> DB["PostgreSQL"]
  API --> OUTBOX["Transactional Outbox"]
  OUTBOX --> ORCH["Orchestrator"]
  ORCH --> GEN["Composer"]
  ORCH --> VAL["Validator / Preview"]
  ORCH --> REN["Render Executor"]
  GEN --> STORE["Artifact Store"]
  VAL --> STORE
  REN --> STORE
  REN --> QA["Output Verifier"]
  QA --> STORE
  ORCH --> CB["Signed Webhook Delivery"]
```

### Component boundaries

| Component | Responsibility | Forbidden responsibility |
|---|---|---|
| API | auth, contracts, idempotency, reads, commands | LLM or browser render |
| Console | operator workflow and evidence | direct DB/storage access |
| Orchestrator | durable transitions, retries, cancellation | creative or render implementation |
| Composer | Creative IR and source bundle creation | final artifact publication |
| Validator | static policy, browser inspection, preview | source mutation in place |
| Renderer | immutable bundle to staged media | LLM access or public inbound traffic |
| Output verifier | media integrity and QA report | accepting unverifiable output |
| Artifact store | immutable object persistence | workflow authority |
| PostgreSQL | workflow and provenance authority | large binary storage |

## 5. Canonical artifacts

```text
SubmissionRevision
-> NormalizedInputRevision
-> CreativeIrRevision
-> SourceRevision
-> ValidationRun
-> PreviewArtifact
-> RenderRequest
-> RenderAttempt
-> OutputArtifact
-> OutputQAReport
-> DeliveryAttempt
```

Every artifact records:

- parent IDs
- schema version
- SHA-256 digest
- creator type and version
- model and prompt-template version when applicable
- renderer image digest
- asset and font digests
- locale, timezone, seed, and render profile
- validation and policy result
- creation timestamp and correlation ID

No revision or attempt is overwritten.

## 6. Creative and source pipeline

```text
INTAKE
-> ASSET_NORMALIZATION
-> CREATIVE_BRIEF
-> SCENE_PLAN
-> SCENE_DESIGN
-> ANIMATION_SPEC
-> SOURCE_COMPILE
-> STATIC_VALIDATE
-> BROWSER_INSPECT
-> PREVIEW_READY
-> REVIEW_REQUIRED
-> APPROVED
-> RENDER
-> OUTPUT_VERIFY
-> DELIVERY_READY
```

### LLM boundary

LLM responses must be versioned structured data. The LLM may propose:

- creative intent
- scene plan
- visual hierarchy
- text allocation
- constrained animation tracks

The LLM may not produce:

- shell commands
- filesystem paths
- renderer configuration
- arbitrary network URLs
- project archives
- raw executable JavaScript in the PoC

The compiler owns HTML/CSS/runtime JavaScript, frame conversion, seeded
randomness, readiness signals, local asset references, and runtime bootstrap.

## 7. API baseline

Every mutating request requires `Idempotency-Key`.

```text
POST /v1/submissions
GET  /v1/operations/{operationId}
GET  /v1/projects/{projectId}
GET  /v1/projects/{projectId}/events
POST /v1/projects/{projectId}/generate
POST /v1/source-revisions/{revisionId}/approve
POST /v1/source-revisions/{revisionId}/repair
POST /v1/source-revisions/{revisionId}/render
POST /v1/render-requests/{renderId}/cancel
GET  /v1/render-requests/{renderId}
GET  /v1/outputs/{outputId}
POST /v1/outputs/{outputId}/approve
POST /v1/webhook-endpoints
GET  /v1/health/live
GET  /v1/health/ready
GET  /v1/version
```

Asynchronous mutations return `202` with:

```json
{
  "operationId": "uuid",
  "resourceId": "uuid",
  "status": "queued"
}
```

### Idempotency semantics

- Same key and same normalized request returns the original operation.
- Same key and different normalized request returns `409`.
- Keys are scoped by caller identity and endpoint.
- Finalization uses compare-and-set.
- Terminal operations cannot transition back to running.

### Webhooks

- At-least-once delivery
- Unique event ID
- HMAC or asymmetric signature
- Timestamp and replay window
- Exponential backoff with a maximum attempt count
- Dead-letter state
- Consumer deduplicates by event ID
- Polling remains the recovery path

## 8. State machines

### Project

```text
DRAFT
-> INTAKE_ACCEPTED
-> GENERATING
-> REVIEW_REQUIRED
-> APPROVED
-> RENDERING
-> OUTPUT_REVIEW
-> COMPLETED

Terminal alternatives:
REJECTED
FAILED
CANCELLED
```

### Operation

```text
QUEUED -> RUNNING -> SUCCEEDED
RUNNING -> REVIEW_REQUIRED
RUNNING -> RETRY_WAIT -> QUEUED
RUNNING -> FAILED
QUEUED/RUNNING -> CANCEL_REQUESTED -> CANCELLED
```

Transition checks and the corresponding event append occur in one database
transaction.

## 9. Data model

Required tables:

- `external_systems`
- `submissions`
- `submission_revisions`
- `projects`
- `operations`
- `operation_attempts`
- `creative_ir_revisions`
- `source_revisions`
- `artifacts`
- `validation_runs`
- `validation_findings`
- `reviews`
- `render_requests`
- `render_attempts`
- `output_qa_reports`
- `webhook_endpoints`
- `webhook_deliveries`
- `domain_events`
- `outbox_messages`
- `idempotency_records`

Important uniqueness constraints:

- caller + endpoint + idempotency key
- source revision digest
- render-result cache key
- event ID
- artifact storage key

Render-result cache key:

```text
SHA256(
  source_bundle_digest
  + asset_manifest_digest
  + renderer_image_digest
  + render_profile_digest
)
```

## 10. Security model

Generated source and all externally supplied content are untrusted.

### Required controls

- JSON Schema validation and explicit size limits
- Asset MIME validation from bytes
- Asset checksum, provenance, and license metadata
- SSRF protection during controlled ingestion
- Local content-addressed assets inside the source bundle
- No external URL in the renderer page context
- Static HTML/CSS/JS policy checks
- No `eval`, `Function`, dynamic import, WebAssembly, service workers,
  navigation, popups, downloads, or external scripts
- Fresh browser context and workspace per attempt
- Non-root container
- Read-only image and source mount
- Dedicated writable scratch path
- CPU, memory, process, and wall-time limits
- Hard process-tree termination
- FFmpeg argument arrays, never shell interpolation
- Renderer identity cannot read LLM or application secrets
- Renderer writes only its attempt staging prefix
- Promotion occurs only after verification
- Logs redact secrets and sensitive prompt content

Browser request interception is defense in depth, not the network security
boundary. Cloud deployment additionally requires VPC egress and IAM evidence.

> **Added by [ADR-0002](../adr/0002-cloud-run-execution.md):** keep the Chrome
> sandbox + a seccomp profile (no `--no-sandbox`, even in the spike); embed all
> fonts as woff2 and **block the Google-Fonts network fallback** (fail-hard on a
> missing weight); and the renderer service account must **not** be able to sign
> URLs (`iam.serviceAccountTokenCreator`/`signBlob`) or read secrets — signing
> and promotion live only in the trusted control plane.

> **Platform / operator security (2026-07-09):** API authentication,
> authorization (RBAC), TLS, secrets handling, and **environment parity**
> (local Compose = Cloud Run policy) are defined in
> [ADR-0005](../adr/0005-security-parity-across-environments.md) and
> [security-baseline-v1.md](security-baseline-v1.md). This section §10 remains
> authoritative for **renderer sandbox** and **untrusted generated source**
> controls; ADR-0005 is authoritative for **operator-facing platform** controls.

## 11. Output verification

Final publication requires:

- container format is MP4
- video codec is H.264
- pixel format is `yuv420p`
- width is 1080
- height is 1920
- frame rate is 30 fps
- duration differs from the manifest by no more than one frame
- complete decode succeeds
- expected audio policy is satisfied
- no corrupt, empty, black-only, or frozen-only output
- checksum and media metadata are persisted
- source-to-output provenance chain is complete

Binary MP4 equality is not the determinism requirement. Vela measures:

1. source and environment digest equality
2. sampled-frame exact or perceptual equality
3. timeline and media semantic equivalence
4. audio duration and loudness equivalence

## 12. UI scope

Routes:

- `/projects`
- `/projects/new`
- `/projects/{id}/input`
- `/projects/{id}/plan`
- `/projects/{id}/preview`
- `/projects/{id}/revisions`
- `/projects/{id}/renders`
- `/projects/{id}/output`
- `/operations`
- `/system/workers`
- `/system/integrations`

PoC screens:

1. Dashboard and operation queues
2. Submission/intake
3. Generation brief
4. Scene-plan review
5. Generation progress
6. Portrait preview and findings
7. Revision compare
8. Render attempt
9. Output QA
10. Sanitized audit log

The upstream editor is optional. It is not required for the first vertical
slice and cannot be assumed embeddable until a dedicated integration spike
passes.

## 13. Local and cloud execution

### Docker Compose

```text
vela-api
vela-console
vela-orchestrator
vela-composer
vela-validator
vela-renderer
postgres
object-storage
```

The initial implementation may combine API and Console into one deployable and
combine low-volume orchestration processes, but package boundaries remain
separate.

### Google Cloud

```text
Cloud Run Service: API/Console
Cloud Run Service: Orchestration consumer
Cloud Run Job: Validation
Cloud Run Job: Render
Cloud SQL PostgreSQL
Cloud Storage
Pub/Sub
Cloud Tasks
Secret Manager
Artifact Registry
Cloud Logging and Monitoring
```

> **Deferred (per [ADR-0002](../adr/0002-cloud-run-execution.md) decision 10).**
> For the render PoC, **Cloud SQL and Cloud Tasks are deferred** — render is a
> stateless job (object-store in/out). Use local Postgres in development and the
> Pub/Sub event primitive for the outbox; enable Cloud SQL only at Integration
> Checkpoint A. The deterministic render runs **without** the CLI `--docker`
> flag, keeps the Chrome sandbox (no `--no-sandbox`) under seccomp, embeds
> fonts (no system/network font fallback), and the renderer identity may not
> sign URLs or read secrets — see ADR-0002.

The renderer downloads an immutable bundle before browser startup, renders in
local scratch storage, uploads to an attempt staging prefix, verifies the
result, and then requests atomic logical promotion.

## 14. Proof matrix

> Evidence states use the `PROVEN / DESIGNED / BLOCKED` vocabulary defined in
> [docs/evidence/README.md](../evidence/README.md), which is the authoritative
> registry — this table mirrors it at a summary level. The cloud Gate-C
> experiments (Exp1/2/3) are owned by [cloud-run-plan.md](cloud-run-plan.md) §9.

| Proof | Pass criteria | Current state |
|---|---|---|
| Upstream adapter | documented APIs pinned and isolated | PROVEN (source inspection) |
| Local portrait render | playable 1080x1920 30 fps MP4 | PROVEN |
| Thai typography | no missing glyph or clipping in fixture matrix | DESIGNED (one fixture PROVEN; fixture matrix pending) |
| Determinism — screenshot fallback (arm64) | sampled frames stable across 5 runs | ACCEPT_WITH_LIMITS (2.5 s frame split; system Chromium 148, not BeginFrame) |
| Determinism — local BeginFrame (Slice 0.25, arm64) | the previously-splitting frame collapses to one variant, N≥5, capture_mode==beginframe | DESIGNED (zero datapoints) |
| Determinism — linux/amd64 BeginFrame | per the cloud-run-plan oracle | BLOCKED (needs GCP) |
| Preview parity | paired timecodes within threshold | DESIGNED |
| Static source policy | malicious corpus rejected | DESIGNED |
| Runtime isolation | no secret/file/network access | DESIGNED |
| Cancellation | process tree stops and output is not promoted | DESIGNED |
| Idempotency | concurrent duplicates create one logical operation | DESIGNED |
| Recovery | kill at transition boundaries creates no orphan output | DESIGNED |
| Output QA | valid output accepted; corrupt matrix rejected | DESIGNED |
| Resource envelope | CPU/RAM/scratch/latency measured | DESIGNED locally |
| Cloud Run render | success without privileged mode | BLOCKED by GCP environment |
| Cloud cancellation/retry | reconciled terminal state | BLOCKED by GCP environment |
| Cloud network/IAM | egress and least privilege demonstrated | BLOCKED by GCP environment |
| Cloud cost | measured cost per fixture class | BLOCKED by GCP environment |

## 15. Readiness gates

### Gate A: Local implementation ready

Required:

- architecture and trust boundaries accepted
- public and intermediate schemas exist
- state machines and error taxonomy defined
- local renderer API inspected and fixture runnable
- proof commands and pass criteria recorded
- cloud-only claims explicitly separated

**Decision:** PASS for beginning the local vertical slice. The retained local
evidence confirms the required output profile and demonstrates why the
linux/amd64 cloud determinism gate remains necessary.

### Gate B: Integration ready

Required:

- submission contract tests
- idempotency tests
- factual provenance enforcement
- webhook signing/retry/deduplication
- Thai visual suite
- complete audit chain
- fail-closed validation

**Decision:** NOT YET; implementation evidence required.

### Gate C: Cloud PoC ready

Required on Google Cloud:

- linux/amd64 render succeeds
- Chromium runs without privileged mode
- service-account separation works
- metadata and internet egress policy is demonstrated
- cancellation, timeout, retry, and duplicate execution reconcile correctly
- GCS/Cloud SQL behavior is measured
- resource and cost envelope is documented

**Decision:** BLOCKED until a GCP proof environment is available.

### Gate D: Production ready

Requires Gate C plus load, security review, retention/deletion, monitoring,
runbooks, rollback, disaster recovery, and an approved cost ceiling.

## 16. Implementation order

> **Sequencing authority:** [cloud-run-plan.md](cloud-run-plan.md) §10 owns the
> current slice ordering, which inserts **Slice 0.25** and **Slice 0.5** below
> before Slice 1.

### Slice 0: Proof harness

- Pin renderer version and image lineage.
- Run local portrait fixture.
- Add output verifier and environment fingerprint.
- Add Thai stress and malicious fixtures.

(Status: PROVEN 2026-06-07 on arm64 via the screenshot-fallback path — see
[local-renderer-proof](../evidence/local-renderer-proof-2026-06-07.md).)

### Slice 0.25: Local BeginFrame re-run (arm64, free)

- Re-render the Slice 0 scene on the BeginFrame path (`chrome-headless-shell`,
  `deviceScaleFactor = 1`, `--workers 1`, N≥5, gated on
  `capture_mode == beginframe`) to get the first real determinism datapoint
  before any cloud spend. Scope: proves arm64 BeginFrame determinism only — not
  amd64 exactness or Cloud Run parity.

(Status: **DESIGNED** as of 2026-07-09 — zero datapoints; not started.)

### Slice 0.5: Cloud smoke test (amd64)

- Build the amd64 image in the cloud build service, run the fixture as a Cloud
  Run Job, return the MP4, and produce the determinism verdict.

(Status: **DESIGNED** as of 2026-07-09 — scaffolding in
`spikes/cloud-run-render/` only; Gate C still BLOCKED.)

### Slice 1: Contracts and domain

- Generate TypeScript types and validators from schemas.
- Implement project and operation state machines.
- Implement error taxonomy and provenance model.

### Slice 2: Durable intake

- Implement submissions, idempotency, PostgreSQL migrations, outbox, and
  artifact-store interface.

### Slice 3: Creative IR and compiler

- Implement one generation provider.
- Validate Creative IR.
- Compile constrained IR to an immutable source bundle.

### Slice 4: Validation and preview

- Static policy.
- Browser inspection.
- Findings and preview artifact.
- Operator approval.

### Slice 5: Rendering and output QA

- Local render executor.
- Cancellation and recovery.
- Output verification and promotion.

### Slice 6: Operations console

- Project list and detail.
- Plan review.
- Preview/findings.
- Render and output evidence.

### Slice 7: External delivery

- Signed webhooks.
- Retry and dead-letter handling.
- Polling recovery.

### Slice 8: Cloud validation

- Deploy service and jobs.
- Run Gate C matrix.
- Record performance, security, and cost evidence.

## 17. Final implementation decision

Vela is ready to begin the local PoC implementation. The public boundary,
canonical artifacts, state authority, security model, and implementation order
are stable enough that implementation will not require redesigning the domain.

Vela is not yet Cloud Ready or Integration Ready. Those labels require
executable evidence produced by later slices, especially from a real Google
Cloud environment.
