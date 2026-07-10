import {
  Button,
  Callout,
  Card,
  CardBody,
  CardHeader,
  Divider,
  Grid,
  H1,
  H2,
  Pill,
  Row,
  Spacer,
  Stack,
  Stat,
  Table,
  Text,
  TextArea,
  TextInput,
  UsageBar,
  canvasTokens,
  canvasTokensLight,
  useCanvasState,
} from "cursor/canvas";

type ScreenId =
  | "login"
  | "operations"
  | "projects"
  | "new"
  | "input"
  | "plan"
  | "preview"
  | "revisions"
  | "renders"
  | "output"
  | "audit"
  | "workers"
  | "integrations"
  | "settings";

type Lang = "en" | "th";
type PreviewTheme = "dark" | "light";
type Colors = typeof canvasTokens;

type Copy = {
  toolbar: {
    title: string;
    subtitle: string;
    hint: string;
    reset: string;
    themeDark: string;
    themeLight: string;
    langEn: string;
    langTh: string;
    mockupBadge: string;
  };
  nav: {
    operations: string;
    pipeline: string;
    system: string;
    dashboard: string;
    projects: string;
    newSubmission: string;
    intake: string;
    scenePlan: string;
    previewApprove: string;
    revisions: string;
    render: string;
    outputQa: string;
    auditLog: string;
    workers: string;
    integrations: string;
    settings: string;
  };
  workflow: [string, string, string, string, string];
  common: {
    signOut: string;
    operator: string;
    workspace: string;
    open: string;
    view: string;
    submit: string;
    saveDraft: string;
    cancelRender: string;
    download: string;
    rotateToken: string;
    diff: string;
    preview: string;
    demoJump: string;
  };
  screens: Record<
    ScreenId,
    {
      title: string;
      [key: string]: string;
    }
  >;
};

const COPY: Record<Lang, Copy> = {
  en: {
    toolbar: {
      title: "Vela SaaS Console — Interactive Mockup",
      subtitle: "14 screens · readiness §12 + SaaS shell · SSOT",
      hint: "Demo: Operations → New submission → Approve → Render → Output",
      reset: "Reset tour",
      themeDark: "Dark",
      themeLight: "Light",
      langEn: "EN",
      langTh: "TH",
      mockupBadge: "SaaS PoC mockup",
    },
    nav: {
      operations: "Operations",
      pipeline: "Pipeline",
      system: "System",
      dashboard: "Dashboard",
      projects: "Projects",
      newSubmission: "New submission",
      intake: "Intake",
      scenePlan: "Scene plan",
      previewApprove: "Preview & approve",
      revisions: "Revisions",
      render: "Render",
      outputQa: "Output QA",
      auditLog: "Audit log",
      workers: "Workers",
      integrations: "Integrations",
      settings: "Workspace settings",
    },
    workflow: ["Intake", "Plan", "Approve", "Render", "Output"],
    common: {
      signOut: "Sign out",
      operator: "operator",
      workspace: "Acme Workspace",
      open: "Open",
      view: "View",
      submit: "Submit",
      saveDraft: "Save draft",
      cancelRender: "Cancel render",
      download: "Download portrait MP4",
      rotateToken: "Rotate token",
      diff: "Diff",
      preview: "Preview",
      demoJump: "Jump to output (demo)",
    },
    screens: {
      login: {
        title: "Vela",
        tagline:
          "Reviewed portrait video pipeline for content teams. Sign in to your workspace.",
        emailLabel: "Work email",
        emailPlaceholder: "you@company.com",
        sso: "Continue with SSO",
        devLabel: "Local dev (S0.9)",
        apiKey: "Sign in with API key",
        whyTitle: "Why teams choose Vela",
        why1: "Human approval gate before every final render — no surprise outputs.",
        why2: "Full API + CLI parity — automate without losing operator control.",
        why3: "Append-only revisions with sanitized audit trail.",
      },
      operations: {
        title: "Operations",
        newSubmission: "New submission",
        statInflight: "In flight",
        statAwaiting: "Awaiting approve",
        statRendering: "Rendering",
        statCompleted: "Completed (7d)",
        queue: "Operation queue",
        colOp: "Operation",
        colProject: "Project",
        colStatus: "Status",
        colUpdated: "Updated",
      },
      projects: {
        title: "Projects",
        newProject: "New project",
        colProject: "Project",
        colStatus: "Status",
        colRevision: "Revision",
        colOwner: "Owner",
      },
      new: {
        title: "New submission",
        cardHeader: "Structured intake · submission.schema.json",
        titleLabel: "Project title",
        briefLabel: "Creative brief",
        briefValue:
          "9:16 portrait spot for Thai market. Brand-safe, operator-reviewed before render.",
        localeLabel: "Target locale",
      },
      input: {
        title: "Submission intake",
        success: "Submitted · project acme-q3-launch created",
        assets: "Assets",
        validation: "Validation",
        schemaOk: "schema ok",
        schemaDetail: "All required fields present",
        continue: "Continue to scene plan",
        colFile: "File",
        colType: "Type",
        colStatus: "Status",
      },
      plan: {
        title: "Scene plan review",
        progress: "Generation progress",
        progressLeft: "Source revision rev_004",
        progressRight: "72% · est. 90s",
        outline: "Scene outline",
        openPreview: "Open preview when ready",
        colNum: "#",
        colScene: "Scene",
        colDuration: "Duration",
        colNotes: "Notes",
      },
      preview: {
        title: "Preview & approve",
        gate: "Hard gate — approving rev_004 authorizes final render. This is what ships.",
        player: "Portrait preview (9:16)",
        playerPlaceholder: "Preview player",
        findings: "Findings",
        parity: "parity ok",
        parityDetail: "Engine version matched",
        thai: "Thai glyphs",
        thaiDetail: "No clip warnings",
        font: "font fallback",
        fontDetail: "Noto Sans Thai loaded",
        confirm: "I confirm this revision is correct",
        approve: "Approve revision",
        compare: "Compare revisions",
      },
      revisions: {
        title: "Revision compare",
        subtitle: "Append-only history — no overwrite narrative",
        colRevision: "Revision",
        colCreated: "Created",
        colStatus: "Status",
      },
      renders: {
        title: "Render attempt",
      },
      output: {
        title: "Output QA",
        deliverable: "Deliverable",
        finalMp4: "Final MP4",
        qaChecks: "QA checks",
        colCheck: "Check",
        colResult: "Result",
      },
      audit: {
        title: "Sanitized audit log",
        colTime: "Time",
        colEvent: "Event",
        colActor: "Actor",
        colOp: "Operation ID",
      },
      workers: {
        title: "Workers",
        workerDetail: "Last heartbeat: 12s ago · queue depth: 1",
        adapterDetail: "HyperFrames adapter · pinned engine",
      },
      integrations: {
        title: "Integrations",
        colIntegration: "Integration",
        colStatus: "Status",
        colEnv: "Environment",
      },
      settings: {
        title: "Workspace settings",
        subtitle:
          "Pitch-facing SaaS shell — billing and multi-tenant admin deferred post-MVP",
        workspace: "Workspace",
        workspaceName: "Workspace name",
        region: "Region",
        apiAccess: "API access · admin only",
        colToken: "Token",
        colRole: "Role",
        colCreated: "Created",
      },
    },
  },
  th: {
    toolbar: {
      title: "Vela SaaS Console — Mockup แบบโต้ตอบ",
      subtitle: "14 หน้าจอ · readiness §12 + SaaS shell · SSOT",
      hint: "เส้นทาง demo: งานปฏิบัติการ → ส่งงานใหม่ → อนุมัติ → Render → ผลลัพธ์",
      reset: "เริ่มทัวร์ใหม่",
      themeDark: "มืด",
      themeLight: "สว่าง",
      langEn: "EN",
      langTh: "TH",
      mockupBadge: "Mockup SaaS PoC",
    },
    nav: {
      operations: "งานปฏิบัติการ",
      pipeline: "Pipeline",
      system: "ระบบ",
      dashboard: "แดชบอร์ด",
      projects: "โปรเจกต์",
      newSubmission: "ส่งงานใหม่",
      intake: "รับข้อมูล",
      scenePlan: "แผนฉาก",
      previewApprove: "พรีวิวและอนุมัติ",
      revisions: "เปรียบเทียบ revision",
      render: "Render",
      outputQa: "ตรวจ QA ผลลัพธ์",
      auditLog: "บันทึก audit",
      workers: "Workers",
      integrations: "การเชื่อมต่อ",
      settings: "ตั้งค่า workspace",
    },
    workflow: ["รับข้อมูล", "แผน", "อนุมัติ", "Render", "ผลลัพธ์"],
    common: {
      signOut: "ออกจากระบบ",
      operator: "operator",
      workspace: "Acme Workspace",
      open: "เปิด",
      view: "ดู",
      submit: "ส่ง",
      saveDraft: "บันทึกแบบร่าง",
      cancelRender: "ยกเลิก render",
      download: "ดาวน์โหลด MP4 แนวตั้ง",
      rotateToken: "หมุน token",
      diff: "Diff",
      preview: "พรีวิว",
      demoJump: "ไปหน้าผลลัพธ์ (demo)",
    },
    screens: {
      login: {
        title: "Vela",
        tagline:
          "Pipeline วิดีโอแนวตั้งที่มีการต review — เข้าสู่ workspace ของคุณ",
        emailLabel: "อีเมลองค์กร",
        emailPlaceholder: "you@company.com",
        sso: "เข้าด้วย SSO",
        devLabel: "Local dev (S0.9)",
        apiKey: "เข้าด้วย API key",
        whyTitle: "ทำไมทีมเลือก Vela",
        why1: "Hard gate อนุมัติก่อน render จริงทุกครั้ง — ไม่มี output ที่ไม่คาดคิด",
        why2: "API + CLI parity — automate ได้โดยไม่เสียการควบคุมของ operator",
        why3: "Revision แบบ append-only พร้อม audit ที่ sanitize แล้ว",
      },
      operations: {
        title: "งานปฏิบัติการ",
        newSubmission: "ส่งงานใหม่",
        statInflight: "กำลังดำเนินการ",
        statAwaiting: "รออนุมัติ",
        statRendering: "กำลัง render",
        statCompleted: "เสร็จ (7 วัน)",
        queue: "คิว operation",
        colOp: "Operation",
        colProject: "โปรเจกต์",
        colStatus: "สถานะ",
        colUpdated: "อัปเดต",
      },
      projects: {
        title: "โปรเจกต์",
        newProject: "โปรเจกต์ใหม่",
        colProject: "โปรเจกต์",
        colStatus: "สถานะ",
        colRevision: "Revision",
        colOwner: "เจ้าของ",
      },
      new: {
        title: "ส่งงานใหม่",
        cardHeader: "รับข้อมูลแบบ structured · submission.schema.json",
        titleLabel: "ชื่อโปรเจกต์",
        briefLabel: "Creative brief",
        briefValue:
          "วิดีโอ 9:16 สำหรับตลาดไทย ปลอดภัยตาม brand — operator review ก่อน render",
        localeLabel: "Locale เป้าหมาย",
      },
      input: {
        title: "รับข้อมูล submission",
        success: "ส่งแล้ว · สร้างโปรเจกต์ acme-q3-launch",
        assets: "ไฟล์",
        validation: "การตรวจสอบ",
        schemaOk: "schema ok",
        schemaDetail: "ฟิลด์ที่จำเป็นครบ",
        continue: "ไปแผนฉาก",
        colFile: "ไฟล์",
        colType: "ประเภท",
        colStatus: "สถานะ",
      },
      plan: {
        title: "ต review แผนฉาก",
        progress: "ความคืบหน้าการ generate",
        progressLeft: "Source revision rev_004",
        progressRight: "72% · ประมาณ 90 วิ",
        outline: "โครงฉาก",
        openPreview: "เปิดพรีวิวเมื่อพร้อม",
        colNum: "#",
        colScene: "ฉาก",
        colDuration: "ระยะเวลา",
        colNotes: "หมายเหตุ",
      },
      preview: {
        title: "พรีวิวและอนุมัติ",
        gate: "Hard gate — อนุมัติ rev_004 คืออนุญาตให้ render จริง สิ่งนี้คือสิ่งที่ส่งมอบ",
        player: "พรีวิวแนวตั้ง (9:16)",
        playerPlaceholder: "ตัวเล่นพรีวิว",
        findings: "ผลตรวจ",
        parity: "parity ok",
        parityDetail: "Engine version ตรงกัน",
        thai: "Thai glyphs",
        thaiDetail: "ไม่มี clip warning",
        font: "font fallback",
        fontDetail: "โหลด Noto Sans Thai แล้ว",
        confirm: "ยืนยันว่า revision นี้ถูกต้อง",
        approve: "อนุมัติ revision",
        compare: "เปรียบเทียบ revision",
      },
      revisions: {
        title: "เปรียบเทียบ revision",
        subtitle: "ประวัติ append-only — ไม่มี narrative การ overwrite",
        colRevision: "Revision",
        colCreated: "สร้างเมื่อ",
        colStatus: "สถานะ",
      },
      renders: {
        title: "การ render",
      },
      output: {
        title: "ตรวจ QA ผลลัพธ์",
        deliverable: "ไฟล์ส่งมอบ",
        finalMp4: "MP4 ฉบับสมบูรณ์",
        qaChecks: "รายการ QA",
        colCheck: "รายการ",
        colResult: "ผล",
      },
      audit: {
        title: "บันทึก audit (sanitize แล้ว)",
        colTime: "เวลา",
        colEvent: "เหตุการณ์",
        colActor: "ผู้ทำ",
        colOp: "Operation ID",
      },
      workers: {
        title: "Workers",
        workerDetail: "Heartbeat ล่าสุด: 12 วิที่แล้ว · คิว: 1",
        adapterDetail: "HyperFrames adapter · engine ที่ pin แล้ว",
      },
      integrations: {
        title: "การเชื่อมต่อ",
        colIntegration: "การเชื่อมต่อ",
        colStatus: "สถานะ",
        colEnv: "สภาพแวดล้อม",
      },
      settings: {
        title: "ตั้งค่า workspace",
        subtitle:
          "Shell SaaS สำหรับ pitch — billing และ multi-tenant admin เลื่อนหลัง MVP",
        workspace: "Workspace",
        workspaceName: "ชื่อ workspace",
        region: "Region",
        apiAccess: "API access · admin เท่านั้น",
        colToken: "Token",
        colRole: "Role",
        colCreated: "สร้างเมื่อ",
      },
    },
  },
};

const WORKFLOW_IDS: ScreenId[] = ["input", "plan", "preview", "renders", "output"];

function pickColors(theme: PreviewTheme): Colors {
  return theme === "dark" ? canvasTokens : canvasTokensLight;
}

function buildNav(copy: Copy) {
  return [
    {
      group: copy.nav.operations,
      items: [
        { id: "operations" as ScreenId, label: copy.nav.dashboard },
        { id: "projects" as ScreenId, label: copy.nav.projects },
      ],
    },
    {
      group: copy.nav.pipeline,
      items: [
        { id: "new" as ScreenId, label: copy.nav.newSubmission },
        { id: "input" as ScreenId, label: copy.nav.intake },
        { id: "plan" as ScreenId, label: copy.nav.scenePlan },
        { id: "preview" as ScreenId, label: copy.nav.previewApprove },
        { id: "revisions" as ScreenId, label: copy.nav.revisions },
        { id: "renders" as ScreenId, label: copy.nav.render },
        { id: "output" as ScreenId, label: copy.nav.outputQa },
        { id: "audit" as ScreenId, label: copy.nav.auditLog },
      ],
    },
    {
      group: copy.nav.system,
      items: [
        { id: "workers" as ScreenId, label: copy.nav.workers },
        { id: "integrations" as ScreenId, label: copy.nav.integrations },
        { id: "settings" as ScreenId, label: copy.nav.settings },
      ],
    },
  ];
}

function Toolbar({
  copy,
  lang,
  setLang,
  previewTheme,
  setPreviewTheme,
  onReset,
}: {
  copy: Copy;
  lang: Lang;
  setLang: (l: Lang) => void;
  previewTheme: PreviewTheme;
  setPreviewTheme: (t: PreviewTheme) => void;
  onReset: () => void;
}) {
  return (
    <Stack gap={8}>
      <Row gap={8} align="center" wrap>
        <H2 style={{ margin: 0 }}>{copy.toolbar.title}</H2>
        <Spacer />
        <Pill active={previewTheme === "dark"} onClick={() => setPreviewTheme("dark")}>
          {copy.toolbar.themeDark}
        </Pill>
        <Pill active={previewTheme === "light"} onClick={() => setPreviewTheme("light")}>
          {copy.toolbar.themeLight}
        </Pill>
        <Pill active={lang === "en"} onClick={() => setLang("en")}>
          {copy.toolbar.langEn}
        </Pill>
        <Pill active={lang === "th"} onClick={() => setLang("th")}>
          {copy.toolbar.langTh}
        </Pill>
        <Button variant="ghost" onClick={onReset}>
          {copy.toolbar.reset}
        </Button>
      </Row>
      <Text size="small" tone="secondary">
        {copy.toolbar.subtitle}
      </Text>
      <Text size="small" tone="tertiary">
        {copy.toolbar.hint}
      </Text>
    </Stack>
  );
}

function Shell({
  screen,
  setScreen,
  copy,
  colors,
  children,
}: {
  screen: ScreenId;
  setScreen: (s: ScreenId) => void;
  copy: Copy;
  colors: Colors;
  children: ReturnType<typeof ScreenRouter>;
}) {
  const nav = buildNav(copy);
  const inPipeline = WORKFLOW_IDS.includes(screen);
  const workflowIdx = WORKFLOW_IDS.indexOf(screen);

  if (screen === "login") {
    return children;
  }

  return (
    <div
      style={{
        display: "flex",
        minHeight: 560,
        background: colors.bg.editor,
        color: colors.text.primary,
        fontFamily: "system-ui, sans-serif",
        borderRadius: 8,
        border: `1px solid ${colors.stroke.secondary}`,
        overflow: "hidden",
      }}
    >
      <aside
        style={{
          width: 220,
          flexShrink: 0,
          background: colors.bg.chrome,
          borderRight: `1px solid ${colors.stroke.secondary}`,
          padding: "12px 0",
        }}
      >
        <div style={{ padding: "0 16px 12px" }}>
          <div style={{ fontWeight: 600, fontSize: 18 }}>Vela</div>
          <div style={{ fontSize: 12, color: colors.text.tertiary }}>
            {copy.common.workspace}
          </div>
        </div>
        <Divider />
        <Stack gap={12} style={{ padding: "12px 8px" }}>
          {nav.map((g) => (
            <Stack gap={4} key={g.group}>
              <div
                style={{
                  fontSize: 10,
                  fontWeight: 600,
                  color: colors.text.quaternary,
                  padding: "0 8px",
                  textTransform: "uppercase",
                  letterSpacing: 0.5,
                }}
              >
                {g.group}
              </div>
              {g.items.map((item) => (
                <Button
                  key={item.id}
                  variant={screen === item.id ? "secondary" : "ghost"}
                  onClick={() => setScreen(item.id)}
                  style={{
                    justifyContent: "flex-start",
                    width: "100%",
                    fontWeight: screen === item.id ? 600 : 400,
                  }}
                >
                  {item.label}
                </Button>
              ))}
            </Stack>
          ))}
        </Stack>
      </aside>

      <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>
        <header
          style={{
            display: "flex",
            alignItems: "center",
            gap: 12,
            padding: "10px 20px",
            borderBottom: `1px solid ${colors.stroke.secondary}`,
            background: colors.bg.chrome,
          }}
        >
          <Pill size="sm">{copy.toolbar.mockupBadge}</Pill>
          <Spacer />
          <Pill size="sm" active>
            {copy.common.operator}
          </Pill>
          <span style={{ fontSize: 12 }}>Kasem T.</span>
          <Button variant="ghost" onClick={() => setScreen("login")}>
            {copy.common.signOut}
          </Button>
        </header>

        {inPipeline && workflowIdx >= 0 && (
          <div
            style={{
              padding: "10px 20px",
              borderBottom: `1px solid ${colors.stroke.tertiary}`,
              background: colors.fill.quaternary,
            }}
          >
            <Row gap={8} align="center">
              <span style={{ fontSize: 12, fontWeight: 600 }}>
                Project acme-q3-launch
              </span>
              <Spacer />
              {copy.workflow.map((label, i) => (
                <Row gap={4} align="center" key={WORKFLOW_IDS[i]}>
                  <Pill size="sm" active={i === workflowIdx}>
                    {label}
                  </Pill>
                  {i < copy.workflow.length - 1 && (
                    <span style={{ color: colors.text.quaternary }}>→</span>
                  )}
                </Row>
              ))}
            </Row>
          </div>
        )}

        <main style={{ flex: 1, padding: 20, overflow: "auto" }}>{children}</main>
      </div>
    </div>
  );
}

function LoginScreen({
  setScreen,
  copy,
  colors,
}: {
  setScreen: (s: ScreenId) => void;
  copy: Copy;
  colors: Colors;
}) {
  const s = copy.screens.login;
  return (
    <div
      style={{
        minHeight: 560,
        display: "flex",
        background: colors.bg.editor,
        color: colors.text.primary,
        borderRadius: 8,
        border: `1px solid ${colors.stroke.secondary}`,
        overflow: "hidden",
      }}
    >
      <div
        style={{
          flex: 1,
          padding: 48,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          maxWidth: 420,
          margin: "0 auto",
        }}
      >
        <H1>{s.title}</H1>
        <Text tone="secondary" style={{ marginBottom: 24 }}>
          {s.tagline}
        </Text>
        <Stack gap={12}>
          <Text size="small" weight="semibold">
            {s.emailLabel}
          </Text>
          <TextInput placeholder={s.emailPlaceholder} />
          <Button variant="primary" onClick={() => setScreen("operations")}>
            {s.sso}
          </Button>
          <Divider />
          <Text size="small" weight="semibold">
            {s.devLabel}
          </Text>
          <TextInput placeholder="vela_dev_…" type="password" />
          <Button variant="secondary" onClick={() => setScreen("operations")}>
            {s.apiKey}
          </Button>
        </Stack>
      </div>
      <div
        style={{
          flex: 1,
          background: colors.fill.tertiary,
          padding: 48,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
        }}
      >
        <H2>{s.whyTitle}</H2>
        <Stack gap={8} style={{ marginTop: 16 }}>
          <Callout tone="info">{s.why1}</Callout>
          <Callout tone="info">{s.why2}</Callout>
          <Callout tone="info">{s.why3}</Callout>
        </Stack>
      </div>
    </div>
  );
}

function OperationsScreen({
  setScreen,
  copy,
}: {
  setScreen: (s: ScreenId) => void;
  copy: Copy;
}) {
  const s = copy.screens.operations;
  const c = copy.common;
  return (
    <Stack gap={16}>
      <Row align="center">
        <H1>{s.title}</H1>
        <Spacer />
        <Button variant="primary" onClick={() => setScreen("new")}>
          {s.newSubmission}
        </Button>
      </Row>
      <Grid columns={4} gap={12}>
        <Stat label={s.statInflight} value="3" tone="info" />
        <Stat label={s.statAwaiting} value="1" tone="warning" />
        <Stat label={s.statRendering} value="1" tone="info" />
        <Stat label={s.statCompleted} value="12" tone="success" />
      </Grid>
      <Card>
        <CardHeader>{s.queue}</CardHeader>
        <CardBody style={{ padding: 0 }}>
          <Table
            headers={[s.colOp, s.colProject, s.colStatus, s.colUpdated, ""]}
            rows={[
              [
                "gen_op_8f2a",
                "acme-q3-launch",
                <Pill size="sm">awaiting_approval</Pill>,
                "2m",
                <Button variant="ghost" onClick={() => setScreen("preview")}>
                  {c.open}
                </Button>,
              ],
              [
                "rnd_op_3c91",
                "beta-thai-spot",
                <Pill size="sm">rendering</Pill>,
                "45s",
                <Button variant="ghost" onClick={() => setScreen("renders")}>
                  {c.open}
                </Button>,
              ],
              [
                "sub_op_1a00",
                "retail-holiday",
                <Pill size="sm">generating</Pill>,
                "5m",
                <Button variant="ghost" onClick={() => setScreen("plan")}>
                  {c.open}
                </Button>,
              ],
            ]}
          />
        </CardBody>
      </Card>
    </Stack>
  );
}

function ProjectsScreen({
  setScreen,
  copy,
}: {
  setScreen: (s: ScreenId) => void;
  copy: Copy;
}) {
  const s = copy.screens.projects;
  const c = copy.common;
  return (
    <Stack gap={16}>
      <Row align="center">
        <H1>{s.title}</H1>
        <Spacer />
        <Button variant="primary" onClick={() => setScreen("new")}>
          {s.newProject}
        </Button>
      </Row>
      <Card>
        <CardBody style={{ padding: 0 }}>
          <Table
            headers={[s.colProject, s.colStatus, s.colRevision, s.colOwner, ""]}
            rows={[
              [
                "acme-q3-launch",
                <Pill size="sm">awaiting_approval</Pill>,
                "rev_004",
                "Kasem",
                <Button variant="ghost" onClick={() => setScreen("preview")}>
                  {c.view}
                </Button>,
              ],
              [
                "beta-thai-spot",
                <Pill size="sm">rendering</Pill>,
                "rev_002",
                "Ops",
                <Button variant="ghost" onClick={() => setScreen("renders")}>
                  {c.view}
                </Button>,
              ],
              [
                "retail-holiday",
                <Pill size="sm">generating</Pill>,
                "rev_001",
                "Kasem",
                <Button variant="ghost" onClick={() => setScreen("plan")}>
                  {c.view}
                </Button>,
              ],
            ]}
          />
        </CardBody>
      </Card>
    </Stack>
  );
}

function NewSubmissionScreen({
  setScreen,
  copy,
}: {
  setScreen: (s: ScreenId) => void;
  copy: Copy;
}) {
  const s = copy.screens.new;
  const c = copy.common;
  return (
    <Stack gap={16}>
      <H1>{s.title}</H1>
      <Card>
        <CardHeader>{s.cardHeader}</CardHeader>
        <CardBody>
          <Stack gap={12}>
            <Text size="small" weight="semibold">
              {s.titleLabel}
            </Text>
            <TextInput value="Acme Q3 Launch" />
            <Text size="small" weight="semibold">
              {s.briefLabel}
            </Text>
            <TextArea rows={4} value={s.briefValue} />
            <Text size="small" weight="semibold">
              {s.localeLabel}
            </Text>
            <TextInput value="th-TH" />
            <Row gap={8}>
              <Button variant="ghost">{c.saveDraft}</Button>
              <Spacer />
              <Button variant="primary" onClick={() => setScreen("input")}>
                {c.submit}
              </Button>
            </Row>
          </Stack>
        </CardBody>
      </Card>
    </Stack>
  );
}

function InputScreen({
  setScreen,
  copy,
}: {
  setScreen: (s: ScreenId) => void;
  copy: Copy;
}) {
  const s = copy.screens.input;
  return (
    <Stack gap={16}>
      <H1>{s.title}</H1>
      <Callout tone="info">{s.success}</Callout>
      <Grid columns={2} gap={12}>
        <Card>
          <CardHeader>{s.assets}</CardHeader>
          <CardBody style={{ padding: 0 }}>
            <Table
              headers={[s.colFile, s.colType, s.colStatus]}
              rows={[
                ["hero.png", "image", <Pill size="sm">valid</Pill>],
                ["script.md", "text", <Pill size="sm">valid</Pill>],
              ]}
            />
          </CardBody>
        </Card>
        <Card>
          <CardHeader>{s.validation}</CardHeader>
          <CardBody>
            <Stack gap={8}>
              <Row gap={8}>
                <Pill size="sm">{s.schemaOk}</Pill>
                <Text size="small">{s.schemaDetail}</Text>
              </Row>
              <Button variant="primary" onClick={() => setScreen("plan")}>
                {s.continue}
              </Button>
            </Stack>
          </CardBody>
        </Card>
      </Grid>
    </Stack>
  );
}

function PlanScreen({
  setScreen,
  copy,
}: {
  setScreen: (s: ScreenId) => void;
  copy: Copy;
}) {
  const s = copy.screens.plan;
  return (
    <Stack gap={16}>
      <Row align="center">
        <H1>{s.title}</H1>
        <Spacer />
        <Pill size="sm" active>
          generating
        </Pill>
      </Row>
      <Card>
        <CardHeader>{s.progress}</CardHeader>
        <CardBody>
          <UsageBar
            total={100}
            topLeftLabel={s.progressLeft}
            topRightLabel={s.progressRight}
            segments={[
              { id: "ir", value: 35, color: "green" },
              { id: "bundle", value: 35, color: "green" },
              { id: "preview", value: 28, color: "blue" },
            ]}
          />
        </CardBody>
      </Card>
      <Card>
        <CardHeader>{s.outline}</CardHeader>
        <CardBody style={{ padding: 0 }}>
          <Table
            headers={[s.colNum, s.colScene, s.colDuration, s.colNotes]}
            rows={[
              ["1", "Hook — product hero", "3s", "Thai headline"],
              ["2", "Feature montage", "8s", "Portrait safe"],
              ["3", "CTA end card", "4s", "Brand locked"],
            ]}
          />
        </CardBody>
      </Card>
      <Button variant="primary" onClick={() => setScreen("preview")}>
        {s.openPreview}
      </Button>
    </Stack>
  );
}

function PreviewScreen({
  setScreen,
  copy,
  colors,
}: {
  setScreen: (s: ScreenId) => void;
  copy: Copy;
  colors: Colors;
}) {
  const s = copy.screens.preview;
  const c = copy.common;
  return (
    <Stack gap={16}>
      <Row align="center">
        <H1>{s.title}</H1>
        <Spacer />
        <Pill size="sm" active>
          READY_BINDING
        </Pill>
      </Row>
      <Callout tone="warning">{s.gate}</Callout>
      <Grid columns={2} gap={12}>
        <Card style={{ border: `2px solid ${colors.accent.primary}` }}>
          <CardHeader>{s.player}</CardHeader>
          <CardBody>
            <div
              style={{
                aspectRatio: "9/16",
                maxHeight: 280,
                background: colors.fill.secondary,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                borderRadius: 8,
                color: colors.text.tertiary,
                fontSize: 13,
              }}
            >
              {s.playerPlaceholder}
            </div>
          </CardBody>
        </Card>
        <Card>
          <CardHeader>{s.findings}</CardHeader>
          <CardBody>
            <Stack gap={8}>
              <Row gap={8}>
                <Pill size="sm">{s.parity}</Pill>
                <Text size="small">{s.parityDetail}</Text>
              </Row>
              <Row gap={8}>
                <Pill size="sm">{s.thai}</Pill>
                <Text size="small">{s.thaiDetail}</Text>
              </Row>
              <Row gap={8}>
                <Pill size="sm">{s.font}</Pill>
                <Text size="small">{s.fontDetail}</Text>
              </Row>
              <Divider />
              <Text size="small" weight="semibold">
                {s.confirm}
              </Text>
              <Button variant="primary" onClick={() => setScreen("renders")}>
                {s.approve}
              </Button>
              <Button variant="ghost" onClick={() => setScreen("revisions")}>
                {s.compare}
              </Button>
            </Stack>
          </CardBody>
        </Card>
      </Grid>
    </Stack>
  );
}

function RevisionsScreen({
  setScreen,
  copy,
}: {
  setScreen: (s: ScreenId) => void;
  copy: Copy;
}) {
  const s = copy.screens.revisions;
  const c = copy.common;
  return (
    <Stack gap={16}>
      <H1>{s.title}</H1>
      <Text>{s.subtitle}</Text>
      <Card>
        <CardBody style={{ padding: 0 }}>
          <Table
            headers={[s.colRevision, s.colCreated, s.colStatus, ""]}
            rows={[
              [
                "rev_004",
                "Today 09:12",
                <Pill size="sm" active>
                  pending approve
                </Pill>,
                <Button variant="ghost" onClick={() => setScreen("preview")}>
                  {c.preview}
                </Button>,
              ],
              [
                "rev_003",
                "Yesterday",
                <Pill size="sm">superseded</Pill>,
                <Button variant="ghost">{c.diff}</Button>,
              ],
            ]}
          />
        </CardBody>
      </Card>
    </Stack>
  );
}

function RendersScreen({
  setScreen,
  copy,
}: {
  setScreen: (s: ScreenId) => void;
  copy: Copy;
}) {
  const s = copy.screens.renders;
  const c = copy.common;
  return (
    <Stack gap={16}>
      <H1>{s.title}</H1>
      <Card>
        <CardHeader trailing={<Pill size="sm" active>running</Pill>}>
          render_req_7b2c
        </CardHeader>
        <CardBody>
          <UsageBar
            total={100}
            topRightLabel="78%"
            segments={[{ id: "encode", value: 78, color: "blue" }]}
          />
          <Row gap={8} style={{ marginTop: 16 }}>
            <Button variant="ghost">{c.cancelRender}</Button>
            <Spacer />
            <Button variant="primary" onClick={() => setScreen("output")}>
              {c.demoJump}
            </Button>
          </Row>
        </CardBody>
      </Card>
    </Stack>
  );
}

function OutputScreen({ copy, colors }: { copy: Copy; colors: Colors }) {
  const s = copy.screens.output;
  const c = copy.common;
  return (
    <Stack gap={16}>
      <Row align="center">
        <H1>{s.title}</H1>
        <Spacer />
        <Pill size="sm" active>
          QA passed
        </Pill>
      </Row>
      <Grid columns={2} gap={12}>
        <Card>
          <CardHeader>{s.deliverable}</CardHeader>
          <CardBody>
            <div
              style={{
                aspectRatio: "9/16",
                maxHeight: 240,
                background: colors.fill.secondary,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                borderRadius: 8,
              }}
            >
              {s.finalMp4}
            </div>
            <Button variant="primary" style={{ marginTop: 12 }}>
              {c.download}
            </Button>
          </CardBody>
        </Card>
        <Card>
          <CardHeader>{s.qaChecks}</CardHeader>
          <CardBody style={{ padding: 0 }}>
            <Table
              headers={[s.colCheck, s.colResult]}
              rows={[
                ["9:16", <Pill size="sm">pass</Pill>],
                ["Audio sync", <Pill size="sm">pass</Pill>],
                ["Integrity", <Pill size="sm">pass</Pill>],
              ]}
            />
          </CardBody>
        </Card>
      </Grid>
    </Stack>
  );
}

function AuditScreen({ copy }: { copy: Copy }) {
  const s = copy.screens.audit;
  return (
    <Stack gap={16}>
      <H1>{s.title}</H1>
      <Card>
        <CardBody style={{ padding: 0 }}>
          <Table
            headers={[s.colTime, s.colEvent, s.colActor, s.colOp]}
            rows={[
              ["09:14", "source_revision.approved", "Kasem", "op_apr_01"],
              ["09:02", "preview.ready", "system", "gen_op_8f2a"],
              ["08:55", "submission.created", "Kasem", "sub_op_1a00"],
            ]}
          />
        </CardBody>
      </Card>
    </Stack>
  );
}

function WorkersScreen({ copy }: { copy: Copy }) {
  const s = copy.screens.workers;
  return (
    <Stack gap={16}>
      <H1>{s.title}</H1>
      <Grid columns={2} gap={12}>
        <Card>
          <CardHeader trailing={<Pill size="sm" active>healthy</Pill>}>
            worker-local-1
          </CardHeader>
          <CardBody>
            <Text size="small">{s.workerDetail}</Text>
          </CardBody>
        </Card>
        <Card>
          <CardHeader trailing={<Pill size="sm" active>connected</Pill>}>
            renderer-adapter
          </CardHeader>
          <CardBody>
            <Text size="small">{s.adapterDetail}</Text>
          </CardBody>
        </Card>
      </Grid>
    </Stack>
  );
}

function IntegrationsScreen({ copy }: { copy: Copy }) {
  const s = copy.screens.integrations;
  return (
    <Stack gap={16}>
      <H1>{s.title}</H1>
      <Card>
        <CardBody style={{ padding: 0 }}>
          <Table
            headers={[s.colIntegration, s.colStatus, s.colEnv]}
            rows={[
              ["OIDC / SSO", <Pill size="sm" active>configured</Pill>, "SaaS"],
              ["Webhooks", <Pill size="sm">0 active</Pill>, "S7"],
              ["Secret Manager", <Pill size="sm" active>parity</Pill>, "ADR-0005"],
            ]}
          />
        </CardBody>
      </Card>
    </Stack>
  );
}

function SettingsScreen({ copy }: { copy: Copy }) {
  const s = copy.screens.settings;
  const c = copy.common;
  return (
    <Stack gap={16}>
      <H1>{s.title}</H1>
      <Text tone="secondary">{s.subtitle}</Text>
      <Grid columns={2} gap={12}>
        <Card>
          <CardHeader>{s.workspace}</CardHeader>
          <CardBody>
            <Text size="small" weight="semibold">
              {s.workspaceName}
            </Text>
            <TextInput value="Acme Workspace" />
            <Text size="small" weight="semibold" style={{ marginTop: 12 }}>
              {s.region}
            </Text>
            <TextInput value="asia-southeast1" />
          </CardBody>
        </Card>
        <Card>
          <CardHeader>{s.apiAccess}</CardHeader>
          <CardBody>
            <Table
              headers={[s.colToken, s.colRole, s.colCreated]}
              rows={[["vela_live_…", "operator", "2026-07-01"]]}
            />
            <Button variant="secondary" style={{ marginTop: 12 }}>
              {c.rotateToken}
            </Button>
          </CardBody>
        </Card>
      </Grid>
    </Stack>
  );
}

function ScreenRouter({
  screen,
  setScreen,
  copy,
  colors,
}: {
  screen: ScreenId;
  setScreen: (s: ScreenId) => void;
  copy: Copy;
  colors: Colors;
}) {
  switch (screen) {
    case "login":
      return <LoginScreen setScreen={setScreen} copy={copy} colors={colors} />;
    case "operations":
      return <OperationsScreen setScreen={setScreen} copy={copy} />;
    case "projects":
      return <ProjectsScreen setScreen={setScreen} copy={copy} />;
    case "new":
      return <NewSubmissionScreen setScreen={setScreen} copy={copy} />;
    case "input":
      return <InputScreen setScreen={setScreen} copy={copy} />;
    case "plan":
      return <PlanScreen setScreen={setScreen} copy={copy} />;
    case "preview":
      return (
        <PreviewScreen setScreen={setScreen} copy={copy} colors={colors} />
      );
    case "revisions":
      return <RevisionsScreen setScreen={setScreen} copy={copy} />;
    case "renders":
      return <RendersScreen setScreen={setScreen} copy={copy} />;
    case "output":
      return <OutputScreen copy={copy} colors={colors} />;
    case "audit":
      return <AuditScreen copy={copy} />;
    case "workers":
      return <WorkersScreen copy={copy} />;
    case "integrations":
      return <IntegrationsScreen copy={copy} />;
    case "settings":
      return <SettingsScreen copy={copy} />;
    default:
      return <OperationsScreen setScreen={setScreen} copy={copy} />;
  }
}

export default function VelaSaasConsoleMockup() {
  const [screen, setScreen] = useCanvasState<ScreenId>("screen", "login");
  const [lang, setLang] = useCanvasState<Lang>("lang", "en");
  const [previewTheme, setPreviewTheme] = useCanvasState<PreviewTheme>(
    "previewTheme",
    "dark",
  );

  const copy = COPY[lang];
  const colors = pickColors(previewTheme);

  return (
    <Stack gap={12}>
      <Toolbar
        copy={copy}
        lang={lang}
        setLang={setLang}
        previewTheme={previewTheme}
        setPreviewTheme={setPreviewTheme}
        onReset={() => setScreen("login")}
      />
      {screen === "login" ? (
        <LoginScreen setScreen={setScreen} copy={copy} colors={colors} />
      ) : (
        <Shell screen={screen} setScreen={setScreen} copy={copy} colors={colors}>
          <ScreenRouter
            screen={screen}
            setScreen={setScreen}
            copy={copy}
            colors={colors}
          />
        </Shell>
      )}
    </Stack>
  );
}
