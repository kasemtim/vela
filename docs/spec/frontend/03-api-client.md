# API client

> **Status:** **DRAFT — NOT CONFIRMED**  
> **As of:** 2026-07-09

## Module: `src/api/client.ts`

```typescript
// Draft interface — types from OpenAPI (S1)
type VelaClientOptions = {
  baseUrl: string;
  getToken: () => string | null;
  idempotencyKey?: () => string;
};

type VelaError = {
  code: string;
  message: string;
  details?: unknown[];
  request_id?: string;
};
```

## Rules

1. **Base URL** — `import.meta.env.VITE_API_URL` or same-origin `/v1`  
2. **Auth header** — `Authorization: Bearer ${token}` on every call except health  
3. **Idempotency** — `Idempotency-Key: uuid()` on POST/PATCH/DELETE  
4. **Errors** — parse envelope; throw `VelaApiError` with `code`  
5. **202** — return `{ operationId, pollUrl }`; caller polls `getOperation`  

## Methods (map to operationId)

| Client method | API |
|---|---|
| `listProjects()` | GET `/v1/projects` |
| `createSubmission(body)` | POST `/v1/submissions` |
| `getProject(id)` | GET `/v1/projects/{id}` |
| `getProjectEvents(id)` | GET `/v1/projects/{id}/events` |
| `startGenerate(id)` | POST `…/generate` |
| `approveRevision(id)` | POST `/v1/source-revisions/{id}/approve` |
| `startRender(id)` | POST `…/render` |
| `getRender(id)` | GET `/v1/render-requests/{id}` |
| `getOutput(id)` | GET `/v1/outputs/{id}` |
| `getOperation(id)` | GET `/v1/operations/{id}` |

## Polling helper

```text
pollOperation(id, { interval: 2s, timeout: 10m })
  → resolved Operation | timeout error
```

## CLI parity

Same paths and headers as `vela` CLI — no console-only shortcuts.
