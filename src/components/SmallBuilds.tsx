import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import { ArrowUpRight, Award, CircuitBoard, LayoutDashboard, Library, MessageSquareText, Video } from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";

interface Build {
  icon: LucideIcon;
  title: string;
  status: string;
  text: string;
  stat?: string;
  tags: string[];
  link?: { label: string; href: string };
}

const builds: Build[] = [
  {
    icon: CircuitBoard,
    title: "Roboko 2026",
    status: "In progress",
    text: "Autonomous sumo robot: SolidWorks chassis, a KiCad PCB that isolates the I2C time-of-flight sensors from motor noise, embedded C/C++ firmware, and tuned PETG/PLA+ print profiles.",
    tags: ["SolidWorks", "KiCad", "Embedded C", "3D Printing"],
  },
  {
    icon: Award,
    title: "AST Festival certificates & slides",
    status: "Delivered",
    text: "Generated every festival certificate from a Google Sheet, and built the interactive opening deck covering 9 senior and 4 junior competitions.",
    stat: "414 certificates · 220 participants",
    tags: ["Python", "PyMuPDF", "Google Sheets", "HTML/CSS/JS"],
  },
  {
    icon: Video,
    title: "Eurix",
    status: "MVP",
    text: "Invite-only video platform for real analysis lessons: resumable Bunny Stream uploads, HMAC-verified webhooks, and a SQL function that merges watched intervals so rewatching doesn't inflate completion.",
    stat: "8 tables · 5 API routes",
    tags: ["Next.js", "Supabase", "Bunny Stream"],
    link: { label: "Preview", href: "https://eurix.vercel.app" },
  },
  {
    icon: LayoutDashboard,
    title: "OpenCode Dashboard",
    status: "Local tool",
    text: "Observability for my AI coding agents: runtime health, token usage, agents, sessions and installed skills, served by a local Express proxy.",
    stat: "5 views · 21 REST endpoints",
    tags: ["React", "Recharts", "Express"],
  },
  {
    icon: MessageSquareText,
    title: "Telegram Summary Bot",
    status: "Built",
    text: "Logs a group chat and answers /summary [hours] with a Gemini Flash digest. Owner-restricted, on async Python with SQLite in WAL mode.",
    stat: "449 lines of Python",
    tags: ["Python", "SQLite", "Gemini API"],
  },
  {
    icon: Library,
    title: "NHSAST Space",
    status: "Maintainer",
    text: "Refactored an AI Studio prototype into a modular React/Vite portal with course, TD and exam files plus guides to the specialization tracks.",
    stat: "126 files · 18.5% CTR · avg. position 5.6",
    tags: ["React", "Vite", "TypeScript"],
    link: { label: "GitHub", href: "https://github.com/mohamed14-bm/nhsast-space" },
  },
];

export default function SmallBuilds() {
  return (
    <div className="mt-16 sm:mt-20">
      <ScrollReveal variant="header">
        <div className="mb-8">
          <div className="orange-bar" />
          <h3 className="font-heading text-3xl sm:text-4xl font-bold text-foreground">Smaller Builds &amp; Tools</h3>
          <p className="font-body text-lg sm:text-xl text-muted mt-1 max-w-xl">
            Side projects, tools I made for myself, and work in progress.
          </p>
        </div>
      </ScrollReveal>

      <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {builds.map((b, i) => {
          const Icon = b.icon;
          return (
            <li key={b.title}>
              <ScrollReveal variant="wobble" delay={(i % 3) * 70} className="h-full">
                <article
                  className={`h-full wobbly-card flex flex-col bg-paper-bright text-foreground border-2 border-border p-5 shadow-sketch ${
                    i % 3 === 0 ? "-rotate-[0.6deg]" : i % 3 === 1 ? "rotate-[0.5deg]" : "rotate-0"
                  }`}
                  style={{ borderRadius: "20px 255px 20px 255px / 255px 20px 255px 20px" }}
                >
                  <div className="flex items-start justify-between gap-3 mb-2">
                    <span
                      className="inline-flex items-center justify-center w-10 h-10 border-2 border-border bg-paper text-accent shadow-sketch-sm -rotate-3 shrink-0"
                      style={{ borderRadius: "120px 15px 100px 12px / 12px 100px 12px 120px" }}
                    >
                      <Icon size={19} className="stroke-[2.3]" />
                    </span>
                    <span
                      className={`font-mono text-[11px] font-bold px-2 py-0.5 border-2 ${
                        b.status === "In progress" ? "border-accent text-accent" : "border-border/60 text-muted"
                      }`}
                      style={{ borderRadius: "8px 3px 9px 3px" }}
                    >
                      {b.status}
                    </span>
                  </div>
                  <h4 className="font-heading text-xl font-bold leading-tight mb-1.5">{b.title}</h4>
                  <p className="font-body text-lg text-muted leading-snug mb-3">{b.text}</p>
                  {b.stat && <p className="font-mono text-xs font-bold text-secondary-accent mb-3">{b.stat}</p>}
                  <div className="mt-auto flex flex-wrap items-center gap-1.5">
                    {b.tags.map((t) => (
                      <span
                        key={t}
                        className="px-2 py-px font-mono text-[11px] font-bold border-2 border-border/70 bg-paper"
                        style={{ borderRadius: "120px 12px 100px 10px / 10px 100px 10px 120px" }}
                      >
                        {t}
                      </span>
                    ))}
                    {b.link && (
                      <Link
                        href={b.link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="ml-auto inline-flex items-center gap-1 min-h-9 font-body text-base font-bold text-foreground hover:text-accent wavy-hover"
                      >
                        {b.link.label}
                        <ArrowUpRight size={14} className="stroke-[2.5]" />
                      </Link>
                    )}
                  </div>
                </article>
              </ScrollReveal>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
