# Component catalog

> **Status:** **DRAFT — NOT CONFIRMED**  
> **As of:** 2026-07-09

## Layout

| Component | Purpose |
|---|---|
| `AppShell` | Nav, header, outlet |
| `PageHeader` | Title, breadcrumbs, primary action |
| `SidebarNav` | §12 nav links (role-filtered) |

## Feedback

| Component | Purpose |
|---|---|
| `Alert` | error / warning / info |
| `Banner` | async operation progress |
| `Skeleton` | loading placeholders |
| `EmptyState` | no data + CTA |
| `ForbiddenPanel` | 403 |

## Data display

| Component | Purpose |
|---|---|
| `StatusBadge` | project / render / output status |
| `EventTimeline` | project events |
| `MetadataList` | key-value rows |
| `JsonViewer` | creative IR / bundle (read-only, collapsible) |

## Forms & actions

| Component | Purpose |
|---|---|
| `Button` | primary / secondary / danger |
| `TextField` | text, textarea |
| `ConfirmDialog` | approve gate confirmation |
| `IdempotencySafeButton` | disables while in-flight |

## Media

| Component | Purpose |
|---|---|
| `VideoPreview` | preview / output MP4 |
| `Thumbnail` | poster frame |

## Auth

| Component | Purpose |
|---|---|
| `LoginForm` | API key (S0.9) |
| `UserMenu` | role badge, logout |

## Implementation note

Build minimal primitives in `components/ui/` — no shadcn until design confirmed.
