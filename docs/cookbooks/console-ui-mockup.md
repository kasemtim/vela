# Cookbook: Console UI mockup (SSOT)

> **Status:** living  
> **As of:** 2026-07-10  
> **SSOT artifact:** Cursor Canvas **`vela-saas-console-mockup.canvas.tsx`**  
> **Repo mirror:** [../design/canvas/vela-saas-console-mockup.canvas.tsx](../design/canvas/vela-saas-console-mockup.canvas.tsx)

## What this is

The **single source of truth** for Vela console **visual design**, **screen inventory**,
**SaaS pitch layout**, and **bilingual copy (TH/EN)**. Behaviour rules remain in
[vela-console-ux.md](../spec/vela-console-ux.md); implementation specs in
[spec/frontend/](../spec/frontend/README.md).

ASCII wireframes under `spec/frontend/wireframes/` are **historical** — do not
update them when the mockup changes; change the Canvas instead.

## Product goal (do not lose sight)

Vela is **not** a video editor. It is an **operations console** for a controlled
pipeline that produces **reviewed 9:16 portrait video** — with a **human Approve gate**
before final render ships.

| Layer | Goal |
|---|---|
| **Output** | 9:16 portrait MP4 (deliverable) |
| **Gate** | Preview + findings → operator **Approve** → render |
| **Parity** | Same jobs via Console, API, CLI ([api-cli-console-parity.md](../spec/api-cli-console-parity.md)) |
| **MVP** | Gate B console + S0.9 security parity ([local-docker-implementation-plan.md](../spec/local-docker-implementation-plan.md)) |
| **Mobile PoC** | 9 mobile-critical screens; approve + 9:16 player prominent on phone |

The Canvas toolbar shows this goal line (EN/TH) so pitch reviews stay anchored.

## Open the mockup

1. Open the Vela workspace in Cursor  
2. Open Canvas: **`vela-saas-console-mockup`** (file in IDE canvases folder)  
3. Or open the repo mirror under `docs/design/canvas/` and sync to canvases if needed

## Controls (in Canvas toolbar)

| Control | Values | Purpose |
|---|---|---|
| **Theme** | Dark / Light | Preview **entire console frame** with Vela tokens from [05-design-tokens.md](../spec/frontend/05-design-tokens.md) |
| **Language** | EN / TH | Operator-facing copy for pitch and local teams |
| **Viewport** | Desktop / Mobile | Desktop shell (sidebar) vs **390px phone frame** + bottom nav |
| **Reset tour** | — | Jump to login and restart demo path |

Persisted in Canvas sidecar (`.canvas.data.json`) — your last theme/lang/viewport/screen is restored.

## Theme architecture (important)

```text
┌─ Toolbar (IDE chrome — Cursor host theme) ─────────────────┐
│  Dark / Light / EN / TH / Desktop / Mobile + goal line      │
├─ Preview frame (Vela SSOT — isolated themed UI) ───────────┤
│  Login + Shell + all 14 screens                           │
│  Mobile: 390px frame, bottom nav, table→cards, sticky CTA   │
│  Uses VELA_THEMES.dark | VELA_THEMES.light hex tokens       │
└────────────────────────────────────────────────────────────┘
```

**Previous bug (fixed 2026-07-10):** shell used Vela colors but inner `Card`/`Text`/`Button`
followed IDE host theme → light toggle looked broken (mixed dark cards on light sidebar).

**Fix:** preview frame renders with **themed primitives** (`VCard`, `VBtn`, `VTable`, …) bound to
`VELA_THEMES` — same values as `05-design-tokens.md`, not `canvasTokens`.

**Toolbar** stays on IDE chrome intentionally — it is meta UI, not part of the product mockup.

## Screen inventory (14 screens · readiness §12 + SaaS shell)

| # | Route | Screen ID | §12 |
|---|---|---|---|
| 0 | `/login` | `login` | SaaS pitch (S6 OIDC / S0.9 API key) |
| 1 | `/operations` | `operations` | Dashboard / queues |
| 2 | `/projects` | `projects` | Project list |
| 3 | `/projects/new` | `new` | Submission intake |
| 4 | `/projects/{id}/input` | `input` | Intake validation |
| 5 | `/projects/{id}/plan` | `plan` | Scene plan + progress |
| 6 | `/projects/{id}/preview` | `preview` | Preview + **Approve gate** |
| 7 | `/projects/{id}/revisions` | `revisions` | Revision compare |
| 8 | `/projects/{id}/renders` | `renders` | Render attempt |
| 9 | `/projects/{id}/output` | `output` | Output QA |
| 10 | `/projects/{id}/events` | `audit` | Sanitized audit |
| 11 | `/system/workers` | `workers` | Worker health |
| 12 | `/system/integrations` | `integrations` | Integrations |
| 13 | `/settings` | `settings` | Workspace settings |

## Mobile viewport (390px · 9 critical screens)

Toggle **Mobile** in the toolbar. The preview frame becomes a phone shell:

- **Width:** 390px centered frame (see [05-design-tokens.md](../spec/frontend/05-design-tokens.md))
- **Nav:** bottom tab bar (Operations · Projects · New · Preview · Output)
- **Layout:** single column; tables collapse to **queue cards**
- **9:16 player:** taller on Preview and Output screens
- **Approve gate:** sticky primary CTA at bottom on Preview (mobile only)

| # | Screen ID | Why mobile-critical |
|---|---|---|
| 1 | `login` | Field operator entry |
| 2 | `operations` | Queue triage on the go |
| 3 | `projects` | Pick a job |
| 4 | `new` | Start submission |
| 5 | `plan` | Scene outline review |
| 6 | `preview` | **Approve gate** + 9:16 player |
| 7 | `renders` | Render progress |
| 8 | `output` | Deliverable + QA |
| 9 | `audit` | Sanitized event trail |

Desktop-only in PoC mobile scope: `input`, `revisions`, `workers`, `integrations`, `settings`
(still reachable via stepper / sidebar on desktop; mobile uses bottom nav + stepper scroll).

## Demo path (5 min · EN or TH)

```text
Login → Operations → New submission → Intake → Plan → Preview & Approve → Render → Output
Optional: Workers → Integrations → Settings
```

**Mobile demo shortcut:** toggle Mobile → Operations → Preview (sticky Approve + 9:16) → Output.

**EN narrative:** controlled pipeline, human approve before ship, API/CLI parity.  
**TH narrative:** ไม่ใช่ video editor — เป็น ops console ที่มี hard gate ก่อน render จริง

## Themes

| Theme | CSS target | When |
|---|---|---|
| **Dark** | `vela-app/apps/console/src/styles/tokens.css` | Default operator / dev |
| **Light** | `tokens-light.css` (from [05-design-tokens.md](../spec/frontend/05-design-tokens.md)) | Pitch rooms, bright environments |

Implement console with `data-theme="dark"|"light"` on `<html>` — mockup preview toggles match these tokens.

## i18n

| Scope | SSOT | Implementation (S6+) |
|---|---|---|
| Canvas copy | `COPY.en` / `COPY.th` in canvas file | Extract to `vela-app/apps/console/src/i18n/` |
| API errors | [error-catalog.md](../spec/backend/error-catalog.md) | Separate from UI chrome |
| Docs | This cookbook + UX spec (EN primary) | TH sections where marked |

Default language in mockup: **EN**. Switch **TH** in toolbar for stakeholder reviews.

## Change process

1. Edit **Canvas** (both IDE copy and repo mirror)  
2. Update [05-design-tokens.md](../spec/frontend/05-design-tokens.md) if colors change  
3. Update [screen-api-map.md](../spec/frontend/screen-api-map.md) if routes change  
4. Do **not** expand routes beyond §12 without a decision record  
5. Run PR checklist in [console-contribution.md](console-contribution.md)

## Related

| Doc | Role |
|---|---|
| [console-screen-patterns.md](console-screen-patterns.md) | Pattern names (layout rules) |
| [console-contribution.md](console-contribution.md) | How to implement in `vela-app/` |
| [vela-console-ux.md](../spec/vela-console-ux.md) | Behaviour / states |
| [saas-ux-research-2026-07-10.md](../spec/frontend/saas-ux-research-2026-07-10.md) | Research notes |
