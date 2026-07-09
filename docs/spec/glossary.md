# Vela domain glossary

> **Status:** **DRAFT — NOT CONFIRMED**  
> **As of:** 2026-07-09

| Term | Definition |
|---|---|
| **Submission** | Operator-provided input conforming to `submission.schema.json` |
| **Project** | Durable workflow container for one vertical job (UI routes `/projects/{id}`) |
| **Source revision** | Append-only compiled source bundle revision; target of **Approve** |
| **Creative IR** | Editable canonical representation (`creative-ir.schema.json`) |
| **Source bundle** | Immutable executable representation (`source-bundle.schema.json`) |
| **Operation** | Async unit of work envelope (`operation.schema.json`); returned on `202` |
| **Render request** | Worker-executed render job |
| **Output** | QA-verified deliverable artifact (portrait MP4) |
| **Approve** | Human hard gate before final render (S4) |
| **Operator** | RBAC role: full pipeline including approve |
| **Viewer** | RBAC role: read-only |
| **Admin** | RBAC role: config, integrations, tokens |
