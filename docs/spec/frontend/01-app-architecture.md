# App architecture

> **Status:** **DRAFT — NOT CONFIRMED**  
> **As of:** 2026-07-09

## Directory layout

```text
vela-app/apps/console/
  src/
    main.tsx
    App.tsx
    routes/           # one file per §12 route
    layouts/
      AppShell.tsx
      AuthLayout.tsx
    features/         # domain UI (project, approve, render)
    components/       # shared UI (see 06-component-catalog)
    api/              # client (see 03-api-client)
    auth/             # session, guards
    styles/
      tokens.css          # dark — from 05-design-tokens
      tokens-light.css    # light — pitch theme
```

## Routing (§12)

| Path | Route module | Layout |
|---|---|---|
| `/` | `routes/Dashboard.tsx` | AppShell |
| `/projects/new` | `routes/NewSubmission.tsx` | AppShell |
| `/projects/:projectId` | `routes/ProjectDetail.tsx` | AppShell |
| `/projects/:projectId/preview` | `routes/Preview.tsx` | AppShell |
| `/projects/:projectId/approve` | `routes/Approve.tsx` | AppShell |
| `/projects/:projectId/render` | `routes/Render.tsx` | AppShell |
| `/projects/:projectId/output` | `routes/Output.tsx` | AppShell |
| `/settings` | `routes/Settings.tsx` | AppShell |
| `/login` | `routes/Login.tsx` | AuthLayout |

## Data flow

```text
Route → useQuery/useMutation (api client) → HTTP API `/v1/*` (Go)
         ↓
    Screen state machine (04-screen-states)
```

## Auth guard

- `AppShell` wraps protected routes  
- Unauthenticated → redirect `/login?return=…`  
- `viewer` on approve route → `403` screen (not redirect)  

## Build & serve

- Dev: Vite proxy `/v1` → API (`localhost:3000`)  
- Prod: static assets from API or CDN; same-origin `/v1`  

## Open questions

- React Query vs minimal `useEffect` fetch — **propose React Query** for polling operations  
- Preview player: native `<video>` for PoC?
