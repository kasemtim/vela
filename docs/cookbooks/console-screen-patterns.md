# Cookbook: Console screen patterns (PoC)

> **Status:** living  
> **As of:** 2026-07-10  
> **Visual SSOT:** [console-ui-mockup.md](console-ui-mockup.md) (Canvas — EN/TH, dark/light)  
> **Behaviour:** [vela-console-ux.md](../spec/vela-console-ux.md)  
> **Inventory source:** readiness §12 only — do not add screen types here.

## How to use

When implementing a console route, open the **Canvas mockup** for that screen's layout
and copy, pick a **pattern** below, then apply UX spec states (loading / empty / error / success).

## Pattern catalog

| Pattern | Used by (readiness §12) | Layout rules |
|---|---|---|
| **Queue / list** | Dashboard, `/projects`, `/operations` | Title + primary “New” + table/list; status chip per row; click opens detail |
| **Intake form** | Submission/intake, generation brief | One column form; primary submit sticky/footer; inline field errors |
| **Plan review** | Scene-plan review | Read-only summary + confirm CTA; link to progress |
| **Progress** | Generation progress, render attempt | Timeline or step list; poll API; cancel only if API supports |
| **Preview + gate** | Portrait preview and findings | Media + findings list; Approve disabled until ready state (UX §6.4) |
| **Compare** | Revision compare | Two-pane or A/B list; select revision |
| **QA / output** | Output QA | Checklist + artifact link; fail reasons visible |
| **Audit** | Sanitized audit log | Filter by id; no secret fields |
| **System thin** | Workers, integrations | Key/value health; no charts |

## Shared chrome

- App shell: top bar with product name **Vela**, nav limited to §12 routes.
- Page header: title + one primary action maximum.
- Destructive actions: confirm dialog.
- Toasts: for async acceptances; persistent errors stay on-page.

## Anti-patterns

- Marketing heroes, empty-state illustrations that hide the CTA.
- Duplicate “CLI console” inside the UI.
- Screens not listed in readiness §12.
