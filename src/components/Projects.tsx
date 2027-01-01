"use client";

import { useRef, useState, type ComponentType } from "react";
import Link from "next/link";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import WavyDivider from "@/components/WavyDivider";
import ScrollReveal from "@/components/ScrollReveal";
import { RoboticsMotif } from "@/components/RoboticsMotifs";
import { BookShowcase, BookNotes, UDL_URL } from "@/components/BookShowcase";
import { EpsiliteShowcase, EpsiliteNotes, AgentShowcase, AgentNotes } from "@/components/EpsiliteShowcase";
import {
  AnalysisOneShowcase,
  DeltaNotes,
  DeltaShowcase,
  NhsastInfoShowcase,
  PolymazeShowcase,
  SynexiaShowcase,
  TripsShowcase,
} from "@/components/MoreShowcases";
import {
  AstFestivalNotes,
  AstFestivalShowcase,
  RobokoNotes,
  RobokoShowcase,
} from "@/components/CompetitionShowcases";
import SmallBuilds from "@/components/SmallBuilds";

interface Project {
  id: string;
  hidden?: boolean;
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

/** Optional visual block under the hook, and extra sections inside the case notes. */
const showcases: Record<string, { Top?: ComponentType; Notes?: ComponentType }> = {
  "analysis-2-book": { Top: BookShowcase, Notes: BookNotes },
  epsilite: { Top: EpsiliteShowcase, Notes: EpsiliteNotes },
  "epsilite-agent": { Top: AgentShowcase, Notes: AgentNotes },
  "delta-uav": { Top: DeltaShowcase, Notes: DeltaNotes },
  "ast-festival": { Top: AstFestivalShowcase, Notes: AstFestivalNotes },
  "roboko-2026": { Top: RobokoShowcase, Notes: RobokoNotes },
  "nhsast-info": { Top: NhsastInfoShowcase },
  synexia: { Top: SynexiaShowcase },
  "expand-trips": { Top: TripsShowcase },
  polymaze: { Top: PolymazeShowcase },
  "analysis-1-book": { Top: AnalysisOneShowcase },
};

const projects: Project[] = [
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
      "Took the manuscript through 23+ revision rounds to a zero-warning build, and checked all 346 final answers line by line before the OPU press proof. AI helped with LaTeX templating and formatting, never with the math",
    ],
    role: "Co-author with Dr. Ahmed Zeglaoui. Wrote and structured the content, designed the exercises and solutions, and led the full LaTeX production, figures, and revision process through to the OPU press proof.",
    impact:
      "Published by OPU in December 2026 and listed on the national University Digital Library. Officially announced by OPU and by NHSAST (December 22, 2026), and covered by El Khabar, El Janoub El Kabir (Issue 1151, p. 6), and Echorouk Online as part of Algeria's push for English-language academic publishing.",
    tech: ["LaTeX", "TikZ · Vector Figures", "Pedagogical Design", "Mathematical Auditing", "Academic Publishing"],
    links: [{ label: "OPU Digital Library", href: UDL_URL }],
  },
  {
    id: "epsilite",
    category: "Academic Platform · Peer Learning",
    title: "Epsilite",
    hook: "The main study platform for NHSAST prep students: 18,273 document views since July 2026, 2,903 unique visitors in the last 30 days, and a record day of 1,255 views from 191 students.",
    problem:
      "NHSAST runs a 2-year general prep cycle followed by 3 years of specialization. The first two years pack in a lot of modules, and students struggle. There was no organized peer-to-peer academic support, and no single place to find good revision material.",
    what: [
      "Joined in 2025 when Epsilite was three students holding a study session once a month, and turned it into the main study source for NHSAST prep students",
      "Recruited and organized volunteer educators (21 on the team page) who master a topic and produce exercise sets, summaries, cheat sheets, and exams at defined difficulty levels",
      "Peer-instructor for Analysis 2 alongside two other volunteers",
      "Built the Epsilite web platform: 335 downloadable files across 31 modules and 4 semesters, with paired correction PDFs, in-page quick view, and downloads",
      "Built the admin side for 18 educator accounts: publishing, an activity log, student resource reports, and a list of low-traffic documents that need attention",
      "Built the analytics from scratch: every document view is logged and split by action (open, correction, download, quick view), plus a live presence tracker and a semester average calculator",
      "Built markdown-to-LaTeX templates so other volunteers could style their materials without learning LaTeX",
      "Became the largest content contributor: 215 of the 327 live PDFs, produced with the Epsilite Agent (next project)",
    ],
    role: "Epsilite Manager since November 2026, and peer-instructor. I built the entire platform, analytics, and LaTeX template system, and I'm the largest content contributor.",
    impact:
      "18,273 document views between July 1 and December 28, 2026, with a 6.1× jump in November once full Semester 3 coverage went live. 14,895 pageviews from 2,903 unique visitors in the last 30 days, and up to 47 students online at once. Study sessions reach 35+ attendees, and expansion to other higher schools in Sidi Abdellah is planned.",
    tech: ["Next.js", "Supabase", "TypeScript", "Tailwind CSS", "LaTeX", "Vercel Analytics"],
    links: [{ label: "Live Site", href: "https://epsilite.vercel.app" }],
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
      "Wrote 25 Python verification tools (SymPy math checks, visual QA, LaTeX and exam verifiers, an anti-slop audit); scored documents average 8.71 out of 10",
      "Benchmarked the two engines head to head over 63 verified runs (41 production, 22 benchmark and refinement), then routed each document type to the engine that scores best, or chained them",
      "Kept a human in the loop: every publish, edit, or deletion reaches me as an exact diff on Telegram and only goes live after I approve it",
      "Built in respect for other contributors: teacher-authored sets are restyled only, never rewritten, and other admins' live resources are left untouched",
      "Covered all 9 Semester 3 modules (270 PDFs, 2,114 pages, with a 54-PDF mock final exam suite staged for release), then reused the pipeline for 13 Medicine and Dental modules in French",
    ],
    role: "Solo. Designed the architecture, prompts, templates, QA gates, and publishing pipeline, and I review every document before it is released.",
    impact:
      "332 unique PDFs and 2,673 pages produced (deduplicated). Its November rollout drove the 6.1× jump in monthly views, and 10 of the 15 most-viewed resources on Epsilite are mine.",
    tech: ["AI Agents", "Context Engineering", "Python", "SymPy", "LaTeX", "Supabase", "Telegram Bot API"],
    links: [{ label: "See the output", href: "https://epsilite.vercel.app" }],
  },
  {
    id: "delta-uav",
    hidden: true,
    category: "UAV Team · Flight Department",
    title: "DELTA UAV (Team Delta)",
    hook: "I lead the Flight Department of DELTA, NHSAST's UAV team preparing for the IMechE UAS Challenge 2028, and I'm the test pilot of our first quadcopter.",
    problem:
      "The IMechE UAS Challenge asks student teams to design, build, and fly an unmanned aircraft of up to 10 kg, and to defend it in technical and business reviews. DELTA started from zero: no flight software, no simulation setup, and no shared way of working. The first step is V0, a manual quadcopter that has to fly stably.",
    what: [
      "One of the five founding department managers (Mechanics, Electronics, Autonomy, Marketing, Flight). Flight owns flight control software, stabilisation and hold modes, air-to-ground communication software, and test piloting",
      "Wrote an 18-page LaTeX report benchmarking PX4 against ArduPilot to choose the firmware for our STM32H743 flight controller",
      "Planned ESP32-S3 DroneBridge telemetry and built an Ubuntu 24.04 + ROS 2 Jazzy + Gazebo setup kit and onboarding lab for future members",
      "Wrote the department charter, recruitment plan, and 1:1 and pre-mortem routines, plus a 10-slide interactive department deck",
      "Running the department solo through V0, before recruiting members for the next vehicles",
      "Earlier with Team Delta: competed in 6 AST Festival competitions and built the team's 7-page showcase site for visitors and sponsors",
    ],
    role: "Flight Department Manager and V0 test pilot. The team leader role is held by the Electronics Department Manager.",
    impact:
      "V0 is in progress toward stable flight with hands-off position and altitude hold. The firmware decision, simulation setup, and onboarding material are ready for the members who join next.",
    tech: ["STM32H743", "PX4 · ArduPilot", "ROS 2 · Gazebo", "ESP32-S3", "SolidWorks", "LaTeX"],
    links: [{ label: "Team Site", href: "https://delta-team-robotics.vercel.app/" }],
  },
  {
    id: "ast-festival",
    category: "Robotics Competitions · Automation",
    title: "AST Festival 2026",
    hook: "Competed across 6 senior robotics competitions with Team Delta, designed the opening ceremony slides for 13 competitions, and automated 414 PDF certificates for 220 participants.",
    problem:
      "AST Festival brings together robotics teams across senior and junior tracks at NHSAST. On the arena side, Team Delta needed working hardware across six very different categories. On the festival side, manually formatting hundreds of participant certificates and building an opening deck for 13 competitions does not scale by hand.",
    what: [
      "Competed with Team Delta across 6 verified senior robotics categories: All-Terrain, Autonomous Sumo, Innovation, Line Follower, Maze Solver, and Rocket League",
      "Contributed to SolidWorks CAD, mechanical fabrication, embedded microcontroller control, and built the team's 7-page showcase website for festival visitors and sponsors",
      "Designed interactive HTML/CSS/JS opening-ceremony presentation slides covering all 9 senior and 4 junior competitions (with 3D perspective transitions and custom SVGs)",
      "Built an automated Python + PyMuPDF + Google Sheets certificate generator that produced 414 individual PDF participation certificates across 220 unique participants",
    ],
    role: "Competitor with Team Delta across 6 senior categories, and slides + certificate automation contributor at ASTCS.",
    impact:
      "Awarded 6 verified Certificates of Participation (clickable above to view all 6), delivered the festival opening slides, and cut certificate production for 220 participants down to a reproducible script.",
    tech: ["ESP32", "SolidWorks", "PID Control", "Python · PyMuPDF", "Google Sheets", "HTML/CSS/JS"],
    links: [{ label: "Team Site", href: "https://delta-team-robotics.vercel.app/" }],
  },
  {
    id: "roboko-2026",
    category: "IEEE ENP Sumo Competition · CAD & PCB",
    title: "RoboKO 2026 Autonomous Sumo Robot",
    hook: "Beltless coaxial hollow-cup 2WD sumo robot engineered for IEEE ENP RoboKO 2026 (1.5 kg Sumo + 30 s split-dohyo mini-game), complete with SolidWorks CAD, a 4-layer KiCad PCB, 1 kHz firmware, and a 10 kHz arena simulator.",
    problem:
      "RoboKO enforces a strict 900 mm perimeter cap and 1,500 g mass limit while requiring both 1.5 kg ring combat and a 30-second block-clearing mini-game. Mounting wide wheels outboard of two 120 mm cordless drill motors blows past the width budget and leaves no room for a flat lifting wedge.",
    what: [
      "Invented Option 1 (248 × 197 × 71 mm, 890 mm perimeter): deep-dish Ø70 × 45 mm hollow-cup wheels slide 30 mm back over harvested INGCO 12V drill collars, saving 62 mm of width with zero belts or extra gears",
      "Modeled a 7-part SolidWorks assembly (0 interferences): PETG chassis tub, white/yellow PLA+ 23° bi-slope front scoop with a 90° mini-game block-catching visor, motor clamps, and a 2-part mold for cast Shore 20A silicone slicks",
      "Designed ROBOKO 2026 V1.0 in KiCad 9.0: a 4-layer EMI-hardened ESP32-S3 PCB with solid ground and split power planes, 400 kHz XSHUT I²C bus, dual BTS7960 43A motor driver headers, hardware 5 s start button, and JLCPCB Gerbers/BOM/CPL",
      "Engineered a 56° zero-gap forward sensor cone (3× VL53L1X at −18°, 0°, +18° plus rear VL53L0X and 4× TCRT5000 floor edge sensors) so 50 mm mini-game blocks never hide in a blind spot",
      "Wrote 1 kHz ESP32-S3 C++17 firmware (non-blocking ToF polling for ≤ 1 ms edge braking, 0.15 s anti-wheelie slew ramp, hardware Sumo / Mini-Game switch) validated in a 10 kHz 2D Dohyo physics simulator",
    ],
    role: "Lead hardware, PCB, and firmware engineer. Built the full CAD assembly, 4-layer KiCad PCB, firmware, and 2D physics simulator.",
    impact:
      "Production-ready mechanical, electrical, and firmware package under every competition rule (890 mm ≤ 900 mm perimeter, ~1,454 g ≤ 1,500 g mass, ~25 N solo push up to ~40 N loaded).",
    tech: ["SolidWorks", "KiCad (4-Layer PCB)", "ESP32-S3", "C++17", "VL53L1X ToF", "BTS7960 43A", "3D Printing"],
    links: [],
  },
  {
    id: "nhsast-info",
    category: "Web Platform · Arabic i18n",
    title: "NHSAST-Info",
    hook: "1,500+ visitors during the specialty-choosing period. Multiple incoming students cited this site as the main reason they chose the school.",
    problem:
      "When I got my bac in 2025 and started looking into NHSAST, I ran into misleading information everywhere. There was no centralized, honest resource about the school, its programs, specializations, or what student life actually looks like.",
    what: [
      "Built a guided tour that walks prospective students through the school from scratch",
      "Added specialization pages with introductions written by students in each field, covering career paths, market outlook, and honest advice",
      "Included facility details (study room hours, library), official preparatory syllabus, club info with event photos and social links",
      "Created an Epsilite section, a FAQ page, and a Students' Opinion page with both positives and negatives",
      "Built an Ask Us page linking to a Telegram group with tagged NHSAST students ready to answer questions",
      "Added full Arabic support with seamless RTL rendering so parents can read about what their kids will study",
      "Built a custom CMS (11 protected pages, 7 Supabase tables) so the content can be updated without touching code",
    ],
    role: "Solo. I wrote all the content, designed the interface, and built the site (166 commits).",
    impact:
      "1,500+ visitors during the specialty-choosing period. Multiple students confirmed the information and clarity was their main reason for picking the school.",
    tech: ["Next.js", "TypeScript", "Supabase", "Tailwind CSS", "i18n (EN/AR + RTL)", "Vercel"],
    links: [{ label: "Live Site", href: "https://nhsast-info.vercel.app" }],
  },
  {
    id: "synexia",
    category: "Startup · Co-Founder",
    title: "Synexia.Dz",
    hook: "Co-founder and Head of Marketing at an Algerian Industry 4.0 startup that digitises invoices with AI running on the client's own machines. First client: the Scientific and Technological Hub of Sidi Abdellah.",
    problem:
      "Synexia builds software that reads Algerian invoices with on-premise AI, so documents never leave the client's building. As a new startup it needed a brand, a clear pitch for businesses, and a way to collect its first clients.",
    what: [
      "Co-founded the company and lead the Marketing Department, one of its five departments",
      "Built the 9-page showcase website in Next.js, in English, French, and Arabic (RTL)",
      "Set up English and French waitlist forms to collect interest from potential clients",
      "Present the product to clients: the Flutter Synexia Manager app, the FastAPI Tenant Server, and local OCR models",
    ],
    role: "Co-Founder & Head of Marketing Department. I also built the website; the product itself is built by the engineering team.",
    impact: "Launched in November 2026 with one confirmed client, the Scientific and Technological Hub of Sidi Abdellah.",
    tech: ["Next.js", "i18n (EN/FR/AR + RTL)", "Tailwind CSS", "Framer Motion", "Marketing"],
    links: [],
  },
  {
    id: "expand-trips",
    category: "Telemetry · Live Tracking",
    title: "Expand Trips Tracker",
    hook: "Real-time school bus tracking for parents. The teacher shares a Telegram live location, parents watch the bus on a map, and it costs $0 a month.",
    problem:
      "During school trips, parents repeatedly call the accompanying teacher to ask where the bus is. This creates constant interruption, and there's no self-serve way for parents to check the bus location.",
    what: [
      "Wrote the PRD, then built the system: the teacher shares their Telegram Live Location, a webhook ingests the GPS coordinates, and parents open a private link to see the bus moving on a map",
      "Admin dashboard generates a unique teacher passkey and parent link per trip",
      "Parent page shows a Leaflet map with live/offline status, a 'Recenter on Bus' button, and a 'See in Google Maps' deep link for traffic and ETA",
      "A 5-second edge cache keeps a whole trip under 2,500 database commands, well inside the free tier",
      "Built-in battery protection: polling pauses when the phone is locked, and hard-stops when the trip completes",
    ],
    role: "Solo. I wrote the PRD, designed the system, and built the webhook, admin dashboard, and parent tracking page.",
    impact:
      "Live and public. Runs at zero cost with privacy by default: trip links are unguessable and location data is erased after 2 hours.",
    tech: ["Next.js", "TypeScript", "Telegram Bot API", "Upstash Redis", "Leaflet.js"],
    links: [{ label: "Live Site", href: "https://expand-trips-tracker.vercel.app" }],
  },
  {
    id: "polymaze",
    category: "Robotics Competition · Solo Build",
    title: "POLYMAZE Maze-Solver Robot",
    hook: "ESP32 burned out 2 hours before the deadline. Rebuilt on a breadboard, still qualified, and reached Phase 2.",
    problem:
      "POLYMAZE (6th edition) is a maze-solver competition organized by the Vision & Innovation Club (VIC) and the El-Maarifa Scientific Association. I entered solo as team EL7INKA to design, build, and program a robot that navigates a maze on its own.",
    what: [
      "Designed a 3D-printed chassis in SolidWorks with battery slide-in mounts and a PCB seat that frees up room for sensors",
      "Wired line sensors and an ESP32 controlling an H-bridge motor driver",
      "Wrote the maze-solving logic in C++ (left-hand rule with path optimisation) with PID line tracking",
      "During testing, the ESP32 burned out because I had used solder directly as the conductor instead of actual wires",
      "The only replacement I could find was an ESP32-S3 from a friend's robot, but it didn't fit my custom mount",
      "Rebuilt the entire setup on a breadboard with an L298N motor driver in the final minutes, filmed the qualification video, and submitted",
    ],
    role: "Solo. Designed the chassis, wired the circuit, wrote the code, and did the panicked breadboard rebuild.",
    impact:
      "Qualified with the breadboard robot and made it to Phase 2. A sensor broke mid-competition and I finished 3rd in my group (the top 2 advanced). Certificate of Participation, 17 August 2026. I also learned never to use solder as a wire again.",
    tech: ["ESP32", "PID Control", "Sensor Integration", "C++", "SolidWorks", "3D Printing"],
    links: [],
  },
  {
    id: "analysis-1-book",
    category: "Textbook · Sole Author · In Review",
    title: "Analysis I Companion Book",
    hook: "A 219 page real analysis companion book I wrote and typeset alone, now in review ahead of a planned OPU publication. It ties rigorous theory to autonomous-systems engineering.",
    problem:
      "First semester Analysis is one of the steepest hurdles for new engineering students. Available course materials often treat analysis as detached abstract formalism without showing how it directly governs autonomous systems, signal quantization, and feedback dynamics.",
    what: [
      "Wrote a 219 page companion textbook spanning the real number system, sequence convergence, functional continuity, differentiability, and asymptotic analysis",
      "Embedded real autonomous systems applications into the mathematical theory, including ADC quantization, discrete proportional control errors, scalar Kalman filter variance updates, and attitude angle estimation",
      "Curated three tier progressive problem sets adapted from French CPGE Math Sup/Spé, Algerian national competitions, Exo7, BibMath, and MIT OpenCourseWare",
      "Designed pedagogical tools including a Proof Strategy Menu, Cross Chapter Logical Traps with counterexamples, full mock midterms and final exams, and step by step corrections",
      "Grew the manuscript from 167 to 219 pages over five drafts, with full LaTeX and TikZ production and vector cover art",
    ],
    role: "Sole author and typesetter. Researched, drafted, curated problems, and produced the entire 219 page book in LaTeX.",
    impact:
      "Manuscript complete. I'm waiting for instructor review notes before submitting it to OPU for publication.",
    tech: ["LaTeX", "TikZ", "Pedagogical Design", "Mathematical Auditing", "CPGE & MIT OCW Curricula"],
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
  const { Top, Notes } = showcases[project.id] ?? {};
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

        {Top && <Top />}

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

            {Notes && <Notes />}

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
              A published textbook, a UAV team, platforms students use daily, and the robots and tools in between.
            </p>
          </div>
        </ScrollReveal>

        {/* Project cards stack */}
        <div className="space-y-6">
          {projects
            .filter((project) => !project.hidden)
            .map((project, i) => (
              <ScrollReveal key={project.id} variant={i % 2 === 0 ? "left" : "right"} delay={(i % 3) * 60}>
                <ProjectCard project={project} index={i} />
              </ScrollReveal>
            ))}
        </div>

        <SmallBuilds />
      </div>
    </section>
  );
}
