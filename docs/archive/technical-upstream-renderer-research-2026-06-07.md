---
stepsCompleted: [1, 2, 3, 4]
inputDocuments:
  - https://github.com/heygen-com/hyperframes
workflowType: research
lastStep: 4
research_type: technical
research_topic: heygen-com/hyperframes
research_goals: ประเมิน Hyperframes อย่างละเอียดและหาแนวทางประยุกต์ใช้ในขั้นตอน gen video ของ external integration client
date: 2026-06-07
web_research_enabled: true
source_verification: true
---

# Technical Research: Hyperframes for Portrait Video Pipelines (Vela)

**วันที่ (snapshot):** 7 มิถุนายน 2026  
**Reviewed:** 2026-07-09  
**Terminology pass:** 2026-07-10 — generalized legacy product names (e.g. content-affiliate-engine) to **Vela operations platform**

> **Status:** historical (dated research snapshot)  
> **As of (snapshot):** 2026-06-07  
> **Reviewed:** 2026-07-09  
> **See also:** [project-context.md](../../project-context.md), [docs/index.md](../index.md),
> [ADR-0001](../adr/0001-platform-foundation.md), [ADR-0002](../adr/0002-cloud-run-execution.md)
>
> **Naming note:** เอกสารนี้เขียนก่อนโปรเจกต์ใช้ชื่อ **Vela** — คำว่า
> `external integration client` ในเนื้อหาด้านล่างเป็นชื่อเดิมของระบบที่ตั้งใจจะ integrate
> ไม่ใช่ชื่อผลิตภัณฑ์ปัจจุบัน อย่าใช้รายงานนี้เป็น source of truth ด้านสถาปัตยกรรม
>
> **Terminology (2026-07-10):** คำว่า "Content Affiliate Engine" และบริบท affiliate-specific
> ใน snapshot นี้ถูกแทนที่ด้วย **Vela operations platform** / **structured portrait video pipeline**
> เพื่อให้สอดคล้องกับ [project-context.md](../../project-context.md) — เนื้อหาเชิงวิจัยยังคงเป็นของวันที่ snapshot
>
> **Upstream refresh (2026-07-09, npm registry):** package `hyperframes` latest =
> **0.7.45** (published 2026-07-09); Node `>=22`; Apache-2.0; docs at
> https://hyperframes.heygen.com/ — ยังเป็น `0.x` และมี release ถี่
> ตัวเลข stars/forks/releases ในเนื้อหาด้านล่างเป็นของวันที่ snapshot เดิมเท่านั้น
> และ **ไม่ถูก re-verify** ในรอบนี้ (GitHub API ผ่าน `gh` คืน Forbidden)
>
> **Implementation notice:** ข้อเสนอ PoC ในรายงานวิจัยนี้ถูกปรับหลัง BMAD Party
> review แล้ว เอกสาร `docs/archive/hyperframes-poc-master-spec.md` เป็น
> **HISTORICAL / SUPERSEDED** — สถาปัตยกรรมปัจจุบันอยู่ที่ ADR-0001/0002,
> `vela-implementation-readiness.md`, และ `cloud-run-plan.md` (Cloud Run ไม่ใช่
> Docker Compose เป็น production target)

## Technical Research Scope Confirmation

**หัวข้อ:** `heygen-com/hyperframes`

**เป้าหมาย:** ทำความเข้าใจสถาปัตยกรรม วิธีสร้าง composition ระบบ render และสถานะความพร้อมใช้งานของ Hyperframes แล้วออกแบบแนวทางนำไปใช้กับขั้นตอนสร้างวิดีโอของ `external integration client`

**ขอบเขต:**

- Architecture Analysis
- Implementation Approaches
- Technology Stack
- Integration Patterns
- Performance and Operational Considerations
- Licensing, project maturity, risks, and adoption recommendation

**วิธีวิจัย:**

- ใช้ repository, documentation, package manifests, releases และ issues ต้นทาง
- ตรวจสอบข้อมูล ณ วันที่ 7 มิถุนายน 2026
- แยกข้อเท็จจริงจาก upstream ออกจากข้อเสนอเชิงอนุมานสำหรับโปรเจกต์ของเรา
- เนื่องจาก workspace ปัจจุบันยังไม่มี source code ของ `external integration client` ข้อเสนอ integration จะเป็น blueprint จนกว่าจะได้ตรวจโครงสร้างจริง

## Technology Stack Analysis

### Project Identity and Maturity

Hyperframes เป็น framework โอเพนซอร์สสำหรับแปลง HTML, CSS, media และ animation ที่ seek ตามเวลาได้ให้เป็นวิดีโอ MP4 แบบ deterministic โดยวางตำแหน่งตัวเองเป็น rendering core สำหรับ local CLI, AI coding agents และ hosted authoring workflows

ณ วันที่ตรวจสอบ (2026-06-07) repository แสดงเวอร์ชันในตระกูล `0.6.x`
(npm ใกล้วันนั้นรวม `0.6.79`–`0.6.81` ระหว่าง 6–7 มิ.ย. 2026), มีประมาณ
25,000 stars, 2,300 forks, 1,591 commits และ 195 releases ตามที่บันทึกไว้ตอนนั้น
ตัวเลขเหล่านี้แสดง activity และความสนใจสูง แต่เลขเวอร์ชัน `0.x` ยังสื่อว่า API
อาจเปลี่ยนได้ก่อน `1.0` — **refresh 2026-07-09:** npm latest = `0.7.45`
(ดูแบนเนอร์ด้านบน; ตัวเลข stars/forks ไม่ได้ re-count ในรอบนี้)

_ความเชื่อมั่น: สูง_

_แหล่งข้อมูล: https://github.com/heygen-com/hyperframes_

### Programming Languages and Runtime

- Codebase เป็น TypeScript ประมาณ 94.9% และ JavaScript ประมาณ 4.3%
- ใช้ ESM (`"type": "module"`) และจัดเป็น monorepo ผ่าน package workspaces
- runtime requirement คือ Node.js `>=22`
- repository ใช้ Bun สำหรับ workspace build/test orchestration แต่ package ที่เผยแพร่ทำงานบน Node.js
- composition ที่ผู้ใช้สร้างเป็น HTML/CSS/JavaScript ปกติ ไม่ต้องใช้ React และไม่มี build step สำหรับ composition พื้นฐาน
- FFmpeg เป็น dependency ระดับระบบสำหรับ local rendering

ผลต่อ `external integration client`: ถ้า backend ปัจจุบันเป็น Node.js/TypeScript การฝัง package โดยตรงมีความเข้ากันได้ดี หากเป็น Python หรือ runtime อื่น ควรแยก Hyperframes เป็น render worker/service ที่รับ job contract แทนการฝังใน process หลัก

_ความเชื่อมั่น: สูงสำหรับ stack ของ Hyperframes; ปานกลางสำหรับข้อเสนอ integration เพราะยังไม่เห็น codebase ของโปรเจกต์เรา_

_แหล่งข้อมูล: https://github.com/heygen-com/hyperframes/blob/main/package.json_

### Core Package Boundaries

| Package | หน้าที่หลัก | ความเกี่ยวข้องกับโปรเจกต์เรา |
|---|---|---|
| `hyperframes` / `@hyperframes/cli` | init, preview, lint, inspect, render และ asset preprocessing บางส่วน | เหมาะกับ prototype, authoring loop และ CI |
| `@hyperframes/core` | types, HTML parsers, compiler, linter, runtime, GSAP parsing, registry และ studio API | ใช้ validate หรือ compile composition ก่อนส่ง render |
| `@hyperframes/engine` | seekable page-to-video capture ด้วย Puppeteer/Chrome และ FFmpeg | rendering primitive ระดับต่ำ |
| `@hyperframes/producer` | pipeline เต็มสำหรับ capture, encode, audio mix และ distributed plan | ตัวเลือกหลักสำหรับ render worker ใน production |
| `@hyperframes/player` | Web Component สำหรับ preview composition | ใช้ทำหน้า preview/approval ภายในระบบ |
| `@hyperframes/studio` | browser editor สำหรับ composition | ใช้ human review และแก้ layout ก่อน publish |
| `@hyperframes/shader-transitions` | WebGL transitions | เพิ่ม visual quality โดยไม่เขียน shader เองทั้งหมด |
| `@hyperframes/aws-lambda` | handler, SDK และ CDK construct สำหรับ distributed rendering | ทางเลือก scale-out หาก infrastructure อยู่ AWS |

การแบ่ง package ช่วยให้เริ่มจาก CLI โดยไม่ผูกระบบแน่น แล้วค่อยเลื่อนลงมาใช้ `producer` หรือ `engine` เมื่อ job orchestration และ observability ต้องละเอียดขึ้น

_ความเชื่อมั่น: สูง_

_แหล่งข้อมูล: https://github.com/heygen-com/hyperframes#packages_

### Rendering and Browser Stack

`@hyperframes/engine` ใช้ Puppeteer/Puppeteer Core 24, Hono และ LinkeDOM ส่วน `@hyperframes/producer` ระบุว่าใช้ Chrome BeginFrame API สำหรับ HTML-to-video rendering พร้อม Puppeteer, PostCSS และ FFmpeg pipeline

ลำดับการทำงานระดับสูง:

1. เปิด composition ผ่าน local/static HTTP surface
2. โหลด Hyperframes runtime เข้าในหน้า
3. seek timeline ไปยังเวลาของแต่ละ frame แทนการปล่อย animation เดินตาม wall clock
4. capture frame จาก headless Chrome
5. ส่ง frame เข้า encoder และผสม audio ด้วย FFmpeg
6. สร้าง output video ที่ reproducible จาก input เดิม

คุณสมบัติ deterministic มีประโยชน์มากกับ pipeline automation เพราะช่วยทำ regression tests, retry job และ render หลาย variant จาก template เดียวโดยลดความคลาดเคลื่อนของ animation

_ความเชื่อมั่น: สูงสำหรับกลไกระดับสูง_

_แหล่งข้อมูล: https://github.com/heygen-com/hyperframes/blob/main/packages/engine/package.json_

_แหล่งข้อมูล: https://github.com/heygen-com/hyperframes/blob/main/packages/producer/package.json_

### Composition and Animation Stack

composition ใช้ HTML elements พร้อม `data-start`, `data-duration`, `data-track-index` และ metadata ของ stage เพื่อบอกเวลา ขนาด และ layer ส่วน animation ต้อง seek ได้ตาม frame

runtime ที่รองรับผ่าน Frame Adapter pattern ได้แก่:

- GSAP
- CSS animations
- Lottie
- Three.js
- Anime.js
- Web Animations API
- custom frame adapter

GSAP timeline ที่ pause และลงทะเบียนกับ Hyperframes เป็นเส้นทางที่ตรงที่สุดสำหรับ template รุ่นแรก หลีกเลี่ยง `setTimeout`, `setInterval` และ animation ที่ขึ้นกับ `requestAnimationFrame` โดยตรง เพราะทำให้ frame seeking และ deterministic rendering ไม่น่าเชื่อถือ

สำหรับ structured portrait video ควรแยก HTML template ออกจากข้อมูลเนื้อหา โดยให้ generator เติม headline, facts, benefit bullets, CTA, images, captions และ timing ผ่าน structured composition model ก่อน render

_ความเชื่อมั่น: สูงสำหรับข้อกำหนด animation; ปานกลางสำหรับรูปแบบ template ที่เสนอ_

_แหล่งข้อมูล: https://github.com/heygen-com/hyperframes#how-it-works_

_แหล่งข้อมูล: https://github.com/heygen-com/hyperframes/blob/main/skills/hyperframes/SKILL.md_

### Media, Audio, Fonts, and Preprocessing

CLI มี dependencies อย่าง Sharp, Fontkit และ ONNX Runtime และ skills ของโครงการอธิบาย workflow สำหรับ TTS, transcription และ background removal โดยใช้เครื่องมืออย่าง Kokoro, Whisper และ U2Net ตามกรณีใช้งาน

Producer bundle ฟอนต์ยอดนิยมหลายชุดไว้โดยตรง และมี regression/performance/parity harness สำหรับตรวจ output ระหว่าง preview กับ producer การ bundle ฟอนต์ช่วยลดปัญหาฟอนต์ไม่เหมือนกันระหว่างเครื่อง แต่ภาษาไทยต้องทดสอบ font coverage, shaping, line height และ fallback โดยเฉพาะ ไม่ควรสมมติว่าฟอนต์ที่ bundle มาเหมาะกับ Thai content

ข้อเสนอสำหรับโปรเจกต์เรา:

- คง TTS/transcription provider เดิมไว้ก่อน แล้วส่ง WAV/MP3 และ timestamped captions เข้า Hyperframes
- pin ฟอนต์ภาษาไทยและเก็บเป็น local asset ใน render image
- normalize ภาพสินค้าและตัดพื้นหลังใน asset-preparation stage ก่อน composition
- ห้ามพึ่ง remote font/CDN ใน production render ถ้าต้องการ reproducibility สูง

_ความเชื่อมั่น: สูงสำหรับ dependencies; ปานกลางสำหรับ workflow ที่เสนอ_

_แหล่งข้อมูล: https://github.com/heygen-com/hyperframes/blob/main/packages/cli/package.json_

_แหล่งข้อมูล: https://github.com/heygen-com/hyperframes/blob/main/packages/producer/package.json_

### Development, Testing, and Quality Tooling

โครงการใช้:

- TypeScript, tsx, tsup และ esbuild
- Vitest และ Node test runner
- OXLint และ Oxfmt
- golden video regression baselines ผ่าน Git LFS
- preview/producer parity harness
- runtime contract, behavior, seek, duration, parity และ security tests
- performance gates และ benchmark scripts
- Docker regression tests รวมถึง distributed simulation และ Lambda-local mode

รูปแบบที่ควรยืมมาใช้คือ golden-frame หรือ checkpoint comparison ต่อ template แทนการตรวจเพียงว่า FFmpeg exit code เป็นศูนย์ โดยเลือกเวลาสำคัญ เช่น hook, product reveal, offer และ CTA

_ความเชื่อมั่น: สูง_

_แหล่งข้อมูล: https://github.com/heygen-com/hyperframes/blob/main/packages/core/package.json_

_แหล่งข้อมูล: https://github.com/heygen-com/hyperframes/blob/main/packages/producer/package.json_

### Cloud Infrastructure and Deployment

local/container rendering เป็นเส้นทางหลักที่ง่ายที่สุด ส่วน distributed rendering บน AWS Lambda มี package แยกที่รวม SDK, handler และ CDK construct โดยใช้ S3, Step Functions, Chromium สำหรับ Lambda, FFmpeg/FFprobe static binaries และ Puppeteer Core

สำหรับ `external integration client` ควรเริ่มด้วย containerized render worker และ queue:

`content job -> asset preparation -> composition manifest/HTML -> render queue -> Hyperframes worker -> object storage -> publish/approval`

เลือก AWS Lambda เมื่อ:

- งานมาเป็น burst สูง
- composition และ assets แบ่งส่งได้อย่างปลอดภัย
- render duration, memory, temporary storage และ Lambda cost ผ่าน benchmark จริง

ไม่ควรเริ่มด้วย distributed Lambda เพียงเพราะมี package รองรับ เพราะ release notes ล่าสุดยังมีการแก้ worker crash recovery และ distributed chunk planning ซึ่งบอกว่าส่วนนี้กำลังพัฒนาเร็ว

_ความเชื่อมั่น: สูงสำหรับ AWS stack; ปานกลางสำหรับ deployment recommendation_

_แหล่งข้อมูล: https://github.com/heygen-com/hyperframes/blob/main/packages/aws-lambda/package.json_

_แหล่งข้อมูล: https://github.com/heygen-com/hyperframes/releases_

### Licensing and Security Posture

Hyperframes ใช้ Apache License 2.0 จึงใช้เชิงพาณิชย์ แก้ไข แจกจ่าย และฝังในระบบได้ภายใต้เงื่อนไขของ license โดยต้องรักษา notices/license ที่เกี่ยวข้อง และพิจารณา patent termination clause ตามปกติของ Apache 2.0

Security policy ครอบคลุมทุก package ใน `@hyperframes/*` และรองรับสาย `0.x` โดยผู้ดูแลระบุว่าจะตอบรับรายงานช่องโหว่ภายใน 48 ชั่วโมงและตั้งเป้าให้ fix หรือ mitigation plan ภายใน 7 วัน

ความเสี่ยงเฉพาะระบบของเราเกิดจากการ render HTML/JavaScript ใน browser process จึงต้องถือ composition และ remote assets เป็น untrusted input หากมาจาก LLM, ผู้ใช้ หรือ URL ภายนอก ต้องมี network policy, filesystem isolation, timeouts, resource limits และ allowlist ของ asset origins

_ความเชื่อมั่น: สูงสำหรับ license/policy; สูงสำหรับข้อควรระวังเชิงสถาปัตยกรรม_

_แหล่งข้อมูล: https://github.com/heygen-com/hyperframes/blob/main/LICENSE_

_แหล่งข้อมูล: https://github.com/heygen-com/hyperframes/blob/main/SECURITY.md_

### Initial Fit Assessment

**เหมาะมาก** หาก `external integration client` ต้องสร้างวิดีโอจำนวนมากจาก structured product data, ต้องการ template ที่ agent แก้ไขง่าย และต้องมี preview/render ที่สอดคล้องกัน

**เหมาะปานกลาง** หาก pipeline เดิมใช้ FFmpeg filters ล้วนและวิดีโอเป็นเพียง slideshow เพราะ Hyperframes เพิ่ม Chrome runtime และ operational complexity

**ต้องพิสูจน์ก่อน production** ในประเด็น:

- ความเร็วและต้นทุน render ต่อวิดีโอแนวตั้ง 30-60 วินาที
- memory/CPU เมื่อมีวิดีโอพื้นหลังหลาย track
- Thai font/caption rendering
- remote asset reliability และ caching
- sandboxing ของ generated HTML/JavaScript
- API stability ของ package เวอร์ชัน `0.x`

ข้อสรุปเบื้องต้นคือควรทำ proof of concept แบบ sidecar/container worker โดยคง pipeline เดิมเป็น fallback แล้ววัดคุณภาพ เวลา และต้นทุนกับวิดีโอ portrait จริง 3 รูปแบบก่อนตัดสินใจย้าย renderer หลัก

## Integration Patterns Analysis

### Integration Surfaces Available from Hyperframes

Hyperframes มี integration surface หลักสี่ระดับ:

| Surface | ลักษณะ | เหมาะกับ |
|---|---|---|
| CLI | เรียก `npx hyperframes render`, ส่ง flags และ variables | PoC, local development, CI และ subprocess worker รุ่นแรก |
| `@hyperframes/core` | parse, generate, lint, validate variables และอ่าน metadata | composition compiler/validator ใน application |
| `@hyperframes/producer` | Node API สำหรับสร้างและ execute render job | backend หรือ worker ที่ต้องการ progress, cancellation และ observability |
| Producer HTTP server | `/render`, `/render/stream`, `/lint`, `/health`, `/outputs/:token` | service boundary ระหว่าง application กับ render infrastructure |

`@hyperframes/engine` เป็นระดับต่ำกว่า producer เหมาะเมื่อจำเป็นต้องควบคุม frame capture, browser pool, encoder, audio mixer หรือ PNG sequence เอง ไม่ควรเป็นจุดเริ่มต้นของ integration เพราะจะทำให้ `external integration client` ต้องรับผิดชอบ orchestration ที่ producer มีให้อยู่แล้ว

_ความเชื่อมั่น: สูง_

_แหล่งข้อมูล: https://hyperframes.heygen.com/packages/producer_

_แหล่งข้อมูล: https://github.com/heygen-com/hyperframes/blob/main/packages/producer/src/index.ts_

### Recommended Boundary for Vela Operations Platform

รูปแบบที่แนะนำคือ **asynchronous render worker** โดยให้ business workflow ของ structured video content ไม่เรียก Chrome/FFmpeg ใน process เดียวกับ API หรือ orchestrator

```text
Product/Campaign Data
        |
        v
Script + Shot Planner -----> TTS / Captions
        |                         |
        +----------+--------------+
                   v
           Asset Preparation
        image/video/audio/fonts
                   |
                   v
       Composition Job Compiler
       template + typed variables
                   |
                   v
             Render Queue
                   |
                   v
      Hyperframes Producer Worker
      lint -> render -> verify
                   |
          +--------+--------+
          v                 v
     Object Storage     Job Events
          |                 |
          v                 v
      Approval/QA       Orchestrator
          |
          v
       Publisher
```

ข้อดีของ boundary นี้:

- isolate Chromium, FFmpeg, temporary files และ native dependencies
- จำกัดจำนวน render พร้อมกันได้โดยไม่กระทบ API traffic
- retry เฉพาะ render stage โดยไม่สร้าง script/TTS ซ้ำ
- pin Hyperframes/Chrome/font image แยกจาก application release
- เก็บ renderer เดิมเป็น fallback หรือใช้ทำ A/B comparison
- scale worker ตาม queue depth และ hardware profile

_นี่เป็นข้อเสนอเชิงสถาปัตยกรรมที่อนุมานจาก capability ของ Hyperframes; ต้องเทียบกับระบบ queue/storage ของ `external integration client` จริง_

### Three-Phase Adoption Path

#### Phase 1: CLI Subprocess Proof of Concept

สร้าง composition project แบบคงที่หนึ่งชุด แล้วให้ pipeline เขียน `variables.json` และเรียก:

```bash
npx hyperframes lint
npx hyperframes render \
  --variables-file ./variables.json \
  --strict-variables \
  --docker \
  --workers 1 \
  --quality standard \
  --output ./output.mp4
```

จุดประสงค์คือพิสูจน์ visual quality, Thai typography, captions, audio sync, render time และ resource usage โดยยังไม่เขียน custom service

ข้อจำกัดคือ subprocess error parsing, cancellation, progress reporting และ package installation control จะหยาบกว่า API integration จึงไม่ควรเป็นปลายทางระยะยาวเมื่อปริมาณงานเพิ่มขึ้น

#### Phase 2: Queue-Driven Producer Worker

สร้าง Node.js worker ที่ใช้ two-step API:

```ts
import { createRenderJob, executeRenderJob } from "@hyperframes/producer";

const renderJob = createRenderJob({
  fps: 30,
  quality: "standard",
  format: "mp4",
  workers: 2,
});

await executeRenderJob(
  renderJob,
  compositionProjectDir,
  outputFile,
);
```

Producer export รองรับ `ProgressCallback`, `RenderStatus`, cancellation error และ observability summary จึงเชื่อมกับ job status และ metrics ของระบบได้โดยตรง

worker ควรทำงานตามลำดับ:

1. claim queue message ด้วย visibility timeout/lease
2. ดาวน์โหลด immutable render bundle
3. verify checksums และ job schema
4. lint composition
5. render ไป temporary output
6. ตรวจ output ด้วย FFprobe และ checkpoint frames
7. upload แบบ atomic ไป object storage
8. emit completion event แล้ว acknowledge message

#### Phase 3: Distributed Rendering Only When Proven Necessary

ถ้า single-container workers ไม่ทัน SLA ให้พิจารณา `@hyperframes/aws-lambda` ซึ่งใช้ Step Functions:

`Plan -> Map(N) RenderChunk -> Assemble`

ระบบใช้ S3 เก็บ plan tarball, chunk outputs และ final MP4 พร้อม SDK สำหรับ `deploySite`, `renderToLambda` และ `getRenderProgress`

ไม่แนะนำให้เริ่มที่ phase นี้ เพราะเพิ่ม IAM, Step Functions, S3 lifecycle, chunk recovery, cost accounting และ distributed debugging โดยไม่จำเป็นสำหรับปริมาณงานเริ่มต้น

_ความเชื่อมั่น: สูงสำหรับ API; สูงสำหรับลำดับ adoption recommendation_

_แหล่งข้อมูล: https://github.com/heygen-com/hyperframes/blob/main/packages/aws-lambda/README.md_

### Proposed Render Job Contract

business domain ไม่ควรส่ง HTML อิสระเข้า queue โดยตรง ควรส่ง **versioned render job contract** แล้วให้ trusted compiler สร้าง composition bundle

```json
{
  "schemaVersion": "1.0",
  "jobId": "vid_01...",
  "campaignId": "cmp_01...",
  "template": {
    "id": "product-video-v1",
    "version": "1.3.0",
    "orientation": "portrait"
  },
  "content": {
    "hook": "ลดเวลาจัดโต๊ะทำงานใน 30 วินาที",
    "productName": "Example Product",
    "benefits": ["...", "...", "..."],
    "priceText": "฿990",
    "cta": "ดูรายละเอียดที่ลิงก์"
  },
  "assets": {
    "heroImage": {
      "uri": "s3://.../hero.webp",
      "sha256": "..."
    },
    "voiceover": {
      "uri": "s3://.../voice.wav",
      "sha256": "..."
    },
    "captions": {
      "uri": "s3://.../captions.json",
      "sha256": "..."
    },
    "music": {
      "uri": "s3://.../music.wav",
      "sha256": "..."
    }
  },
  "render": {
    "fps": 30,
    "quality": "standard",
    "format": "mp4"
  },
  "idempotencyKey": "sha256:..."
}
```

contract ต้องเก็บ reference แบบ immutable หรือ content-addressed พร้อม checksum เพื่อให้ retry ได้ output เดิม และควรบันทึก template version, Hyperframes version, container image digest, font pack version และ render configuration ไว้ใน artifact metadata

### Mapping Product Data to Composition Variables

Hyperframes มี typed composition variables ที่ประกาศบน `<html>` และรับค่า top-level ผ่าน `--variables` หรือ `--variables-file` ได้ จึงเหมาะกับ product template โดยตรง

ตัวแปรที่ควรมี:

- `hook`
- `productName`
- `priceText`
- `cta`
- `heroImage`
- `voiceover`
- `music`
- `brandPrimary`
- `brandAccent`
- `captionStyle`
- `offerBadge`

ควรใช้ `--strict-variables` ในทุก automated render เพื่อให้ typo, undeclared keys, type mismatch และ enum out-of-range ทำให้ job fail ก่อน render แทนการสร้างวิดีโอผิดข้อมูล

ข้อจำกัดสำคัญ:

- dimensions และ fps ไม่ใช่ runtime variables
- output format/quality เป็น render configuration
- sub-composition variables ต้องส่งผ่าน `data-variable-values`
- variable ที่เปลี่ยน media duration ต้องเขียน `data-duration` ลง live DOM ก่อน probe phase

แนะนำแยก template ตาม orientation เช่น `portrait`, `landscape`, `square` แทนการพยายามเปลี่ยน dimensions ด้วย variables

_ความเชื่อมั่น: สูง_

_แหล่งข้อมูล: https://hyperframes.heygen.com/concepts/variables_

### API and Event Design

สำหรับ application API ควรเปิด interface ของโดเมนเรา ไม่ควร expose Hyperframes API ตรง:

```text
POST /video-jobs
GET  /video-jobs/{jobId}
POST /video-jobs/{jobId}/cancel
POST /video-jobs/{jobId}/retry
GET  /video-jobs/{jobId}/artifacts
```

สถานะขั้นต่ำ:

```text
queued
preparing_assets
compiling
validating
rendering
verifying
uploading
succeeded
failed
cancelled
```

events ควรมี `jobId`, `attempt`, `stage`, `progress`, `timestamp`, `rendererVersion` และ structured error code ส่วน SSE ของ producer (`POST /render/stream`) เหมาะสำหรับส่ง progress ภายใน worker หรือหน้า operator แต่ durable state ต้องบันทึกในฐานข้อมูล/event store ของระบบเราเอง

Producer server มี endpoint:

- `POST /render`
- `POST /render/stream`
- `POST /lint`
- `GET /health`
- `GET /outputs/:token`
- `GET /render/queue`

หาก deploy producer server แยก ควรวางไว้หลัง private network/service authentication และไม่เผย endpoint render สู่ public internet

_ความเชื่อมั่น: สูงสำหรับ producer endpoints; ปานกลางสำหรับ API ของระบบเรา_

_แหล่งข้อมูล: https://hyperframes.heygen.com/packages/producer_

_แหล่งข้อมูล: https://hyperframes.heygen.com/guides/rendering_

### Queue, Idempotency, Retry, and Backpressure

render เป็นงานหนักและใช้เวลานาน จึงควรใช้ at-least-once delivery ร่วมกับ idempotency:

- deduplicate ด้วย `idempotencyKey`
- output path ต้องผูกกับ job/attempt หรือ content hash
- upload final artifact แบบ temporary key แล้ว promote/rename เมื่อ verify ผ่าน
- retry เฉพาะ transient failures เช่น browser crash, timeout, asset fetch และ storage
- ไม่ retry validation error หรือ invalid composition จนกว่าจะมี input/template version ใหม่
- ใช้ dead-letter queue หลังเกิน attempt limit
- heartbeat/lease renewal ระหว่าง render
- จำกัด `workers` ต่อ job และ concurrent jobs ต่อ host แยกกัน

Hyperframes ระบุว่า worker หนึ่งตัวใช้ RAM ประมาณ 256 MB บวก CPU อย่างมีนัยสำคัญ และ producer server มี request-level semaphore ค่าเริ่มต้นสอง concurrent renders ดังนั้น capacity planning ต้องคิด:

`concurrent jobs x workers per job x Chrome overhead + FFmpeg + source media buffers`

สำหรับเริ่มต้น แนะนำ `1 concurrent render x 1-2 workers` ต่อ container แล้ว benchmark ก่อนเพิ่ม concurrency

_ความเชื่อมั่น: สูง_

_แหล่งข้อมูล: https://hyperframes.heygen.com/guides/rendering_

### Asset Interoperability and Storage

Producer รองรับ asset ภายใน project และ external local paths โดย copy/rewrite ไปใต้ compile directory แต่ production pipeline ควร materialize remote assets ลง working directory ก่อน render เพราะ:

- ลด SSRF และ network nondeterminism
- ตรวจ MIME, size, duration, dimensions และ checksum ได้
- retry โดยไม่ดาวน์โหลด vendor URL ที่อาจหมดอายุ
- ทำ cache ตาม content hash
- ทำให้ Docker worker ปิด outbound network ระหว่าง render ได้

asset preparation contract ควร normalize:

- images: dimensions, orientation, color profile, alpha และ format
- video: codec, fps, keyframe interval, dimensions, audio presence
- voice/music: sample rate, channel layout, loudness และ duration
- captions: word/segment timestamps ใน canonical JSON
- fonts: approved local files พร้อม license metadata

Hyperframes producer จะ extract audio จาก video/audio elements, ใช้ volume/media offsets และ mix เข้า output แต่ business-level ducking, loudness targets และ music licensing ควรถูกกำหนดก่อน composition หรือผ่าน template policy ของเรา

_ความเชื่อมั่น: สูง_

_แหล่งข้อมูล: https://hyperframes.heygen.com/packages/producer_

### Preview and Human Approval

ใช้ `@hyperframes/player` หรือ Studio แสดง composition ก่อน final render โดยใช้ render bundle และ variables เดียวกับ worker เพื่อลด preview/final mismatch

approval flow ที่แนะนำ:

1. compile composition bundle
2. lint และสร้าง preview
3. operator ตรวจข้อความ ราคา CTA safe areas และ caption timing
4. freeze job input hashes
5. render final ใน Docker
6. ตรวจ checkpoint frames และ media metadata
7. publish

local preview อาจต่างจาก production เพราะ Chrome, fonts, GPU และ subpixel rendering ดังนั้น final approval สำหรับงานสำคัญควรอ้างอิง draft render จาก container image เดียวกับ production ไม่ใช่ browser preview เพียงอย่างเดียว

_ความเชื่อมั่น: สูง_

_แหล่งข้อมูล: https://hyperframes.heygen.com/guides/rendering_

### Security Integration Patterns

HTML/JavaScript composition เป็น executable content จึงต้องใช้ controls ต่อไปนี้:

- template code มาจาก trusted, version-controlled registry
- LLM สร้างเฉพาะ structured variables หรือ constrained scene spec เป็นค่าเริ่มต้น
- หากอนุญาต LLM สร้าง HTML ต้องผ่าน static validation และ render ใน disposable sandbox
- container ใช้ non-root user, read-only root filesystem และ per-job writable temp directory
- จำกัด CPU, RAM, PID, output size และ wall-clock timeout
- ปิด host mounts, Docker socket และ cloud metadata access
- ปิด outbound network ระหว่าง render หรือใช้ strict allowlist
- sanitize file paths และไม่รับ arbitrary `file://` references
- เก็บ secrets นอก composition bundle
- scan downloaded media และตรวจ MIME จาก bytes ไม่ใช่นามสกุล

Producer มี file server และรองรับ external assets แต่ไม่ได้แทนที่ security boundary ของระบบเรา การเปิด producer endpoint ให้รับ arbitrary project bundle โดยไม่มี sandbox ถือว่ามีความเสี่ยงสูง

_ความเชื่อมั่น: สูง_

### Integration Decision

**ข้อเสนอหลัก:** ใช้ Hyperframes เป็น renderer หลัง queue โดยเริ่มจาก CLI Docker PoC แล้วเปลี่ยนเป็น `@hyperframes/producer` Node worker เมื่อ template และ benchmark ผ่าน

**ไม่แนะนำในระยะแรก:**

- ฝัง `@hyperframes/engine` โดยตรง
- ให้ LLM ส่ง arbitrary HTML เข้าสู่ production renderer
- เริ่มด้วย AWS Lambda distributed rendering
- render จาก remote URLs/CDNs โดยตรง
- expose producer HTTP server สู่ public network

**เกณฑ์ผ่าน PoC:**

- วิดีโอแนวตั้ง 30-60 วินาที render สำเร็จอย่างน้อย 99% ในชุดทดสอบ
- Thai text/captions ไม่ล้น ไม่เพี้ยน และ sync อยู่ใน tolerance
- retry จาก input เดิมได้ artifact ที่เหมือนเดิมใน Docker
- render time และต้นทุนต่อชิ้นไม่เกินงบที่กำหนด
- browser crash ไม่ทำให้ queue ค้างหรือ duplicate publish
- renderer เดิมสามารถรับช่วงต่อได้เมื่อ Hyperframes job ล้มเหลว

## Architectural Patterns and PoC Design

### PoC Objective

สร้างบริการใหม่แยกจาก `external integration client` รันด้วย Docker Compose และมีความสามารถ:

- รับ structured video job ผ่าน HTTP API
- validate และเก็บ request ทุกชุดเพื่อ audit/debug
- queue งานโดยไม่ block API request
- สร้าง Hyperframes composition จาก trusted template
- render ผ่าน isolated worker ที่มี Chromium และ FFmpeg
- แสดง input, assets, timeline variables, validation, progress, logs, errors และ output video ใน UI
- retry/cancel งานได้ในระดับ PoC
- เก็บข้อมูลและ artifacts หลัง restart

PoC นี้มีเป้าหมายพิสูจน์ integration และคุณภาพวิดีโอ ไม่ใช่สร้าง multi-tenant production platform เต็มรูปแบบ

### Recommended System Architecture

ใช้ **modular monolith with an out-of-process worker**: codebase TypeScript เดียว มี domain model และ database เดียว แต่แยก API/UI process ออกจาก render worker

```text
                         Docker Compose

  external integration client
             |
             | POST /api/v1/render-jobs
             | X-API-Key + Idempotency-Key
             v
  +-----------------------+        +----------------------+
  | app                   |        | worker               |
  | Hono API              |        | BullMQ consumer      |
  | React/Vite UI         |        | asset downloader     |
  | SSE job events        |        | template compiler    |
  | static artifact API   |        | Hyperframes producer |
  +-----------+-----------+        +----------+-----------+
              |                               |
              +---------------+---------------+
                              |
                 +------------+------------+
                 |                         |
         +-------v--------+        +-------v--------+
         | PostgreSQL     |        | Redis          |
         | jobs/events/   |        | queue/progress |
         | assets/logs    |        | locks/retries  |
         +----------------+        +----------------+
                              |
                       +------v------+
                       | artifacts   |
                       | named volume|
                       +-------------+
```

Services ใน `compose.yaml`:

| Service | หน้าที่ | Expose to host |
|---|---|---|
| `app` | REST API, SSE, UI และ artifact streaming | `8080` |
| `worker` | compile/lint/render/verify | ไม่ expose |
| `postgres` | durable job metadata และ event history | ไม่ exposeโดย default |
| `redis` | BullMQ queue, progress และ distributed lock | ไม่ exposeโดย default |

`app` และ `worker` ควร build จาก image เดียวกันแต่ใช้ command ต่างกัน ลด version skew และ duplication ส่วน worker image ต้องมี Node.js 22, pinned Hyperframes, Chrome/Chromium, FFmpeg, FFprobe และฟอนต์ไทย

_ข้อเสนอนี้เป็น architecture สำหรับ PoC ของเรา ไม่ใช่ architecture ที่ Hyperframes บังคับ_

### Why This Shape

#### API and UI in One App Service

PoC ไม่ต้องมี frontend deployment แยก ให้ Vite build React UI เป็น static assets แล้ว Hono serve ทั้ง API และ UI จาก port เดียว:

- ไม่มี CORS ระหว่าง UI กับ API
- deploy และเปิดใช้งานด้วย URL เดียว
- SSE และ video artifact อยู่ origin เดียวกัน
- ลดจำนวน container และ configuration

#### Separate Render Worker

แม้เป็น PoC ก็ต้องแยก worker เพราะ Chrome/FFmpeg ใช้ CPU/RAM สูงและ render อาจใช้เวลานาน การแยก process ทำให้:

- API ยังตอบสนองระหว่าง render
- restart worker โดยไม่ทำ UI/API ล่ม
- จำกัด concurrency เป็น `1` ได้ชัดเจน
- เห็น queue behavior และ retry ก่อน production
- วัด resource usage ของ renderer แยกจาก web application

#### PostgreSQL Plus Redis

PostgreSQL เป็น source of truth สำหรับ job, request payload, current state, event history, artifact metadata และ logs โดยเก็บ payload ที่มีโครงสร้างยืดหยุ่นใน `jsonb`

Redis ใช้เฉพาะ transient orchestration ผ่าน BullMQ:

- pending/active/delayed jobs
- retries และ backoff
- progress events
- worker lock และ stalled-job detection

ไม่เก็บข้อมูลสำคัญไว้เฉพาะ Redis เมื่อ worker เสร็จแต่ละ stage ต้องเขียน state/event ลง PostgreSQL

การใช้ทั้งสองตัวเพิ่ม container สองตัว แต่ทำให้ PoC ทดสอบพฤติกรรม asynchronous ที่ใกล้ production กว่า in-memory queue อย่างมาก

_แหล่งข้อมูล PostgreSQL JSON: https://www.postgresql.org/docs/current/functions-json.html_

### Technology Choices

| Layer | ทางเลือกสำหรับ PoC | เหตุผล |
|---|---|---|
| Runtime | Node.js 22 + TypeScript ESM | ตรงกับ Hyperframes runtime |
| API | Hono | Hyperframes producer ใช้ Hono และมี overhead ต่ำ |
| Validation | Zod หรือ TypeBox | versioned request schema และ readable errors |
| UI | React 19 + Vite | สอดคล้องกับ Hyperframes Studio stack แต่เบากว่า Next.js |
| Styling | Tailwind CSS | ทำ dashboard ได้เร็ว |
| Database | PostgreSQL | durable state, JSON payload และ query/filter |
| ORM/query | Drizzle ORM | schema/migration แบบ TypeScript และควบคุม SQL ชัด |
| Queue | Redis + BullMQ | retry, progress, concurrency และ stalled jobs |
| Renderer | `@hyperframes/producer` | programmatic render และ progress callback |
| Preview | `<hyperframes-player>` หรือ generated preview route | preview composition ก่อน/ระหว่าง final render |
| Storage | Docker named volume | เพียงพอสำหรับ single-host PoC |
| Verification | FFprobe + checkpoint thumbnails | ตรวจ metadata และ UI inspection |

ไม่ควรฝัง Hyperframes Studio ทั้งชุดใน PoC รุ่นแรก เพราะ Studio เป็น editor ที่ใหญ่และยัง evolving UI รุ่นแรกควรเป็น operational dashboard และใช้ Player สำหรับ preview

_แหล่งข้อมูล: https://github.com/heygen-com/hyperframes/blob/main/packages/player/package.json_

_แหล่งข้อมูล: https://github.com/heygen-com/hyperframes/blob/main/packages/studio/package.json_

### Docker Compose Topology

รูปแบบ Compose เป้าหมาย:

```yaml
services:
  app:
    build: .
    command: ["node", "dist/app.js"]
    ports:
      - "8080:8080"
    depends_on:
      postgres:
        condition: service_healthy
      redis:
        condition: service_healthy
    volumes:
      - artifacts:/data/artifacts

  worker:
    build: .
    command: ["node", "dist/worker.js"]
    init: true
    shm_size: "2gb"
    depends_on:
      postgres:
        condition: service_healthy
      redis:
        condition: service_healthy
    volumes:
      - artifacts:/data/artifacts
    environment:
      RENDER_CONCURRENCY: "1"
      HYPERFRAMES_WORKERS: "1"

  postgres:
    image: postgres:18
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U app -d video_poc"]
    volumes:
      - postgres-data:/var/lib/postgresql/data

  redis:
    image: redis:8-alpine
    command: ["redis-server", "--appendonly", "yes"]
    healthcheck:
      test: ["CMD", "redis-cli", "ping"]
    volumes:
      - redis-data:/data

volumes:
  artifacts:
  postgres-data:
  redis-data:
```

Compose ต้องใช้ healthchecks กับ `depends_on.condition: service_healthy` เพราะ startup order ธรรมดารอเพียง container running ไม่ได้รอ service พร้อมรับ connection และ named volumes ใช้เก็บข้อมูลข้าม container recreation

ค่าจริงของ image tag ต้อง pin เป็น exact version/digest ใน implementation ไม่ใช้ `latest`

_แหล่งข้อมูล: https://docs.docker.com/compose/how-tos/startup-order/_

_แหล่งข้อมูล: https://docs.docker.com/reference/compose-file/volumes/_

### Container Image Architecture

ใช้ multi-stage Dockerfile:

1. `deps`: install locked Node dependencies
2. `build`: compile API, UI และ worker
3. `runtime-base`: Node.js 22 + FFmpeg/FFprobe + Chrome dependencies + Thai fonts
4. `runtime`: copy dist, templates และ migrations

ข้อกำหนด worker:

- `tini` หรือ Compose `init: true` เพื่อ reap Chrome/FFmpeg child processes
- `/dev/shm` อย่างน้อยประมาณ 2 GB สำหรับ browser-heavy render
- working temp directory แยกต่อ job
- graceful shutdown เพื่อหยุดรับ queue และรอ/ยกเลิก render
- resource limits สำหรับ CPU/RAM ใน Compose profile ที่ใช้ benchmark
- ไม่ mount Docker socket
- ไม่ run privileged

Hyperframes Docker modeให้ reproducibility สูง แต่ถ้า worker ของเราอยู่ใน container อยู่แล้ว ไม่ควรใช้ Docker-in-Docker เพื่อสั่ง `hyperframes render --docker` ภายใน worker ให้ pin Chrome, FFmpeg, fonts และ Hyperframes ใน worker image แล้วเรียก producer API โดยตรง

### API Architecture

#### External API Used by Vela Operations Platform

```text
POST   /api/v1/render-jobs
GET    /api/v1/render-jobs/{id}
GET    /api/v1/render-jobs/{id}/events
POST   /api/v1/render-jobs/{id}/cancel
POST   /api/v1/render-jobs/{id}/retry
GET    /api/v1/render-jobs/{id}/artifacts
GET    /api/v1/render-jobs/{id}/preview
GET    /api/v1/health
```

ตัวอย่าง request:

```json
{
  "schemaVersion": "1.0",
  "source": {
    "system": "external integration client",
    "contentId": "content_123",
    "campaignId": "campaign_456"
  },
  "template": {
    "id": "product-video-v1",
    "version": "1.0.0",
    "orientation": "portrait"
  },
  "content": {
    "hook": "โต๊ะรกทุกวันใช่ไหม?",
    "productName": "Example Organizer",
    "benefits": [
      "หยิบของง่าย",
      "ประหยัดพื้นที่",
      "ติดตั้งเร็ว"
    ],
    "priceText": "฿990",
    "cta": "ดูสินค้าที่ลิงก์"
  },
  "assets": {
    "heroImageUrl": "https://approved-source.example/item.webp",
    "voiceoverUrl": "https://approved-source.example/voice.wav",
    "captionsUrl": "https://approved-source.example/captions.json",
    "musicUrl": "https://approved-source.example/music.wav"
  },
  "render": {
    "fps": 30,
    "quality": "draft"
  }
}
```

Headers:

```text
X-API-Key: <shared-poc-key>
Idempotency-Key: <content-id + input-version>
X-Request-Id: <trace-id>
```

`POST` ตอบ `202 Accepted` พร้อม `jobId`, `statusUrl`, `eventsUrl` และ `uiUrl` ห้ามรอ render จบใน request เดียว

### Internal Worker Stages

```text
queued
  -> downloading_assets
  -> validating_assets
  -> compiling_composition
  -> linting
  -> rendering
  -> verifying
  -> generating_thumbnails
  -> completed
```

terminal states:

```text
completed
failed
cancelled
```

แต่ละ stage:

- update `render_jobs.status`
- append immutable `job_events` row
- publish progress ไป Redis/SSE
- เขียน structured log พร้อม `jobId`, `attempt`, `stage`

Worker ใช้ trusted template จาก image เช่น:

```text
/app/templates/product-video-v1/1.0.0/
  index.html
  compositions/
  styles/
  fonts/
  template.schema.json
```

job-specific bundle:

```text
/data/artifacts/jobs/<job-id>/attempt-1/
  request.json
  assets/
  composition/
  logs/
  thumbnails/
  output/
    video.mp4
    metadata.json
```

### Data Architecture

ตารางขั้นต่ำ:

#### `render_jobs`

- `id`
- `external_content_id`
- `campaign_id`
- `idempotency_key`
- `schema_version`
- `template_id`
- `template_version`
- `status`
- `progress`
- `current_stage`
- `request_payload jsonb`
- `normalized_payload jsonb`
- `error_code`
- `error_message`
- `attempt_count`
- `created_at`, `started_at`, `completed_at`, `updated_at`

#### `job_events`

- `id`
- `job_id`
- `attempt`
- `event_type`
- `stage`
- `progress`
- `message`
- `data jsonb`
- `created_at`

#### `job_assets`

- `id`
- `job_id`
- `kind`
- `source_url`
- `local_path`
- `sha256`
- `mime_type`
- `size_bytes`
- `width`, `height`, `duration_ms`
- `validation_status`

#### `job_artifacts`

- `id`
- `job_id`
- `kind`
- `path`
- `mime_type`
- `size_bytes`
- `sha256`
- `metadata jsonb`
- `created_at`

สำหรับ PoC logs สามารถอยู่ใน `job_events.data` และไฟล์ text ต่อ job ก่อน ยังไม่จำเป็นต้องติดตั้ง Loki/Elastic

### UI Information Architecture

#### Dashboard

- counters: queued, rendering, completed, failed
- queue depth และ active worker
- recent jobs
- average render duration
- success/failure rate
- worker/DB/Redis health

#### Jobs List

- filter ตาม status, content ID, campaign ID, template และ date
- progress bar, current stage, attempts, duration
- retry/cancel actions

#### Job Detail

tabs:

1. **Overview**: status, source IDs, timestamps, template/render config
2. **Input**: original JSON และ normalized JSON พร้อม schema errors
3. **Assets**: thumbnails/player, URL, checksum, dimensions, duration, validation
4. **Composition**: resolved variables, generated HTML tree และ lint findings
5. **Preview**: Hyperframes player หรือ iframe ของ compiled composition
6. **Progress**: stage timeline และ frame progress
7. **Logs**: structured events, search และ error details
8. **Output**: HTML5 video, metadata, thumbnails, file size และ download

#### New Test Job

UI มี form/JSON editor เพื่อส่ง test job โดยไม่ต้องผ่าน `external integration client` ช่วยทดสอบ template และ renderer แบบ isolated

### Preview Architecture

PoC รองรับ preview สองแบบ:

- **Live composition preview**: serve compiled composition ผ่าน authenticated route แล้ว embed `<hyperframes-player>`
- **Draft video preview**: worker render `quality: draft` แล้ว UI เล่น MP4

Live preview เร็วกว่าแต่ environment อาจต่างจาก worker final render ส่วน draft MP4 แม่นกว่า ควรแสดงทั้งสองอย่างใน job detail เมื่อมี

### State and Event Communication

API response ใช้ REST ส่วน UI progress ใช้ SSE:

```text
GET /api/v1/render-jobs/{id}/events/stream
```

SSE event types:

```text
job.queued
job.stage.changed
job.progress
job.log
job.completed
job.failed
job.cancelled
```

BullMQ progress event ไม่ควรส่งตรงไป browser แบบไม่มี persistence `app` ต้องอ่าน/subscribe แล้วบันทึก event สำคัญลง PostgreSQL เพื่อให้ refresh UI แล้วยังเห็น history

WebSocket ไม่จำเป็นสำหรับ PoC เพราะ UI รับข้อมูลทางเดียวเป็นหลักและ SSE รองรับ reconnect ได้ง่ายกว่า

### Security Architecture

สำหรับ PoC:

- API ใช้ shared API key แยกจาก UI session
- UI ใช้ Basic Auth หรือ single admin password
- ไม่ expose PostgreSQL/Redis ports ออก host
- จำกัด request body และ asset count/size
- allowlist `http/https` asset origins หรือใช้ pre-signed URLs
- resolve DNS แล้ว block private/link-local/metadata IP เพื่อป้องกัน SSRF
- download assets ก่อน render และปิด outbound network ใน render phase
- template เป็น read-only และมาจาก image เท่านั้น
- sanitize artifact path ทุกจุด
- redact API keys, signed query strings และ secrets ใน logs/UI
- ตั้ง timeouts สำหรับ download, compile และ render

PoC ยังไม่ควรรับ arbitrary HTML จาก `external integration client`; รับเฉพาะ typed content/assets และ template ID เท่านั้น

### Scalability and Performance Boundaries

ค่าเริ่มต้น:

- BullMQ worker concurrency: `1`
- Hyperframes frame workers: `1`
- render jobs active ต่อ host: `1`
- queue depth ไม่จำกัดเชิงเทคนิค แต่ UI เตือนเมื่อเกิน threshold
- draft quality สำหรับ test job
- standard quality สำหรับ approved PoC sample

เหตุผลคือ Hyperframes ระบุว่า Chrome worker แต่ละตัวใช้ RAM ประมาณ 256 MB บวก media/FFmpeg buffers และ multiple render requests จะคูณ worker processes กัน

metrics ขั้นต่ำ:

- queue wait time
- asset preparation duration
- lint duration
- capture duration
- encode duration
- total render duration
- frames per second of wall time
- peak worker RSS
- output size
- success/failure/retry count

เมื่อ PoC ผ่านจึง benchmark `concurrency=1/2` และ `workers=1/2/4` บนเครื่องเป้าหมาย

_แหล่งข้อมูล: https://hyperframes.heygen.com/guides/rendering_

### Reliability Patterns

- API transaction: insert job + enqueue marker ผ่าน outbox row หรือ enqueue หลัง commit พร้อม reconciliation loop
- idempotent create ด้วย unique constraint บน `idempotency_key`
- worker stage transitions ใช้ compare-and-set เพื่อกัน duplicate workers
- artifact เขียนชื่อชั่วคราวแล้ว rename เมื่อ verify สำเร็จ
- stale `rendering` job ถูกตรวจและ requeue เมื่อ worker heartbeat หาย
- retry transient error 2 ครั้งด้วย exponential backoff
- validation/template errors เป็น non-retryable
- cancellation ใช้ BullMQ removal ก่อน active; active render ใช้ AbortSignal
- container shutdown หยุด claim งานใหม่ก่อนรอ active job

Producer API มี `RenderCancelledError`, progress callback และ abort support ใน streaming path ซึ่งยืนยันว่า renderer รองรับ cancellation primitive ที่นำมาห่อใน worker ได้

_แหล่งข้อมูล: https://github.com/heygen-com/hyperframes/blob/main/packages/producer/src/server.ts_

### Operational Architecture

health endpoints:

```text
GET /api/v1/health/live
GET /api/v1/health/ready
GET /api/v1/system/status
```

`ready` ตรวจ DB และ Redis ส่วน system status เพิ่ม:

- worker heartbeat
- queue counts
- artifact volume free space
- Hyperframes version
- Chrome version
- FFmpeg version
- installed Thai font status

Docker Compose ใช้ service healthchecks และ `depends_on: condition: service_healthy` เพื่อป้องกัน startup race ส่วน dev-only tools เช่น database viewer อาจใส่ Compose profile `debug` โดยไม่ start ใน default stack

_แหล่งข้อมูล: https://docs.docker.com/compose/how-tos/startup-order/_

_แหล่งข้อมูล: https://docs.docker.com/compose/how-tos/profiles/_

### Explicit PoC Non-Goals

- user registration และ multi-tenant authorization
- distributed rendering/AWS Lambda
- Kubernetes
- autoscaling
- arbitrary user-authored HTML/JavaScript
- full timeline editor
- template marketplace
- cloud object storage
- advanced observability stack
- automatic social-platform publishing
- replacing the existing renderer before comparative evaluation

### Architectural Decision Summary

| Decision | Choice |
|---|---|
| Deployment | Single-host Docker Compose |
| Application style | Modular monolith + separate worker process |
| Public surface | One `app` port for API and UI |
| Persistence | PostgreSQL + named artifact volume |
| Queue | Redis/BullMQ |
| Rendering | `@hyperframes/producer` inside worker image |
| Templates | Trusted, versioned, read-only |
| Input | Typed JSON + approved asset URLs |
| Progress | PostgreSQL event history + SSE live updates |
| Preview | Hyperframes Player + draft MP4 |
| Concurrency | One job and one frame worker initially |
| Authentication | Shared API key + single admin UI auth |

สถาปัตยกรรมนี้เป็นจุดสมดุลสำหรับ PoC: เล็กพอให้พัฒนาและ debug ได้เร็ว แต่ทดสอบ API boundary, durable queue, render isolation, UI visibility และ retry behavior ที่จำเป็นก่อนตัดสินใจ production จริง
