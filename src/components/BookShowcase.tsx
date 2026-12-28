"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";

export const UDL_URL = "https://udl.opu.dz/book-details/fztx57wjwu";

const bibliography = [
  { label: "Authors", value: "Mohamed Bennamane & Dr. Ahmed Zeglaoui" },
  { label: "Publisher", value: "Office des Publications Universitaires (OPU), Algeria" },
  { label: "Edition", value: "First edition · December 2026" },
  { label: "Language", value: "English" },
  { label: "Audience", value: "L1 · MI, ST & higher-school preparatory classes" },
];

const stats = [
  { value: 288, label: "pages" },
  { value: 95, label: "graded exercises" },
  { value: 4, label: "real exams, fully solved" },
  { value: 8, label: "custom vector figures" },
];

const outlets = ["OPU", "NHSAST", "El Khabar", "El Janoub El Kabir", "Echorouk Online"];

const contents = [
  { tag: "Ch. 1", title: "Taylor Expansions", pages: "11–36", ex: "19 ex." },
  { tag: "Ch. 2", title: "Integration (Riemann)", pages: "37–72", ex: "18 ex." },
  { tag: "Ch. 3", title: "Integral Calculation", pages: "73–96", ex: "17 ex." },
  { tag: "Ch. 4", title: "Differential Equations", pages: "97–118", ex: "15 ex." },
  { tag: "Ch. 5", title: "Functions of Several Variables", pages: "119–146", ex: "18 ex." },
  { tag: "App. A", title: "Improper Integrals", pages: "147–166", ex: "4 ex." },
  { tag: "App. B", title: "Functions Defined by an Integral", pages: "167–184", ex: "4 ex." },
  { tag: "App. C", title: "Examinations", pages: "185–192", ex: "4 papers" },
  { tag: "App. D", title: "Complete Step-by-Step Solutions", pages: "193–288", ex: "all solved" },
];

const press = [
  {
    outlet: "OPU · University Publications Office",
    date: "December 2026",
    kind: "Official release",
    text: "Published the book and announced it on its public channels with a link to the University Digital Library record, as part of its push for English-language academic publishing.",
  },
  {
    outlet: "NHSAST",
    date: "December 22, 2026",
    kind: "School announcement",
    text: "Celebrated the release by a mathematics professor and a student of the school as an example of collaboration between the university community and OPU.",
  },
  {
    outlet: "El Khabar · الخبر",
    date: "December 2026",
    kind: "National daily · print",
    ar: "في إطار سعيه لتعزيز النشر الأكاديمي باللغة الإنجليزية: إصداران جديدان لديوان المطبوعات الجامعية",
    text: "“Two new releases from OPU”, with the cover in print and comments from OPU Director General Zine El Abidine Boumlit.",
  },
  {
    outlet: "El Janoub El Kabir · الجنوب الكبير",
    date: "December 24, 2026 · Issue 1151, p. 6",
    kind: "Daily · dedicated feature",
    ar: "صدور كتاب جامعي جديد باللغة الإنجليزية في الرياضيات",
    text: "“A new university textbook in English in mathematics”, pictured next to the OPU plaque.",
  },
  {
    outlet: "Echorouk Online · الشروق",
    date: "December 2026",
    kind: "Online report",
    ar: "ديوان المطبوعات الجامعية يصدر 5 كتب علمية ويرقمن مؤلفا يعود إلى 1982",
    text: "Cited Analysis 2 from NHSAST Sidi Abdellah among OPU's English-language releases.",
  },
];

const wobbly = { borderRadius: "120px 15px 100px 12px / 12px 100px 12px 120px" };

/* ---------- Decorative SVGs ---------- */

/** Hand-drawn echo of the cover centerpiece: Riemann bars, f, tangent and T₂f at x₀. */
function TaylorSketch({ className = "" }: { className?: string }) {
  const bars: [number, number][] = [
    [56, 189.3], [78, 171.1], [100, 139.1], [122, 100.4], [144, 73.3], [166, 74.8],
    [188, 103.8], [210, 142.5], [232, 173.3], [254, 190.4],
  ];
  return (
    <svg viewBox="0 0 320 240" className={`taylor-sketch draw-on-reveal ${className}`} aria-hidden="true">
      <g className="taylor-bars">
        {bars.map(([x, y]) => (
          <rect key={x} x={x} y={y} width={22} height={200 - y} rx={1.5} />
        ))}
      </g>
      <path d="M22 200 C 110 199, 210 201, 304 199" className="taylor-axis" pathLength={100} />
      <path d="M296 194 L 305 199 L 296 205" className="taylor-axis" pathLength={100} />
      <path d="M40 222 C 41 150, 39 80, 40 18" className="taylor-axis" pathLength={100} />
      <path d="M35 27 L 40 17 L 45 27" className="taylor-axis" pathLength={100} />
      <path
        d="M30 198.9 L42 197.5 L54 194.7 L66 189.8 L78 181.9 L90 169.9 L102 153.7 L114 133.9 L126 112.5 L138 92.5 L150 77.4 L162 70.3 L174 72.7 L186 84.1 L198 102.1 L210 123.2 L222 144.2 L234 162.3 L246 176.4 L258 186.3 L270 192.6 L282 196.3 L300 198.9"
        className="taylor-curve"
        pathLength={100}
      />
      <path d="M95 154.2 L 190 17.6" className="taylor-tangent taylor-fade" />
      <path
        d="M94 196.7 L102 172.1 L110 150.1 L118 130.5 L126 113.4 L134 98.8 L142 86.7 L150 77.1 L158 69.9 L166 65.3 L174 63.1 L182 63.4 L190 66.1 L198 71.4 L206 79.1 L214 89.4 L222 102.1 L230 117.3"
        className="taylor-approx taylor-fade"
      />
      <path d="M140 89.5 L 140 200" className="taylor-guide taylor-fade" />
      <circle cx={140} cy={89.5} r={4.5} className="taylor-point" />
      <text x={134} y={216} className="taylor-label">x₀</text>
      <text x={232} y={112} className="taylor-label taylor-label-accent">T₂f(x; x₀)</text>
      <text x={48} y={30} className="taylor-label">y = f(x)</text>
    </svg>
  );
}

/** Rubber-stamp seal with a slightly rough ink edge. */
function PublishedStamp({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 120" className={`published-stamp ${className}`} role="img" aria-label="Published by OPU, December 2026">
      <defs>
        <filter id="stamp-rough" x="-10%" y="-10%" width="120%" height="120%">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="7" result="noise" />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="2.2" result="displaced" />
          <feColorMatrix
            in="noise"
            type="matrix"
            values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -1.1 1.45"
            result="speckle"
          />
          <feComposite in="displaced" in2="speckle" operator="in" />
        </filter>
        <path id="stamp-ring-text" d="M60 60 m-41 0 a41 41 0 1 1 82 0 a41 41 0 1 1 -82 0" />
      </defs>
      <g filter="url(#stamp-rough)" className="published-stamp-ink">
        <circle cx="60" cy="60" r="55" fill="none" strokeWidth="3.5" />
        <circle cx="60" cy="60" r="49" fill="none" strokeWidth="1.4" />
        <circle cx="60" cy="60" r="31" fill="none" strokeWidth="1.4" />
        <text fontSize="9" letterSpacing="1.5" className="published-stamp-text">
          <textPath href="#stamp-ring-text" startOffset="0">
            PUBLISHED · ANALYSIS II · DEC 2026 ·
          </textPath>
        </text>
        <text x="60" y="62" textAnchor="middle" fontSize="17" className="published-stamp-text">
          OPU
        </text>
        <text x="60" y="76" textAnchor="middle" fontSize="9.5" letterSpacing="1" className="published-stamp-text">
          2026
        </text>
      </g>
    </svg>
  );
}

function NewspaperIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 7 C 12 6.5, 20 7.4, 25 7 C 25.4 13, 24.7 20, 25 25 C 18 25.5, 11 24.6, 7 25 C 5.5 25, 4 24, 4 22 L 4 12 L 6 12" />
      <path d="M6 7 C 6.3 13, 5.8 19, 6 23 C 6 24.4, 5 25, 4.6 24.6" />
      <path d="M10 11.5 L 21 11.2" />
      <path d="M10 15.5 L 14.5 15.5 M 10 19 L 14.5 19.2" />
      <path d="M17 15 C 18.5 15.2, 20 14.8, 21 15 C 21.2 16.5, 20.8 18, 21 19.4 C 19.6 19.2, 18.2 19.6, 17 19.4 Z" />
    </svg>
  );
}

/* ---------- Count-up number (SSR shows final value) ---------- */

function CountUp({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node || !window.IntersectionObserver) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    let started = false;
    node.textContent = "0";

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting || started) return;
      started = true;
      observer.disconnect();
      const start = performance.now();
      const duration = 1100;
      const tick = (now: number) => {
        const t = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - t, 3);
        node.textContent = String(Math.round(value * eased));
        if (t < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    }, { threshold: 0.6 });

    observer.observe(node);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      node.textContent = String(value);
    };
  }, [value]);

  return <span ref={ref}>{value}</span>;
}

/* ---------- Public components ---------- */

/** Always-visible hero block of the Analysis II card. */
export function BookShowcase() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-[230px_minmax(0,1fr)] gap-10 md:gap-12 items-center mb-7 mt-2">
      {/* Book object */}
      <div className="relative mx-auto w-[190px] sm:w-[220px] pt-4 pb-6">
        <Link
          href={UDL_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="book-3d block relative z-10"
          aria-label="Open Analysis II on the OPU University Digital Library"
        >
          <span className="book-3d-inner block">
            <span className="book-3d-pages" aria-hidden="true" />
            <Image
              src="/images/analysis-ii-cover.webp"
              alt="Front cover of Analysis II: A Comprehensive Course in Real Analysis by Mohamed Bennamane and Ahmed Zeglaoui, published by OPU"
              width={900}
              height={1289}
              sizes="(max-width: 640px) 190px, 220px"
              className="book-3d-cover block w-full h-auto"
            />
            <span className="book-3d-spine" aria-hidden="true" />
            <span className="book-3d-sheen" aria-hidden="true" />
          </span>
        </Link>

        <div className="stamp-press absolute -right-8 sm:-right-11 bottom-16 z-20 w-[86px] sm:w-[100px] pointer-events-none">
          <PublishedStamp className="w-full h-auto" />
        </div>

        <p className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-max font-heading text-sm font-bold text-accent -rotate-2 select-none">
          tap the cover ↗
        </p>
      </div>

      {/* Facts */}
      <div className="min-w-0">
        <dl className="divide-y-2 divide-dashed divide-border/30 mb-6">
          {bibliography.map((row) => (
            <div key={row.label} className="grid grid-cols-[96px_minmax(0,1fr)] gap-3 py-1.5">
              <dt className="font-mono text-xs font-bold uppercase tracking-wider text-muted pt-1.5">{row.label}</dt>
              <dd className="font-body text-lg text-foreground leading-snug">{row.value}</dd>
            </div>
          ))}
        </dl>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
          {stats.map((s, i) => (
            <div
              key={s.label}
              className={`book-stat border-2 border-border bg-paper px-3 py-2.5 shadow-sketch-sm ${i % 2 ? "rotate-1" : "-rotate-1"}`}
              style={wobbly}
            >
              <div className="font-heading text-3xl font-bold text-secondary-accent leading-none tabular-nums">
                <CountUp value={s.value} />
              </div>
              <div className="font-body text-sm text-muted leading-tight mt-1">{s.label}</div>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-x-2 gap-y-2">
          <span className="inline-flex items-center gap-1.5 font-body text-base font-bold text-muted mr-1">
            <NewspaperIcon className="w-5 h-5" />
            Featured by
          </span>
          {outlets.map((o) => (
            <span
              key={o}
              className="sketch-badge px-2.5 py-0.5 border-2 border-border/80 bg-post-it text-[#2d2d2d] dark:text-foreground font-body text-sm font-bold"
              style={wobbly}
            >
              {o}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

/** Extra sections shown inside the expanded case notes. */
export function BookNotes() {
  return (
    <>
      <div>
        <h4 className="font-heading text-lg text-accent font-bold mb-3">Inside the Book</h4>
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_250px] gap-6 items-start">
        <ol className="book-toc border-2 border-border/70 bg-paper-bright px-4 sm:px-5 py-3 shadow-sketch-sm" style={{ borderRadius: "14px 6px 16px 5px / 6px 16px 5px 14px" }}>
          {contents.map((c) => (
            <li key={c.tag} className="flex items-baseline gap-2 py-1 font-body text-lg text-foreground">
              <span className="font-mono text-xs font-bold text-secondary-accent w-12 shrink-0">{c.tag}</span>
              <span className="shrink min-w-0">{c.title}</span>
              <span className="book-toc-leader flex-1" aria-hidden="true" />
              <span className="font-mono text-xs text-muted shrink-0 whitespace-nowrap">
                pp. {c.pages} · {c.ex}
              </span>
            </li>
          ))}
        </ol>
        <figure className="mx-auto w-full max-w-[300px] lg:pt-2">
          <TaylorSketch className="w-full h-auto" />
          <figcaption className="font-body text-base text-muted leading-snug text-center -rotate-1 mt-1">
            The cover figure, sketched: Riemann sums under <em>f</em> and the Taylor polynomial{" "}
            <span className="text-accent font-bold">T₂f(x; x₀)</span>.
          </figcaption>
        </figure>
        </div>
      </div>

      <div>
        <h4 className="font-heading text-lg text-accent font-bold mb-3">In the Press</h4>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {press.map((p, i) => (
            <article
              key={p.outlet}
              className={`press-clipping relative border-2 border-border bg-paper-bright p-4 shadow-sketch-sm ${
                i % 2 ? "rotate-[0.6deg]" : "-rotate-[0.6deg]"
              } ${i === press.length - 1 && press.length % 2 ? "sm:col-span-2" : ""}`}
            >
              <header className="mb-2 pb-2 border-b-2 border-double border-border/50">
                <h5 className="font-heading text-base font-bold text-foreground leading-tight">{p.outlet}</h5>
                <p className="font-mono text-[11px] text-muted uppercase tracking-wide mt-0.5">
                  {p.kind} <span aria-hidden="true">·</span> {p.date}
                </p>
              </header>
              {p.ar && (
                <p lang="ar" dir="rtl" className="ar-headline text-base font-bold text-foreground leading-relaxed mb-1.5">
                  «{p.ar}»
                </p>
              )}
              <p className="font-body text-lg text-muted leading-snug">{p.text}</p>
            </article>
          ))}
        </div>
      </div>
    </>
  );
}
