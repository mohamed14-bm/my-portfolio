import type { Metadata } from "next";
import { ThemeProvider } from "@/components/ThemeContext";
import "./globals.css";

const SITE_URL = "https://mohamed-bennamane.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Mohamed Bennamane | Robotics & AI Engineering Student, NHSAST Algeria",
  description:
    "Portfolio of Mohamed Bennamane, autonomous systems and robotics engineering student at NHSAST, Algeria. Co-author of Analysis II (OPU, 2026), Epsilite Manager, DELTA UAV Flight Department Manager, Synexia.Dz Co-Founder.",
  keywords: [
    "Mohamed Bennamane",
    "NHSAST",
    "robotics",
    "autonomous systems",
    "DELTA UAV",
    "Team Delta",
    "IMechE UAS Challenge",
    "AST Festival",
    "RoboKO 2026",
    "autonomous sumo robot",
    "Epsilite",
    "Epsilite Agent",
    "Analysis II",
    "real analysis textbook",
    "OPU",
    "Synexia",
    "Algeria",
    "STM32",
    "ESP32",
    "KiCad",
    "LaTeX",
    "portfolio",
  ],
  authors: [{ name: "Mohamed Bennamane", url: SITE_URL }],
  creator: "Mohamed Bennamane",
  alternates: {
    canonical: SITE_URL,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "website",
    title: "Mohamed Bennamane | Robotics & AI Engineering Student",
    description:
      "Engineering student at NHSAST co-authoring Analysis II (OPU, 2026), leading DELTA UAV's Flight Department, managing Epsilite (18,000+ views), and building AI pipelines and web platforms.",
    url: SITE_URL,
    siteName: "Mohamed Bennamane",
    locale: "en_US",
    images: [
      {
        url: `${SITE_URL}/og-image.png`,
        width: 1200,
        height: 630,
        alt: "Mohamed Bennamane | Robotics & AI Engineering Student, NHSAST Algeria",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Mohamed Bennamane | Robotics & AI Engineering Student",
    description:
      "Autonomous systems engineering student at NHSAST, Algeria. Co-author of Analysis II (OPU, 2026), DELTA UAV Flight Department Manager, Epsilite Manager.",
    images: [`${SITE_URL}/og-image.png`],
  },
};

// JSON-LD structured data for Person + WebSite + Book
const jsonLdPerson = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Mohamed Bennamane",
  givenName: "Mohamed",
  familyName: "Bennamane",
  jobTitle: "Autonomous Systems & Robotics Engineering Student",
  description:
    "Second-year preparatory engineering student at NHSAST specializing in autonomous systems. Co-author of Analysis II (OPU, 2026), Flight Department Manager at DELTA UAV, Epsilite Manager, and Co-Founder & Head of Marketing at Synexia.Dz.",
  url: SITE_URL,
  image: `${SITE_URL}/og-image.png`,
  email: "mailto:mbennamane4@gmail.com",
  affiliation: {
    "@type": "EducationalOrganization",
    name: "NHSAST, National Higher School of Autonomous Systems Technology",
    url: "https://nhsast-info.vercel.app",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Sidi Abdellah",
      addressRegion: "Algiers",
      addressCountry: "DZ",
    },
  },
  memberOf: [
    { "@type": "Organization", name: "DELTA UAV (Team Delta)", description: "NHSAST UAV team preparing for the IMechE UAS Challenge 2028; Flight Department Manager" },
    { "@type": "Organization", name: "Epsilite", description: "NHSAST peer-learning platform and academic initiative; Manager and peer-instructor" },
    { "@type": "Organization", name: "Synexia.Dz", description: "Industry 4.0 startup; Co-Founder and Head of Marketing Department" },
    { "@type": "Organization", name: "UNAFALLABLES", description: "Philosophical and engineering debate competition; Founder and Organizer" },
  ],
  knowsAbout: [
    "Robotics",
    "Autonomous Systems",
    "Flight Control (PX4, ArduPilot)",
    "ROS 2",
    "STM32",
    "ESP32",
    "Arduino",
    "Motor Control",
    "PID Control",
    "C",
    "C++",
    "SolidWorks",
    "KiCad",
    "EasyEDA",
    "3D Printing",
    "LaTeX",
    "Next.js",
    "TypeScript",
    "Supabase",
    "AI Agents",
    "Context Engineering",
  ],
  sameAs: [
    "https://github.com/mohamed14-bm",
    "https://www.linkedin.com/in/mohamed-bennamane-22402b264/",
    "https://t.me/MohamedBennamne",
  ],
};

const jsonLdWebSite = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Mohamed Bennamane",
  url: SITE_URL,
  description:
    "Personal portfolio of Mohamed Bennamane, autonomous systems and robotics engineering student at NHSAST, Algeria.",
  author: { "@type": "Person", name: "Mohamed Bennamane" },
};

const jsonLdBook = {
  "@context": "https://schema.org",
  "@type": "Book",
  name: "Analysis II: A Comprehensive Course in Real Analysis",
  alternativeHeadline: "A Comprehensive Course in Real Analysis",
  author: [
    { "@type": "Person", name: "Mohamed Bennamane", url: SITE_URL },
    { "@type": "Person", name: "Ahmed Zeglaoui", honorificPrefix: "Dr." },
  ],
  publisher: {
    "@type": "Organization",
    name: "Office des Publications Universitaires (OPU)",
    url: "https://www.opu.dz",
  },
  datePublished: "2026-12",
  bookEdition: "First Edition",
  inLanguage: "en",
  numberOfPages: 288,
  bookFormat: "https://schema.org/Paperback",
  genre: "Mathematics textbook",
  about: ["Real analysis", "Taylor expansions", "Riemann integration", "Differential equations", "Functions of several variables"],
  audience: { "@type": "EducationalAudience", educationalRole: "student", audienceType: "First-year university students (L1)" },
  url: "https://udl.opu.dz/book-details/fztx57wjwu",
  image: `${SITE_URL}/images/analysis-ii-cover.webp`,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdPerson) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdWebSite) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdBook) }}
        />
      </head>
      <body>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
