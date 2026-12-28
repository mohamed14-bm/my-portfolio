"use client";

import type { CSSProperties } from "react";
import {
  Cpu,
  Database,
  Flag,
  Flame,
  CircleCheck,
  Layers,
  Map as MapIcon,
  MapPin,
  PenTool,
  Radio,
  ScanText,
  Server,
  Smartphone,
  Webhook,
  Wrench,
} from "lucide-react";
import {
  Callout,
  ChipList,
  NoteHeading,
  Pipeline,
  StatGrid,
  panel,
  wobbly,
  type PipelineStep,
} from "@/components/ShowcaseKit";

/* =========================================================
   NHSAST-Info
   ========================================================= */

const nhsastStats = [
  { value: 1500, suffix: "+", label: "visitors in the specialty-choosing period" },
  { value: 166, label: "commits, solo" },
  { value: 23, label: "pages (12 public + 11 CMS)" },
  { value: 2, label: "languages, with Arabic RTL" },
];

const nhsastSections = [
  "Guided tour",
  "Specializations",
  "Facilities & hours",
  "Prep syllabus",
  "Clubs",
  "Epsilite",
  "FAQ",
  "Students' Opinion",
  "Ask Us (Telegram)",
];

export function NhsastInfoShowcase() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] gap-6 md:gap-8 items-start mb-7 mt-2">
      <div className="space-y-4">
        <div className="border-2 border-dashed border-border/70 bg-paper px-4 py-3" style={panel}>
          <p className="font-mono text-xs uppercase tracking-wider text-muted mb-2">What&apos;s on the site</p>
          <ChipList items={nhsastSections} />
        </div>
        <Callout>
          Several incoming students said this site is <span className="font-bold">the reason they chose NHSAST</span>.
        </Callout>
      </div>
      <StatGrid stats={nhsastStats} />
    </div>
  );
}

/* =========================================================
   DELTA UAV / Team Delta
   ========================================================= */

const departments = [
  { name: "Mechanics" },
  { name: "Electronics", note: "team lead" },
  { name: "Autonomy" },
  { name: "Marketing" },
  { name: "Flight", note: "me", mine: true },
];

const flightStack = [
  { icon: Layers, title: "ROS 2 Jazzy + Gazebo", text: "simulation and setup kit on Ubuntu 24.04" },
  { icon: Cpu, title: "PX4 vs ArduPilot", text: "benchmarked in an 18-page report" },
  { icon: Cpu, title: "STM32H743", text: "flight controller" },
  { icon: Radio, title: "ESP32-S3 DroneBridge", text: "air-to-ground telemetry" },
];

const deltaStats = [
  { value: 5, label: "founding departments" },
  { value: 18, label: "page firmware benchmark" },
  { value: 10, label: "slide department deck" },
  { value: 6, label: "AST Festival competitions (mine)" },
];

export function DeltaShowcase() {
  return (
    <div className="mb-7 mt-2 space-y-6">
      {/* Full-width org chart so all 5 departments breathe */}
      <div className="border-2 border-border/80 bg-paper-bright text-foreground px-4 sm:px-5 pt-4 pb-5 shadow-sketch-sm -rotate-[0.3deg]" style={panel}>
        <p className="font-mono text-xs uppercase tracking-wider text-muted mb-3 text-center">Team structure</p>
        <div className="flex justify-center">
          <span className="inline-flex flex-col items-center px-5 py-1.5 border-2 border-border bg-paper shadow-sketch-sm" style={wobbly}>
            <span className="font-heading text-lg font-bold leading-none">DELTA UAV</span>
            <span className="font-mono text-[11px] text-muted mt-0.5">IMechE UAS Challenge 2028</span>
          </span>
        </div>
        <svg viewBox="0 0 500 34" preserveAspectRatio="none" className="org-lines draw-on-scroll hidden md:block w-full h-8 my-1" aria-hidden="true">
          <path d="M250 0 C 251 8, 249 12, 250 16" pathLength={100} />
          <path d="M50 17 C 150 15, 350 19, 450 17" pathLength={100} />
          {[50, 150, 250, 350, 450].map((x) => (
            <path key={x} d={`M${x} 17 C ${x + 1} 24, ${x - 1} 28, ${x} 34`} pathLength={100} />
          ))}
        </svg>
        <ul className="flex flex-wrap md:grid md:grid-cols-5 justify-center gap-2.5 mt-3 md:mt-0">
          {departments.map((d, i) => (
            <li
              key={d.name}
              className={`relative text-center px-3 py-2 border-2 border-border shadow-sketch-sm ${
                d.mine ? "bg-accent text-white" : "bg-paper text-foreground"
              } ${i % 2 ? "rotate-1" : "-rotate-1"}`}
              style={wobbly}
            >
              <span className="block font-heading text-base font-bold leading-tight">{d.name}</span>
              {d.note && (
                <span className={`block font-mono text-[11px] leading-tight mt-0.5 ${d.mine ? "text-white/90" : "text-muted"}`}>{d.note}</span>
              )}
            </li>
          ))}
        </ul>
      </div>

      {/* Flight stack + stats/goal */}
      <div className="grid grid-cols-1 md:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] gap-6 md:gap-8 items-center">
        <div>
          <p className="font-mono text-xs uppercase tracking-wider text-muted mb-2">Flight Department stack</p>
          <ol className="space-y-2">
            {flightStack.map((l, i) => {
              const Icon = l.icon;
              return (
                <li
                  key={l.title}
                  className="flight-layer flex items-center gap-3 border-2 border-border bg-paper-bright px-3 py-2 shadow-sketch-sm"
                  style={{ ...panel, marginInlineStart: `${i * 0.6}rem`, "--i": i } as CSSProperties}
                >
                  <span className="inline-flex items-center justify-center w-7 h-7 border-2 border-border bg-paper text-accent shrink-0" style={wobbly}>
                    <Icon size={15} className="stroke-[2.5]" />
                  </span>
                  <span className="min-w-0 leading-tight">
                    <span className="block font-heading text-base font-bold text-foreground">{l.title}</span>
                    <span className="block font-body text-[0.95rem] text-muted">{l.text}</span>
                  </span>
                </li>
              );
            })}
          </ol>
        </div>

        <div className="space-y-5">
          <StatGrid stats={deltaStats} />
          <Callout>
            <span className="font-bold">V0 goal:</span> a manual quadcopter that flies stably with hands-off position and
            altitude hold. I&apos;m also its test pilot.
          </Callout>
        </div>
      </div>
    </div>
  );
}

export function DeltaNotes() {
  return (
    <div className="space-y-3">
      <NoteHeading>AST Festival 2026: My 6 Competitions</NoteHeading>
      <ChipList items={["All-Terrain", "Autonomous Sumo", "Innovation", "Line Follower", "Maze Solver", "Rocket League"]} tone="post-it" />
      <p className="font-body text-base text-muted">
        <a href="#ast-festival" className="font-bold text-accent wavy-hover">
          View all 6 AST Festival participation certificates below →
        </a>
      </p>
    </div>
  );
}

/* =========================================================
   Synexia.Dz
   ========================================================= */

const synexiaProduct: PipelineStep[] = [
  { icon: Smartphone, title: "Synexia Manager", text: "Flutter app used on site" },
  { icon: Server, title: "Tenant Server v2.1", text: "FastAPI backend, runs on-premise" },
  { icon: ScanText, title: "Local OCR", text: "Ollama models read Algerian invoices offline" },
];

const synexiaStats = [
  { value: 1, label: "confirmed client" },
  { value: 9, label: "page showcase site" },
  { value: 3, label: "languages (EN · FR · AR)" },
  { value: 5, label: "departments" },
];

export function SynexiaShowcase() {
  return (
    <div className="mb-7 mt-2 space-y-6">
      <div>
        <p className="font-mono text-xs uppercase tracking-wider text-muted mb-2">The product (built by the team, no cloud needed)</p>
        <Pipeline steps={synexiaProduct} label="Synexia product architecture" />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] gap-6 items-center">
        <Callout>
          <span className="font-bold">First client:</span> the Scientific and Technological Hub of Sidi Abdellah.
        </Callout>
        <StatGrid stats={synexiaStats} className="grid-cols-2 sm:grid-cols-4" />
      </div>
    </div>
  );
}

/* =========================================================
   Expand Trips Tracker
   ========================================================= */

const tripsFlow: PipelineStep[] = [
  { icon: MapPin, title: "Teacher", text: "shares Telegram Live Location" },
  { icon: Webhook, title: "Webhook", text: "secret-header check, then ingest" },
  { icon: Database, title: "Redis", text: "latest point, 2-hour auto-delete" },
  { icon: MapIcon, title: "Parents", text: "private link, live Leaflet map", highlight: true },
];

const tripsStats = [
  { value: 0, prefix: "$", suffix: " / mo", label: "running cost" },
  { value: 5, suffix: " s", label: "edge cache shields the database" },
  { value: 2500, prefix: "<", label: "KV commands per trip (10k/day free)" },
  { value: 2, suffix: " h", label: "until location data is erased" },
];

export function TripsShowcase() {
  return (
    <div className="mb-7 mt-2 space-y-6">
      <Pipeline steps={tripsFlow} label="Expand Trips Tracker data flow" />
      <StatGrid stats={tripsStats} className="grid-cols-2 sm:grid-cols-4" />
    </div>
  );
}

/* =========================================================
   Analysis I Companion Book (in review)
   ========================================================= */

const drafts = [167, 183, 203, 208, 219];

function AnalysisOneCover() {
  // Convergent sequence u_n -> L inside an epsilon band, sketched on the cover.
  const pts = Array.from({ length: 11 }, (_, n) => {
    const x = 36 + n * 13;
    const y = 150 + (n % 2 ? 1 : -1) * 34 * Math.pow(0.72, n);
    return [x, Math.round(y * 10) / 10] as const;
  });
  return (
    <svg viewBox="0 0 200 280" className="a1-cover w-full h-auto" role="img" aria-label="Sketch of the Analysis I Companion Book cover, marked In review">
      <path d="M14 8 C 70 6, 140 9, 190 7 C 192 90, 189 190, 191 272 C 130 274, 60 271, 13 273 C 11 190, 15 90, 14 8 Z" className="a1-cover-body" />
      <path d="M14 8 L 14 273" className="a1-cover-spine" />
      <text x="102" y="40" textAnchor="middle" className="a1-cover-author">MOHAMED BENNAMANE</text>
      <text x="102" y="80" textAnchor="middle" className="a1-cover-title">ANALYSIS I</text>
      <text x="102" y="98" textAnchor="middle" className="a1-cover-sub">COMPANION BOOK</text>
      {/* epsilon band */}
      <rect x="30" y="140" width="150" height="20" className="a1-band" />
      <path d="M28 150 L 182 150" className="a1-limit" />
      {pts.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={2.6} className="a1-dot" />
      ))}
      <text x="176" y="136" textAnchor="end" className="a1-label">L ± ε</text>
      <text x="102" y="214" textAnchor="middle" className="a1-cover-meta">219 pages · LaTeX & TikZ</text>
      {/* stamp */}
      <g transform="rotate(-12 110 246)" className="a1-stamp">
        <rect x="52" y="230" width="116" height="30" rx="4" />
        <text x="110" y="250" textAnchor="middle">IN REVIEW · OPU</text>
      </g>
    </svg>
  );
}

function DraftGrowth() {
  const x0 = 34;
  const step = 62;
  const y = (p: number) => 120 - ((p - 160) / 60) * 90;
  const d = drafts.map((p, i) => `${i ? "L" : "M"}${x0 + i * step} ${y(p).toFixed(1)}`).join(" ");
  return (
    <svg viewBox="0 0 320 150" className="draft-chart draw-on-scroll w-full h-auto" role="img" aria-label="Manuscript length across five drafts: 167, 183, 203, 208 and 219 pages.">
      <path d="M24 128 C 120 127, 220 129, 310 128" className="draft-axis" pathLength={100} />
      <path d={d} className="draft-line" pathLength={100} />
      {drafts.map((p, i) => (
        <g key={p} className="fade-late">
          <circle cx={x0 + i * step} cy={y(p)} r={4.5} className="draft-dot" />
          <text x={x0 + i * step} y={y(p) - 10} textAnchor="middle" className="draft-value">{p}</text>
          <text x={x0 + i * step} y={144} textAnchor="middle" className="draft-label">v{i + 1}</text>
        </g>
      ))}
    </svg>
  );
}

export function AnalysisOneShowcase() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-[200px_minmax(0,1fr)] gap-6 md:gap-10 items-center mb-7 mt-2">
      <div className="mx-auto w-[170px] md:w-full rotate-[-2deg]">
        <AnalysisOneCover />
      </div>
      <div className="min-w-0 space-y-4">
        <div className="border-2 border-border/80 bg-paper-bright px-3 pt-2 pb-1 shadow-sketch-sm" style={panel}>
          <p className="font-mono text-xs uppercase tracking-wider text-muted">Pages per draft</p>
          <DraftGrowth />
        </div>
        <div>
          <p className="font-mono text-xs uppercase tracking-wider text-muted mb-2">Engineering callouts inside the math</p>
          <ChipList items={["ADC quantization", "P-control error bounds", "Kalman variance updates", "Attitude estimation"]} />
        </div>
      </div>
    </div>
  );
}

/* =========================================================
   POLYMAZE
   ========================================================= */

const polymazeTimeline: PipelineStep[] = [
  { icon: PenTool, title: "Build", text: "SolidWorks chassis, slide-in battery, PCB seat" },
  { icon: Flame, title: "T − 2 h", text: "ESP32 burns out: I had used solder as a wire", highlight: true },
  { icon: Wrench, title: "Last minutes", text: "Borrowed ESP32-S3, breadboard + L298N rebuild" },
  { icon: CircleCheck, title: "Qualified", text: "Video submitted, robot through to Phase 2" },
  { icon: Flag, title: "Phase 2", text: "3rd in group after a QTR sensor broke" },
];

function CertificateBadge() {
  return (
    <div className="flex items-center gap-3 border-2 border-border bg-post-it text-[#2d2d2d] dark:text-foreground px-4 py-3 shadow-sketch-sm -rotate-1" style={panel}>
      <svg viewBox="0 0 48 56" className="w-10 h-12 shrink-0" aria-hidden="true">
        <circle cx="24" cy="20" r="15" className="cert-seal" />
        <circle cx="24" cy="20" r="10" className="cert-seal-inner" />
        <path d="M15 32 L 11 52 L 19 47 L 22 54 L 24 35" className="cert-ribbon" />
        <path d="M33 32 L 37 52 L 29 47 L 26 54 L 24 35" className="cert-ribbon" />
      </svg>
      <div className="leading-tight">
        <p className="font-heading text-base font-bold">Certificate of Participation</p>
        <p className="font-mono text-[11px] opacity-80">POLYMAZE 6th edition · Team EL7INKA · 17 Aug 2026</p>
      </div>
    </div>
  );
}

export function PolymazeShowcase() {
  return (
    <div className="mb-7 mt-2 space-y-5">
      <Pipeline steps={polymazeTimeline} label="POLYMAZE build timeline" />
      <div className="flex justify-start">
        <CertificateBadge />
      </div>
    </div>
  );
}
