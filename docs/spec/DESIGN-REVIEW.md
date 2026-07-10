# Vela — Frontend & Backend Spec Design Review

> **Status:** **DRAFT — NOT CONFIRMED**  
> **As of:** 2026-07-10  
> **Purpose:** Present spec package for **your review** before any doc is promoted
> to “living / accepted” or before S0.9/S1 implementation locks contracts.

## How to read this package

| Layer | Meaning | Confirm when |
|---|---|---|
| **L0 (unchanged)** | [vela-console-ux.md](vela-console-ux.md), readiness §7/§12 | Already living — do not duplicate behaviour here |
| **L1 (draft)** | API baseline, screen↔API map, authz matrix | You approve → becomes implementation SoT |
| **L2 (draft)** | `frontend/`, `backend/` implementation specs | You approve → devs scaffold from these |

**This review does not change Gate A/B status.** Nothing here is PROVEN until you
confirm and implementation matches.

## Draft inventory

### Cross-cutting

| Doc | Role | Review focus |
|---|---|---|
| [spec/README.md](README.md) | Layer diagram + ownership | Structure OK? |
| [spec/glossary.md](glossary.md) | Domain terms | Naming correct? |
| [spec/api-baseline.md](api-baseline.md) | MVP API surface (from readiness §7) | Endpoints complete? |

### Backend (draft)

| Doc | Role |
|---|---|
| [backend/README.md](backend/README.md) | Index + phases |
| [backend/architecture.md](backend/architecture.md) | Layers, packages, request lifecycle |
| [backend/api-surface.md](backend/api-surface.md) | Endpoint table + contract `$ref` |
| [backend/authz-matrix.md](backend/authz-matrix.md) | Role × resource × action |
| [backend/error-catalog.md](backend/error-catalog.md) | Error codes + HTTP mapping |
| [backend/auth-middleware.md](backend/auth-middleware.md) | Auth modes, middleware order |

### Frontend (draft)

| Doc | Role |
|---|---|
| [frontend/README.md](frontend/README.md) | Index + Gate B DoD |
| [frontend/01-app-architecture.md](frontend/01-app-architecture.md) | React+Vite structure, routing |
| [frontend/02-auth-oidc.md](frontend/02-auth-oidc.md) | Login/session UX + wireframes |
| [frontend/03-api-client.md](frontend/03-api-client.md) | Typed client, errors, auth header |
| [frontend/04-screen-states.md](frontend/04-screen-states.md) | Loading/empty/error/403 standard |
| [frontend/05-design-tokens.md](frontend/05-design-tokens.md) | Dark + light tokens, i18n note |
| [frontend/06-component-catalog.md](frontend/06-component-catalog.md) | Required components |
| [frontend/screen-api-map.md](frontend/screen-api-map.md) | Route → operationId map |
| [frontend/saas-ux-research-2026-07-10.md](frontend/saas-ux-research-2026-07-10.md) | SaaS research + demo script |
| [../cookbooks/console-ui-mockup.md](../cookbooks/console-ui-mockup.md) | **Visual SSOT cookbook** |
| [../design/canvas/vela-saas-console-mockup.canvas.tsx](../design/canvas/vela-saas-console-mockup.canvas.tsx) | Canvas mirror (14 screens, EN/TH, dark/light) |
| [frontend/wireframes/](frontend/wireframes/) | **Superseded** ASCII (archival) |

### OpenAPI (draft)

| Doc | Role |
|---|---|
| [openapi/README.md](openapi/README.md) | Generation plan (S1) |

## Open decisions (need your call)

| ID | Question | Options | Default in draft |
|---|---|---|---|
| OD-1 | API SSOT for codegen | (A) `docs/contracts/` JSON Schema (B) `packages/contracts` TS+Zod | **A** for S1; migrate to B later |
| OD-2 | List projects endpoint | Add `GET /v1/projects` or only via operations/events | **Propose** `GET /v1/projects` in api-baseline |
| OD-3 | Console auth UX S0.9 | API-key in dev vs OIDC redirect immediately | **API-key** S0.9; OIDC S6 login screen |
| OD-4 | Design tokens | Minimal PoC table vs wait for brand | **Minimal PoC table** in 05 |
| OD-5 | Visual / wireframe SSOT | ASCII vs Canvas vs Figma | **Canvas + cookbook** (EN/TH, dark/light) |
| OD-6 | Mobile viewport in mockup | Desktop-only vs 390px frame + bottom nav | **390px frame** + 9 critical screens in Canvas |

## Confirmation checklist (for you)

When ready to promote drafts:

- [ ] OD-1 … OD-6 decided (or deferred with note)
- [ ] `authz-matrix.md` matches your operator model
- [ ] `screen-api-map.md` routes match §12 (no extra pages)
- [ ] `05-design-tokens.md` acceptable for PoC look
- [ ] Canvas mockup + [console-ui-mockup.md](../cookbooks/console-ui-mockup.md) cover §12 + pitch shell (EN/TH, dark/light)
- [ ] Backend error catalog covers approval gate failures
- [ ] Promote status: DRAFT → living (per-file or whole package)

## Next step after your review

1. You comment on open decisions + wireframes/tokens  
2. Team syncs drafts → removes **NOT CONFIRMED** banner on accepted files  
3. **S0.9** implements auth/error catalog; **S1** codegen from api-baseline  
