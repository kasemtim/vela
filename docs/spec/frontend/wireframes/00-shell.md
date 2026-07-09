# Wireframe: App shell

> **Status:** **DRAFT — NOT CONFIRMED**  
> **As of:** 2026-07-09

```text
┌──────────────────────────────────────────────────────────────────┐
│  Vela          [Dashboard] [New]              operator ▾  ⚙     │
├────────────┬─────────────────────────────────────────────────────┤
│            │                                                     │
│  Projects  │              <main content / outlet>                │
│  ────────  │                                                     │
│  • Acme    │                                                     │
│  • Beta    │                                                     │
│            │                                                     │
│  Settings  │                                                     │
│            │                                                     │
└────────────┴─────────────────────────────────────────────────────┘
```

## Regions

| Region | Content |
|---|---|
| Header | Logo, global nav, user menu (role badge) |
| Sidebar | Recent projects (optional S6); links |
| Main | Route outlet |

## User menu

```text
┌─────────────────┐
│ operator        │
│ ─────────────── │
│ Settings        │
│ Sign out        │
└─────────────────┘
```

## Mobile (deferred)

Collapse sidebar to hamburger — not PoC priority.
