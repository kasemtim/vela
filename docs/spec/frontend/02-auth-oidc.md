# Auth & OIDC (console)

> **Status:** **DRAFT — NOT CONFIRMED**  
> **As of:** 2026-07-09  
> **OD-3:** API-key S0.9 dev; full OIDC login screen S6

## Phases

| Phase | UX | Mechanism |
|---|---|---|
| S0.9 | Dev login form (API key) | Paste key → stored in sessionStorage |
| S6 | OIDC redirect | Authorization code + PKCE |

## S0.9 — API key login (draft)

```text
┌─────────────────────────────────────┐
│  Vela Console                    │
│                                     │
│  API key                            │
│  ┌─────────────────────────────┐   │
│  │ ••••••••••••••••••••••••••  │   │
│  └─────────────────────────────┘   │
│                                     │
│  [ Sign in ]                        │
│                                     │
│  Local dev only — use key from      │
│  .env.example                       │
└─────────────────────────────────────┘
```

- On success: `Authorization: Bearer …` on all API calls  
- Invalid key → inline error `VELA_UNAUTHORIZED` copy  
- No “remember me” in PoC (sessionStorage only)  

## S6 — OIDC (draft)

```text
User → /login → Redirect IdP → Callback /auth/callback
                                      ↓
                              Exchange code → JWT
                                      ↓
                              AppShell (roles from token)
```

- Logout clears session + optional IdP end-session  
- Token refresh before expiry (silent refresh if supported)  

## Role-aware UI

| Element | viewer | operator | admin |
|---|---|---|---|
| New submission CTA | hidden | shown | shown |
| Approve button | hidden | shown | shown |
| Settings / webhooks | hidden | hidden | shown |

## Wireframes

See [console-ui-mockup.md](../../cookbooks/console-ui-mockup.md) — Canvas SSOT (supersedes ASCII in `wireframes/`).
