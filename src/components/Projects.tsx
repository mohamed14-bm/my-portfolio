"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import WavyDivider from "@/components/WavyDivider";
import ScrollReveal from "@/components/ScrollReveal";
import { RoboticsMotif } from "@/components/RoboticsMotifs";
import { BookShowcase, BookNotes, UDL_URL } from "@/components/BookShowcase";
import { EpsiliteShowcase, EpsiliteNotes, AgentShowcase, AgentNotes } from "@/components/EpsiliteShowcase";

interface Project {
  id: string;
  category: string;
  title: string;
  hook: string;
  problem: string;
  what: string[];
  role: string;
  impact: string;
  tech: string[];
  links: { label: string; href: string }[];
}

const projects: Project[] = [
  {
    id: "nhsast-info",
    category: "Web Platform · Arabic i18n",
    title: "NHSAST-Info",
    hook: "1,500+ visitors during specialty-choosing period. Multiple incoming students cited this site as the primary reason they chose the school.",
    problem:
      "When I got my bac in 2025 and started looking into NHSAST, I ran into misleading information everywhere. There was no centralized, honest resource about the school, its programs, specializations, or what student life actually looks like.",
    what: [
      "Built a guided tour that walks prospective students through the school from scratch",
      "Added specialization pages with introductions written by students in each field, covering career paths, market outlook, and honest advice",
      "Included facility details (study room hours, library), official preparatory syllabus, club info with event photos and social links",
      "Created an Epsilite section, a FAQ page, and a Students' Opinion page with both positives and negatives",
      "Built an Ask Us page linking to a Telegram group with tagged NHSAST students ready to answer questions",
      "Added full Arabic support with seamless RTL rendering so parents can read about what their kids will study",
    ],
    role: "Solo. I wrote all the content, designed the interface, and built the site.",
    impact:
      "1,500+ visitors during the specialty-choosing period. Multiple students confirmed the information and clarity was their main reason for picking the school.",
    tech: ["Next.js", "Tailwind CSS", "i18n (EN/AR + RTL)", "Vercel"],
    links: [
      { label: "Live Site", href: "https://nhsast-info.vercel.app" },
      { label: "GitHub", href: "https://github.com/mohamed14-bm" },
    ],
  },
  {
    id: "epsilite",
    category: "Academic Platform · Peer Tutoring",
    title: "Epsilite",
    hook: "The main study platform for NHSAST prep students: 18,273 document views since July 2026, 2,903 unique visitors in the last 30 days, and a record day of 1,255 views from 191 students.",
    problem:
      "NHSAST runs a 2-year general prep cycle followed by 3 years of specialization. The first two years pack in a lot of modules, and students struggle. There was no organized peer-to-peer academic support, and no single place to find good revision material.",
    what: [
      "Co-founded a volunteer tutoring program where students who master a topic create exercise sets, re-explain hard parts, and produce summaries, cheat sheets, and exams at defined difficulty levels",
      "Taught Analysis 2 (calculus) alongside two other teachers, and managed the first-year side of the program",
      "Built the Epsilite web platform: 335 downloadable files across 31 modules and 4 semesters, with paired correction PDFs, in-page quick view, and downloads",
      "Built the admin side for 18 teacher-admins: publishing, an activity log, student resource reports, and a list of low-traffic documents that need attention",
      "Built the analytics from scratch: every document view is logged and split by action (open, correction, download, quick view), plus a live presence tracker and a semester average calculator",
      "Built markdown-to-LaTeX templates so other teachers could style their materials without learning LaTeX, enabling them to produce resources across several modules",
      "Became the largest content contributor: 215 of the 327 live PDFs, produced with the Epsilite Agent (next project)",
    ],
    role: "Co-founded and managed the program, taught calculus, and built the entire platform, analytics, and LaTeX template system. Largest content contributor.",
    impact:
      "18,273 document views between July 1 and December 28, 2026, with a 6.1× jump in November once full Semester 3 coverage went live. 14,895 pageviews from 2,903 unique visitors in the last 30 days, and up to 47 students online at once. Study sessions reach 35+ attendees, and expansion to other higher schools in Sidi Abdellah is planned.",
    tech: ["Next.js", "Supabase", "Tailwind CSS", "LaTeX", "Vercel Analytics"],
    links: [
      { label: "Live Site", href: "https://epsilite.vercel.app" },
      { label: "GitHub", href: "https://github.com/mohamed14-bm" },
    ],
  },
  {
    id: "epsilite-agent",
    category: "AI Agents · Content Automation",
    title: "Epsilite Agent & ICM Agent",
    hook: "The AI content pipeline behind Epsilite. 215 of the platform's 327 live PDFs (65.7%) came out of it, and they account for 68.3% of all document views.",
    problem:
      "A volunteer team cannot cover a full semester by hand. Semester 3 alone has 9 modules, and each one needs summaries, exercise sets, corrections, cheat sheets, and mock exams. Quality could not slip either, because students revise for real exams from these documents.",
    what: [
      "Engineered the Epsilite Agent, a closed-loop pipeline that pulls course material from Google Classroom, drafts summaries, exercise sets, exams, corrections, and cheat sheets in LaTeX, compiles them, and publishes them to the platform",
      "Built a second engine, the Epsilite ICM Agent, on a staged, folder-based architecture: each stage stays under 8k tokens and has to pass on-disk check gates before the next one runs",
      "Benchmarked the two engines head to head over 63 verified runs (41 production, 22 benchmark and refinement), then routed each document type to the engine that scores best, or chained them",
      "Kept a human in the loop: every publish, edit, or deletion reaches me as an exact diff on Telegram and only goes live after I approve it",
      "Built in respect for other contributors: teacher-authored sets are restyled only, never rewritten, and other admins' live resources are left untouched",
      "Covered all 9 Semester 3 modules: 270 PDFs, 2,114 pages, and 211,946 lines of LaTeX, with a 54-PDF mock final exam suite staged for release",
    ],
    role: "Solo. Designed the architecture, prompts, templates, QA gates, and publishing pipeline, and I review every document before it is released.",
    impact:
      "332 unique PDFs, 2,673 pages, and 259,507 lines of LaTeX produced (deduplicated). Its November rollout drove the 6.1× jump in monthly views, and 10 of the 15 most-viewed resources on Epsilite are mine.",
    tech: ["AI Agents", "Context Engineering", "LaTeX", "Python", "Supabase", "Telegram Bot API"],
    links: [{ label: "See the output", href: "https://epsilite.vercel.app" }],
  },
  {
    id: "analysis-2-book",
    category: "Published Textbook · OPU 2026",
    title: "Analysis II: A Comprehensive Course in Real Analysis",
    hook: "Officially published by Algeria's University Publications Office (OPU) in December 2026. A 288 page English-language real analysis textbook I co-authored with Dr. Ahmed Zeglaoui, now in the national University Digital Library and covered by the national press.",
    problem:
      "First-year students in Mathematics & Computer Science (MI), Science & Technology (ST), and the preparatory classes of Algeria's higher schools had no rigorous, self-contained English reference for second-semester Real Analysis. Most material was scattered across dense lecture notes that were hard to study from independently, at a time when the Ministry of Higher Education is pushing to strengthen English-language academic publishing.",
    what: [
      "Co-authored with Dr. Ahmed Zeglaoui (Ph.D., USTHB) a 288 page textbook that follows the official national L1 curriculum: Taylor expansions, Riemann integration, integral calculation, differential equations, and functions of several variables",
      "Added four appendices: improper integrals, functions defined by an integral (including Euler's Gamma and Beta functions), four real examination papers, and 96 pages of complete step-by-step solutions",
      "Wrote 95 graded exercises across three difficulty levels, each matched one to one with a worked solution, plus a Quick Answers block at the end of every chapter",
      "Built every chapter on formal definitions, theorems, and rigorous proofs, paired with worked examples, caution boxes, and counterexamples that target the most common analytical mistakes",
      "Typeset the whole book in LaTeX with eight custom vector figures (tangent planes, saddle points, damped oscillators, the Gamma function) and the Riemann sums / Taylor polynomial cover centerpiece",
      "Took the manuscript through 23+ revision rounds of mathematical, pedagogical, and visual review to a zero-warning build before the OPU press proof. AI helped with LaTeX templating and formatting, never with the math",
    ],
    role: "Co-author with Dr. Ahmed Zeglaoui. Wrote and structured the content, designed the exercises and solutions, and led the full LaTeX production, figures, and revision process through to the OPU press proof.",
    impact:
      "Published by OPU in December 2026 and listed on the national University Digital Library. Officially announced by OPU and by NHSAST (December 22, 2026), and covered by El Khabar, El Janoub El Kabir (Issue 1151, p. 6), and Echorouk Online as part of Algeria's push for English-language academic publishing.",
    tech: ["LaTeX", "TikZ · Vector Figures", "Pedagogical Design", "Mathematical Auditing", "Academic Publishing"],
    links: [{ label: "OPU Digital Library", href: UDL_URL }],
  },
  {
    id: "analysis-1-book",
    category: "Textbook · Sole Author",
    title: "Analysis I Companion Book",
    hook: "219 page real analysis textbook authored solo for NHSAST prep students. Blends rigorous theory, autonomous systems engineering models, and three tier problem sets.",
    problem:
      "First semester Analysis is one of the steepest hurdles for new engineering students. Available course materials often treat analysis as detached abstract formalism without showing how it directly governs autonomous systems, signal quantization, and feedback dynamics.",
    what: [
      "Wrote a 219 page companion textbook spanning the real number system, sequence convergence, functional continuity, differentiability, and asymptotic analysis",
      "Embedded real autonomous systems applications into the mathematical theory, including ADC quantization, discrete proportional control errors, scalar Kalman filter variance updates, and attitude angle estimation",
      "Curated three tier progressive problem sets combining foundational checks with advanced problems drawn from French CPGE Math Sup/Spe, Algerian national competitions, and MIT OpenCourseWare",
      "Designed pedagogical tools including a Proof Strategy Menu, Cross Chapter Logical Traps with counterexamples, full mock midterms and final exams, and comprehensive step by step corrections",
      "Engineered the full LaTeX and TikZ production with custom architectural layouts, vector cover art, and rigorous mathematical typesetting",
    ],
    role: "Sole author and typesetter. Researched, drafted, curated problems, and produced the entire 219 page book in LaTeX.",
    impact:
      "Primary reference and exam preparation companion for first year NHSAST students, bridging pure mathematical rigor with autonomous engineering intuition.",
    tech: ["LaTeX", "TikZ", "Pedagogical Design", "Mathematical Auditing", "CPGE & MIT OCW Curricula"],
    links: [],
  },
  {
    id: "polymaze",
    category: "Robotics Competition · CAD",
    title: "POLYMAZE Robot",
    hook: "ESP32 burned out 2 hours before deadline. Rebuilt on a breadboard and still qualified.",
    problem:
      "POLYMAZE is a maze-solver competition organized by the VIC club. I needed to design, build, and program a robot that autonomously navigates a maze.",
    what: [
      "Designed a 3D-printed chassis in SolidWorks with battery slide-in mounts and a PCB seat that frees up room for sensors",
      "Wired up the circuit with QTR line sensors and an ESP32-WROOM controlling an H-bridge motor driver",
      "Wrote the maze-solving algorithm in C++",
      "During testing, the ESP32 burned out because I had used solder directly as the conductor instead of actual wires",
      "The only replacement I could find was an ESP32-S3 from a friend's robot, but it didn't fit my custom mount",
      "Rebuilt the entire setup on a breadboard with an L298N motor driver in the final minutes, filmed the qualification video, and submitted",
    ],
    role: "Solo. Designed the chassis, wired the circuit, wrote the code, and did the panicked breadboard rebuild.",
    impact:
      "Qualified with the breadboard robot. Made it to Phase 2. A QTR sensor broke mid-competition, and I finished 3rd in my group. Not the ending I wanted, but I learned never to use solder as a wire again.",
    tech: ["ESP32", "L298N Driver", "QTR Sensors", "C++", "SolidWorks", "3D Printing"],
    links: [],
  },
  {
    id: "delta-team",
    category: "Competitive Robotics Team",
    title: "Team Delta: AST Festival",
    hook: "7 robot entries for the AST Festival: dog robot, sumo, rocket league, all-terrain, and more.",
    problem:
      "NHSAST's Scientific Club AST is competing at the AST Festival. The team needed to build multiple robots across different competition categories and present a credible, organized front to festival visitors and potential sponsors.",
    what: [
      "Part of Team Delta at NHSAST, building robots for 7 competition entries: Dog Robot, Sumo Robot, Rocket League, All-Terrain (6-wheel rocker-bogie), Maze Solver, Line Follower, and an Innovation Project",
      "Working on CAD designs, mechanical fabrication, and embedded control across multiple entries",
      "Built the Team Delta showcase website to document the team's work (CAD renders, build photos, and real specs) for festival visitors and sponsors",
    ],
    role: "Team member. Building robots and developing the team website.",
    impact:
      "Actively competing. Preparing for the AST Festival with 7 entries across different robotics categories.",
    tech: ["ESP32", "SolidWorks", "PCB Design", "Embedded C", "Next.js", "Tailwind CSS"],
    links: [],
  },
  {
    id: "expand-trips",
    category: "Telemetry & Live Tracking",
    title: "Expand Trips Tracker",
    hook: "Real-time school bus tracking for parents. Teacher broadcasts location via Telegram, parents watch on a map.",
    problem:
      "During school trips, parents repeatedly call the accompanying teacher to ask where the bus is. This creates constant interruption, and there's no self-serve way for parents to check the bus location.",
    what: [
      "Built a live bus tracking system: the teacher shares their Telegram Live Location, a webhook ingests the GPS coordinates, and parents open a private link to see the bus moving on a map",
      "Admin dashboard generates a unique teacher passkey and parent link per trip",
      "Parent page shows a Leaflet map with live/offline status, a 'Recenter on Bus' button, and a 'See in Google Maps' deep link for traffic and ETA",
      "Built-in battery protection: polling pauses when the phone is locked, and hard-stops when the trip completes",
      "Total cost: $0/month, running entirely on Vercel free tier, Vercel KV, and Telegram Bot API",
    ],
    role: "Solo developer. Designed the system, built the webhook, admin dashboard, and parent tracking page.",
    impact:
      "Designed for real deployment during school trips. Runs at zero cost with privacy by default, and location data auto-deletes after 2 hours.",
    tech: ["Next.js", "Telegram Bot API", "Vercel KV", "Leaflet.js", "TypeScript"],
    links: [],
  },
];

function ProjectLinks({ links, className = "" }: { links: Project["links"]; className?: string }) {
  if (!links.length) return null;
  return (
    <div className={`flex-wrap items-center gap-2 ${className}`}>
      {links.map((link) => (
        <Link
          key={link.label}
          href={link.href}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 min-h-10 font-body text-base font-bold px-3 py-1 border-2 border-border bg-paper-bright text-foreground hover:bg-accent hover:text-white shadow-sketch-sm transition-all duration-100 active:translate-x-0.5 active:translate-y-0.5 active:shadow-sketch-none"
          style={{
            borderRadius: "120px 15px 100px 12px / 12px 100px 12px 120px",
          }}
        >
          <span>{link.label}</span>
          <ArrowUpRight size={15} className="stroke-[2.5]" />
        </Link>
      ))}
    </div>
  );
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const [expanded, setExpanded] = useState(false);
  const cardRef = useRef<HTMLElement>(null);

  // Folding a long case note on a phone would leave the reader far below the card.
  function toggleNotes() {
    const next = !expanded;
    setExpanded(next);
    const card = cardRef.current;
    if (!next && card && card.getBoundingClientRect().top < 0) {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      card.scrollIntoView({ block: "start", behavior: reduce ? "auto" : "smooth" });
    }
  }

  const isPostIt = project.id === "epsilite";
  const hasTape = project.id === "analysis-2-book";
  const isBook = project.id === "analysis-2-book";
  const isEpsilite = project.id === "epsilite";
  const isAgent = project.id === "epsilite-agent";
  const number = String(index + 1).padStart(2, "0");
  // Tilts stay subtle on phones; an unfolded (very tall) card straightens so its corners don't swing off-screen.
  const tilts = ["rotate-0.5", "-rotate-0.5", "rotate-0", "-rotate-0.5 sm:-rotate-1", "rotate-0.5 sm:rotate-1", "-rotate-0.5", "rotate-0.5"];
  const tilt = expanded ? "rotate-0" : tilts[index % tilts.length];

  return (
    <article
      ref={cardRef}
      id={project.id}
      className={`relative scroll-mt-28 wobbly-card transition-all duration-150 border-2 border-border ${
        isPostIt
          ? "bg-[#fff9c4] text-[#2d2d2d] dark:bg-[#2b3340] dark:text-[#f4f0ea]"
          : "bg-paper-bright text-foreground"
      } shadow-sketch hover:shadow-sketch-lg ${tilt}`}
      style={{
        borderRadius: "20px 255px 20px 255px / 255px 20px 255px 20px",
      }}
    >
      {/* Authentic Tape or Tack Decorations */}
      {hasTape && <div className="tape-strip" aria-hidden="true" />}
      {isPostIt && <div className="thumbtack-pin" aria-hidden="true" />}

      <div className="p-5 sm:p-8">
        {/* Header row */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
          <div className="flex items-center gap-3 min-w-0">
            {/* Hand-sketched circled number */}
            <span
              className="w-8 h-8 shrink-0 border-2 border-border bg-paper flex items-center justify-center font-heading font-bold text-base text-accent shadow-sketch-sm -rotate-2"
              style={{
                borderRadius: "120px 15px 100px 12px / 12px 100px 12px 120px",
              }}
            >
              {number}
            </span>
            <span
              className="px-3 py-0.5 border-2 border-border bg-paper text-foreground font-body text-[0.95rem] sm:text-base font-bold shadow-sketch-sm leading-snug"
              style={{
                borderRadius: "120px 15px 100px 12px / 12px 100px 12px 120px",
              }}
            >
              {project.category}
            </span>
          </div>

          <ProjectLinks links={project.links} className="hidden sm:flex" />
        </div>

        {/* Project Title */}
        <h3 className="font-heading text-[1.75rem] leading-tight sm:text-4xl sm:leading-normal font-bold text-foreground mb-2">
          {project.title}
        </h3>

        {/* Catchy Hook */}
        <p className="font-body text-lg sm:text-xl font-bold text-secondary-accent leading-relaxed mb-4">
          {project.hook}
        </p>

        {isBook && <BookShowcase />}
        {isEpsilite && <EpsiliteShowcase />}
        {isAgent && <AgentShowcase />}

        {/* Tech tags */}
        <div className="flex flex-wrap gap-2 mb-5">
          {project.tech.map((t) => (
            <span
              key={t}
              className="px-2.5 py-0.5 font-mono text-xs font-bold border-2 border-border/80 bg-paper/80 text-foreground"
              style={{
                borderRadius: "120px 12px 100px 10px / 10px 100px 10px 120px",
              }}
            >
              {t}
            </span>
          ))}
        </div>

        {/* Links sit above the notes toggle on phones */}
        <ProjectLinks links={project.links} className="flex sm:hidden mb-4" />

        {/* Expand toggle */}
        <button
          type="button"
          onClick={toggleNotes}
          aria-expanded={expanded}
          aria-controls={`notes-${project.id}`}
          className="inline-flex items-center gap-2 min-h-11 font-body text-lg font-bold text-muted hover:text-accent wavy-hover transition-colors cursor-pointer select-none"
        >
          <span>{expanded ? "Fold case notes" : "Read handwritten notes"}</span>
          <ChevronDown
            size={18}
            className={`transition-transform duration-200 stroke-[2.5] ${expanded ? "rotate-180 text-accent" : ""}`}
          />
        </button>
      </div>

      {/* Expanded detail: notebook fold */}
      <div
        id={`notes-${project.id}`}
        data-expanded={expanded}
        aria-hidden={!expanded}
        inert={!expanded}
        className={`notebook-fold grid grid-cols-[minmax(0,1fr)] ${
          expanded ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="overflow-hidden min-w-0">
          <div className="case-notes px-5 sm:px-8 pb-7 sm:pb-8 pt-5 border-t-2 border-dashed border-border/60 space-y-6 bg-paper-wash/50">
            <div>
              <h4 className="font-heading text-lg text-accent font-bold mb-1">
                The Problem
              </h4>
              <p className="font-body text-lg sm:text-xl text-muted leading-relaxed">{project.problem}</p>
            </div>

            <div>
              <h4 className="font-heading text-lg text-accent font-bold mb-2">
                What I Built
              </h4>
              <ul className="space-y-2">
                {project.what.map((item, i) => (
                  <li key={i} className="flex items-start gap-2.5 font-body text-lg sm:text-xl text-muted leading-relaxed">
                    <span className="mt-2 w-2 h-2 rounded-full bg-accent shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {isBook && <BookNotes />}
            {isEpsilite && <EpsiliteNotes />}
            {isAgent && <AgentNotes />}

            <div>
              <h4 className="font-heading text-lg text-accent font-bold mb-1">
                My Role
              </h4>
              <p className="font-body text-lg sm:text-xl text-muted leading-relaxed">{project.role}</p>
            </div>

            <div className="p-4 bg-paper border-2 border-border/80 shadow-sketch-sm rounded-lg">
              <h4 className="font-heading text-lg text-secondary-accent font-bold mb-1">
                Impact &amp; Outcome
              </h4>
              <p className="font-body text-lg sm:text-xl text-foreground font-bold leading-relaxed">
                {project.impact}
              </p>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="relative py-16 sm:py-24 robotics-surface border-t-2 border-dashed border-border/70">
      <WavyDivider />
      {/* Background Technical Blueprint Motifs */}
      <RoboticsMotif kind="hexacopter-uav" className="section-signal-motif" />
      <RoboticsMotif kind="calculus" className="section-calculus-motif" />
      <RoboticsMotif kind="quadruped-robot" className="section-lidar-motif" />

      <div className="max-w-5xl mx-auto px-5 sm:px-6 relative z-10">
        {/* Section Header */}
        <ScrollReveal variant="header">
          <div className="mb-12">
            <div className="orange-bar" />
            <h2 className="font-heading text-4xl sm:text-5xl font-bold tracking-tight text-foreground">
              Projects &amp; Builds
            </h2>
            <p className="font-body text-xl sm:text-2xl text-muted mt-2 max-w-xl">
              Authentic projects spanning autonomous robotics, web platforms, and academic publications.
            </p>
          </div>
        </ScrollReveal>

        {/* Project cards stack */}
        <div className="space-y-6">
          {projects.map((project, i) => (
            <ScrollReveal key={project.id} variant={i % 2 === 0 ? "left" : "right"} delay={(i % 3) * 60}>
              <ProjectCard project={project} index={i} />
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
