import ScrollReveal from "@/components/ScrollReveal";
import WavyDivider from "@/components/WavyDivider";
import { RoboticsMotif } from "@/components/RoboticsMotifs";
import { SketchCard, SketchBadge } from "@/components/HandDrawnUI";
import RolesTimeline from "@/components/RolesTimeline";

const skillGroups = [
  {
    label: "Robotics & Embedded",
    skills: ["Autonomous Systems", "Flight Control (PX4 · ArduPilot)", "ROS 2 · Gazebo", "STM32 · ESP32 · Arduino", "Sensor Integration", "PID Control", "Motor Control"],
  },
  {
    label: "AI & Automation",
    skills: ["Agents Fine-Tuning", "Multi-Agent Context Engineering", "Automated QA Verifiers", "LLM APIs & MCP", "AI-Assisted Development", "n8n · Telegram Webhooks"],
  },
  {
    label: "Programming",
    skills: ["C", "C++", "Embedded C (Arduino)"],
  },
  {
    label: "Web & Cloud",
    skills: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Supabase", "Redis · Edge Caching", "Arabic RTL i18n"],
  },
  {
    label: "CAD & Fabrication",
    skills: ["SolidWorks", "KiCad", "EasyEDA", "3D Printing", "Chassis Design"],
  },
  {
    label: "Technical Writing",
    skills: ["LaTeX", "TikZ", "SymPy Verification", "Markdown", "Pedagogical Templates", "Textbook Authoring"],
  },
  {
    label: "Leadership & Social Skills",
    skills: [
      "Technical Leadership",
      "Department & Project Management",
      "Event Organization",
      "Public Speaking",
      "Team Coordination",
      "Debate & Structured Argumentation",
      "Peer Instruction & Mentoring",
    ],
  },
];

const languages = ["Arabic", "English", "French"];

export default function About() {
  return (
    <section id="about" className="relative py-16 sm:py-24 robotics-surface border-t-2 border-dashed border-border/70">
      <WavyDivider />
      {/* Background Technical Blueprint Motifs */}
      <RoboticsMotif kind="rover" className="section-network-motif" />
      <RoboticsMotif kind="robot-arm" className="section-connector-motif" />

      <div className="max-w-5xl mx-auto px-5 sm:px-6 relative z-10">
        {/* Section Header */}
        <ScrollReveal variant="header">
          <div className="mb-12">
            <div className="orange-bar" />
            <h2 className="font-heading text-4xl sm:text-5xl font-bold tracking-tight text-foreground">
              About Me
            </h2>
          </div>
        </ScrollReveal>

        {/* Narrative Notebook Sheet with Tape */}
        <ScrollReveal delay={80}>
          <SketchCard decoration="tape" rotation="slight-left" className="p-5 sm:p-10 mb-12 sm:mb-16 shadow-sketch-lg">
            <div className="space-y-5 font-body text-lg sm:text-2xl leading-relaxed text-muted">
              <p>
                I&apos;m a second year preparatory engineering student at{" "}
                <span className="text-foreground font-bold underline decoration-wavy decoration-accent underline-offset-4">
                  NHSAST
                </span>{" "}
                (National Higher School of Autonomous Systems Technology) in Sidi Abdellah, Algiers.
              </p>
              <p>
                I{" "}
                <span className="marker-highlight text-foreground font-bold">
                  co-authored <em>Analysis II: A Comprehensive Course in Real Analysis</em> with Dr. Ahmed Zeglaoui
                </span>
                , a 288 page textbook published by Algeria&apos;s University Publications Office (OPU) in December 2026.
                My solo 219 page Analysis I Companion Book is now in review ahead of a planned OPU publication.
              </p>
              <p>
                I manage{" "}
                <span className="text-accent font-bold">Epsilite</span>, where I&apos;m also a peer-instructor for
                Analysis 2. When I joined in 2025 it was three students meeting once a month. I built the{" "}
                <span className="text-foreground font-bold">platform</span> (18,000+ document views since July 2026) and
                the <span className="text-secondary-accent font-bold">Epsilite Agent</span>, the AI pipeline behind two
                thirds of its library.
              </p>
              <p>
                In robotics, I&apos;m the{" "}
                <span className="text-secondary-accent font-bold">Flight Department Manager of DELTA UAV</span> (Team
                Delta), preparing for the IMechE UAS Challenge 2028, and the test pilot of our first quadcopter. I
                competed in 6 categories at{" "}
                <a href="#ast-festival" className="text-foreground font-bold wavy-hover">AST Festival</a>, designed an
                autonomous sumo robot with a custom 4-layer PCB for{" "}
                <a href="#roboko-2026" className="text-foreground font-bold wavy-hover">RoboKO 2026</a>, and qualified
                for Phase 2 at POLYMAZE.
              </p>
              <p>
                I&apos;m also co-founder and Head of Marketing at{" "}
                <span className="text-foreground font-bold">Synexia.Dz</span>, an Industry 4.0 startup, and I created{" "}
                <span className="text-secondary-accent font-bold">UNAFALLABLES</span>, a philosophical debate
                competition where teams argue opposing positions under timed rounds. At{" "}
                <span className="text-accent font-bold">ASTCS</span> I designed the slides for AST Birthday, FAST, and
                AST Festival, and built the festival&apos;s certificate generator.
              </p>

              {/* Taped Quote Note */}
              <div className="pt-4">
                <div
                  className="relative p-6 bg-[#fff9c4] text-[#2d2d2d] dark:bg-[#2d3642] dark:text-[#f4f0ea] border-2 border-border shadow-sketch rotate-1 transition-transform hover:rotate-0"
                  style={{
                    borderRadius: "20px 255px 20px 255px / 255px 20px 255px 20px",
                  }}
                >
                  <div className="thumbtack-pin" aria-hidden="true" />
                  <blockquote className="font-heading text-lg sm:text-xl font-bold leading-snug">
                    &ldquo;Most of what I build comes from running into a problem and deciding to fix it:
                    misleading info about NHSAST led to NHSAST-Info,
                    students struggling with modules led to Epsilite,
                    parents calling the teacher every 5 minutes during trips led to the Trips Tracker.&rdquo;
                  </blockquote>
                </div>
              </div>
            </div>
          </SketchCard>
        </ScrollReveal>

        <RolesTimeline />

        {/* Technical Skills Section */}
        <div id="skills" className="mb-12 sm:mb-16 scroll-mt-24">
          <ScrollReveal>
            <h3 className="font-heading text-3xl font-bold text-foreground mb-8">
              Skills &amp; Technologies
            </h3>
          </ScrollReveal>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {skillGroups.map((group, idx) => {
                const tilts = ["rotate-1", "-rotate-1", "rotate-0.5", "-rotate-0.5", "rotate-1", "-rotate-1"];
                const isLast = idx === skillGroups.length - 1 && skillGroups.length % 3 === 1;
                return (
                  <ScrollReveal
                    key={group.label}
                    variant="wobble"
                    delay={(idx % 3) * 80}
                    className={isLast ? "sm:col-span-2 lg:col-span-3" : ""}
                  >
                    <div
                      className={`h-full wobbly-card p-6 bg-paper-bright border-2 border-border shadow-sketch hover:shadow-sketch-lg transition-all duration-150 ${
                        isLast ? "rotate-0" : tilts[idx % tilts.length]
                      }`}
                      style={{
                        borderRadius: "20px 255px 20px 255px / 255px 20px 255px 20px",
                      }}
                    >
                      <h4 className="font-heading text-xl text-foreground font-bold mb-4 pb-2 border-b-2 border-dashed border-border/40">
                        {group.label}
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {group.skills.map((skill) => (
                          <SketchBadge
                            key={skill}
                            variant="muted"
                            className="text-sm py-0.5 px-2.5 font-bold"
                          >
                            {skill}
                          </SketchBadge>
                        ))}
                      </div>
                    </div>
                  </ScrollReveal>
                );
              })}
            </div>
          </div>

        {/* Languages */}
        <ScrollReveal delay={160}>
          <div>
            <h3 className="font-heading text-2xl font-bold text-foreground mb-4">
              Languages Spoken
            </h3>
            <div className="flex flex-wrap gap-3">
              {languages.map((lang, idx) => (
                <SketchBadge
                  key={lang}
                  variant={idx === 0 ? "accent" : idx === 1 ? "secondary" : "post-it"}
                  rotate={idx % 2 === 1}
                  className="text-lg px-4 py-1.5"
                >
                  {lang}
                </SketchBadge>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
