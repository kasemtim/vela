# Design tokens (PoC)

> **Status:** **DRAFT — NOT CONFIRMED**  
> **As of:** 2026-07-10  
> **Visual SSOT:** [console-ui-mockup.md](../../cookbooks/console-ui-mockup.md) (Canvas — dark/light preview)  
> **OD-4:** Dual theme for pitch + ops; brand kit still deferred

## Intent

Operator-focused console with **dark (default)** and **light (pitch)** themes.
Implement as CSS variables; toggle via `data-theme="dark"|"light"` on `<html>`.

Files (target):

```text
vela-app/apps/console/src/styles/tokens.css        # dark
vela-app/apps/console/src/styles/tokens-light.css  # light
```

Canvas mockup uses **`VELA_THEMES`** in the canvas file — hex values **match these tables**
(not Cursor `canvasTokens`). Implement console CSS from this doc; preview toggles use the same hex.

## Theme: dark (default)

| Token | Value | Use |
|---|---|---|
| `--color-bg` | `#0f1419` | Page background |
| `--color-surface` | `#1a2332` | Cards, panels |
| `--color-border` | `#2d3a4f` | Dividers |
| `--color-text` | `#e7ecf3` | Primary text |
| `--color-text-muted` | `#8b9cb3` | Secondary |
| `--color-primary` | `#3d8bfd` | Primary actions |
| `--color-primary-hover` | `#5c9fff` | Hover |
| `--color-success` | `#3dd68c` | Complete, approved |
| `--color-warning` | `#f5a623` | Awaiting approval |
| `--color-danger` | `#f56565` | Errors, destructive |
| `--color-focus` | `#3d8bfd` | Focus ring |

## Theme: light (pitch / bright rooms)

| Token | Value | Use |
|---|---|---|
| `--color-bg` | `#f4f6f9` | Page background |
| `--color-surface` | `#ffffff` | Cards, panels |
| `--color-border` | `#d8dee9` | Dividers |
| `--color-text` | `#1a2332` | Primary text |
| `--color-text-muted` | `#5c6b80` | Secondary |
| `--color-primary` | `#2563eb` | Primary actions |
| `--color-primary-hover` | `#1d4ed8` | Hover |
| `--color-success` | `#059669` | Complete, approved |
| `--color-warning` | `#d97706` | Awaiting approval |
| `--color-danger` | `#dc2626` | Errors, destructive |
| `--color-focus` | `#2563eb` | Focus ring |

## Typography (both themes)

| Token | Value |
|---|---|
| `--font-sans` | `system-ui, -apple-system, "Segoe UI", sans-serif` |
| `--font-mono` | `ui-monospace, "SF Mono", monospace` |
| `--text-xs` | `0.75rem` |
| `--text-sm` | `0.875rem` |
| `--text-base` | `1rem` |
| `--text-lg` | `1.125rem` |
| `--text-xl` | `1.25rem` |

## Spacing & radius (both themes)

| Token | Value |
|---|---|
| `--space-1` … `--space-8` | `4px` … `32px` (4px scale) |
| `--radius-sm` | `4px` |
| `--radius-md` | `8px` |
| `--radius-lg` | `12px` |

## Breakpoints & mobile frame (PoC)

| Token | Value | Use |
|---|---|---|
| `--bp-mobile` | `768px` | Below = mobile layout in real console |
| `--mobile-frame-width` | `390px` | Canvas phone preview width (iPhone-class) |
| `--mobile-bottom-nav-height` | `48px` | Bottom tab bar |

Canvas **Mobile** toggle uses the 390px frame directly (not a CSS media query).
Implement console with `@media (max-width: 768px)` + same patterns: bottom nav,
single column, `QueueCard`, sticky Approve on preview route.

## i18n

UI copy SSOT: `COPY.en` / `COPY.th` in Canvas file. Extract to `src/i18n/en.json` / `th.json` at S6.

## Review questions

1. Light theme sufficient for pitch rooms?  
2. Approve gate: accent border (mockup) vs warning border — confirm in Canvas  
3. Logo/wordmark — placeholder “Vela” OK for PoC?
