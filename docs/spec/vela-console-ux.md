# Vela Console — UX Specification (PoC)

> **Status:** living  
> **As of:** 2026-07-09  
> **Authority:** Screen *inventory* comes from
> [vela-implementation-readiness.md](vela-implementation-readiness.md) §12.
> Approval *states* cite
> [cloud-run-plan.md](cloud-run-plan.md) §8.
> Product root: `vela-app/apps/console` per
> [local-docker-implementation-plan.md](local-docker-implementation-plan.md).  
> **Non-goal:** This is not a marketing site or design-system brand book.

## 1. Purpose

Define operator-facing behaviour for the PoC **operations console** so UI work
does not invent screens beyond readiness §12, and so API/CLI parity stays
job-based (same outcomes, different surface).

## 2. Actor

- **PoC UX:** one human operator completing the pipeline (readiness constraints).
- **Authorization model:** [ADR-0005](../adr/0005-security-parity-across-environments.md)
  defines RBAC roles `admin`, `operator`, and `viewer` for API/CLI enforcement.
  In Gate B single-tenant deploy, the human operator typically holds **`operator`**
  (full pipeline including Approve); `viewer` supports read-only monitoring;
  `admin` covers config/integrations. Console UX does not need separate screens
  per role in PoC — hide actions the principal cannot perform.
- No multi-tenant admin, billing, or public marketing UI.

## 3. Inventory (from readiness §12 — do not expand without a decision)

### Routes

| Route | Primary job |
|---|---|
| `/projects` | List projects / enter a project |
| `/projects/new` | Start submission |
| `/projects/{id}/input` | Submission / intake |
| `/projects/{id}/plan` | Scene-plan review |
| `/projects/{id}/preview` | Portrait preview + findings + **Approve** |
| `/projects/{id}/revisions` | Revision compare |
| `/projects/{id}/renders` | Render attempt / progress |
| `/projects/{id}/output` | Output QA + deliverable link |
| `/operations` | Dashboard / operation queues |
| `/system/workers` | Worker visibility (PoC-thin) |
| `/system/integrations` | Integration status (PoC-thin) |

### PoC screens (readiness §12)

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

Upstream editor embed is **optional** and **out of first vertical slice**
(readiness §12).

## 4. Global UX rules

1. **Console tool, not landing page** — dense, operational, one primary CTA per
   view.
2. **API is the source of truth** — console never writes DB/storage directly
   (readiness component table).
3. **Human approval is a hard gate** before final render (ADR-0001 / readiness /
   local plan DoD).
4. Every data view must define **loading / empty / error / success** states.
5. Errors show an actionable message + correlation/operation id when the API
   provides one.
6. Do not add navigation destinations outside the route table above.

## 5. Critical path (operator story)

```text
/operations or /projects
  → /projects/new → /projects/{id}/input
  → plan (/plan) + progress
  → /preview  【Approve — hard gate】
  → /renders
  → /output (+ audit as needed)
```

CLI/API must be able to complete the **same job** to the same terminal states
(local-docker plan §7).

## 6. Screen contracts (behaviour only)

For each screen: **Purpose → Primary CTA → States → Out of scope**.

### 6.1 Dashboard and operation queues (`/operations`, `/projects`)

- **Purpose:** See in-flight work; open a project.
- **Primary CTA:** Open project / create project.
- **States:** empty queue; list with status chips; API error.
- **Out of scope:** analytics charts, SLA dashboards.

### 6.2 Submission/intake (`/projects/new`, `.../input`)

- **Purpose:** Create/submit structured input per submission contract.
- **Primary CTA:** Submit / save draft (if API supports).
- **States:** validating client-side; submitting; rejected with field errors.
- **Out of scope:** free-form JS authoring (ADR-0001).

### 6.3 Generation brief + scene-plan review + progress

- **Purpose:** Understand what will be generated; watch progress.
- **Primary CTA:** Confirm plan / continue to preview when ready.
- **States:** generating; failed generation with retry if API allows.
- **Out of scope:** full timeline NLE.

### 6.4 Portrait preview and findings (`.../preview`) — approval gate

Cite cloud-run-plan §8 screen states:

| State | Approve control |
|---|---|
| `PREVIEW_PENDING` | Disabled + reason |
| `READY_BINDING` | Enabled — operator understands this is what ships |
| `STALE` | Disabled — content changed |
| `ARM64_DRAFT` (if shown) | Disabled — non-binding local draft |

Hard-blocked approvals (cloud-run-plan §8): non-binding draft preview, stale
preview, parity below threshold, engine-version skew — when those signals exist.

Thai reviewer aids (when implemented): glyph-clip hints, font-fallback
indicator, overflow checks, zoom-to-text (cloud-run-plan §8).

### 6.5 Revision compare (`.../revisions`)

- **Purpose:** Compare append-only revisions (no overwrite narrative).
- **Primary CTA:** Select revision to preview/continue.
- **Out of scope:** merge editors.

### 6.6 Render attempt (`.../renders`)

- **Purpose:** Monitor render; surface failure/cancel.
- **Primary CTA:** Refresh status / cancel if API supports.
- **States:** queued; running; failed; succeeded.

### 6.7 Output QA (`.../output`)

- **Purpose:** Confirm QA result; obtain deliverable path/link.
- **Primary CTA:** Open/download artifact; mark complete if API supports.
- **States:** QA pending; passed; failed with reasons.

### 6.8 Sanitized audit log

- **Purpose:** Provenance-friendly event list (no secrets).
- **Primary CTA:** Filter by operation id.
- **Out of scope:** raw DB dumps.

### 6.9 System workers / integrations (PoC-thin)

- **Purpose:** Show health/connectivity enough to debug local Compose.
- **Out of scope:** full observability product.

## 7. Parity with API/CLI

| Job | UI | API/CLI |
|---|---|---|
| Submit | Intake forms | Same submission endpoints |
| Approve | Preview Approve button | Same approve operation |
| Status | Status chips / pages | Same operation resources |
| Deliverable | Output link | Same artifact locator |

Parity ≠ cloning every CLI flag into the UI.

## 8. Visual direction (PoC-level only)

- **SSOT:** [console-ui-mockup.md](../cookbooks/console-ui-mockup.md) — Canvas mockup (14 screens, EN/TH, dark/light).
- Functional console density; no marketing hero.
- Clear primary button; destructive actions confirmed.
- Status via text + color, not color alone.
- Tokens: [05-design-tokens.md](frontend/05-design-tokens.md) (dark + light).
- Full brand kit: **deferred** (not blocking S0 shell).

## 8.1 Mobile (PoC scope)

Visual SSOT: [console-ui-mockup.md](../cookbooks/console-ui-mockup.md) — toggle **Mobile** in Canvas.

- **Breakpoint:** `768px` (`--bp-mobile`); phone frame `390px` in mockup
- **9 mobile-critical screens:** login, operations, projects, new, plan, preview, renders, output, audit
- **Patterns:** bottom nav, single column, table→queue cards, sticky Approve on preview
- **9:16** portrait player is the product output — prominent on Preview and Output routes
- Not a separate app — same routes and gate behaviour as desktop

## 9. Acceptance (console MVP)

- [ ] All readiness §12 routes reachable (PoC-thin pages allowed for system/*)
- [ ] Happy path completable in UI without leaving console
- [ ] Approve hard-gated per §6.4
- [ ] Same job completable via API/CLI to equivalent terminal state
- [ ] No screen outside §12 without a new decision record

## 10. Related cookbooks

- [console-ui-mockup.md](../cookbooks/console-ui-mockup.md) — **visual SSOT**
- [console-screen-patterns.md](../cookbooks/console-screen-patterns.md)
- [local-dev.md](../cookbooks/local-dev.md)
