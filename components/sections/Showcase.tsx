"use client";

import { motion } from "framer-motion";
import { staggerContainer, fadeUp, staggerSlow, textRevealLine, cardHover, imageZoom } from "@/lib/motion";

const PROJECTS = [
  {
    index: "01",
    title: "Arcadia Finance",
    category: "Product Design + Engineering",
    year: "2024",
    description: "A real-time trading dashboard handling $2B in daily volume with zero layout shift and sub-100ms interactions.",
    accent: "#D8B76A",
    bg: "#10141B",
    wide: true,
  },
  {
    index: "02",
    title: "Bloom Health",
    category: "Full-Stack + Mobile",
    year: "2024",
    description: "Patient-first telehealth platform. Shipped iOS, Android, and web from one codebase in 12 weeks.",
    accent: "#ffffff",
    bg: "#171D26",
    wide: false,
  },
  {
    index: "03",
    title: "Strata CMS",
    category: "Design System + Frontend",
    year: "2023",
    description: "Headless CMS with a visual builder, 200+ production components, accessibility coverage, and theme support.",
    accent: "#D8B76A",
    bg: "#10141B",
    wide: false,
  },
  {
    index: "04",
    title: "Nova Logistics",
    category: "Platform Engineering",
    year: "2023",
    description: "Supply-chain visibility platform across 40 countries. Real-time tracking, route optimisation, EDI integration.",
    accent: "#ffffff",
    bg: "#10141B",
    wide: true,
  },
];

export function Showcase() {
  return (
    <section id="work" className="bg-canvas py-20 md:py-32 lg:py-48" aria-labelledby="work-heading">
      <div className="container-grid">
        {/* Header */}
        <div className="mb-10 flex flex-col gap-4 md:mb-16 md:flex-row md:items-end md:justify-between md:gap-6">
          <motion.h2
            id="work-heading"
            className="font-display text-display-xl text-ink"
            variants={staggerSlow}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-10%" }}
          >
            {["Selected", "Work."].map((line, i) => (
              <span key={i} className="clip-text block">
                <motion.span className="block" variants={textRevealLine}>{line}</motion.span>
              </span>
            ))}
          </motion.h2>

          <motion.p
            className="max-w-xs text-body-sm text-ink-muted md:text-body-md"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-10%" }}
          >
            Product-grade work across finance, health, logistics, commerce, and SaaS.
          </motion.p>
        </div>

        {/* Grid — single col on mobile, 2-col on md+ with wide cards spanning both */}
        <motion.div
          className="grid grid-cols-1 gap-3 md:grid-cols-2 md:gap-4 lg:gap-6"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-10%" }}
        >
          {PROJECTS.map((project) => (
            <ProjectCard key={project.index} project={project} />
          ))}
        </motion.div>

        <motion.div
          className="mt-10 flex justify-center md:mt-16"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-10%" }}
        >
          <a href="/portfolio" className="link-underline text-body-md font-medium text-ink-muted transition-colors hover:text-ink">
            View all projects →
          </a>
        </motion.div>
      </div>
    </section>
  );
}

function ProjectCard({ project }: { project: (typeof PROJECTS)[number] }) {
  return (
    <motion.article
      variants={fadeUp}
      className={`group relative overflow-hidden rounded-xl border border-ink/10 bg-surface ${project.wide ? "md:col-span-2" : "col-span-1"}`}
      initial="rest"
      whileHover="hover"
      animate="rest"
    >
      <motion.div
        className="relative flex w-full items-end overflow-hidden"
        style={{ backgroundColor: project.bg, aspectRatio: project.wide ? "16/7" : "4/3" }}
        variants={cardHover}
      >
        <motion.div className="absolute inset-0 flex items-center justify-center" variants={imageZoom}>
          <ProjectVisual index={project.index} accent={project.accent} />
        </motion.div>

        <div className="absolute inset-0 bg-gradient-to-t from-canvas/92 via-canvas/18 to-transparent" />

        <div className="relative z-10 w-full p-4 md:p-6 lg:p-8">
          <div className="mb-1.5 flex items-center justify-between md:mb-2">
            <span className="text-[0.65rem] font-medium uppercase tracking-wider text-ink-muted md:text-label">{project.category}</span>
            <span className="text-[0.65rem] font-medium uppercase tracking-wider text-ink-muted md:text-label">{project.year}</span>
          </div>
          <h3 className="font-display text-display-md text-ink">{project.title}</h3>
          <p className="mt-1 text-[0.78rem] text-ink-muted md:mt-2 md:max-w-lg md:text-body-sm">
            {project.description}
          </p>
          <motion.div
            className="mt-3 overflow-hidden"
            initial={{ height: 0, opacity: 0 }}
            whileHover={{ height: "auto", opacity: 1 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          >
            <a href="#" className="inline-flex items-center gap-1.5 text-body-sm font-semibold text-volt" tabIndex={0}>
              View case study →
            </a>
          </motion.div>
        </div>
      </motion.div>
    </motion.article>
  );
}

function ProjectVisual({ index, accent }: { index: string; accent: string }) {
  const visuals: Record<string, React.ReactNode> = {
    "01": (
      <svg viewBox="0 0 400 240" className="h-full w-full opacity-30" aria-hidden="true">
        <rect x="40" y="20" width="320" height="20" rx="4" fill={accent} opacity="0.6" />
        <rect x="40" y="60" width="200" height="12" rx="4" fill={accent} opacity="0.3" />
        <rect x="40" y="90" width="280" height="12" rx="4" fill={accent} opacity="0.2" />
        <rect x="40" y="130" width="80" height="60" rx="8" fill={accent} opacity="0.15" />
        <rect x="140" y="130" width="80" height="60" rx="8" fill={accent} opacity="0.1" />
        <rect x="240" y="130" width="120" height="60" rx="8" fill={accent} opacity="0.2" />
        <circle cx="340" cy="50" r="30" fill={accent} opacity="0.08" />
      </svg>
    ),
    "02": (
      <svg viewBox="0 0 300 300" className="h-3/4 w-3/4 opacity-25" aria-hidden="true">
        <circle cx="150" cy="150" r="100" stroke={accent} strokeWidth="1" fill="none" />
        <circle cx="150" cy="150" r="70" stroke={accent} strokeWidth="1" fill="none" opacity="0.5" />
        <circle cx="150" cy="150" r="40" fill={accent} opacity="0.1" />
        <line x1="50" y1="150" x2="250" y2="150" stroke={accent} strokeWidth="1" opacity="0.3" />
        <line x1="150" y1="50" x2="150" y2="250" stroke={accent} strokeWidth="1" opacity="0.3" />
      </svg>
    ),
    "03": (
      <svg viewBox="0 0 400 280" className="h-full w-full opacity-20" aria-hidden="true">
        {Array.from({ length: 5 }, (_, row) =>
          Array.from({ length: 8 }, (_, col) => (
            <rect key={`${row}-${col}`} x={col * 50 + 10} y={row * 55 + 10} width="38" height="44" rx="6" fill={accent} opacity={0.05 + (row * 8 + col) * 0.015} />
          ))
        )}
      </svg>
    ),
    "04": (
      <svg viewBox="0 0 500 280" className="h-full w-full opacity-20" aria-hidden="true">
        <path d="M50 200 L150 100 L250 160 L350 80 L450 120" stroke={accent} strokeWidth="2" fill="none" opacity="0.6" />
        <path d="M50 220 L150 140 L250 190 L350 110 L450 150" stroke={accent} strokeWidth="1" fill="none" opacity="0.3" />
        {[150, 250, 350].map((x, i) => (
          <circle key={i} cx={x} cy={[100, 160, 80][i]} r="5" fill={accent} opacity="0.8" />
        ))}
      </svg>
    ),
  };
  return <div className="flex h-full w-full items-center justify-center">{visuals[index]}</div>;
}
