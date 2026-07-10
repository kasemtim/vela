# Vela — Local Docker Implementation Plan

> **Status:** living draft  
> **Branch:** `main` (merged from `plan/local-docker-app-scaffold` 2026-07-10)  
> **As of:** 2026-07-10 (sync: ADR-0006 polyglot; public OSS; S0.9 before S1)  
> **Latest audit:** [mvp-readiness-audit-2026-07-10.md](../evidence/mvp-readiness-audit-2026-07-10.md)  
> **Related:** [ADR-0001](../adr/0001-platform-foundation.md),
> [ADR-0002](../adr/0002-cloud-run-execution.md),
> [ADR-0003](../adr/0003-s0-runtime-and-interim-worker.md) (D5 superseded),
> [ADR-0006](../adr/0006-polyglot-runtime-and-oss-foundation.md),
> [ADR-0005](../adr/0005-security-parity-across-environments.md),
> [security-parity-implementation-plan.md](security-parity-implementation-plan.md),
> [vela-implementation-readiness.md](vela-implementation-readiness.md)
> (§12 UI scope, §16 slices),
> [vela-console-ux.md](vela-console-ux.md),
> [cloud-run-plan.md](cloud-run-plan.md),
> [project-context.md](../../project-context.md)  
> **Evidence baseline:** Slice 0 local Thai proof only
> ([local-renderer-proof-2026-06-07.md](../evidence/local-renderer-proof-2026-06-07.md))  
> **Historical:** [archive/hyperframes-poc-master-spec.md](../archive/hyperframes-poc-master-spec.md) (not authoritative)
> is SUPERSEDED — prior art for `api + worker + postgres` only; not SoT.

## 1. Purpose

Deliver a **full local-first implementation plan** so the team can build the
real Vela application under these hard constraints:

1. **Docker Compose is the primary local development path** — day-to-day work
   runs in containers, not host-native app processes as the system of record.
2. **Application source lives under `vela-app/`**, separated from `docs/`,
   `spikes/`, and governance files.
3. **MVP (feeds Gate B)** must ship **full PoC operations UX/UI** (readiness
   §12) **and** the same operator job must be completable via **system UI and
   API/CLI** (parity of jobs, not duplicate UX).
4. Stay **Cloud-Run-ready per ADR-0002** without requiring GCP now (Gate C/D
   remain BLOCKED).

### Non-goals (this plan)

- Provisioning GCP / Slice 0.5 cloud smoke / Gate C evidence
- Reviving SUPERSEDED Docker-Compose-era product naming (`upstream-system`)
- Claiming production parity from local `arm64` evidence
- Mixing runnable product source into `docs/` or `spikes/`
- Marketing site, multi-role admin, NLE editor, analytics (not in readiness
  PoC screens)

## 2. Evidence baseline

| Claim | State | Citation |
|---|---|---|
| Local portrait + Thai MP4 via HyperFrames (screenshot fallback, arm64) | PROVEN 2026-06-07 | evidence + `spikes/renderer-local/` |
| BeginFrame determinism (Slice 0.25) | DESIGNED — zero datapoints | readiness §16 |
| Cloud Run smoke (Slice 0.5) | DESIGNED — scaffolding only | `spikes/cloud-run-render/` |
| Application source / Compose product stack | **S0 scaffold** (smoke-passed) | `vela-app/` + `deploy/local/`; see [s0-scaffold-audit](../evidence/s0-scaffold-audit-2026-07-09.md) |
| Gate A | PASS | readiness |
| Gate B | NOT YET | needs implementation evidence |
| Gate C / D | BLOCKED | needs GCP |

**Rule:** every “must” in this plan cites Slice 0 evidence, an ADR, readiness
gates/sections, or a Decision ID below.

## 3. ADR alignment (local-Docker-first)

### Still in force (do not reopen)

- Creative IR + Source Bundle; PostgreSQL authority; transactional outbox;
  async ops; append-only provenance (ADR-0001)
- HyperFrames only behind `RendererAdapter` (ADR-0001)
- Generated source untrusted: no secrets, no page egress (ADR-0001)
- Local execution uses Docker Compose; cloud uses Cloud Run Services/Jobs
  (ADR-0001 decision 15)
- Local topology includes **API and operations UI** (ADR-0001)
- Dual-track: local Docker `arm64` = convenience; `linux/amd64` Cloud Run =
  production evidence authority (ADR-0002)
- Same image / entrypoint family philosophy; Option C base + seccomp when
  renderer path lands (ADR-0002)
- Redis **not** required for the first vertical slice (ADR-0001)
- Readiness: Console is operator workflow surface; may combine API+Console in
  one deployable initially (readiness §13)

### What Compose may do locally

| Capability (ADR / readiness) | Local Compose mapping |
|---|---|
| API | `api` (`vela-app/apps/api`) |
| Orchestrator | `worker-orchestrator` (`vela-app/apps/worker-orchestrator`) |
| Render | `worker-render` (`vela-app/apps/worker-render`) |
| Operations UI / Console | `console` (`vela-app/apps/console`) — **required for MVP** |
| Orchestration / generation / validation / render workers | `worker` (start as one process; split only when needed) |
| PostgreSQL | `postgres` |
| S3-compatible object store | `minio` (when intake/artifacts need it — not required on day 1) |
| Domain events | outbox in Postgres first; Pub/Sub later (cloud) |
| CLI | packaged with API image or `vela-app/apps/cli` calling the same HTTP API |

**Compose ≠ production topology.** Local stack is the **dev harness** that
keeps the same process shapes Cloud Run will host later.

## 4. Repository layout (LOCKED — D2)

**D2 LOCKED 2026-07-09:** product source root = **`vela-app/`** (pnpm
workspaces). Maintainer: see [CODEOWNERS](../../.github/CODEOWNERS).

```text
vela/
├── vela-app/                     # ★ APPLICATION SOURCE ONLY
│   ├── apps/
│   │   ├── api/                  # HTTP API (+ CLI entry or sibling apps/cli)
│   │   ├── worker/               # outbox / async jobs (same image family)
│   │   └── console/              # Operations UI — MVP required (readiness §12)
│   ├── packages/
│   │   ├── contracts/            # generated/typed from docs/contracts
│   │   ├── domain/               # pure domain (no I/O)
│   │   ├── db/                   # migrations + outbox helpers
│   │   ├── renderer-adapter/     # ONLY place that may touch HyperFrames
│   │   ├── shared/               # config, logging, errors
│   │   └── test-kit/             # shared test helpers
│   ├── package.json              # pnpm workspace root
│   ├── pnpm-workspace.yaml
│   ├── Dockerfile                # multi-stage; CMD switches api|worker
│   ├── Dockerfile.console        # or multi-target — console SPA/SSR image
│   ├── .nvmrc                    # 22
│   └── README.md                 # run via Compose only
├── deploy/
│   └── local/
│       ├── compose.yaml          # local SoT (project name: vela)
│       ├── migrate.sh
│       └── seccomp/              # ADR-0002 profiles when renderer lands
├── Makefile                      # make up | health | test | down
├── docs/                         # ADRs, specs, contracts SoT, evidence
├── spikes/                       # throwaway — never imported by vela-app/
├── scripts/                      # thin wrappers → compose / codegen
├── project-context.md
└── …governance…
```

### Outside `vela-app/` forever

- `docs/`, `spikes/`, ADRs, evidence, research
- BMAD / agent-workflow (sibling repo)
- Secrets (`.env` gitignored; ship `.env.example` only)
- GCP Terraform (optional later under `deploy/gcp/` — not this phase)

### Contracts rule

- **SoT:** `docs/contracts/*.schema.json`
- **Generated:** `vela-app/packages/contracts/` via `vela-app/scripts/generate-contracts.sh`
- CI fails on drift; never hand-edit generated output
- `spikes/` may reference SoT; **`vela-app/` must not import `spikes/`**

## 5. Local Compose topology

### Day-1 services (scaffold — S0)

| Service | Role | Notes |
|---|---|---|
| `postgres` | system of record | named volume; healthcheck |
| `migrate` | one-shot schema | runs then exits; `depends_on: postgres healthy` |
| `api` | HTTP API | build from `vela-app/`; command = api |
| `worker` | async consumer | same image family, different command |
| `console` | operations UI shell | scaffold in S0 (health/static shell); full PoC screens by MVP |

### Add when a slice needs them

| Service | When |
|---|---|
| `minio` | durable artifact store beyond local scratch (Slice S2+) |
| Redis | only if measured queue/fan-out need (ADR-0001) |

### Networks / volumes

```text
networks:
  vela-local:

volumes:
  vela_pg_data:
  vela_artifacts:          # optional; or MinIO data volume later
  vela_render_scratch:     # ephemeral untrusted render workspace
```

**Bind-mount:** `./vela-app` only — never the whole repo root.

**Primary command:**

```bash
make up      # docker compose -f deploy/local/compose.yaml up --build -d
make health
```

**Done rule:** if it works on the host but not in Compose, it is **not done**.

### Image model

- API/worker: **one image family**, commands `api` / `worker` (Cloud-Run-friendly)
- Console: separate lightweight image (or combined deployable per readiness §13)
- Base: Node **22**
- Chromium / HyperFrames heavy deps: worker-only — **not** in API or console images on day 1

## 6. Stack decision matrix

| ID | Topic | Decision | Status |
|---|---|---|---|
| D1 | API language / runtime | TypeScript / Node 22 (S0 **JS ESM**; TS from S1 — see G-04) | **LOCKED** (ADR-0003) |
| D2 | Product source root | **`vela-app/` + pnpm workspaces** | **LOCKED 2026-07-09** |
| D3 | Local object store | **Filesystem volumes in S0–S1**; MinIO when S3 API needed | **LOCKED** ([ADR-0004](../adr/0004-s0-gap-closures.md)) |
| D4 | Queue | **Postgres outbox + SKIP LOCKED**; S0 worker heartbeat only | **LOCKED** (ADR-0004) |
| D5 | HTTP framework | **Go** (`apps/api`) | **LOCKED** (ADR-0006; ADR-0003 Fastify superseded) |
| D6 | Console / UX in MVP | **IN MVP** — full PoC UX/UI (§12) + API/CLI | **LOCKED 2026-07-09** |
| D7 | DB access / migrations | Prisma / Drizzle / SQL | **DEFERRED** until S1/S2 (ADR-0003) |
| D8 | HyperFrames pin | Pin before S5 adapter; stub in S0 | **DEFERRED** (ADR-0004) |
| D9 | Console framework | **React + Vite** (S0 static shell OK) | **LOCKED** (ADR-0004) |
| D10 | CLI location | **`vela-app/apps/cli`** (`vela` binary) | **LOCKED** (ADR-0004) |
| D11 | PoC auth | **S0 exception only** → superseded by D14 | **SUPERSEDED** (ADR-0005) |
| D12 | Error JSON shape | `{ error: { code, message, details, request_id } }` | **LOCKED** (ADR-0004) |
| D13 | Security profiles | `saas-parity` default; `s0-insecure` opt-in | **LOCKED** (ADR-0005) |
| D14 | Auth & RBAC | OIDC + API key; same middleware all envs | **LOCKED** (ADR-0005) |
| D15 | Secrets | `SecretProvider` (GSM / SOPS local) | **LOCKED** (ADR-0005) |
| D16 | TLS & network | TLS at edge; pg internal in `saas` profile | **LOCKED** (ADR-0005) |
| D17 | Container hardening | non-root, seccomp, read_only | **LOCKED** (ADR-0005) |
| D18 | Audit schema | structured JSON; sink per provider | **LOCKED** (ADR-0005) |
| D19 | Policy-as-code + CI | `security-parity` dual profile | **LOCKED** (ADR-0005) |
| D20 | Tenancy | single-tenant Gate B; multi-tenant Gate D | **LOCKED** (ADR-0005) |

## 7. MVP surfaces (LOCKED — D6)

### Operator job (unchanged)

**submit → plan → validate → preview/approve → render → QA → deliver**
(9:16 Thai/EN). Human approval is a **hard gate** before final render.

### Full PoC UX/UI = readiness §12 (cited, not invented)

Routes (readiness §12):

- `/projects`, `/projects/new`, `/projects/{id}/input`,
  `/projects/{id}/plan`, `/projects/{id}/preview`,
  `/projects/{id}/revisions`, `/projects/{id}/renders`,
  `/projects/{id}/output`, `/operations`, `/system/workers`,
  `/system/integrations`

PoC screens (readiness §12):

1. Dashboard and operation queues  
2. Submission/intake  
3. Generation brief  
4. Scene-plan review  
5. Generation progress  
6. Portrait preview and findings  
7. Revision compare  
8. Render attempt  
9. Output QA  
10. Sanitized audit log  

Slice 6 bullets (readiness §16) remain the console delivery focus: project
list/detail, plan review, preview/findings, render and output evidence.

**Out of PoC UI** (readiness + ADR non-goals): upstream editor embed (optional;
not required for first vertical slice), multi-tenant admin, marketing, NLE,
template marketplace.

### API / CLI parity

| Surface | Role |
|---|---|
| **Console UI** | Operator completes the full job visually; Approve is the human gate |
| **HTTP API** | Same job operations for automation / external systems |
| **CLI** | Same job operations for terminal operators/devs |

Parity means **shared API contracts and outcomes** (status, artifacts, approval).
It does **not** mean rebuilding every CLI flag as a separate UI widget.

### Local PoC Definition of Done (feeds Gate B)

1. Single operator can submit a job **via Console UI**
2. Plan is produced and validated (UI + API visible)
3. **Human approval is a hard gate** before final render (UI button and API;
   no bypass)
4. Render produces portrait **9:16** artifact
5. Minimum QA (file exists, profile/aspect checks) shown in UI and queryable via API
6. Deliver = artifact reachable on a local volume/path **and** linked in Console
7. **Same job completable via API/CLI** with equivalent terminal state
8. Entire happy path runs via **Compose** (`api` + `worker` + `console` + `postgres`)
9. Product code lives under **`vela-app/`** only

### Security (LOCKED — ADR-0005)

- **Same policy in local and Cloud Run** — not a weaker “dev mode.”
- Gate B requires auth, TLS, secrets provider, non-root containers.
- See [security-parity-implementation-plan.md](security-parity-implementation-plan.md)
  and [security-baseline-v1.md](security-baseline-v1.md).

### Cut / defer until GCP

- Slice 0.5 cloud smoke, Slice 8 cloud validation, real IAP/VPC/GCS deploy
- Multi-tenant SaaS, billing, enterprise SSO/SAML (Gate D)
- Full observability / staging cost envelope

## 8. Implementation slices (executable)

### Slice S0 — Repo surgery & scaffold (first PR)

**Goal:** `compose up` → Postgres healthy + API `/health` + Console shell loads.

| Deliverable | Path | Acceptance |
|---|---|---|
| App workspace | `vela-app/package.json`, `pnpm-workspace.yaml`, `.nvmrc` | install in image works |
| API skeleton | `vela-app/apps/api/` (Go) | `GET /health` → `{"ok":true,"runtime":"go"}` |
| Worker skeleton | `vela-app/apps/worker-orchestrator/` | Go heartbeat stub (ADR-0006) |
| Render worker | `vela-app/apps/worker-render/` | Node RendererAdapter stub |
| Console skeleton | `vela-app/apps/console/` | Compose serves shell (placeholder home) |
| Dockerfiles | per-app (`apps/api/Dockerfile`, …) | polyglot images build |
| Compose | `deploy/local/compose.yaml` | postgres + migrate + api + workers + console |
| Env contract | `.env.example` | `DATABASE_URL`, API/console ports documented |
| Health test | `vela-app/apps/api/main_test.go` + `make health` | Go test + Compose smoke |
| App README | `vela-app/README.md` | one-command Compose runbook |
| Renderer port stub | `vela-app/packages/renderer-adapter/` | interface only; no HyperFrames yet |

**Out of scope for S0:** domain logic, outbox, HyperFrames runtime, full §12
screens, MinIO.

### Slice S0.9 — Security parity uplift (**before S1**)

**Goal:** default `make up` uses `saas-parity` profile; auth on; non-root;
TLS at edge. Unauthenticated API (except `/health`) **fails**.

| Deliverable | Path | Acceptance |
|---|---|---|
| Auth middleware | `vela-app/packages/auth/` | 401 without credential on protected route |
| Secrets | `vela-app/packages/secrets/` | no plaintext DB password in default compose |
| Compose saas profile | `deploy/local/compose.saas.yaml`, `Caddyfile` | TLS + hardening |
| `dev-insecure` opt-in | compose profile | not default; not in CI |
| CI + secret scan | `.github/workflows/` | frozen lockfile; gitleaks |
| Policies scaffold | `vela-app/policies/` | README + rbac stub |

Full checklist: [security-parity-implementation-plan.md §4](security-parity-implementation-plan.md).

**Blocks S1** until complete (with audit G-01–G-04).

### Slice S0.25 — Local BeginFrame (optional early, free)

Align with readiness Slice 0.25. Still DESIGNED until evidence exists. Does not
block S1.

### Slice S1 — Contracts & domain

- Codegen `docs/contracts` → `vela-app/packages/contracts`
- `vela-app/packages/domain` pure types/state machines
- Error taxonomy + provenance model (no I/O)

### Slice S2 — Durable intake

- Migrations in `vela-app/packages/db`
- Submissions + idempotency + outbox
- Worker claim/process; filesystem artifact adapter first
- Console: wire Submission/intake + queues to real API (screens 1–2)

### Slice S3 — Creative IR & compiler

- Generation provider (stub allowed first) → Creative IR → Source Bundle
- Console: Generation brief + scene-plan review + progress (screens 3–5)

### Slice S4 — Validation & preview

- Static policy + inspection hooks; findings + preview artifact
- Approval API + Console preview/findings + Approve (screen 6; hard gate)
- CLI: `approve` / status commands against same API

### Slice S5 — Rendering & output QA

- Real `RendererAdapter` (HyperFrames) in worker
- Console: render attempt + output QA (screens 8–9)
- Cancellation / recovery / promotion

### Slice S6 — Operations console completion

- Finish remaining readiness §12 surfaces: revisions compare, sanitized audit
  log, `/operations`, `/system/workers`, `/system/integrations` as PoC-thin
- Must not invent screens beyond readiness §12 without a new decision

### Slice S7 — External delivery

- Signed webhooks, retry/DLQ, polling recovery
- Console output/deliver links remain the operator hand-off

### Slice S8 — Cloud validation

- Only when GCP proof env exists (Gate C)

## 9. First PR checklist (`scaffold: vela-app workspace + local docker stack`)

On branch `main` (merged 2026-07-10 from `plan/local-docker-app-scaffold`):

1. [x] Create `vela-app/` tree + pnpm workspace + Node 22
2. [x] Create `deploy/local/compose.yaml` (postgres, migrate, api, worker, console)
3. [x] API health endpoint + test; console shell
4. [x] `.env.example` + `vela-app/README.md`
5. [x] Keep [docs/index.md](../index.md) / [project-context.md](../../project-context.md) in sync
6. [x] Do **not** move `docs/` or `spikes/`
7. [x] Do **not** add HyperFrames dependency yet

**Merge when:**

```bash
make up && make health && make test && make cli-health
```

## 10. Open Decisions Log

| ID | Question | Impact if wrong | Needed by | Status |
|---|---|---|---|---|
| D1–D6, D9–D12 | See matrix §6 | S0 | **LOCKED** (ADR-0003 / ADR-0004) |
| D13–D20 | Security parity | S0.9+ | **LOCKED** (ADR-0005) |
| D7 | Prisma vs Drizzle vs SQL | S1/S2 | **DEFERRED** |
| D8 | HyperFrames pin | before S5 | **DEFERRED** |

## 11. Risks & mitigations

| Risk | Mitigation |
|---|---|
| UI shell without vertical job path | Gate B DoD requires UI **and** API/CLI job completion |
| UI and API diverge | Console and CLI call the same HTTP API only |
| “Full UX” scope creep beyond readiness §12 | Screens/routes cited from readiness; no invented pages |
| Docs/source mixing | Enforce `vela-app/` boundary in PR checklist + CODEOWNERS |
| SUPERSEDED spec leakage | Cite this plan + ADRs; master spec remains historical |
| Floating HyperFrames `latest` | Explicit pin when adapter lands |
| Local evidence treated as cloud proof | Gate narrative unchanged; ADR-0002 dual-track |
| Weaker security on local dev | ADR-0005 `saas-parity` default; `security-parity` CI |
| Auth bolted on after API freeze | S0.9 before S1; D14 locked |

## 12. Definition of Done (this plan document)

- [x] Layout locked (`vela-app/`) and ADR-mapped
- [x] Compose day-1 includes console scaffold
- [x] MVP UX/UI + API/CLI DoD written (cites readiness §12)
- [x] D2 and D6 locked
- [x] D5 Go API + polyglot workers (ADR-0006; supersedes ADR-0003 Fastify); D7 deferred
- [x] Console UX spec + cookbooks added
- [x] S0-ready gaps closed (ADR-0004) + `vela-app/` / `deploy/local/` scaffold
- [x] S0 scaffold + MVP gap audit recorded ([evidence](../evidence/s0-scaffold-audit-2026-07-09.md))
- [x] S0 security review recorded ([evidence](../evidence/s0-security-review-2026-07-09.md))
- [x] ADR-0005 + security parity plan + baseline v1 documented
- [ ] Slice S0.9 security parity uplift (blocks S1)
- [ ] Pre-S1 engineering: lockfile, `.dockerignore`, CI, TS/JS (audit §3)
- [ ] Gate B / full §12 UI + security baseline evidence (post-S0.9)

## Appendix A — Mapping from SUPERSEDED master

| Old (historical) | Keep / reject |
|---|---|
| `app + worker + postgres` | **Keep as shape**; add `console` per ADR-0001 + readiness |
| Docker Compose as prod story | **Reject** — Compose = local harness; Cloud Run = prod |
| `upstream-system` naming | **Reject** |
| Redis/BullMQ in PoC | **Reject** until measured need |
| Hono+React monolith assumption | **Re-decide** via D5 (framework) only; console remains in MVP |

## Appendix B — Glossary

| Term | Meaning |
|---|---|
| Local-all-Docker | Primary DX path is Compose; host Node is not SoT |
| `vela-app/` | Locked product source root |
| Vertical slice | One operator job path end-to-end |
| RendererAdapter | Sole HyperFrames boundary |
| Gate B | Integration-ready evidence — UI + API/CLI job proof, not “folders exist” |
| PoC full UX/UI | Readiness §12 routes and screens only |
