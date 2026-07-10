# Component catalog

> **Status:** **DRAFT — NOT CONFIRMED**  
> **As of:** 2026-07-10

## Layout

| Component | Purpose |
|---|---|
| `AppShell` | Nav, header, outlet |
| `PageHeader` | Title, breadcrumbs, primary action |
| `SidebarNav` | §12 nav links (role-filtered) |
| `MobileBottomNav` | 5-tab bottom bar on mobile (operations, projects, new, preview, output) |
| `StickyCTA` | Sticky bottom bar for primary action (Approve on preview) |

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
| `QueueCard` | Mobile list row (title, subtitle, badge, action) — replaces tables below 768px |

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

Portrait **9:16** aspect ratio is the default deliverable preview on Preview and Output routes.
On mobile, player height is increased; Approve uses `StickyCTA`.

## Auth

| Component | Purpose |
|---|---|
| `LoginForm` | API key (S0.9) |
| `UserMenu` | role badge, logout |

## Implementation note

Build minimal primitives in `components/ui/` — no shadcn until design confirmed.
