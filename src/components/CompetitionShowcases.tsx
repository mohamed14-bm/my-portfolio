"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { Award, Bot, ChevronLeft, ChevronRight, CircuitBoard, Grid2x2, Maximize2, X } from "lucide-react";
import { Callout, NoteHeading, StatGrid, panel, wobbly } from "@/components/ShowcaseKit";

/* =========================================================
   AST Festival 2026: 6 Verified Certificates & Lightbox
   ========================================================= */

export interface AstCertificate {
  slug: string;
  title: string;
  image: string;
  category: string;
}

export const AST_CERTIFICATES: AstCertificate[] = [
  {
    slug: "all-terrain",
    title: "All-Terrain",
    category: "Off-road obstacle & incline rover",
    image: "/images/certificates/ast-cert-all-terrain.webp",
  },
  {
    slug: "autonomous-sumo",
    title: "Autonomous Sumo",
    category: "Autonomous dohyo ring combat",
    image: "/images/certificates/ast-cert-autonomous-sumo.webp",
  },
  {
    slug: "innovation",
    title: "Innovation",
    category: "Applied autonomous systems track",
    image: "/images/certificates/ast-cert-innovation.webp",
  },
  {
    slug: "line-follower",
    title: "Line Follower",
    category: "High-speed PID track racer",
    image: "/images/certificates/ast-cert-line-follower.webp",
  },
  {
    slug: "maze-solver",
    title: "Maze Solver",
    category: "Autonomous corridor navigation",
    image: "/images/certificates/ast-cert-maze-solver.webp",
  },
  {
    slug: "rocket-league",
    title: "Rocket League",
    category: "Agile arena striker robotics",
    image: "/images/certificates/ast-cert-rocket-league.webp",
  },
];

function CertificatesModal({
  open,
  selected,
  onSelect,
  onClose,
}: {
  open: boolean;
  selected: number | null;
  onSelect: (index: number | null) => void;
  onClose: () => void;
}) {
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    const prevFocus = document.activeElement as HTMLElement | null;
    document.body.style.overflow = "hidden";
    closeBtnRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (selected !== null) onSelect(null);
        else onClose();
      } else if (selected !== null && e.key === "ArrowRight") {
        onSelect((selected + 1) % AST_CERTIFICATES.length);
      } else if (selected !== null && e.key === "ArrowLeft") {
        onSelect((selected - 1 + AST_CERTIFICATES.length) % AST_CERTIFICATES.length);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
      prevFocus?.focus();
    };
  }, [open, selected, onSelect, onClose]);

  if (!open || typeof document === "undefined") return null;

  const active = selected !== null ? AST_CERTIFICATES[selected] : null;

  return createPortal(
    <div
      className="fixed inset-0 z-[80] flex items-center justify-center p-3 sm:p-6 bg-black/70 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label="AST Festival 2026 Participation Certificates"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className="relative w-full max-w-5xl max-h-[90vh] flex flex-col border-2 border-border bg-paper text-foreground shadow-sketch-lg overflow-hidden"
        style={{ borderRadius: "18px 8px 20px 8px / 8px 20px 8px 18px" }}
      >
        {/* Header */}
        <div className="flex items-start sm:items-center justify-between gap-3 px-4 sm:px-6 py-3.5 border-b-2 border-dashed border-border/60 bg-paper-bright shrink-0">
          <div className="flex items-center gap-2.5 flex-1 min-w-0">
            <span
              className="inline-flex items-center justify-center w-9 h-9 border-2 border-border bg-accent text-white shadow-sketch-sm -rotate-2 shrink-0"
              style={wobbly}
            >
              <Award size={18} className="stroke-[2.5]" />
            </span>
            <div className="min-w-0">
              <h3 className="font-heading text-xl sm:text-2xl font-bold leading-tight truncate">
                {active ? `AST Festival · ${active.title}` : "AST Festival 2026 · All 6 Certificates"}
              </h3>
              <p className="font-mono text-[11px] text-muted">
                {active
                  ? `${selected! + 1} of ${AST_CERTIFICATES.length} · ${active.category}`
                  : "Mohamed Bennamane · 6 verified senior competitions · click any certificate to enlarge"}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {active && (
              <button
                type="button"
                onClick={() => onSelect(null)}
                className="inline-flex items-center gap-1.5 min-h-10 px-3 py-1 border-2 border-border bg-paper text-foreground hover:bg-secondary-accent hover:text-white font-body text-base font-bold shadow-sketch-sm cursor-pointer transition-colors"
                style={wobbly}
              >
                <Grid2x2 size={15} className="stroke-[2.5]" />
                <span>All 6</span>
              </button>
            )}
            <button
              ref={closeBtnRef}
              type="button"
              onClick={onClose}
              aria-label="Close certificates viewer"
              className="inline-flex items-center justify-center w-10 h-10 border-2 border-border bg-paper text-foreground hover:bg-accent hover:text-white shadow-sketch-sm cursor-pointer transition-colors"
              style={wobbly}
            >
              <X size={18} className="stroke-[2.5]" />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="overflow-y-auto p-4 sm:p-6">
          {!active ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
              {AST_CERTIFICATES.map((cert, i) => (
                <button
                  key={cert.slug}
                  type="button"
                  onClick={() => onSelect(i)}
                  className={`group text-left border-2 border-border bg-paper-bright p-2.5 shadow-sketch-sm hover:shadow-sketch transition-all cursor-pointer ${
                    i % 2 ? "rotate-[0.4deg] hover:rotate-0" : "-rotate-[0.4deg] hover:rotate-0"
                  }`}
                  style={panel}
                >
                  <div className="relative aspect-[1400/990] w-full overflow-hidden border border-border/60 bg-[#2d1016]">
                    <Image
                      src={cert.image}
                      alt={`AST Festival Certificate of Participation: ${cert.title}`}
                      fill
                      sizes="(max-width: 640px) 92vw, (max-width: 1024px) 44vw, 300px"
                      className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                    <span
                      className="absolute bottom-2 right-2 inline-flex items-center gap-1 px-2 py-0.5 border border-border bg-paper/95 text-foreground font-mono text-[10px] font-bold shadow-sketch-sm"
                      style={wobbly}
                    >
                      <Maximize2 size={11} />
                      Zoom
                    </span>
                  </div>
                  <div className="pt-2.5 px-1 flex items-baseline justify-between gap-2">
                    <span className="font-heading text-lg font-bold text-foreground leading-tight">{cert.title}</span>
                    <span className="font-mono text-[11px] text-muted shrink-0">0{i + 1} / 06</span>
                  </div>
                  <p className="font-body text-sm text-muted px-1 leading-snug">{cert.category}</p>
                </button>
              ))}
            </div>
          ) : (
            <div className="space-y-4">
              <div className="relative mx-auto max-w-3xl border-2 border-border bg-[#2d1016] shadow-sketch overflow-hidden" style={panel}>
                <Image
                  src={active.image}
                  alt={`AST Festival Certificate of Participation: ${active.title}`}
                  width={1400}
                  height={990}
                  sizes="(max-width: 768px) 94vw, 768px"
                  className="block w-full h-auto"
                  priority
                />
              </div>

              {/* Navigation row */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => onSelect((selected! - 1 + AST_CERTIFICATES.length) % AST_CERTIFICATES.length)}
                  className="inline-flex items-center gap-1.5 min-h-10 px-3.5 py-1 border-2 border-border bg-paper-bright text-foreground hover:bg-accent hover:text-white font-body text-base font-bold shadow-sketch-sm cursor-pointer transition-colors"
                  style={wobbly}
                >
                  <ChevronLeft size={16} className="stroke-[2.5]" />
                  <span>Previous</span>
                </button>

                <div className="flex flex-wrap justify-center gap-1.5">
                  {AST_CERTIFICATES.map((cert, i) => (
                    <button
                      key={cert.slug}
                      type="button"
                      onClick={() => onSelect(i)}
                      className={`min-h-9 px-2.5 py-0.5 border-2 border-border font-body text-sm font-bold cursor-pointer transition-colors ${
                        i === selected
                          ? "bg-accent text-white shadow-sketch-sm"
                          : "bg-paper-bright text-foreground hover:bg-paper-wash"
                      }`}
                      style={wobbly}
                    >
                      {cert.title}
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => onSelect((selected! + 1) % AST_CERTIFICATES.length)}
                  className="inline-flex items-center gap-1.5 min-h-10 px-3.5 py-1 border-2 border-border bg-paper-bright text-foreground hover:bg-accent hover:text-white font-body text-base font-bold shadow-sketch-sm cursor-pointer transition-colors"
                  style={wobbly}
                >
                  <span>Next</span>
                  <ChevronRight size={16} className="stroke-[2.5]" />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>,
    document.body
  );
}

const astStats = [
  { value: 6, label: "senior competitions (mine)" },
  { value: 414, label: "PDF certificates generated" },
  { value: 220, label: "unique participants" },
  { value: 13, label: "competitions in opening slides" },
];

export function AstFestivalShowcase() {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState<number | null>(null);

  function openGallery(index: number | null) {
    setSelected(index);
    setOpen(true);
  }

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-[270px_minmax(0,1fr)] gap-8 md:gap-10 items-center mb-7 mt-2">
        {/* Clickable Fanned Certificate Stack */}
        <div className="mx-auto w-full max-w-[265px] pt-2 pb-4">
          <button
            type="button"
            onClick={() => openGallery(null)}
            className="cert-stack group relative block w-full text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-dashed focus-visible:outline-accent focus-visible:outline-offset-6"
            aria-label="Open all 6 AST Festival participation certificates"
          >
            {/* Back fanned sheets suggesting a 6-certificate pack */}
            <span className="cert-stack-sheet cert-stack-sheet-2" aria-hidden="true" />
            <span className="cert-stack-sheet cert-stack-sheet-1" aria-hidden="true" />

            {/* Top real certificate preview */}
            <span className="cert-stack-front relative block border-2 border-border bg-[#2d1016] p-1.5 shadow-sketch">
              <Image
                src={AST_CERTIFICATES[1].image}
                alt="Preview of Mohamed Bennamane's AST Festival Certificates of Participation"
                width={1400}
                height={990}
                sizes="(max-width: 768px) 265px, 270px"
                className="block w-full h-auto border border-[#d6a95e]/60"
              />
              {/* Ribbon count badge */}
              <span
                className="absolute -top-3.5 -right-3 inline-flex items-center gap-1 px-2.5 py-1 border-2 border-border bg-accent text-white font-mono text-xs font-bold shadow-sketch-sm rotate-3"
                style={wobbly}
              >
                <Award size={13} className="stroke-[2.5]" />
                6 Certificates
              </span>
            </span>

            <span className="mt-3 block text-center font-heading text-base font-bold text-accent -rotate-1 group-hover:underline decoration-wavy underline-offset-4">
              click to view all 6 certificates ↗
            </span>
          </button>
        </div>

        {/* Competition chips + stats */}
        <div className="min-w-0 space-y-5">
          <div>
            <p className="font-mono text-xs uppercase tracking-wider text-muted mb-2">
              My 6 verified competitions · click any to open its certificate
            </p>
            <div className="flex flex-wrap gap-2">
              {AST_CERTIFICATES.map((cert, i) => (
                <button
                  key={cert.slug}
                  type="button"
                  onClick={() => openGallery(i)}
                  className={`sketch-badge inline-flex items-center gap-1.5 min-h-9 px-3 py-1 border-2 border-border/90 bg-post-it text-[#2d2d2d] dark:text-foreground hover:bg-accent hover:text-white font-body text-[0.95rem] font-bold shadow-sketch-sm cursor-pointer transition-colors ${
                    i % 3 === 1 ? "rotate-1" : i % 3 === 2 ? "-rotate-1" : ""
                  }`}
                  style={wobbly}
                >
                  <Award size={13} className="stroke-[2.5] shrink-0" />
                  <span>{cert.title}</span>
                </button>
              ))}
            </div>
          </div>

          <StatGrid stats={astStats} />
        </div>
      </div>

      <CertificatesModal
        open={open}
        selected={selected}
        onSelect={setSelected}
        onClose={() => setOpen(false)}
      />
    </>
  );
}

export function AstFestivalNotes() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
      <div>
        <NoteHeading>On the Arena Floor (Team Delta)</NoteHeading>
        <p className="font-body text-lg text-foreground leading-snug">
          Competed across <span className="font-bold">6 senior categories</span>: All-Terrain, Autonomous Sumo,
          Innovation, Line Follower, Maze Solver, and Rocket League. Contributed to CAD, fabrication, embedded control,
          and built the team&apos;s public showcase site.
        </p>
      </div>
      <div>
        <NoteHeading>Behind the Scenes (ASTCS)</NoteHeading>
        <p className="font-body text-lg text-foreground leading-snug">
          Designed the interactive HTML/CSS/JS opening-ceremony slides covering{" "}
          <span className="font-bold">9 senior and 4 junior competitions</span>, and built the Python + PyMuPDF + Google
          Sheets pipeline that generated <span className="font-bold">414 individual certificates</span> for 220
          participants.
        </p>
      </div>
    </div>
  );
}

/* =========================================================
   RoboKO 2026: IEEE ENP Autonomous Sumo Robot
   ========================================================= */

const robokoViews = [
  {
    id: "robot" as const,
    label: "Built Robot",
    icon: Bot,
    image: "/images/roboko-robot.webp",
    alt: "Physical RoboKO 2026 autonomous sumo robot with forest-green 3D-printed 23-degree wedge, three front VL53L1X ToF sensors, wide white silicone slick wheels, and custom blue ESP32-S3 PCB",
    caption: "Physical RoboKO 2026 build · 23° 3D-printed wedge, 3× VL53L1X ToFs, wide Shore 20A wheels & custom ESP32-S3 PCB",
  },
  {
    id: "pcb" as const,
    label: "4-Layer KiCad PCB",
    icon: CircuitBoard,
    image: "/images/roboko-pcb.webp",
    alt: "KiCad 9.0 3D render of the ROBOKO 2026 V1.0 4-layer EMI-hardened ESP32-S3 controller PCB",
    caption: "KiCad 9.0 · ROBOKO 2026 V1.0 · 4-layer EMI-hardened ESP32-S3 board · Gerbers/BOM/CPL ready",
  },
];

const robokoStats = [
  { value: 890, suffix: " mm", label: "perimeter (≤ 900 mm limit)" },
  { value: 1454, suffix: " g", label: "fight mass (≤ 1,500 g)" },
  { value: 23, suffix: "°", label: "bi-slope entry wedge" },
  { value: 4, label: "PCB layers (EMI-hardened)" },
];

function RobokoZoomModal({
  view,
  onSwitch,
  onClose,
}: {
  view: (typeof robokoViews)[number] | null;
  onSwitch: (id: "robot" | "pcb") => void;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!view) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [view, onClose]);

  if (!view || typeof document === "undefined") return null;

  return createPortal(
    <div
      className="fixed inset-0 z-[80] flex items-center justify-center p-3 sm:p-6 bg-black/70 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label={`RoboKO 2026 ${view.label}`}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className="relative w-full max-w-4xl border-2 border-border bg-paper text-foreground shadow-sketch-lg overflow-hidden"
        style={{ borderRadius: "18px 8px 20px 8px / 8px 20px 8px 18px" }}
      >
        <div className="flex flex-wrap items-center justify-between gap-2 px-4 sm:px-5 py-3 border-b-2 border-dashed border-border/60 bg-paper-bright">
          <div className="flex items-center gap-2">
            {robokoViews.map((v) => {
              const Icon = v.icon;
              return (
                <button
                  key={v.id}
                  type="button"
                  onClick={() => onSwitch(v.id)}
                  className={`inline-flex items-center gap-1.5 min-h-9 px-3 py-1 border-2 border-border font-body text-sm font-bold cursor-pointer transition-colors ${
                    v.id === view.id ? "bg-accent text-white shadow-sketch-sm" : "bg-paper text-foreground"
                  }`}
                  style={wobbly}
                >
                  <Icon size={14} className="stroke-[2.5]" />
                  <span>{v.label}</span>
                </button>
              );
            })}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close render preview"
            className="inline-flex items-center justify-center w-10 h-10 border-2 border-border bg-paper text-foreground hover:bg-accent hover:text-white shadow-sketch-sm cursor-pointer"
            style={wobbly}
          >
            <X size={18} className="stroke-[2.5]" />
          </button>
        </div>
        <div className="p-4 sm:p-5">
          <div className="border-2 border-border bg-white overflow-hidden" style={panel}>
            <Image src={view.image} alt={view.alt} width={1200} height={800} className="block w-full h-auto" />
          </div>
          <p className="font-mono text-xs text-muted text-center mt-3">{view.caption}</p>
        </div>
      </div>
    </div>,
    document.body
  );
}

export function RobokoShowcase() {
  const [activeId, setActiveId] = useState<"robot" | "pcb">("robot");
  const [zoomOpen, setZoomOpen] = useState(false);
  const current = robokoViews.find((v) => v.id === activeId) ?? robokoViews[0];

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] gap-6 md:gap-8 items-center mb-7 mt-2">
        {/* CAD / PCB interactive frame */}
        <div className="space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="inline-flex gap-2" role="tablist" aria-label="RoboKO 2026 engineering views">
              {robokoViews.map((v) => {
                const Icon = v.icon;
                const active = v.id === activeId;
                return (
                  <button
                    key={v.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveId(v.id)}
                    className={`inline-flex items-center gap-1.5 min-h-9 px-3 py-1 border-2 border-border font-body text-sm sm:text-base font-bold cursor-pointer transition-colors ${
                      active
                        ? "bg-secondary-accent text-white shadow-sketch-sm"
                        : "bg-paper text-foreground hover:bg-paper-wash"
                    }`}
                    style={wobbly}
                  >
                    <Icon size={14} className="stroke-[2.5]" />
                    <span>{v.label}</span>
                  </button>
                );
              })}
            </div>
            <button
              type="button"
              onClick={() => setZoomOpen(true)}
              className="inline-flex items-center gap-1 min-h-9 px-2.5 py-0.5 border-2 border-border/80 bg-paper text-foreground hover:bg-accent hover:text-white font-mono text-xs font-bold shadow-sketch-sm cursor-pointer transition-colors"
              style={wobbly}
              aria-label={`Enlarge ${current.label}`}
            >
              <Maximize2 size={12} />
              <span>Inspect</span>
            </button>
          </div>

          <button
            type="button"
            onClick={() => setZoomOpen(true)}
            className="group relative block w-full border-2 border-border bg-white shadow-sketch overflow-hidden cursor-pointer -rotate-[0.4deg] hover:rotate-0 transition-transform"
            style={panel}
            aria-label={`Inspect ${current.label}`}
          >
            <Image
              src={current.image}
              alt={current.alt}
              width={1200}
              height={800}
              sizes="(max-width: 768px) 92vw, 480px"
              className="block w-full h-auto transition-transform duration-300 group-hover:scale-[1.02]"
            />
          </button>
          <p className="font-mono text-[11px] text-muted leading-snug">{current.caption}</p>
        </div>

        {/* Stats + engineering hook */}
        <div className="min-w-0 space-y-5">
          <StatGrid stats={robokoStats} />
          <Callout>
            <span className="font-bold">Hollow-cup drive:</span> Ø70 × 45 mm wheels slide 30 mm over harvested 12V
            drill collars, saving 62 mm of width without belts so a flat 23° scoop fits inside the 900 mm perimeter cap.
          </Callout>
        </div>
      </div>

      <RobokoZoomModal
        view={zoomOpen ? current : null}
        onSwitch={setActiveId}
        onClose={() => setZoomOpen(false)}
      />
    </>
  );
}

/** Hand-drawn top-down blueprint of the RoboKO sensor cones and coaxial hollow-cup layout. */
function RobokoSensorDiagram() {
  return (
    <svg
      viewBox="0 0 340 240"
      className="roboko-diagram draw-on-reveal w-full h-auto"
      role="img"
      aria-label="Top-down schematic of RoboKO 2026 showing 3 forward VL53L1X cones at minus 18, 0, and plus 18 degrees, rear VL53L0X, 4 corner TCRT5000 edge sensors, and coaxial hollow-cup wheels"
    >
      {/* Forward 56-degree ToF cones */}
      <path d="M170 98 L 136 16 L 204 16 Z" className="robo-cone-center" />
      <path d="M138 98 L 62 28 L 132 14 Z" className="robo-cone-side" />
      <path d="M202 98 L 278 28 L 208 14 Z" className="robo-cone-side" />
      {/* Rear ToF cone */}
      <path d="M170 202 L 148 232 L 192 232 Z" className="robo-cone-side" />

      {/* Front scoop & chassis outline (248 x 197 scaled) */}
      <path d="M84 96 C 140 94, 200 95, 256 96 L 256 126 L 84 126 Z" className="robo-scoop" pathLength={100} />
      <path d="M112 126 L 228 126 L 228 202 L 112 202 Z" className="robo-body" pathLength={100} />

      {/* Coaxial hollow-cup wheels + drill motors */}
      <rect x="82" y="138" width="28" height="54" rx="4" className="robo-wheel" />
      <rect x="230" y="138" width="28" height="54" rx="4" className="robo-wheel" />
      <line x1="96" y1="165" x2="244" y2="165" className="robo-axle" />

      {/* 3x VL53L1X + 1x VL53L0X */}
      <circle cx="170" cy="98" r="4" className="robo-tof" />
      <circle cx="138" cy="98" r="4" className="robo-tof" />
      <circle cx="202" cy="98" r="4" className="robo-tof" />
      <circle cx="170" cy="202" r="3.5" className="robo-tof" />

      {/* 4x TCRT5000 floor edge sensors */}
      <circle cx="92" cy="102" r="3" className="robo-ir" />
      <circle cx="248" cy="102" r="3" className="robo-ir" />
      <circle cx="122" cy="196" r="3" className="robo-ir" />
      <circle cx="218" cy="196" r="3" className="robo-ir" />

      {/* Labels */}
      <text x="170" y="12" textAnchor="middle" className="robo-label-accent">3× VL53L1X · 56° seamless cone (±18°)</text>
      <text x="170" y="115" textAnchor="middle" className="robo-label">23° scoop + 90° visor</text>
      <text x="170" y="159" textAnchor="middle" className="robo-label">coaxial 12V drills</text>
      <text x="64" y="168" textAnchor="end" className="robo-label">Ø70×45</text>
      <text x="276" y="168" textAnchor="start" className="robo-label">Shore 20A</text>
      <text x="262" y="105" textAnchor="start" className="robo-label">TCRT5000</text>
      <text x="200" y="226" textAnchor="start" className="robo-label">rear VL53L0X</text>
    </svg>
  );
}

const robokoSpecs = [
  {
    title: "Mechanical & Tires",
    text: "7-part SolidWorks assembly (0 interferences): PETG chassis tub, white/yellow PLA+ 23° scoop + 90° mini-game block catcher, 2-part silicone mold pouring Shore 20A slicks locked by 12 T-slots and captive 3/8\"-24 nuts.",
  },
  {
    title: "Drive & Traction",
    text: "2× harvested INGCO 12V 2-speed drill gearmotors (~4.4 N·m combined continuous torque), dual bare BTS7960 43A H-bridges, 3S 2200mAh 35C LiPo mounted low ahead of the axle (~25 N solo push, up to ~40 N loaded).",
  },
  {
    title: "4-Layer EMI-Hardened PCB",
    text: "KiCad 9.0 board (ROBOKO 2026 V1.0) with solid GND & split power planes, ESP32-S3, hardware 5 s start & Sumo/Mini-Game switch, 400 kHz XSHUT I²C ToF bus, and JLCPCB production Gerbers/BOM/CPL.",
  },
  {
    title: "Firmware & 10 kHz Sim",
    text: "C++17 1 kHz PlatformIO firmware with non-blocking ToF polling (≤ 1 ms edge response), 0.15 s anti-wheelie slew ramp, and a 10 kHz 2D Dohyo physics simulator covering both Sumo and the 30 s block-clearing mini-game.",
  },
];

export function RobokoNotes() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_310px] gap-6 items-center">
      <div>
        <NoteHeading>Engineering Breakdown</NoteHeading>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          {robokoSpecs.map((s, i) => (
            <div
              key={s.title}
              className={`border-2 border-border/80 bg-paper-bright p-3.5 shadow-sketch-sm ${
                i % 2 ? "rotate-[0.4deg]" : "-rotate-[0.4deg]"
              }`}
              style={panel}
            >
              <h5 className="font-heading text-base font-bold text-foreground mb-1">{s.title}</h5>
              <p className="font-body text-[0.98rem] text-muted leading-snug">{s.text}</p>
            </div>
          ))}
        </div>
      </div>

      <figure className="mx-auto w-full max-w-[330px] border-2 border-border/80 bg-paper-bright p-3 shadow-sketch-sm rotate-[0.5deg]" style={panel}>
        <RobokoSensorDiagram />
        <figcaption className="font-body text-sm text-muted text-center mt-1 leading-snug">
          248 × 197 mm footprint: zero blind spots for 50 mm mini-game blocks and ≤ 1 ms edge braking.
        </figcaption>
      </figure>
    </div>
  );
}
