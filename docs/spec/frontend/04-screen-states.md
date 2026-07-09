# Screen states

> **Status:** **DRAFT — NOT CONFIRMED**  
> **As of:** 2026-07-09  
> **Behaviour:** [../vela-console-ux.md](../vela-console-ux.md)

## Standard states (every data screen)

| State | UI pattern |
|---|---|
| **loading** | Skeleton or spinner; disable primary actions |
| **empty** | Illustration + CTA (e.g. “Create first submission”) |
| **ready** | Content per screen contract |
| **error** | Alert + retry; show `request_id` in dev |
| **forbidden** | 403 panel; no retry (wrong role) |

## Error copy mapping (draft)

| Code | Operator message |
|---|---|
| `VELA_UNAUTHORIZED` | Sign in again — session may have expired |
| `VELA_FORBIDDEN` | You don’t have permission for this action |
| `VELA_NOT_FOUND` | This project or resource no longer exists |
| `VELA_VALIDATION_FAILED` | Check the form — some fields are invalid |
| `VELA_INVALID_STATE` | This step isn’t available yet — check project status |
| `VELA_APPROVAL_REQUIRED` | Approve the source revision before rendering |
| `VELA_REVISION_SUPERSEDED` | A newer revision exists — refresh and review |
| `VELA_INTERNAL` | Something went wrong — try again or contact support |

## Project status → UI affordances

| Status | Primary CTA | Blocked actions |
|---|---|---|
| `draft` | Continue editing | Approve, Render |
| `generating` | View progress | Approve, Render |
| `awaiting_approval` | **Review & Approve** | Render |
| `approved` | Start render | Approve (done) |
| `rendering` | View render status | New render |
| `complete` | View output | — |
| `failed` | Repair / retry | Render until fixed |

## Async operations

Long mutations show **progress banner** with link to operation detail; poll until `succeeded` | `failed`.

## Accessibility

- Focus trap in modals (approve confirm)  
- Approve confirm requires typed confirmation or double-click (TBD — **propose** checkbox + button)
