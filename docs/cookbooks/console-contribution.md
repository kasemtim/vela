# Cookbook: Console contribution

> **Status:** living (S0)  
> **As of:** 2026-07-10  
> **Visual SSOT:** [console-ui-mockup.md](console-ui-mockup.md)  
> **UX contract:** [vela-console-ux.md](../spec/vela-console-ux.md)  
> **Patterns:** [console-screen-patterns.md](console-screen-patterns.md)  
> **Themes / i18n:** [05-design-tokens.md](../spec/frontend/05-design-tokens.md)  
> **Framework:** React + Vite (ADR-0004); S0 ships static `index.html` shell.

## Layout

```text
vela-app/apps/console/
  index.html      # S0 shell (served by nginx in Dockerfile.console)
  package.json
```

## Rules

1. Console talks to the API over HTTP only — no direct DB/storage.
2. Do not add routes outside readiness §12 without a decision record.
3. Every screen needs loading / empty / error / success (UX spec).
4. Approve is a hard gate (UX §6.4 / cloud-run-plan §8).

## Run

```bash
make up
curl -sf localhost:5173/
# or: docker compose -f deploy/local/compose.yaml up --build -d console
```

## PR checklist

- [ ] Matches Canvas mockup for touched screens ([console-ui-mockup.md](console-ui-mockup.md))
- [ ] States covered for touched screens
- [ ] Theme tokens from `tokens.css` / `tokens-light.css` (no hardcoded colors)
- [ ] i18n keys for EN (TH when screen has Thai copy in Canvas)
- [ ] Approve gate unchanged unless intentional
- [ ] No screens outside §12
- [ ] Verified via Compose (`make up`), not host-only
