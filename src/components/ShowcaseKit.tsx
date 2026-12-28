"use client";

import type { CSSProperties, ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import CountUp from "@/components/CountUp";

/* Shared building blocks for the project-card showcases (hand-drawn notebook style). */

export const wobbly = { borderRadius: "120px 15px 100px 12px / 12px 100px 12px 120px" };
export const panel = { borderRadius: "14px 6px 16px 5px / 6px 16px 5px 14px" };
export const idx = (i: number) => ({ "--i": i }) as CSSProperties;

export function StatTile({
  value,
  label,
  suffix,
  prefix,
  tilt,
}: {
  value: number;
  label: string;
  suffix?: string;
  prefix?: string;
  tilt: number;
}) {
  return (
    <div
      className={`book-stat border-2 border-border bg-paper-bright text-foreground px-3 py-2.5 shadow-sketch-sm ${tilt % 2 ? "rotate-1" : "-rotate-1"}`}
      style={wobbly}
    >
      <div className="font-heading text-[1.7rem] sm:text-3xl font-bold text-secondary-accent leading-none tabular-nums">
        {prefix}
        <CountUp value={value} suffix={suffix} />
      </div>
      <div className="font-body text-sm text-muted leading-tight mt-1">{label}</div>
    </div>
  );
}

export function StatGrid({
  stats,
  className = "grid-cols-2",
}: {
  stats: { value: number; label: string; suffix?: string; prefix?: string }[];
  className?: string;
}) {
  return (
    <div className={`grid gap-3 ${className}`}>
      {stats.map((s, i) => (
        <StatTile key={s.label} {...s} tilt={i} />
      ))}
    </div>
  );
}

export function NoteHeading({ children }: { children: ReactNode }) {
  return <h4 className="font-heading text-lg text-accent font-bold mb-3">{children}</h4>;
}

/** Horizontal hand-drawn bars that grow when the case notes unfold. */
export function HBars({ rows, max, unit }: { rows: { label: string; value: number; note: string }[]; max: number; unit: string }) {
  return (
    <ul className="space-y-2.5">
      {rows.map((r, i) => (
        <li key={r.label} className="grid grid-cols-1 sm:grid-cols-[11rem_minmax(0,1fr)] items-center gap-x-3 gap-y-1">
          <span className="font-body text-lg text-foreground leading-tight">{r.label}</span>
          <div className="flex items-center gap-2 min-w-0">
            <div className="relative h-5 flex-1 min-w-[3rem]">
              <span
                className="grow-x hatch-bar absolute inset-y-0 left-0 border-2 border-border shadow-sketch-sm"
                style={{ width: `${Math.max((r.value / max) * 100, 3)}%`, borderRadius: "3px 8px 4px 9px", ...idx(i) }}
              />
            </div>
            <span className="font-mono text-xs text-muted whitespace-nowrap shrink-0">
              {r.value.toLocaleString("en-US")} {unit} · {r.note}
            </span>
          </div>
        </li>
      ))}
    </ul>
  );
}

/** Single stacked bar (shares that add up to ~100%). */
export function StackedBar({ title, parts }: { title: string; parts: { label: string; pct: number; tone: string }[] }) {
  return (
    <div>
      <p className="font-body text-lg text-foreground mb-1.5">{title}</p>
      <div className="flex h-6 border-2 border-border shadow-sketch-sm overflow-hidden" style={{ borderRadius: "4px 10px 5px 12px" }}>
        {parts.map((p, i) => (
          <span
            key={p.label}
            className={`grow-x h-full ${p.tone} ${i ? "border-l-2 border-border" : ""}`}
            style={{ width: `${p.pct}%`, ...idx(i) }}
            title={`${p.label}: ${p.pct}%`}
          />
        ))}
      </div>
      <ul className="flex flex-wrap gap-x-4 gap-y-1 mt-2">
        {parts.map((p) => (
          <li key={p.label} className="inline-flex items-center gap-1.5 font-mono text-xs text-muted">
            <span className={`inline-block w-3 h-3 border border-border ${p.tone}`} />
            {p.label} {p.pct}%
          </li>
        ))}
      </ul>
    </div>
  );
}

export function FlowArrow() {
  return (
    <svg viewBox="0 0 40 20" className="pipe-arrow w-8 h-5 md:w-9 shrink-0 self-center rotate-90 md:rotate-0" aria-hidden="true">
      <path d="M2 10 C 12 8, 24 12, 34 10" className="pipe-flow" />
      <path d="M27 4 L 36 10 L 27 16" className="pipe-head" />
    </svg>
  );
}

export interface PipelineStep {
  icon: LucideIcon;
  title: string;
  text: string;
  highlight?: boolean;
}

/** Horizontal (desktop) / vertical (phone) flow of sketched steps with marching arrows. */
export function Pipeline({ steps, label }: { steps: PipelineStep[]; label: string }) {
  return (
    <ol className="flex flex-col md:flex-row items-stretch gap-1 md:gap-0" aria-label={label}>
      {steps.map((step, i) => {
        const Icon = step.icon;
        return (
          <li key={step.title} className="contents">
            {i > 0 && <FlowArrow />}
            <div
              className={`pipe-step md:flex-1 min-w-0 border-2 border-border px-3 py-2.5 shadow-sketch-sm ${
                i % 2 ? "md:rotate-1" : "md:-rotate-1"
              } ${step.highlight ? "bg-post-it text-[#2d2d2d] dark:text-foreground" : "bg-paper-bright"}`}
              style={{ ...panel, ...idx(i) }}
            >
              <div className="flex items-center gap-2 mb-1">
                <span className="inline-flex items-center justify-center w-7 h-7 border-2 border-border bg-paper text-accent shrink-0" style={wobbly}>
                  <Icon size={15} className="stroke-[2.5]" />
                </span>
                <span className="font-heading text-base font-bold leading-tight">{step.title}</span>
              </div>
              <p className="font-body text-[0.95rem] leading-snug opacity-80">{step.text}</p>
            </div>
          </li>
        );
      })}
    </ol>
  );
}

/** Small sketched chip list (used for feature maps, competition lists, etc.). */
export function ChipList({ items, tone = "paper" }: { items: string[]; tone?: "paper" | "post-it" }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {items.map((it, i) => (
        <li
          key={it}
          className={`sketch-badge px-2.5 py-0.5 border-2 border-border/80 font-body text-[0.95rem] font-bold ${
            tone === "post-it" ? "bg-post-it text-[#2d2d2d] dark:text-foreground" : "bg-paper-bright text-foreground"
          } ${i % 3 === 1 ? "rotate-1" : i % 3 === 2 ? "-rotate-1" : ""}`}
          style={wobbly}
        >
          {it}
        </li>
      ))}
    </ul>
  );
}

/** Left-ruled handwritten callout. */
export function Callout({ children }: { children: ReactNode }) {
  return <p className="font-body text-lg leading-snug border-l-4 border-accent pl-3 text-foreground">{children}</p>;
}
