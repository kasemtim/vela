import {
  Button,
  Grid,
  H2,
  Pill,
  Row,
  Spacer,
  Stack,
  Text,
  UsageBar,
  useCanvasState,
} from "cursor/canvas";

type VelaColors = {
  bg: string;
  chrome: string;
  surface: string;
  border: string;
  text: string;
  textMuted: string;
  textDim: string;
  accent: string;
  accentHover: string;
  warning: string;
  warningBg: string;
  success: string;
  infoBg: string;
  inputBg: string;
  inputBorder: string;
  ghostHover: string;
  onAccent: string;
};

const VELA_THEMES: Record<"dark" | "light", VelaColors> = {
  dark: {
    bg: "#0f1419",
    chrome: "#1a2332",
    surface: "#1a2332",
    border: "#2d3a4f",
    text: "#e7ecf3",
    textMuted: "#8b9cb3",
    textDim: "#5c6b80",
    accent: "#3d8bfd",
    accentHover: "#5c9fff",
    warning: "#f5a623",
    warningBg: "#2a2210",
    success: "#3dd68c",
    infoBg: "#152238",
    inputBg: "#0f1419",
    inputBorder: "#2d3a4f",
    ghostHover: "#243044",
    onAccent: "#0f1419",
  },
  light: {
    bg: "#f4f6f9",
    chrome: "#ffffff",
    surface: "#ffffff",
    border: "#d8dee9",
    text: "#1a2332",
    textMuted: "#5c6b80",
    textDim: "#8b9cb3",
    accent: "#2563eb",
    accentHover: "#1d4ed8",
    warning: "#d97706",
    warningBg: "#fff7ed",
    success: "#059669",
    infoBg: "#eff6ff",
    inputBg: "#ffffff",
    inputBorder: "#d8dee9",
    ghostHover: "#eef1f6",
    onAccent: "#ffffff",
  },
};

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
type Viewport = "desktop" | "mobile";

/** Nine mobile-critical screens (PoC mobile MVP) */
const MOBILE_CRITICAL: ScreenId[] = [
  "login",
  "operations",
  "projects",
  "new",
  "plan",
  "preview",
  "renders",
  "output",
  "audit",
];

const MOBILE_BOTTOM_NAV: { id: ScreenId; labelKey: keyof Copy["nav"] }[] = [
  { id: "operations", labelKey: "dashboard" },
  { id: "projects", labelKey: "projects" },
  { id: "new", labelKey: "newSubmission" },
  { id: "preview", labelKey: "previewApprove" },
  { id: "output", labelKey: "outputQa" },
];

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
    viewportDesktop: string;
    viewportMobile: string;
    mockupBadge: string;
    goal: string;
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
      viewportDesktop: "Desktop",
      viewportMobile: "Mobile",
      mockupBadge: "SaaS PoC mockup",
      goal: "Goal: reviewed 9:16 portrait video — human approve before final render",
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
      viewportDesktop: "เดสก์ท็อป",
      viewportMobile: "มือถือ",
      mockupBadge: "Mockup SaaS PoC",
      goal: "เป้าหมาย: วิดีโอแนวตั้ง 9:16 ที่มีการ review — อนุมัติก่อน render จริง",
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

function pickColors(theme: PreviewTheme): VelaColors {
  return VELA_THEMES[theme];
}

function VH1({ c, children }: { c: VelaColors; children: string }) {
  return (
    <div style={{ fontSize: 22, fontWeight: 600, color: c.text, margin: 0 }}>
      {children}
    </div>
  );
}

function VH2({ c, children }: { c: VelaColors; children: string }) {
  return (
    <div style={{ fontSize: 18, fontWeight: 600, color: c.text, margin: 0 }}>
      {children}
    </div>
  );
}

function VText({
  c,
  children,
  muted,
  small,
  bold,
  style,
}: {
  c: VelaColors;
  children: string;
  muted?: boolean;
  small?: boolean;
  bold?: boolean;
  style?: Record<string, string | number>;
}) {
  return (
    <div
      style={{
        fontSize: small ? 12 : 14,
        fontWeight: bold ? 600 : 400,
        color: muted ? c.textMuted : c.text,
        ...style,
      }}
    >
      {children}
    </div>
  );
}

function VDivider({ c }: { c: VelaColors }) {
  return <div style={{ height: 1, background: c.border, margin: "4px 0" }} />;
}

function VBadge({
  c,
  children,
  active,
}: {
  c: VelaColors;
  children: string;
  active?: boolean;
}) {
  return (
    <span
      style={{
        display: "inline-block",
        fontSize: 11,
        padding: "2px 8px",
        borderRadius: 999,
        border: active ? "none" : `1px solid ${c.border}`,
        background: active ? c.accent : c.surface,
        color: active ? c.onAccent : c.textMuted,
      }}
    >
      {children}
    </span>
  );
}

function VBtn({
  c,
  children,
  variant = "ghost",
  onClick,
  style,
}: {
  c: VelaColors;
  children: string;
  variant?: "primary" | "secondary" | "ghost";
  onClick?: () => void;
  style?: Record<string, string | number>;
}) {
  const base: Record<string, string | number> = {
    fontSize: 13,
    padding: "6px 12px",
    borderRadius: 6,
    border: "1px solid transparent",
    cursor: "pointer",
    fontWeight: 500,
    ...style,
  };
  if (variant === "primary") {
    return (
      <button
        type="button"
        onClick={onClick}
        style={{
          ...base,
          background: c.accent,
          color: c.onAccent,
          borderColor: c.accent,
        }}
      >
        {children}
      </button>
    );
  }
  if (variant === "secondary") {
    return (
      <button
        type="button"
        onClick={onClick}
        style={{
          ...base,
          background: c.surface,
          color: c.text,
          borderColor: c.border,
        }}
      >
        {children}
      </button>
    );
  }
  return (
    <button
      type="button"
      onClick={onClick}
      style={{ ...base, background: "transparent", color: c.text }}
    >
      {children}
    </button>
  );
}

function VInput({
  c,
  value,
  placeholder,
  type = "text",
}: {
  c: VelaColors;
  value?: string;
  placeholder?: string;
  type?: string;
}) {
  return (
    <input
      type={type}
      value={value}
      placeholder={placeholder}
      readOnly
      style={{
        width: "100%",
        boxSizing: "border-box",
        padding: "8px 10px",
        fontSize: 13,
        borderRadius: 6,
        border: `1px solid ${c.inputBorder}`,
        background: c.inputBg,
        color: c.text,
      }}
    />
  );
}

function VTextarea({
  c,
  value,
  rows = 3,
}: {
  c: VelaColors;
  value: string;
  rows?: number;
}) {
  return (
    <textarea
      value={value}
      readOnly
      rows={rows}
      style={{
        width: "100%",
        boxSizing: "border-box",
        padding: "8px 10px",
        fontSize: 13,
        borderRadius: 6,
        border: `1px solid ${c.inputBorder}`,
        background: c.inputBg,
        color: c.text,
        resize: "vertical",
      }}
    />
  );
}

function VCard({
  c,
  children,
  style,
}: {
  c: VelaColors;
  children: unknown;
  style?: Record<string, string | number>;
}) {
  return (
    <div
      style={{
        borderRadius: 8,
        border: `1px solid ${c.border}`,
        background: c.surface,
        overflow: "hidden",
        ...style,
      }}
    >
      {children}
    </div>
  );
}

function VCardH({
  c,
  children,
  trailing,
}: {
  c: VelaColors;
  children: string;
  trailing?: unknown;
}) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "10px 14px",
        borderBottom: `1px solid ${c.border}`,
        fontSize: 12,
        fontWeight: 600,
        color: c.textMuted,
      }}
    >
      <span>{children}</span>
      {trailing}
    </div>
  );
}

function VCardB({
  c,
  children,
  noPad,
}: {
  c: VelaColors;
  children: unknown;
  noPad?: boolean;
}) {
  return <div style={{ padding: noPad ? 0 : 14 }}>{children}</div>;
}

function VTable({
  c,
  headers,
  rows,
}: {
  c: VelaColors;
  headers: string[];
  rows: unknown[][];
}) {
  return (
    <table
      style={{
        width: "100%",
        borderCollapse: "collapse",
        fontSize: 13,
        color: c.text,
      }}
    >
      <thead>
        <tr style={{ borderBottom: `1px solid ${c.border}` }}>
          {headers.map((h) => (
            <th
              key={h}
              style={{
                textAlign: "left",
                padding: "8px 12px",
                color: c.textMuted,
                fontWeight: 500,
                fontSize: 12,
              }}
            >
              {h}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((row, i) => (
          <tr key={i} style={{ borderBottom: `1px solid ${c.border}` }}>
            {row.map((cell, j) => (
              <td key={j} style={{ padding: "8px 12px" }}>
                {cell}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function VStat({
  c,
  label,
  value,
  tone,
}: {
  c: VelaColors;
  label: string;
  value: string;
  tone?: "info" | "warning" | "success";
}) {
  const color =
    tone === "warning" ? c.warning : tone === "success" ? c.success : c.accent;
  return (
    <div
      style={{
        padding: 14,
        borderRadius: 8,
        border: `1px solid ${c.border}`,
        background: c.surface,
      }}
    >
      <div style={{ fontSize: 22, fontWeight: 600, color }}>{value}</div>
      <div style={{ fontSize: 12, color: c.textMuted, marginTop: 4 }}>{label}</div>
    </div>
  );
}

function VCallout({
  c,
  children,
  tone = "info",
}: {
  c: VelaColors;
  children: string;
  tone?: "info" | "warning";
}) {
  return (
    <div
      style={{
        padding: "10px 14px",
        borderRadius: 8,
        fontSize: 13,
        color: c.text,
        background: tone === "warning" ? c.warningBg : c.infoBg,
        border: `1px solid ${tone === "warning" ? c.warning : c.accent}`,
      }}
    >
      {children}
    </div>
  );
}

function VStack({
  gap = 12,
  children,
}: {
  gap?: number;
  children: unknown;
}) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap }}>{children}</div>
  );
}

function VRow({
  gap = 8,
  children,
  style,
}: {
  gap?: number;
  children: unknown;
  style?: Record<string, string | number>;
}) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap,
        ...style,
      }}
    >
      {children}
    </div>
  );
}

function VQueueCard({
  c,
  title,
  subtitle,
  badge,
  action,
}: {
  c: VelaColors;
  title: string;
  subtitle: string;
  badge: string;
  action: unknown;
}) {
  return (
    <div
      style={{
        padding: 12,
        borderRadius: 8,
        border: `1px solid ${c.border}`,
        background: c.surface,
        display: "flex",
        flexDirection: "column",
        gap: 8,
      }}
    >
      <div style={{ fontWeight: 600, fontSize: 14, color: c.text }}>{title}</div>
      <div style={{ fontSize: 12, color: c.textMuted }}>{subtitle}</div>
      <VRow>
        <VBadge c={c}>{badge}</VBadge>
        <div style={{ flex: 1 }} />
        {action}
      </VRow>
    </div>
  );
}

function VStickyBar({ c, children }: { c: VelaColors; children: unknown }) {
  return (
    <div
      style={{
        position: "sticky",
        bottom: 0,
        left: 0,
        right: 0,
        padding: "12px 0 0",
        marginTop: 12,
        borderTop: `1px solid ${c.border}`,
        background: c.bg,
      }}
    >
      {children}
    </div>
  );
}

function MobileBottomNav({
  c,
  screen,
  setScreen,
  copy,
}: {
  c: VelaColors;
  screen: ScreenId;
  setScreen: (s: ScreenId) => void;
  copy: Copy;
}) {
  return (
    <nav
      style={{
        display: "flex",
        borderTop: `1px solid ${c.border}`,
        background: c.chrome,
        padding: "6px 4px",
        gap: 2,
      }}
    >
      {MOBILE_BOTTOM_NAV.map((tab) => {
        const active = screen === tab.id;
        return (
          <button
            key={tab.id}
            type="button"
            onClick={() => setScreen(tab.id)}
            style={{
              flex: 1,
              fontSize: 9,
              padding: "6px 2px",
              border: "none",
              borderRadius: 6,
              cursor: "pointer",
              background: active ? c.accent : "transparent",
              color: active ? c.onAccent : c.textMuted,
              fontWeight: active ? 600 : 400,
            }}
          >
            {copy.nav[tab.labelKey]}
          </button>
        );
      })}
    </nav>
  );
}

function gridStyle(mobile: boolean, cols = 2): Record<string, string | number> {
  return {
    display: "grid",
    gridTemplateColumns: mobile ? "1fr" : `repeat(${cols}, 1fr)`,
    gap: 12,
  };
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
  viewport,
  setViewport,
  onReset,
}: {
  copy: Copy;
  lang: Lang;
  setLang: (l: Lang) => void;
  previewTheme: PreviewTheme;
  setPreviewTheme: (t: PreviewTheme) => void;
  viewport: Viewport;
  setViewport: (v: Viewport) => void;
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
        <Pill active={viewport === "desktop"} onClick={() => setViewport("desktop")}>
          {copy.toolbar.viewportDesktop}
        </Pill>
        <Pill active={viewport === "mobile"} onClick={() => setViewport("mobile")}>
          {copy.toolbar.viewportMobile}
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
        {copy.toolbar.goal}
      </Text>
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
  viewport,
  children,
}: {
  screen: ScreenId;
  setScreen: (s: ScreenId) => void;
  copy: Copy;
  colors: VelaColors;
  viewport: Viewport;
  children: ReturnType<typeof ScreenRouter>;
}) {
  const nav = buildNav(copy);
  const c = colors;
  const mobile = viewport === "mobile";
  const inPipeline = WORKFLOW_IDS.includes(screen);
  const workflowIdx = WORKFLOW_IDS.indexOf(screen);

  return (
    <div
      style={{
        maxWidth: mobile ? 390 : undefined,
        margin: mobile ? "0 auto" : undefined,
        width: "100%",
        borderRadius: mobile ? 16 : 8,
        border: mobile ? `2px solid ${c.border}` : `1px solid ${c.border}`,
        overflow: "hidden",
        boxShadow: mobile ? `0 0 0 1px ${c.border}` : undefined,
      }}
    >
      <div
        style={{
          display: "flex",
          minHeight: mobile ? 640 : 560,
          background: c.bg,
          color: c.text,
          fontFamily: "system-ui, sans-serif",
          flexDirection: mobile ? "column" : "row",
        }}
      >
        {!mobile && (
          <aside
            style={{
              width: 220,
              flexShrink: 0,
              background: c.chrome,
              borderRight: `1px solid ${c.border}`,
              padding: "12px 0",
            }}
          >
            <div style={{ padding: "0 16px 12px" }}>
              <div style={{ fontWeight: 600, fontSize: 18, color: c.text }}>Vela</div>
              <div style={{ fontSize: 12, color: c.textMuted }}>{copy.common.workspace}</div>
            </div>
            <VDivider c={c} />
            <VStack gap={8}>
              {nav.map((g) => (
                <VStack key={g.group} gap={4}>
                  <div
                    style={{
                      fontSize: 10,
                      fontWeight: 600,
                      color: c.textDim,
                      padding: "0 8px",
                      textTransform: "uppercase",
                      letterSpacing: 0.5,
                    }}
                  >
                    {g.group}
                  </div>
                  {g.items.map((item) => (
                    <VBtn
                      key={item.id}
                      c={c}
                      variant={screen === item.id ? "secondary" : "ghost"}
                      onClick={() => setScreen(item.id)}
                      style={{ width: "100%", textAlign: "left" }}
                    >
                      {item.label}
                    </VBtn>
                  ))}
                </VStack>
              ))}
            </VStack>
          </aside>
        )}
        <div style={{ flex: 1, display: "flex", flexDirection: "column", minWidth: 0 }}>
          <header
            style={{
              display: "flex",
              alignItems: "center",
              gap: mobile ? 6 : 12,
              padding: mobile ? "8px 12px" : "10px 20px",
              borderBottom: `1px solid ${c.border}`,
              background: c.chrome,
              flexWrap: "wrap",
            }}
          >
            {mobile && (
              <div style={{ fontWeight: 600, fontSize: 16, color: c.text }}>Vela</div>
            )}
            {!mobile && <VBadge c={c}>{copy.toolbar.mockupBadge}</VBadge>}
            <div style={{ flex: 1 }} />
            <VBadge c={c} active>
              {copy.common.operator}
            </VBadge>
            {!mobile && <span style={{ fontSize: 12, color: c.text }}>Kasem T.</span>}
            {mobile && (
              <VBtn c={c} onClick={() => setScreen("audit")} style={{ fontSize: 11 }}>
                ⋯
              </VBtn>
            )}
            <VBtn c={c} onClick={() => setScreen("login")}>
              {mobile ? "⎋" : copy.common.signOut}
            </VBtn>
          </header>
          {inPipeline && workflowIdx >= 0 && (
            <div
              style={{
                padding: mobile ? "8px 12px" : "10px 20px",
                borderBottom: `1px solid ${c.border}`,
                background: c.bg,
                overflowX: mobile ? "auto" : undefined,
              }}
            >
              <VRow gap={mobile ? 4 : 8} style={{ flexWrap: mobile ? "nowrap" : "wrap" }}>
                {!mobile && (
                  <span style={{ fontSize: 12, fontWeight: 600 }}>Project acme-q3-launch</span>
                )}
                {mobile && (
                  <span style={{ fontSize: 11, fontWeight: 600, whiteSpace: "nowrap" }}>
                    acme-q3
                  </span>
                )}
                {!mobile && <div style={{ flex: 1 }} />}
                {copy.workflow.map((label, i) => (
                  <VRow key={WORKFLOW_IDS[i]} gap={4} style={{ flexShrink: 0 }}>
                    <VBadge c={c} active={i === workflowIdx}>
                      {label}
                    </VBadge>
                    {i < copy.workflow.length - 1 && (
                      <span style={{ color: c.textDim }}>→</span>
                    )}
                  </VRow>
                ))}
              </VRow>
            </div>
          )}
          <main
            style={{
              flex: 1,
              padding: mobile ? 12 : 20,
              overflow: "auto",
              background: c.bg,
              paddingBottom: mobile ? 8 : 20,
            }}
          >
            {children}
          </main>
          {mobile && (
            <MobileBottomNav c={c} screen={screen} setScreen={setScreen} copy={copy} />
          )}
        </div>
      </div>
    </div>
  );
}

function LoginScreen({
  setScreen,
  copy,
  colors,
  viewport,
}: {
  setScreen: (s: ScreenId) => void;
  copy: Copy;
  colors: VelaColors;
  viewport: Viewport;
}) {
  const s = copy.screens.login;
  const c = colors;
  const mobile = viewport === "mobile";
  return (
    <div
      style={{
        maxWidth: mobile ? 390 : undefined,
        margin: mobile ? "0 auto" : undefined,
        minHeight: mobile ? 640 : 560,
        display: "flex",
        flexDirection: mobile ? "column" : "row",
        background: c.bg,
        color: c.text,
        borderRadius: mobile ? 16 : 8,
        border: `1px solid ${c.border}`,
        overflow: "hidden",
      }}
    >
      <div style={{ flex: 1, padding: mobile ? 24 : 48, maxWidth: mobile ? undefined : 420, margin: mobile ? undefined : "0 auto" }}>
        <VH1 c={c}>{s.title}</VH1>
        <VText c={c} muted style={{ marginBottom: 24, marginTop: 8 }}>
          {s.tagline}
        </VText>
        <VStack gap={12}>
          <VText c={c} small bold>
            {s.emailLabel}
          </VText>
          <VInput c={c} placeholder={s.emailPlaceholder} />
          <VBtn c={c} variant="primary" onClick={() => setScreen("operations")}>
            {s.sso}
          </VBtn>
          <VDivider c={c} />
          <VText c={c} small bold>
            {s.devLabel}
          </VText>
          <VInput c={c} placeholder="vela_dev_…" type="password" />
          <VBtn c={c} variant="secondary" onClick={() => setScreen("operations")}>
            {s.apiKey}
          </VBtn>
        </VStack>
      </div>
      <div style={{ flex: 1, background: c.chrome, padding: 48 }}>
        <VH2 c={c}>{s.whyTitle}</VH2>
        <VStack gap={8}>
          <VCallout c={c}>{s.why1}</VCallout>
          <VCallout c={c}>{s.why2}</VCallout>
          <VCallout c={c}>{s.why3}</VCallout>
        </VStack>
      </div>
    </div>
  );
}

function OperationsScreen({
  setScreen,
  copy,
  colors,
  viewport,
}: {
  setScreen: (s: ScreenId) => void;
  copy: Copy;
  colors: VelaColors;
  viewport: Viewport;
}) {
  const s = copy.screens.operations;
  const cm = copy.common;
  const c = colors;
  const mobile = viewport === "mobile";
  return (
    <VStack gap={16}>
      <VRow>
        <VH1 c={c}>{s.title}</VH1>
        <div style={{ flex: 1 }} />
        <VBtn c={c} variant="primary" onClick={() => setScreen("new")}>
          {s.newSubmission}
        </VBtn>
      </VRow>
      <div style={gridStyle(mobile, mobile ? 2 : 4)}>
        <VStat c={c} label={s.statInflight} value="3" tone="info" />
        <VStat c={c} label={s.statAwaiting} value="1" tone="warning" />
        <VStat c={c} label={s.statRendering} value="1" tone="info" />
        <VStat c={c} label={s.statCompleted} value="12" tone="success" />
      </div>
      {mobile ? (
        <VStack gap={8}>
          <VQueueCard c={c} title="acme-q3-launch" subtitle="gen_op_8f2a" badge="awaiting_approval" action={<VBtn c={c} onClick={() => setScreen("preview")}>{cm.open}</VBtn>} />
          <VQueueCard c={c} title="beta-thai-spot" subtitle="rnd_op_3c91" badge="rendering" action={<VBtn c={c} onClick={() => setScreen("renders")}>{cm.open}</VBtn>} />
          <VQueueCard c={c} title="retail-holiday" subtitle="sub_op_1a00" badge="generating" action={<VBtn c={c} onClick={() => setScreen("plan")}>{cm.open}</VBtn>} />
        </VStack>
      ) : (
        <VCard c={c}>
          <VCardH c={c}>{s.queue}</VCardH>
          <VCardB c={c} noPad>
            <VTable
              c={c}
              headers={[s.colOp, s.colProject, s.colStatus, s.colUpdated, ""]}
              rows={[
                ["gen_op_8f2a", "acme-q3-launch", <VBadge c={c}>awaiting_approval</VBadge>, "2m", <VBtn c={c} onClick={() => setScreen("preview")}>{cm.open}</VBtn>],
                ["rnd_op_3c91", "beta-thai-spot", <VBadge c={c}>rendering</VBadge>, "45s", <VBtn c={c} onClick={() => setScreen("renders")}>{cm.open}</VBtn>],
                ["sub_op_1a00", "retail-holiday", <VBadge c={c}>generating</VBadge>, "5m", <VBtn c={c} onClick={() => setScreen("plan")}>{cm.open}</VBtn>],
              ]}
            />
          </VCardB>
        </VCard>
      )}
    </VStack>
  );
}

function ProjectsScreen({ setScreen, copy, colors, viewport }: { setScreen: (s: ScreenId) => void; copy: Copy; colors: VelaColors; viewport: Viewport }) {
  const s = copy.screens.projects;
  const cm = copy.common;
  const c = colors;
  const mobile = viewport === "mobile";
  const rows = [
    ["acme-q3-launch", "awaiting_approval", "rev_004", "Kasem", "preview" as const],
    ["beta-thai-spot", "rendering", "rev_002", "Ops", "renders" as const],
    ["retail-holiday", "generating", "rev_001", "Kasem", "plan" as const],
  ];
  return (
    <VStack gap={16}>
      <VRow>
        <VH1 c={c}>{s.title}</VH1>
        <div style={{ flex: 1 }} />
        <VBtn c={c} variant="primary" onClick={() => setScreen("new")}>{s.newProject}</VBtn>
      </VRow>
      {mobile ? (
        <VStack gap={8}>
          {rows.map(([name, badge, rev, owner, target]) => (
            <VQueueCard
              key={name}
              c={c}
              title={name}
              subtitle={`${rev} · ${owner}`}
              badge={badge}
              action={<VBtn c={c} onClick={() => setScreen(target)}>{cm.view}</VBtn>}
            />
          ))}
        </VStack>
      ) : (
        <VCard c={c}>
          <VCardB c={c} noPad>
            <VTable c={c} headers={[s.colProject, s.colStatus, s.colRevision, s.colOwner, ""]} rows={[
              ["acme-q3-launch", <VBadge c={c}>awaiting_approval</VBadge>, "rev_004", "Kasem", <VBtn c={c} onClick={() => setScreen("preview")}>{cm.view}</VBtn>],
              ["beta-thai-spot", <VBadge c={c}>rendering</VBadge>, "rev_002", "Ops", <VBtn c={c} onClick={() => setScreen("renders")}>{cm.view}</VBtn>],
              ["retail-holiday", <VBadge c={c}>generating</VBadge>, "rev_001", "Kasem", <VBtn c={c} onClick={() => setScreen("plan")}>{cm.view}</VBtn>],
            ]} />
          </VCardB>
        </VCard>
      )}
    </VStack>
  );
}

function NewSubmissionScreen({ setScreen, copy, colors, viewport }: { setScreen: (s: ScreenId) => void; copy: Copy; colors: VelaColors; viewport: Viewport }) {
  const s = copy.screens.new;
  const cm = copy.common;
  const c = colors;
  return (
    <VStack gap={16}>
      <VH1 c={c}>{s.title}</VH1>
      <VCard c={c}>
        <VCardH c={c}>{s.cardHeader}</VCardH>
        <VCardB c={c}>
          <VStack gap={12}>
            <VText c={c} small bold>{s.titleLabel}</VText>
            <VInput c={c} value="Acme Q3 Launch" />
            <VText c={c} small bold>{s.briefLabel}</VText>
            <VTextarea c={c} value={s.briefValue} rows={4} />
            <VText c={c} small bold>{s.localeLabel}</VText>
            <VInput c={c} value="th-TH" />
            <VRow>
              <VBtn c={c}>{cm.saveDraft}</VBtn>
              <div style={{ flex: 1 }} />
              <VBtn c={c} variant="primary" onClick={() => setScreen("input")}>{cm.submit}</VBtn>
            </VRow>
          </VStack>
        </VCardB>
      </VCard>
    </VStack>
  );
}

function InputScreen({ setScreen, copy, colors, viewport }: { setScreen: (s: ScreenId) => void; copy: Copy; colors: VelaColors; viewport: Viewport }) {
  const s = copy.screens.input;
  const c = colors;
  const mobile = viewport === "mobile";
  return (
    <VStack gap={16}>
      <VH1 c={c}>{s.title}</VH1>
      <VCallout c={c}>{s.success}</VCallout>
      <div style={gridStyle(mobile)}>
        <VCard c={c}>
          <VCardH c={c}>{s.assets}</VCardH>
          <VCardB c={c} noPad>
            <VTable c={c} headers={[s.colFile, s.colType, s.colStatus]} rows={[
              ["hero.png", "image", <VBadge c={c}>valid</VBadge>],
              ["script.md", "text", <VBadge c={c}>valid</VBadge>],
            ]} />
          </VCardB>
        </VCard>
        <VCard c={c}>
          <VCardH c={c}>{s.validation}</VCardH>
          <VCardB c={c}>
            <VStack gap={8}>
              <VRow gap={8}><VBadge c={c}>{s.schemaOk}</VBadge><VText c={c} small>{s.schemaDetail}</VText></VRow>
              <VBtn c={c} variant="primary" onClick={() => setScreen("plan")}>{s.continue}</VBtn>
            </VStack>
          </VCardB>
        </VCard>
      </div>
    </VStack>
  );
}

function PlanScreen({ setScreen, copy, colors, viewport }: { setScreen: (s: ScreenId) => void; copy: Copy; colors: VelaColors; viewport: Viewport }) {
  const s = copy.screens.plan;
  const c = colors;
  const mobile = viewport === "mobile";
  return (
    <VStack gap={16}>
      <VRow>
        <VH1 c={c}>{s.title}</VH1>
        <div style={{ flex: 1 }} />
        <VBadge c={c} active>generating</VBadge>
      </VRow>
      <VCard c={c}>
        <VCardH c={c}>{s.progress}</VCardH>
        <VCardB c={c}>
          <UsageBar total={100} topLeftLabel={s.progressLeft} topRightLabel={s.progressRight} segments={[
            { id: "ir", value: 35, color: "green" }, { id: "bundle", value: 35, color: "green" }, { id: "preview", value: 28, color: "blue" },
          ]} />
        </VCardB>
      </VCard>
      <VCard c={c}>
        <VCardH c={c}>{s.outline}</VCardH>
        <VCardB c={c} noPad={!mobile}>
          {mobile ? (
            <VStack gap={8} style={{ padding: 12 }}>
              <VQueueCard c={c} title="1 · Hook — product hero" subtitle="3s · Thai headline" badge="scene" action={<VText c={c} small muted>—</VText>} />
              <VQueueCard c={c} title="2 · Feature montage" subtitle="8s · Portrait safe" badge="scene" action={<VText c={c} small muted>—</VText>} />
              <VQueueCard c={c} title="3 · CTA end card" subtitle="4s · Brand locked" badge="scene" action={<VText c={c} small muted>—</VText>} />
            </VStack>
          ) : (
            <VTable c={c} headers={[s.colNum, s.colScene, s.colDuration, s.colNotes]} rows={[
              ["1", "Hook — product hero", "3s", "Thai headline"], ["2", "Feature montage", "8s", "Portrait safe"], ["3", "CTA end card", "4s", "Brand locked"],
            ]} />
          )}
        </VCardB>
      </VCard>
      <VBtn c={c} variant="primary" onClick={() => setScreen("preview")} style={mobile ? { width: "100%" } : undefined}>{s.openPreview}</VBtn>
    </VStack>
  );
}

function PreviewScreen({ setScreen, copy, colors, viewport }: { setScreen: (s: ScreenId) => void; copy: Copy; colors: VelaColors; viewport: Viewport }) {
  const s = copy.screens.preview;
  const c = colors;
  const mobile = viewport === "mobile";
  return (
    <VStack gap={16}>
      <VRow>
        <VH1 c={c}>{s.title}</VH1>
        <div style={{ flex: 1 }} />
        <VBadge c={c} active>READY_BINDING</VBadge>
      </VRow>
      <VCallout c={c} tone="warning">{s.gate}</VCallout>
      <div style={gridStyle(mobile)}>
        <VCard c={c} style={{ border: `2px solid ${c.warning}` }}>
          <VCardH c={c}>{s.player}</VCardH>
          <VCardB c={c}>
            <div style={{ aspectRatio: "9/16", maxHeight: mobile ? 420 : 280, width: "100%", background: c.inputBg, border: `1px solid ${c.border}`, borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", color: c.textMuted, fontSize: 13, margin: "0 auto" }}>
              {s.playerPlaceholder}
            </div>
            {mobile && <VText c={c} small muted style={{ marginTop: 8, textAlign: "center" }}>9:16 · portrait deliverable</VText>}
          </VCardB>
        </VCard>
        <VCard c={c}>
          <VCardH c={c}>{s.findings}</VCardH>
          <VCardB c={c}>
            <VStack gap={8}>
              <VRow gap={8}><VBadge c={c}>{s.parity}</VBadge><VText c={c} small>{s.parityDetail}</VText></VRow>
              <VRow gap={8}><VBadge c={c}>{s.thai}</VBadge><VText c={c} small>{s.thaiDetail}</VText></VRow>
              <VRow gap={8}><VBadge c={c}>{s.font}</VBadge><VText c={c} small>{s.fontDetail}</VText></VRow>
              <VDivider c={c} />
              <VText c={c} small bold>{s.confirm}</VText>
              {!mobile && (
                <>
                  <VBtn c={c} variant="primary" onClick={() => setScreen("renders")}>{s.approve}</VBtn>
                  <VBtn c={c} onClick={() => setScreen("revisions")}>{s.compare}</VBtn>
                </>
              )}
            </VStack>
          </VCardB>
        </VCard>
      </div>
      {mobile && (
        <VStickyBar c={c}>
          <VBtn c={c} variant="primary" onClick={() => setScreen("renders")} style={{ width: "100%" }}>{s.approve}</VBtn>
        </VStickyBar>
      )}
    </VStack>
  );
}

function RevisionsScreen({ setScreen, copy, colors, viewport }: { setScreen: (s: ScreenId) => void; copy: Copy; colors: VelaColors; viewport: Viewport }) {
  const s = copy.screens.revisions;
  const cm = copy.common;
  const c = colors;
  const mobile = viewport === "mobile";
  return (
    <VStack gap={16}>
      <VH1 c={c}>{s.title}</VH1>
      <VText c={c} muted>{s.subtitle}</VText>
      {mobile ? (
        <VStack gap={8}>
          <VQueueCard c={c} title="rev_004" subtitle="Today 09:12" badge="pending approve" action={<VBtn c={c} onClick={() => setScreen("preview")}>{cm.preview}</VBtn>} />
          <VQueueCard c={c} title="rev_003" subtitle="Yesterday" badge="superseded" action={<VBtn c={c}>{cm.diff}</VBtn>} />
        </VStack>
      ) : (
        <VCard c={c}>
          <VCardB c={c} noPad>
            <VTable c={c} headers={[s.colRevision, s.colCreated, s.colStatus, ""]} rows={[
              ["rev_004", "Today 09:12", <VBadge c={c} active>pending approve</VBadge>, <VBtn c={c} onClick={() => setScreen("preview")}>{cm.preview}</VBtn>],
              ["rev_003", "Yesterday", <VBadge c={c}>superseded</VBadge>, <VBtn c={c}>{cm.diff}</VBtn>],
            ]} />
          </VCardB>
        </VCard>
      )}
    </VStack>
  );
}

function RendersScreen({ setScreen, copy, colors, viewport }: { setScreen: (s: ScreenId) => void; copy: Copy; colors: VelaColors; viewport: Viewport }) {
  const s = copy.screens.renders;
  const cm = copy.common;
  const c = colors;
  const mobile = viewport === "mobile";
  return (
    <VStack gap={16}>
      <VH1 c={c}>{s.title}</VH1>
      <VCard c={c}>
        <VCardH c={c} trailing={<VBadge c={c} active>running</VBadge>}>render_req_7b2c</VCardH>
        <VCardB c={c}>
          <UsageBar total={100} topRightLabel="78%" segments={[{ id: "encode", value: 78, color: "blue" }]} />
          <VStack gap={8} style={{ marginTop: 16 }}>
            <VBtn c={c} style={mobile ? { width: "100%" } : undefined}>{cm.cancelRender}</VBtn>
            <VBtn c={c} variant="primary" onClick={() => setScreen("output")} style={mobile ? { width: "100%" } : undefined}>{cm.demoJump}</VBtn>
          </VStack>
        </VCardB>
      </VCard>
    </VStack>
  );
}

function OutputScreen({ copy, colors, viewport }: { copy: Copy; colors: VelaColors; viewport: Viewport }) {
  const s = copy.screens.output;
  const cm = copy.common;
  const c = colors;
  const mobile = viewport === "mobile";
  return (
    <VStack gap={16}>
      <VRow>
        <VH1 c={c}>{s.title}</VH1>
        <div style={{ flex: 1 }} />
        <VBadge c={c} active>QA passed</VBadge>
      </VRow>
      <div style={gridStyle(mobile)}>
        <VCard c={c}>
          <VCardH c={c}>{s.deliverable}</VCardH>
          <VCardB c={c}>
            <div style={{ aspectRatio: "9/16", maxHeight: mobile ? 360 : 240, width: "100%", background: c.inputBg, border: `1px solid ${c.border}`, borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto" }}>{s.finalMp4}</div>
            <VBtn c={c} variant="primary" style={{ marginTop: 12, width: mobile ? "100%" : undefined }}>{cm.download}</VBtn>
          </VCardB>
        </VCard>
        <VCard c={c}>
          <VCardH c={c}>{s.qaChecks}</VCardH>
          <VCardB c={c} noPad>
            <VTable c={c} headers={[s.colCheck, s.colResult]} rows={[
              ["9:16", <VBadge c={c}>pass</VBadge>], ["Audio sync", <VBadge c={c}>pass</VBadge>], ["Integrity", <VBadge c={c}>pass</VBadge>],
            ]} />
          </VCardB>
        </VCard>
      </div>
    </VStack>
  );
}

function AuditScreen({ copy, colors, viewport }: { copy: Copy; colors: VelaColors; viewport: Viewport }) {
  const s = copy.screens.audit;
  const c = colors;
  const mobile = viewport === "mobile";
  return (
    <VStack gap={16}>
      <VH1 c={c}>{s.title}</VH1>
      {mobile ? (
        <VStack gap={8}>
          <VQueueCard c={c} title="source_revision.approved" subtitle="09:14 · Kasem" badge="op_apr_01" action={<VText c={c} small muted>—</VText>} />
          <VQueueCard c={c} title="preview.ready" subtitle="09:02 · system" badge="gen_op_8f2a" action={<VText c={c} small muted>—</VText>} />
          <VQueueCard c={c} title="submission.created" subtitle="08:55 · Kasem" badge="sub_op_1a00" action={<VText c={c} small muted>—</VText>} />
        </VStack>
      ) : (
        <VCard c={c}>
          <VCardB c={c} noPad>
            <VTable c={c} headers={[s.colTime, s.colEvent, s.colActor, s.colOp]} rows={[
              ["09:14", "source_revision.approved", "Kasem", "op_apr_01"],
              ["09:02", "preview.ready", "system", "gen_op_8f2a"],
              ["08:55", "submission.created", "Kasem", "sub_op_1a00"],
            ]} />
          </VCardB>
        </VCard>
      )}
    </VStack>
  );
}

function WorkersScreen({ copy, colors, viewport }: { copy: Copy; colors: VelaColors; viewport: Viewport }) {
  const s = copy.screens.workers;
  const c = colors;
  const mobile = viewport === "mobile";
  return (
    <VStack gap={16}>
      <VH1 c={c}>{s.title}</VH1>
      <div style={gridStyle(mobile)}>
        <VCard c={c}>
          <VCardH c={c} trailing={<VBadge c={c} active>healthy</VBadge>}>worker-local-1</VCardH>
          <VCardB c={c}><VText c={c} small>{s.workerDetail}</VText></VCardB>
        </VCard>
        <VCard c={c}>
          <VCardH c={c} trailing={<VBadge c={c} active>connected</VBadge>}>renderer-adapter</VCardH>
          <VCardB c={c}><VText c={c} small>{s.adapterDetail}</VText></VCardB>
        </VCard>
      </div>
    </VStack>
  );
}

function IntegrationsScreen({ copy, colors, viewport }: { copy: Copy; colors: VelaColors; viewport: Viewport }) {
  const s = copy.screens.integrations;
  const c = colors;
  const mobile = viewport === "mobile";
  return (
    <VStack gap={16}>
      <VH1 c={c}>{s.title}</VH1>
      {mobile ? (
        <VStack gap={8}>
          <VQueueCard c={c} title="OIDC / SSO" subtitle="SaaS" badge="configured" action={<VText c={c} small muted>—</VText>} />
          <VQueueCard c={c} title="Webhooks" subtitle="S7" badge="0 active" action={<VText c={c} small muted>—</VText>} />
          <VQueueCard c={c} title="Secret Manager" subtitle="ADR-0005" badge="parity" action={<VText c={c} small muted>—</VText>} />
        </VStack>
      ) : (
        <VCard c={c}>
          <VCardB c={c} noPad>
            <VTable c={c} headers={[s.colIntegration, s.colStatus, s.colEnv]} rows={[
              ["OIDC / SSO", <VBadge c={c} active>configured</VBadge>, "SaaS"],
              ["Webhooks", <VBadge c={c}>0 active</VBadge>, "S7"],
              ["Secret Manager", <VBadge c={c} active>parity</VBadge>, "ADR-0005"],
            ]} />
          </VCardB>
        </VCard>
      )}
    </VStack>
  );
}

function SettingsScreen({ copy, colors, viewport }: { copy: Copy; colors: VelaColors; viewport: Viewport }) {
  const s = copy.screens.settings;
  const cm = copy.common;
  const c = colors;
  const mobile = viewport === "mobile";
  return (
    <VStack gap={16}>
      <VH1 c={c}>{s.title}</VH1>
      <VText c={c} muted>{s.subtitle}</VText>
      <div style={gridStyle(mobile)}>
        <VCard c={c}>
          <VCardH c={c}>{s.workspace}</VCardH>
          <VCardB c={c}>
            <VText c={c} small bold>{s.workspaceName}</VText>
            <VInput c={c} value="Acme Workspace" />
            <VText c={c} small bold style={{ marginTop: 12 }}>{s.region}</VText>
            <VInput c={c} value="asia-southeast1" />
          </VCardB>
        </VCard>
        <VCard c={c}>
          <VCardH c={c}>{s.apiAccess}</VCardH>
          <VCardB c={c}>
            <VTable c={c} headers={[s.colToken, s.colRole, s.colCreated]} rows={[["vela_live_…", "operator", "2026-07-01"]]} />
            <VBtn c={c} variant="secondary" style={{ marginTop: 12 }}>{cm.rotateToken}</VBtn>
          </VCardB>
        </VCard>
      </div>
    </VStack>
  );
}

function ScreenRouter({ screen, setScreen, copy, colors, viewport }: { screen: ScreenId; setScreen: (s: ScreenId) => void; copy: Copy; colors: VelaColors; viewport: Viewport }) {
  const p = { setScreen, copy, colors, viewport };
  switch (screen) {
    case "login": return <LoginScreen {...p} />;
    case "operations": return <OperationsScreen {...p} />;
    case "projects": return <ProjectsScreen {...p} />;
    case "new": return <NewSubmissionScreen {...p} />;
    case "input": return <InputScreen {...p} />;
    case "plan": return <PlanScreen {...p} />;
    case "preview": return <PreviewScreen {...p} />;
    case "revisions": return <RevisionsScreen {...p} />;
    case "renders": return <RendersScreen {...p} />;
    case "output": return <OutputScreen copy={copy} colors={colors} viewport={viewport} />;
    case "audit": return <AuditScreen copy={copy} colors={colors} viewport={viewport} />;
    case "workers": return <WorkersScreen copy={copy} colors={colors} viewport={viewport} />;
    case "integrations": return <IntegrationsScreen copy={copy} colors={colors} viewport={viewport} />;
    case "settings": return <SettingsScreen copy={copy} colors={colors} viewport={viewport} />;
    default: return <OperationsScreen {...p} />;
  }
}

export default function VelaSaasConsoleMockup() {
  const [screen, setScreen] = useCanvasState<ScreenId>("screen", "login");
  const [lang, setLang] = useCanvasState<Lang>("lang", "en");
  const [previewTheme, setPreviewTheme] = useCanvasState<PreviewTheme>("previewTheme", "dark");
  const [viewport, setViewport] = useCanvasState<Viewport>("viewport", "desktop");
  const copy = COPY[lang];
  const colors = pickColors(previewTheme);

  return (
    <Stack gap={12}>
      <Toolbar copy={copy} lang={lang} setLang={setLang} previewTheme={previewTheme} setPreviewTheme={setPreviewTheme} viewport={viewport} setViewport={setViewport} onReset={() => setScreen("login")} />
      <Text size="small" tone="tertiary">
        Preview: Vela tokens ({previewTheme}) · {viewport === "mobile" ? "390px · 9 mobile-critical screens" : "desktop shell"} · toolbar = IDE chrome
      </Text>
      {screen === "login" ? (
        <LoginScreen setScreen={setScreen} copy={copy} colors={colors} viewport={viewport} />
      ) : (
        <Shell screen={screen} setScreen={setScreen} copy={copy} colors={colors} viewport={viewport}>
          <ScreenRouter screen={screen} setScreen={setScreen} copy={copy} colors={colors} viewport={viewport} />
        </Shell>
      )}
    </Stack>
  );
}
