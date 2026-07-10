# Hyperframes Portrait Video PoC - Master Specification

**Status:** historical / SUPERSEDED  
**Snapshot date:** 2026-06-07  
**Reviewed unchanged:** 2026-07-09  
**Terminology pass:** 2026-07-10 — generalized legacy product names to **Vela operations platform**  
**Decision owner:** TBD

> **Status:** historical  
> **As of (snapshot):** 2026-06-07  
> **Reviewed unchanged:** 2026-07-09  
> **See also:** [docs/index.md](../index.md), [project-context.md](../../project-context.md)
>
> **Archive path (2026-07-10):** moved to [docs/archive/](../archive/README.md) — not authoritative.
> before the project became **Vela** and adopted Cloud Run. It is retained for
> context only. Pre-Vela naming such as `external integration client` in this file is
> intentional historical wording — the current product name is **Vela**.
> Legacy terms such as "Content Affiliate Engine" were generalized in 2026-07-10
> to **Vela operations platform**. For the current architecture and decisions see
> [ADR-0001](../adr/0001-platform-foundation.md),
> [ADR-0002](../adr/0002-cloud-run-execution.md),
> [vela-implementation-readiness.md](vela-implementation-readiness.md), and
> [cloud-run-plan.md](cloud-run-plan.md). Where this file conflicts with those,
> they win.

## 1. Objective

พิสูจน์ว่า Hyperframes เหมาะเป็น rendering engine สำหรับวิดีโอ portrait ภาษาไทย โดยสร้างบริการ Docker Compose แยกจาก `external integration client` ที่รับ typed JSON ผ่าน API, render แบบ asynchronous และมี UI สำหรับตรวจ input, execution evidence และ MP4 จริง

คำถามที่ PoC ต้องตอบ:

1. สร้างวิดีโอจากข้อมูลสินค้าจริงได้ถูกต้องและมีคุณภาพหรือไม่
2. ภาษาไทย ฟอนต์ การตัดบรรทัด และ caption ใช้งานได้หรือไม่
3. Render มีความเสถียร ซ้ำได้ และใช้ทรัพยากรอยู่ในงบหรือไม่
4. API boundary แยกระบบทั้งสองได้โดยไม่รับ executable content หรือผูก implementation กันแน่นเกินไปหรือไม่
5. Operator ตรวจหาสาเหตุงานเสียได้จาก UI โดยไม่เข้า container หรือ query database หรือไม่

## 2. Scope

### In Scope

- Docker Compose เริ่มระบบด้วยคำสั่งเดียว
- `app`: Hono REST API, SSE และ React UI
- `worker`: PostgreSQL queue consumer และ Hyperframes renderer
- `postgres`: canonical job state, queue, events และ reviews
- shared named volume สำหรับ staging และ final artifacts
- API key สำหรับ upstream และ internal UI access
- versioned typed payload
- หนึ่ง template: `product-video-v1`
- สอง visual variants
- profile เดียว: MP4 H.264, 1080x1920, 30 fps
- HTTPS asset ingestion พร้อม validation และ SSRF controls
- Thai fonts ที่ pin ใน worker image
- Job list, Request/Run/Result UI และ Create Test Job
- Manual retry สูงสุดหนึ่งครั้ง
- Technical verification, human review และ evaluation export

### Non-Goals

- Redis/BullMQ
- multi-tenant authentication หรือ RBAC
- template/timeline editor
- arbitrary HTML/JavaScript จาก caller
- distributed rendering, Lambda หรือ Kubernetes
- autoscaling และ high availability
- cloud object storage/CDN
- social publishing
- advanced analytics/observability stack
- production SLA

## 3. Actors

- **Vela operations platform (upstream client):** สร้างและติดตาม render job
- **Operator/Reviewer:** ตรวจ request, execution, error และ output
- **PoC Administrator:** ดูแล Compose, fixtures และ environment
- **Render Worker:** claim, prepare, render และ verify งาน

## 4. Architecture

```mermaid
flowchart LR
  CAE["external integration client"] -->|"REST + Bearer key"| APP["app: Hono API + React UI"]
  UI["Operator Browser"] -->|"REST + SSE"| APP
  APP --> PG["PostgreSQL: state + queue + events"]
  PG --> W["worker: PostgreSQL claim + Hyperframes"]
  W --> PG
  W --> VOL["Artifact Volume"]
  APP -->|"Authorized artifact stream"| VOL
```

### Docker Compose Services

| Service | Responsibility | Host Port |
|---|---|---|
| `app` | REST, SSE, UI, authorized artifact serving | `8080` |
| `worker` | asset preparation, composition, render, verification | none |
| `postgres` | durable state and queue | none by default |

Named volumes:

- `postgres-data`
- `artifacts`

### Core Decisions

- PostgreSQL เป็น canonical state และ durable queue
- Worker claim ด้วย `FOR UPDATE SKIP LOCKED`
- API และ worker แชร์เฉพาะ contracts, database และ artifact interfaces
- Worker concurrency = 1
- ไม่มี Redis ใน PoC
- Final artifact ถูก publish หลัง verification และ atomic directory rename
- UI อ่านข้อมูลผ่าน API เท่านั้น
- MP4 จริงเป็น source of truth ไม่มี live composition preview ใน PoC

## 5. Repository Structure

```text
auto-video/
├── compose.yaml
├── Dockerfile
├── .env.example
├── package.json
├── pnpm-workspace.yaml
├── apps/
│   ├── api/
│   │   └── src/
│   │       ├── server.ts
│   │       ├── auth.ts
│   │       ├── routes/
│   │       └── sse/
│   ├── ui/
│   │   └── src/
│   │       ├── pages/
│   │       ├── components/
│   │       └── api/
│   └── worker/
│       └── src/
│           ├── main.ts
│           ├── claim.ts
│           ├── pipeline.ts
│           ├── recovery.ts
│           └── verify.ts
├── packages/
│   ├── contracts/src/
│   │   ├── job.ts
│   │   ├── events.ts
│   │   ├── errors.ts
│   │   └── template.ts
│   ├── database/src/
│   │   ├── client.ts
│   │   ├── schema.ts
│   │   └── queries/
│   ├── renderer/src/
│   │   ├── hyperframes.ts
│   │   ├── compiler.ts
│   │   └── asset-policy.ts
│   └── artifacts/src/
│       ├── store.ts
│       ├── paths.ts
│       └── metadata.ts
├── templates/
│   └── product-video-v1/
│       ├── index.html
│       ├── template.schema.json
│       ├── variants/
│       ├── fonts/
│       └── assets/
├── migrations/
├── tests/
│   ├── fixtures/
│   ├── contract/
│   ├── integration/
│   ├── e2e/
│   └── visual/
└── docs/
    ├── spec/
    └── adr/
```

## 6. API Contract

### Endpoints

```text
POST   /api/v1/jobs
GET    /api/v1/jobs
GET    /api/v1/jobs/:jobId
GET    /api/v1/jobs/:jobId/events
POST   /api/v1/jobs/:jobId/cancel
POST   /api/v1/jobs/:jobId/retry
POST   /api/v1/jobs/:jobId/reviews
GET    /api/v1/jobs/:jobId/artifacts/:artifactId
GET    /api/v1/evaluation/export
GET    /api/v1/health/live
GET    /api/v1/health/ready
GET    /api/v1/version
```

`POST /jobs` returns `202 Accepted`. The `Idempotency-Key` header is required.

### Initial Request Schema

```json
{
  "schemaVersion": "1.0",
  "source": {
    "system": "external integration client",
    "jobId": "source-job-123",
    "contentId": "content-123",
    "campaignId": "campaign-123"
  },
  "template": {
    "id": "product-video-v1",
    "version": "1.0.0",
    "variant": "clean"
  },
  "product": {
    "title": "ชื่อสินค้า",
    "description": "รายละเอียด",
    "priceText": "฿990",
    "ctaText": "ดูสินค้าที่ลิงก์",
    "sourceUrl": "https://example.test/item"
  },
  "script": {
    "hook": "ประโยคเปิด",
    "benefits": ["ข้อดีหนึ่ง", "ข้อดีสอง", "ข้อดีสาม"],
    "closing": "ประโยคปิด"
  },
  "assets": {
    "productImageUrl": "https://assets.example.test/product.webp",
    "logoUrl": null,
    "backgroundMediaUrl": null,
    "voiceoverUrl": "https://assets.example.test/voice.wav",
    "captionsUrl": "https://assets.example.test/captions.json",
    "musicUrl": null
  },
  "renderOptions": {
    "profile": "portrait-1080p30",
    "quality": "draft",
    "maxDurationSeconds": 30
  }
}
```

Open questions about actual upstream fields remain tracked in section 15.

## 7. Functional Requirements

### Contract

- `FR-001` Create a job through typed JSON and return `202`.
- `FR-002` Validate a versioned schema before creating a job.
- `FR-003` Reject unsupported template/version/variant.
- `FR-004` Same idempotency key and payload returns the same job.
- `FR-005` Same key with different payload returns `409`.
- `FR-006` Invalid input does not create a job.

### Lifecycle

- `FR-010` Persist immutable original and normalized payloads.
- `FR-011` Claim jobs without two workers processing the same attempt.
- `FR-012` Persist every state transition and timestamp.
- `FR-013` Recover expired worker leases.
- `FR-014` Manual retry creates a new attempt under the same job.
- `FR-015` Cancellation prevents final artifact publication.

### Assets and Security

- `FR-020` Accept only approved HTTPS assets.
- `FR-021` Validate MIME from bytes, size and timeout.
- `FR-022` Block loopback, private, link-local, metadata and local-file targets.
- `FR-023` Persist asset source, checksum and validation evidence.
- `FR-024` Identify the exact failed asset and reason.
- `FR-025` Never accept HTML, JavaScript, shell arguments or local paths.

### Rendering

- `FR-030` Compile typed payload into a trusted Hyperframes template.
- `FR-031` Support `product-video-v1` with `clean` and `bold` variants.
- `FR-032` Render MP4 H.264 at 1080x1920 and 30 fps.
- `FR-033` Bundle and use approved Thai fonts.
- `FR-034` Apply explicit long-text handling.
- `FR-035` Verify output existence, size, duration, resolution, codec and audio.
- `FR-036` Persist render duration, stage durations, output size and resource metrics.
- `FR-037` Persist classified error code, stage, summary and technical detail.

### UI and Evaluation

- `FR-040` List and filter jobs.
- `FR-041` Display original/resolved payload and asset evidence.
- `FR-042` Display persisted stage timeline and attempt history.
- `FR-043` Display human-readable error before raw logs.
- `FR-044` Play and download the rendered MP4.
- `FR-045` Compare expected and actual output metadata.
- `FR-046` Record reviewer Pass/Fail, scores and notes.
- `FR-047` Export technical and human evaluation results.

## 8. Job State Machine

```text
queued -> preparing -> rendering -> verifying -> completed

queued -> cancelled
preparing/rendering/verifying -> cancelling -> cancelled
preparing/rendering/verifying -> failed
preparing/rendering/verifying -> interrupted
failed/interrupted -> queued  (manual retry only)
```

Worker lease:

- heartbeat every 10 seconds
- lease expiry after 45 seconds
- expired lease becomes `interrupted`
- one manual retry, producing attempt 2

Every transition uses an expected-current-state conditional update and appends a `job_event` in the same transaction.

## 9. Data Model

### `jobs`

- identifiers and idempotency key
- template/version/variant
- status, stage and progress
- original and normalized payload `jsonb`
- attempt and lease fields
- cancellation fields
- classified error
- timestamps

### `job_events`

- event ID
- job ID and attempt
- event type/stage/progress
- public message
- diagnostic data `jsonb`
- timestamp

### `assets`

- job ID, role and source URL
- local relative path
- checksum, MIME and size
- dimensions/duration
- validation/fetch result

### `artifacts`

- job ID and kind
- relative path
- MIME, size and checksum
- metadata `jsonb`

### `reviews`

- job ID
- reviewer
- technical pass
- quality pass
- Thai readability score
- visual quality score
- accuracy score
- note and timestamp

## 10. Artifact Layout

```text
/data/artifacts/
├── staging/{jobId}/{attempt}/
│   ├── request.json
│   ├── normalized.json
│   ├── assets/
│   ├── composition/
│   ├── render.log
│   └── output.mp4
└── jobs/{jobId}/attempt-{attempt}/
    ├── request.json
    ├── normalized.json
    ├── asset-manifest.json
    ├── output.mp4
    ├── poster.jpg
    ├── checkpoints/
    ├── ffprobe.json
    ├── metrics.json
    ├── verification.json
    └── render.log
```

Worker publishes by atomic rename after verification. Database stores only relative paths.

## 11. UX Specification

### Routes

- `/jobs`
- `/jobs/new`
- `/jobs/:jobId?tab=request`
- `/jobs/:jobId?tab=run`
- `/jobs/:jobId?tab=result`

### Jobs

- health summary
- counts: queued, running, failed, completed
- search by job ID/product
- status filter
- columns: status, ID, product, template, stage, attempt, duration, created

### Create Test Job

- load sample payload
- form plus advanced JSON editor
- validate before submit
- prevent double submit
- redirect to Run after success

### Job Detail

Sticky summary: status, ID, product, template, stage, attempt and elapsed time.

**Request**

- original and normalized payload
- asset table and validation
- schema/template warnings

**Run**

- persisted stage timeline
- error summary and suggested action
- attempt history
- collapsible searchable logs
- SSE updates with disconnected indicator

**Result**

- actual rendered MP4 only
- expected versus actual metadata
- verification result
- artifact list/checksums
- reviewer form

## 12. Error Taxonomy

```text
INVALID_REQUEST
IDEMPOTENCY_CONFLICT
ASSET_POLICY_REJECTED
ASSET_FETCH_FAILED
ASSET_VALIDATION_FAILED
TEMPLATE_NOT_FOUND
TEMPLATE_COMPILE_FAILED
TEMPLATE_RENDER_FAILED
ENCODING_FAILED
VERIFICATION_FAILED
RENDER_TIMEOUT
WORKER_INTERRUPTED
CANCELLED
INTERNAL_ERROR
```

Errors expose a safe public summary and retain redacted technical details.

## 13. Verification Plan

### Required Fixtures

- `F01-happy-th`
- `F02-th-stress`
- `F03-assets-mixed`
- `F04-boundary`
- `F05-invalid-contract`
- `F06-bad-assets`
- `F07-ssrf`
- `F08-determinism`
- `F09-cancel`
- `F10-resource`

The final evaluation expands these into 20 cases.

### Required Checks

- contract and idempotency
- worker `SIGKILL` and lease recovery
- cancellation before and during render
- corrupt/oversized/timeout assets
- Thai glyph, combining marks, safe area and readability
- three renders of the deterministic fixture
- output `ffprobe`
- SSRF and path traversal
- 10-job soak at concurrency 1
- UI state equals persisted DB/artifact evidence

### Initial Budgets

- 30-second 1080p video: median <= 3 minutes, P95 <= 5 minutes
- peak worker RAM <= 4 GB
- no OOM or stuck job in 10-job soak
- completed outputs pass verification 100%
- duplicate final artifacts = 0

## 14. Milestones

### M0: Contract and Fixtures

Deliver schema, sample payload, template data model, fixtures and review rubric.

Exit: contract tests pass and upstream team confirms field mapping.

### M1: Containerized Render Spike

Render `F01` to MP4 inside the pinned worker image with Thai fonts.

Exit: playable video, correct product data and readable Thai. Stop API/UI work if this fails.

### M2: Vertical Slice

`POST job -> PostgreSQL -> worker -> MP4 -> GET job`.

Exit: at least 9 of 10 consecutive valid renders complete.

### M3: Inspection UI

Jobs, Create Test Job and Request/Run/Result.

Exit: reviewer diagnoses a seeded failure without shell or SQL.

### M4: Reliability and Security

Idempotency, lease recovery, cancellation, asset policy and SSRF suite.

Exit: no lost/stuck jobs, duplicate output or private-network access.

### M5: Evaluation

Run 20 fixtures, collect technical metrics and two-reviewer scores.

Exit: enough persisted evidence for Go/Revise/No-Go.

## 15. Open Questions

1. Actual `external integration client` payload and identifiers
2. Target channels and exact duration
3. Voiceover/TTS ownership and caption timing format
4. Asset hosting and signed URL behavior
5. Price/discount/CTA compliance rules
6. Asset size and media duration limits
7. Benchmark machine specification
8. PoC retention duration
9. Retry using frozen assets or fresh downloads
10. Reviewer identities and final decision owner
11. Baseline renderer for comparison

## 16. Go / Revise / No-Go

**Go**

- technical gates pass
- 18/20 valid jobs succeed without retry; 19/20 with retry
- Thai readability and visual quality average >= 4/5
- product/price/CTA accuracy = 100%
- at least 80% receive Pass from both reviewers
- performance remains within budget

**Revise**

- technical/security gates pass
- quality or performance misses target by no more than 20%
- a bounded remediation plan exists

**No-Go**

- executable input or private-network access is possible
- jobs are lost/stuck or outputs duplicate
- completed status can reference a corrupt artifact
- Thai output is not publishable
- product facts are rendered incorrectly
- performance misses target by more than 20%

## 17. Required ADRs

- `ADR-001` PostgreSQL queue; Redis deferred
- `ADR-002` Typed payload and immutable templates
- `ADR-003` Lease-based at-least-once execution
- `ADR-004` Atomic artifact publication
- `ADR-005` Authorized artifact API
- `ADR-006` Pinned worker image
- `ADR-007` DB-backed SSE polling
- `ADR-008` Single-node concurrency-one boundary
- `ADR-009` Replaceable local artifact store
- `ADR-010` Executable caller content prohibited

