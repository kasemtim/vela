# Wireframe: Critical path

> **Status:** **DRAFT — NOT CONFIRMED**  
> **As of:** 2026-07-09  
> **Flow:** Submit → Generate → Preview → **Approve** → Render → Output

## 1. New submission (`/projects/new`)

```text
┌────────────────────────────────────────┐
│ New submission                         │
├────────────────────────────────────────┤
│  Title          [________________]     │
│  Brief          [________________]     │
│                 [________________]     │
│  … (fields per submission schema)      │
│                                        │
│              [ Cancel ]  [ Submit ]    │
└────────────────────────────────────────┘
```

Submit → `202` → redirect `/projects/{id}`

## 2. Project detail — generating

```text
┌────────────────────────────────────────┐
│ Project: Acme Q3          generating ○ │
├────────────────────────────────────────┤
│  ████████░░░░░░░░  45%                 │
│  Compiling source revision…            │
│                                        │
│  [ View events ]                       │
└────────────────────────────────────────┘
```

## 3. Preview (`/projects/:id/preview`)

```text
┌────────────────────────────────────────┐
│ Preview                    awaiting ○  │
├────────────────────────────────────────┤
│  ┌──────────────────┐                  │
│  │    ▶ video       │                  │
│  └──────────────────┘                  │
│                                        │
│         [ Back ]  [ Continue to Approve ]│
└────────────────────────────────────────┘
```

## 4. Approve gate (`/projects/:id/approve`) — S4

```text
┌────────────────────────────────────────┐
│ Approve source revision    ⚠ REQUIRED  │
├────────────────────────────────────────┤
│  Revision rev_abc · compiled 2m ago    │
│  ┌────────────────────────────────┐   │
│  │ Summary / diff (read-only)      │   │
│  └────────────────────────────────┘   │
│  ☐ I confirm this revision is correct │
│                                        │
│         [ Reject / Repair ]  [ Approve ]│
└────────────────────────────────────────┘
```

Approve → `POST …/approve` → status `approved`

## 5. Render (`/projects/:id/render`)

```text
┌────────────────────────────────────────┐
│ Render                      rendering ○│
├────────────────────────────────────────┤
│  Queue position: 1                     │
│  ██████████████░░  78%                 │
│                                        │
│  [ Cancel render ]   [ View output ]   │
└────────────────────────────────────────┘
```

## 6. Output (`/projects/:id/output`)

```text
┌────────────────────────────────────────┐
│ Output                      complete ✓ │
├────────────────────────────────────────┤
│  ┌──────────────────┐                  │
│  │  final MP4       │  [ Download ]    │
│  └──────────────────┘                  │
│  QA: passed · portrait 9:16            │
└────────────────────────────────────────┘
```

## Review

- Approve screen: checkbox + button sufficient or require typing project id?  
- Preview vs approve: single combined screen or keep separate per §12?
