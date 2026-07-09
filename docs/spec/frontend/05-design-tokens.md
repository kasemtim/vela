# Design tokens (PoC)

> **Status:** **DRAFT — NOT CONFIRMED**  
> **As of:** 2026-07-09  
> **OD-4:** Minimal table for review — not final brand

## Intent

Dark, operator-focused console — high contrast, calm accents. Implement as CSS variables in `tokens.css`.

## Color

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

## Typography

| Token | Value |
|---|---|
| `--font-sans` | `system-ui, -apple-system, "Segoe UI", sans-serif` |
| `--font-mono` | `ui-monospace, "SF Mono", monospace` |
| `--text-xs` | `0.75rem` |
| `--text-sm` | `0.875rem` |
| `--text-base` | `1rem` |
| `--text-lg` | `1.125rem` |
| `--text-xl` | `1.25rem` |

## Spacing & radius

| Token | Value |
|---|---|
| `--space-1` … `--space-8` | `4px` … `32px` (4px scale) |
| `--radius-sm` | `4px` |
| `--radius-md` | `8px` |
| `--radius-lg` | `12px` |

## Elevation

| Token | Value |
|---|---|
| `--shadow-sm` | `0 1px 2px rgba(0,0,0,0.4)` |
| `--shadow-md` | `0 4px 12px rgba(0,0,0,0.35)` |

## Review questions

1. Prefer darker (`#0a0e14`) or slightly lighter surface?  
2. Approve gate: use **warning** accent border on approve screen?  
3. Logo/wordmark — placeholder “Vela” text OK for PoC?
