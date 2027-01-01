import ScrollReveal from "@/components/ScrollReveal";

interface Role {
  org: string;
  title: string;
  dates: string;
  active: boolean;
  text: string;
  href?: string;
}

const roles: Role[] = [
  {
    org: "DELTA UAV (Team Delta)",
    title: "Flight Department Manager",
    dates: "Nov 2026 – Present",
    active: true,
    text: "One of the five founding department managers, preparing for the IMechE UAS Challenge 2028. I own flight control, stabilisation and telemetry software, and I'm the V0 test pilot.",
    // href: "#delta-uav", // Hidden for now with the DELTA UAV project box
  },
  {
    org: "Epsilite",
    title: "Manager · Peer-Instructor (Analysis 2)",
    dates: "2025 – Present",
    active: true,
    text: "Joined when it was three students meeting once a month. Built the platform, the volunteer team and the AI pipeline, and became manager in November 2026.",
    href: "#epsilite",
  },
  {
    org: "Synexia.Dz",
    title: "Co-Founder & Head of Marketing Department",
    dates: "Nov 2026 – Present",
    active: true,
    text: "Industry 4.0 startup digitising invoices with on-premise AI. I lead marketing and built the trilingual showcase site.",
    href: "#synexia",
  },
  {
    org: "UNAFALLABLES",
    title: "Founder & Organizer",
    dates: "2025 – Present",
    active: true,
    text: "A philosophical and engineering debate competition. I wrote the rules, the timed multi-round format, the topics, and the Arabic judging rubric (3 judges, 20 points, a 10-item fallacy checklist).",
  },
  {
    org: "ASTCS",
    title: "Slides & Certificate Design",
    dates: "Sep 2025 – 2026",
    active: false,
    text: "Designed the slides for AST Birthday, FAST and AST Festival, and built the generator behind the festival's 414 certificates.",
    href: "#ast-festival",
  },
];

export default function RolesTimeline() {
  return (
    <div id="roles" className="mb-12 sm:mb-16 scroll-mt-24">
      <ScrollReveal>
        <h3 className="font-heading text-3xl font-bold text-foreground mb-8">Roles &amp; Leadership</h3>
      </ScrollReveal>

      <ol className="roles-rail relative ml-3 sm:ml-4 space-y-5 sm:space-y-6">
        {roles.map((r, i) => (
          <li key={r.org} className="relative pl-7 sm:pl-9">
            <span
              className={`absolute left-0 top-5 -translate-x-1/2 w-4 h-4 rounded-full border-2 border-border ${
                r.active ? "bg-accent" : "bg-paper-bright"
              } shadow-sketch-sm`}
              aria-hidden="true"
            />
            <ScrollReveal variant={i % 2 ? "right" : "left"} delay={(i % 3) * 60}>
              <div
                className={`wobbly-card bg-paper-bright text-foreground border-2 border-border px-5 py-4 shadow-sketch ${
                  i % 2 ? "rotate-[0.4deg]" : "-rotate-[0.4deg]"
                }`}
                style={{ borderRadius: "20px 255px 20px 255px / 255px 20px 255px 20px" }}
              >
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 mb-1">
                  <h4 className="font-heading text-xl font-bold leading-tight">
                    {r.href ? (
                      <a href={r.href} className="wavy-hover">
                        {r.org}
                      </a>
                    ) : (
                      r.org
                    )}
                  </h4>
                  <span className="inline-flex items-center gap-2 font-mono text-xs text-muted">
                    {r.dates}
                    <span
                      className={`px-1.5 py-px border font-bold ${
                        r.active ? "border-accent text-accent" : "border-border/50 text-muted"
                      }`}
                      style={{ borderRadius: "6px 3px 7px 3px" }}
                    >
                      {r.active ? "Active" : "Past"}
                    </span>
                  </span>
                </div>
                <p className="font-body text-lg font-bold text-secondary-accent leading-snug mb-1">{r.title}</p>
                <p className="font-body text-lg text-muted leading-snug">{r.text}</p>
              </div>
            </ScrollReveal>
          </li>
        ))}
      </ol>
    </div>
  );
}
