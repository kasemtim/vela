# Frontend implementation spec (draft)

> **Status:** **DRAFT — NOT CONFIRMED**  
> **As of:** 2026-07-10  
> **Behaviour (L0):** [../vela-console-ux.md](../vela-console-ux.md)  
> **Visual SSOT:** [../../cookbooks/console-ui-mockup.md](../../cookbooks/console-ui-mockup.md)  
> **Review:** [../DESIGN-REVIEW.md](../DESIGN-REVIEW.md)

## Gate B — console DoD (from drafts)

When promoted + implemented:

- [ ] All §12 routes render with correct screen states  
- [ ] API client uses same auth as CLI (ADR-0005)  
- [ ] Approve gate visible and enforced in UI  
- [ ] Error codes mapped to operator-friendly copy  
- [ ] Parity: every console action has API + CLI path  

## Documents

| # | Doc | Content |
|---|---|---|
| 01 | [app-architecture.md](01-app-architecture.md) | React + Vite, routing |
| 02 | [auth-oidc.md](02-auth-oidc.md) | Login, session, wireframes |
| 03 | [api-client.md](03-api-client.md) | Fetch wrapper, types |
| 04 | [screen-states.md](04-screen-states.md) | Loading / empty / error / 403 |
| 05 | [design-tokens.md](05-design-tokens.md) | Dark + light themes, i18n |
| 06 | [component-catalog.md](06-component-catalog.md) | Required components |
| — | [screen-api-map.md](screen-api-map.md) | Route → API |
| — | [saas-ux-research-2026-07-10.md](saas-ux-research-2026-07-10.md) | Research notes |
| — | [../../cookbooks/console-ui-mockup.md](../../cookbooks/console-ui-mockup.md) | **Canvas SSOT cookbook** |
| — | [wireframes/](wireframes/) | Superseded (archival ASCII) |

## Stack (proposed)

| Choice | Rationale |
|---|---|
| React 18 + Vite | Matches `vela-app/apps/console` shell |
| React Router | §12 routes |
| CSS variables | Tokens in 05; no heavy UI lib for PoC |
| Generated types | From OpenAPI (S1) |

## Out of scope (PoC)

- Full design system / Figma handoff  
- i18n (English only until confirmed)  
- Offline / PWA  
