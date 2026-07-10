# SaaS UX/UI Research & Mockup Package

> **Status:** **DRAFT — NOT CONFIRMED**  
> **As of:** 2026-07-10  
> **Visual SSOT:** [console-ui-mockup.md](../../cookbooks/console-ui-mockup.md)  
> **Canvas:** `vela-saas-console-mockup.canvas.tsx` (EN/TH, dark/light)

## 1. Objective

Deliver **investor-ready SaaS console patterns** covering the **full operator workflow**
(readiness §12 + system pages). **Interactive mockup is SSOT** for layout, copy, and themes.

## 2. SaaS pattern research (B2B ops console)

| Pattern | Reference products | In Canvas mockup |
|---|---|---|
| **Workspace shell** | Linear, Vercel, Retool | Sidebar + header + role badge |
| **Operation queue dashboard** | Temporal UI, Airflow | `/operations` with status chips |
| **Guided pipeline stepper** | CI/CD dashboards | Intake → Plan → Approve → Render → Output |
| **Hard gate UX** | Deploy approvals | Preview + Callout + accent border |
| **System health pages** | Internal SRE tools | Workers + Integrations |
| **SSO + API key dual login** | Stripe, Supabase | Login split panel |
| **Bilingual UI** | Regional SaaS | EN / TH toolbar toggle |

**Not faked:** billing, usage metering, multi-tenant org admin.

## 3. Screen inventory

See [console-ui-mockup.md](../../cookbooks/console-ui-mockup.md) — 14 screens mapped to §12 routes.

## 4. Demo path (5 min)

**EN:** Login → Operations → New submission → Plan → Preview & Approve → Render → Output  
**TH:** เข้าสู่ระบบ → งานปฏิบัติการ → ส่งงานใหม่ → แผนฉาก → พรีวิวและอนุมัติ → Render → ผลลัพธ์

Toggle **Dark / Light** and **EN / TH** in Canvas toolbar before stakeholder reviews.

## 5. Themes

| Theme | Use | Spec |
|---|---|---|
| **Dark** | Default ops / dev | [05-design-tokens.md](05-design-tokens.md) dark table |
| **Light** | Pitch rooms, bright env | [05-design-tokens.md](05-design-tokens.md) light table |

## 6. i18n

| Layer | SSOT | Implementation |
|---|---|---|
| UI chrome + screen copy | `COPY.en` / `COPY.th` in Canvas | `src/i18n/` at S6 |
| API errors | [error-catalog.md](../backend/error-catalog.md) | Separate from UI |

## 7. Change process

1. Edit Canvas (+ repo mirror under `docs/design/canvas/`)  
2. Sync [05-design-tokens.md](05-design-tokens.md) if colors change  
3. Do not edit superseded ASCII wireframes  

## 8. Next steps

1. Confirm mockup IA + themes + TH copy  
2. Implement console shell from Canvas in `vela-app/apps/console`  
3. Optional: Loom walkthrough for startup deck  
