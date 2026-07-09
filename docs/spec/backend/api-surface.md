# API surface (implementation)

> **Status:** **DRAFT — NOT CONFIRMED**  
> **As of:** 2026-07-09  
> **Baseline:** [../api-baseline.md](../api-baseline.md)

## Endpoint registry

Each route MUST declare: `operationId`, auth, roles, idempotency, request/response schema.

### Health & meta

| operationId | Method | Path | Auth | Roles |
|---|---|---|---|---|
| `healthLive` | GET | `/v1/health/live` | none | — |
| `healthReady` | GET | `/v1/health/ready` | none | — |
| `getVersion` | GET | `/v1/version` | optional | any |

### Projects & submissions

| operationId | Method | Path | Auth | Roles | Request body |
|---|---|---|---|---|---|
| `listProjects` | GET | `/v1/projects` | required | operator, viewer, admin | — |
| `createSubmission` | POST | `/v1/submissions` | required | operator, admin | `submission.schema.json` |
| `getProject` | GET | `/v1/projects/{projectId}` | required | operator, viewer, admin | — |
| `listProjectEvents` | GET | `/v1/projects/{projectId}/events` | required | operator, viewer, admin | — |
| `startGenerate` | POST | `/v1/projects/{projectId}/generate` | required | operator, admin | TBD |

### Source revisions & render

| operationId | Method | Path | Auth | Roles | Notes |
|---|---|---|---|---|---|
| `approveSourceRevision` | POST | `/v1/source-revisions/{revisionId}/approve` | required | **operator, admin** | Hard gate S4 |
| `repairSourceRevision` | POST | `/v1/source-revisions/{revisionId}/repair` | required | operator, admin | Optional MVP |
| `startRender` | POST | `/v1/source-revisions/{revisionId}/render` | required | operator, admin | After approve |
| `getRenderRequest` | GET | `/v1/render-requests/{renderId}` | required | operator, viewer, admin | — |
| `cancelRenderRequest` | POST | `/v1/render-requests/{renderId}/cancel` | required | operator, admin | — |

### Outputs & operations

| operationId | Method | Path | Auth | Roles |
|---|---|---|---|---|
| `getOutput` | GET | `/v1/outputs/{outputId}` | required | operator, viewer, admin |
| `approveOutput` | POST | `/v1/outputs/{outputId}/approve` | required | operator, admin |
| `getOperation` | GET | `/v1/operations/{operationId}` | required | operator, viewer, admin |

## Contract references

| Schema | Path |
|---|---|
| Submission | `docs/contracts/submission.schema.json` |
| Creative IR | `docs/contracts/creative-ir.schema.json` |
| Source bundle | `docs/contracts/source-bundle.schema.json` |
| Operation | `docs/contracts/operation.schema.json` |

## Response shapes (draft)

**Project detail** (embedded in GET project — confirm):

```json
{
  "project_id": "prj_…",
  "status": "awaiting_approval",
  "latest_source_revision_id": "rev_…",
  "creative_ir": { },
  "links": {
    "events": "/v1/projects/prj_…/events"
  }
}
```

## CLI parity

Every `operationId` above MUST have CLI equivalent per [api-cli-console-parity.md](../api-cli-console-parity.md).
