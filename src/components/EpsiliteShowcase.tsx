"use client";

import type { CSSProperties } from "react";
import { Bot, GraduationCap, Globe, ListChecks, Send } from "lucide-react";
import { HBars, NoteHeading, Pipeline, StackedBar, StatGrid, panel, type PipelineStep } from "@/components/ShowcaseKit";

/* =========================================================
   Epsilite platform
   ========================================================= */

const months: [string, number][] = [
  ["Jul", 251], ["Aug", 451], ["Sep", 987], ["Oct", 1262], ["Nov", 7721], ["Dec", 7602],
];

/** Monthly document views, hand-drawn bar chart. */
function MonthlyViewsChart() {
  const base = 172;
  const h = 128;
  const max = 7721;
  return (
    <svg viewBox="0 0 340 214" className="views-chart draw-on-scroll w-full h-auto" role="img" aria-label="Monthly document views on Epsilite, July to December 2026: 251, 451, 987, 1,262, 7,721 and 7,602.">
      <defs>
        <pattern id="views-hatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="6" className="views-hatch-line" />
        </pattern>
      </defs>
      {/* grid */}
      {[2000, 4000, 6000].map((v) => {
        const y = base - (v / max) * h;
        return (
          <g key={v} className="views-grid fade-late">
            <path d={`M34 ${y} C 120 ${y - 1}, 220 ${y + 1}, 330 ${y}`} />
            <text x={6} y={y + 4}>{v / 1000}k</text>
          </g>
        );
      })}
      {/* bars */}
      {months.map(([m, v], i) => {
        const x = 50 + i * 47;
        const bh = Math.max((v / max) * h, 3);
        const hot = i >= 4;
        return (
          <g key={m}>
            <rect x={x} y={base - bh} width={30} height={bh} rx={2} className={`grow-bar views-bar ${hot ? "views-bar-hot" : ""}`} style={{ "--i": i } as CSSProperties} />
            <text x={x + 15} y={base - bh - 6} textAnchor="middle" className="views-value fade-late">
              {v.toLocaleString("en-US")}
            </text>
            <text x={x + 15} y={base + 17} textAnchor="middle" className="views-month">{m}</text>
          </g>
        );
      })}
      {/* axes */}
      <path d="M32 24 C 33 80, 31 130, 32 174" className="views-axis" pathLength={100} />
      <path d="M30 173 C 120 172, 230 174, 334 172" className="views-axis" pathLength={100} />
      {/* annotation */}
      <path d="M128 70 C 165 62, 205 50, 236 42" className="views-annot" pathLength={100} />
      <path d="M226 36 L 238 41 L 229 50" className="views-annot" pathLength={100} />
      <text x={54} y={70} className="views-note fade-late">6.1× jump</text>
      <text x={54} y={86} className="views-note-sub fade-late">full S3 rollout</text>
      <text x={188} y={207} textAnchor="middle" className="views-caption">document views per month · 2026</text>
    </svg>
  );
}

const epsiliteStats = [
  { value: 18273, label: "document views since Jul 2026" },
  { value: 2903, label: "unique visitors (last 30 days)" },
  { value: 573, label: "active students tracked live" },
  { value: 335, label: "files across 31 modules" },
];

export function EpsiliteShowcase() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] gap-6 md:gap-8 items-center mb-7 mt-2">
      <div className="relative border-2 border-border/80 bg-paper-bright/90 text-foreground px-3 pt-3 pb-1 shadow-sketch-sm -rotate-[0.4deg]" style={panel}>
        <MonthlyViewsChart />
      </div>

      <div className="min-w-0">
        <StatGrid stats={epsiliteStats} className="grid-cols-2 mb-5" />
        <p className="font-body text-lg leading-snug border-l-4 border-accent pl-3">
          <span className="font-bold">Record day, Dec 1:</span> 1,255 views from 191 students, with 47 of them online at
          the same time at 9 am.
        </p>
      </div>
    </div>
  );
}

const categoryRows = [
  { label: "Course summaries", value: 4416, note: "70 / doc" },
  { label: "Epsilite sets", value: 4254, note: "68 / doc" },
  { label: "Exams", value: 4106, note: "103 / doc" },
  { label: "Cheat sheets", value: 3107, note: "82 / doc" },
  { label: "TD corrections", value: 2390, note: "50 / doc" },
];

const topMine = [
  { title: "Set 1: Real Numbers", module: "Analysis 1 · S1", views: 721 },
  { title: "Mock Midterm, Level 1", module: "Analysis 3 · S3", views: 443 },
  { title: "Set 2: Real Sequences", module: "Analysis 1 · S1", views: 421 },
  { title: "Mock Midterm, Level 2", module: "Analysis 3 · S3", views: 384 },
  { title: "TD Set 1 Correction", module: "Analysis 3 · S3", views: 319 },
];

export function EpsiliteNotes() {
  return (
    <>
      <div>
        <NoteHeading>What Students Open Most</NoteHeading>
        <HBars rows={categoryRows} max={4416} unit="views" />
        <p className="font-body text-lg text-muted leading-snug mt-3">
          Exams get the most views per document (102.7 on average), then cheat sheets (81.8). Students want realistic
          mock exams and quick formula sheets.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div>
          <NoteHeading>How They Read</NoteHeading>
          <div className="space-y-4">
            <StackedBar
              title="Tracked actions (12,558)"
              parts={[
                { label: "Open in tab", pct: 72.2, tone: "bg-secondary-accent" },
                { label: "Correction", pct: 11.2, tone: "bg-accent" },
                { label: "Download", pct: 9.8, tone: "bg-post-it" },
                { label: "Quick view", pct: 6.8, tone: "bg-muted-bg" },
              ]}
            />
            <StackedBar
              title="Devices (last 30 days)"
              parts={[
                { label: "Desktop", pct: 56.1, tone: "bg-secondary-accent" },
                { label: "Mobile", pct: 43.0, tone: "bg-accent" },
                { label: "Other", pct: 0.9, tone: "bg-muted-bg" },
              ]}
            />
          </div>
        </div>

        <div>
          <NoteHeading>My Most-Viewed Resources</NoteHeading>
          <ol className="book-toc border-2 border-border/70 bg-paper-bright text-foreground px-4 py-2.5 shadow-sketch-sm" style={panel}>
            {topMine.map((r, i) => (
              <li key={r.title} className="flex items-baseline gap-2 py-1 font-body text-lg">
                <span className="font-mono text-xs font-bold text-secondary-accent w-5 shrink-0">{i + 1}.</span>
                <span className="min-w-0">
                  {r.title} <span className="font-mono text-[11px] text-muted whitespace-nowrap">{r.module}</span>
                </span>
                <span className="book-toc-leader flex-1" aria-hidden="true" />
                <span className="font-mono text-xs text-muted shrink-0">{r.views}</span>
              </li>
            ))}
          </ol>
          <p className="font-body text-base text-muted mt-2">10 of the 15 most-viewed resources on Epsilite are mine.</p>
        </div>
      </div>
    </>
  );
}

/* =========================================================
   Epsilite Agent & ICM Agent
   ========================================================= */

const pipeline: PipelineStep[] = [
  { icon: GraduationCap, title: "Course intake", text: "Syncs lectures, TD sheets & past exams from Classroom" },
  { icon: Bot, title: "Epsilite Agent", text: "Drafts summaries, sets, exams, corrections & cheat sheets in LaTeX" },
  { icon: ListChecks, title: "ICM Agent", text: "Staged runs under 8k tokens, checked by 25 Python verifiers" },
  { icon: Send, title: "Human gate", text: "I approve the exact diff on Telegram", highlight: true },
  { icon: Globe, title: "Live on Epsilite", text: "Published, then tracked per document" },
];

/** Two concentric arcs: share of live PDFs and share of all views. */
function ShareDonut() {
  const rings = [
    { r: 62, w: 13, pct: 68.3, cls: "donut-views" },
    { r: 43, w: 11, pct: 65.7, cls: "donut-pdfs" },
  ];
  return (
    <svg viewBox="0 0 160 160" className="share-donut draw-on-scroll w-full h-auto" role="img" aria-label="65.7% of Epsilite's live PDFs and 68.3% of all document views come from the Epsilite Agent pipeline.">
      {rings.map((g) => (
        <g key={g.cls} transform="rotate(-90 80 80)">
          <circle cx="80" cy="80" r={g.r} className="donut-track" strokeWidth={g.w} />
          <circle
            cx="80"
            cy="80"
            r={g.r}
            pathLength={100}
            strokeWidth={g.w}
            className={`donut-arc ${g.cls}`}
            style={{ "--pct": g.pct } as CSSProperties}
          />
        </g>
      ))}
      <text x="80" y="80" textAnchor="middle" className="donut-big">215</text>
      <text x="80" y="96" textAnchor="middle" className="donut-small">of 327 PDFs</text>
    </svg>
  );
}

const agentStats = [
  { value: 332, label: "unique PDFs produced" },
  { value: 2673, label: "pages" },
  { value: 25, label: "Python verification tools" },
  { value: 9, label: "S3 modules, all covered", suffix: "/9" },
];

export function AgentShowcase() {
  return (
    <div className="mb-7 mt-2 space-y-7">
      <Pipeline steps={pipeline} label="Epsilite Agent pipeline" />

      {/* Share + stats */}
      <div className="grid grid-cols-1 sm:grid-cols-[170px_minmax(0,1fr)] gap-6 sm:gap-8 items-center">
        <div className="mx-auto w-[150px] sm:w-full">
          <ShareDonut />
          <ul className="mt-2 space-y-1">
            <li className="flex items-center gap-2 font-mono text-xs text-muted">
              <span className="w-3 h-3 border border-border bg-accent" /> 68.3% of all views
            </li>
            <li className="flex items-center gap-2 font-mono text-xs text-muted">
              <span className="w-3 h-3 border border-border bg-secondary-accent" /> 65.7% of live PDFs
            </li>
          </ul>
        </div>
        <StatGrid stats={agentStats} />
      </div>
    </div>
  );
}

const productionRows = [
  { label: "Exams + solutions", value: 577, note: "106 PDFs" },
  { label: "TD corrections", value: 546, note: "47 PDFs" },
  { label: "Course summaries", value: 519, note: "41 PDFs" },
  { label: "Set corrections", value: 384, note: "29 PDFs" },
  { label: "Exercise sets", value: 114, note: "33 PDFs" },
  { label: "Cheat sheets", value: 38, note: "27 PDFs" },
];

const s3Modules = [
  { name: "Analysis 3", views: 3049, pages: 330 },
  { name: "General Electricity", views: 1422, pages: 311 },
  { name: "Physics 3", views: 1293, pages: 242 },
  { name: "Fluid Mechanics", views: 941, pages: 234 },
  { name: "Mechanics of Rigid Bodies", views: 908, pages: 188 },
  { name: "Digital Logic", views: 873, pages: 208 },
  { name: "Numerical Analysis 1", views: 542, pages: 242 },
  { name: "Data Structures & Algorithms", views: 385, pages: 212 },
  { name: "Chemistry 3", views: 1578, pages: 147 },
];

export function AgentNotes() {
  return (
    <>
      <div>
        <NoteHeading>Output by Document Type (S1 + S3, pages)</NoteHeading>
        <HBars rows={productionRows} max={577} unit="pp" />
      </div>

      <div>
        <NoteHeading>Semester 3: All 9 Modules</NoteHeading>
        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {s3Modules.map((m, i) => (
            <li
              key={m.name}
              className={`border-2 border-border/80 bg-paper-bright px-3 py-2 shadow-sketch-sm ${i % 2 ? "rotate-[0.5deg]" : "-rotate-[0.5deg]"}`}
              style={panel}
            >
              <p className="font-heading text-base font-bold text-foreground leading-tight">{m.name}</p>
              <p className="font-mono text-[11px] text-muted mt-0.5">
                {m.pages} pages · {m.views.toLocaleString("en-US")} views
              </p>
            </li>
          ))}
        </ul>
        <p className="font-body text-base text-muted mt-3">
          In Chemistry 3 the pipeline fills gaps only: another admin&apos;s live resources stay untouched, and the extra
          documents are kept local.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div>
          <NoteHeading>Quality Checks</NoteHeading>
          <ul className="space-y-1.5 font-body text-lg text-foreground">
            <li><span className="font-bold text-secondary-accent">8.71 / 10</span> mean QA score over 32 scored documents (17 at 9.0 or above)</li>
            <li><span className="font-bold text-secondary-accent">315 / 315</span> context packs under the 8k-token budget</li>
            <li><span className="font-bold text-secondary-accent">0</span> broken links across 311 library files</li>
            <li>Verifiers include SymPy math checks, visual QA, LaTeX and exam verifiers, and an anti-slop audit</li>
          </ul>
        </div>
        <div>
          <NoteHeading>Beyond Engineering: Medicine by Epsilite</NoteHeading>
          <p className="font-body text-lg text-foreground leading-snug">
            The same pipeline produced French summaries and QCMs for first-year students in Annaba:{" "}
            <span className="font-bold">8 Medicine and 5 Dental modules</span>, 217 PDFs, and 181 custom scientific figures.
          </p>
        </div>
      </div>
    </>
  );
}
