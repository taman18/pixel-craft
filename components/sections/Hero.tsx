"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { staggerSlow, textRevealLine, fadeUp } from "@/lib/motion";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { HeroShowcase } from "@/components/sections/HeroShowcase";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const HEADLINE_LINES = ["Premium", "Digital", "Products."];

export function Hero() {
  const reduced = useReducedMotion();
  const containerRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const contentY = useTransform(scrollYProgress, [0, 1], reduced ? ["0%", "0%"] : ["0%", "20%"]);
  const bgY = useTransform(scrollYProgress, [0, 1], reduced ? ["0%", "0%"] : ["0%", "35%"]);

  return (
    <section
      ref={containerRef}
      className="relative flex min-h-[100svh] w-full flex-col items-center justify-center overflow-hidden bg-canvas"
      aria-label="Hero"
    >
      {/* Background */}
      <motion.div className="pointer-events-none absolute inset-0 z-0" style={{ y: bgY }} aria-hidden="true">
        <div className="absolute inset-0 fine-grid opacity-70" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(7,9,13,0.28),#07090D_88%)]" />
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-volt/40 to-transparent" />
      </motion.div>

      {/* Content */}
      <motion.div
        className="container-grid relative z-10 grid w-full grid-cols-1 items-center gap-12 pt-28 pb-16 md:pt-40 md:pb-24 lg:grid-cols-2 lg:gap-16 xl:gap-20"
        style={{ y: contentY }}
      >
        {/* Left — copy */}
        <div className="flex flex-col items-start">
        {/* Eyebrow */}
        <motion.p
          className="text-label mb-6 text-volt md:mb-8"
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          transition={{ delay: 0.2 }}
        >
          Product Engineering Studio
        </motion.p>

        {/* Headline */}
        <motion.h1
          className="font-display text-display-2xl text-ink"
          variants={staggerSlow}
          initial="hidden"
          animate="visible"
          aria-label={HEADLINE_LINES.join(" ")}
        >
          {HEADLINE_LINES.map((line, i) => (
            <span key={i} className="clip-text block">
              <motion.span className="block" variants={textRevealLine}>
                {i === 2 ? (
                  <>Products<span className="text-volt">.</span></>
                ) : (
                  line
                )}
              </motion.span>
            </span>
          ))}
        </motion.h1>

        {/* Subhead + CTAs */}
        <motion.div
          className="mt-8 flex flex-col gap-6 md:mt-10 md:gap-8"
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          transition={{ delay: 0.9 }}
        >
          <p className="max-w-lg text-body-md text-ink-muted md:text-body-lg">
            PixelCraft designs and engineers{" "}
            <span className="text-ink">high-performing websites, SaaS platforms, and mobile apps</span> with the finish your best product deserves.
          </p>

          {/* Buttons: stack on mobile, row on sm+ */}
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
            <MagneticButton variant="primary" strength={0.4} className="w-full sm:w-auto">
              Start a Build
            </MagneticButton>
            <MagneticButton variant="outline" strength={0.2} className="w-full sm:w-auto">
              View Work
            </MagneticButton>
          </div>
        </motion.div>

        <motion.div
          className="mt-10 grid w-full max-w-3xl grid-cols-1 border-y border-ink/10 sm:grid-cols-3"
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          transition={{ delay: 1.05 }}
        >
          {["Strategy", "Design Systems", "Full-Stack Delivery"].map((item) => (
            <div key={item} className="border-ink/10 py-4 text-[0.78rem] font-medium uppercase tracking-[0.14em] text-ink-muted sm:border-r sm:px-5 last:sm:border-r-0">
              {item}
            </div>
          ))}
        </motion.div>

        {/* Scroll indicator — hidden on very small screens to save space */}
        <motion.div
          className="mt-12 hidden flex-col items-start gap-3 sm:flex md:mt-20"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4, duration: 0.8 }}
          aria-hidden="true"
        >
          <div className="h-10 w-[1px] origin-top bg-gradient-to-b from-volt to-transparent md:h-12" />
          <span className="text-label text-ink-muted">Scroll</span>
        </motion.div>
        </div>

        {/* Right — device showcase */}
        <div className="relative w-full lg:justify-self-end">
          <HeroShowcase />
        </div>
      </motion.div>

      {/* Bottom fade */}
      <div className="pointer-events-none absolute bottom-0 left-0 z-10 h-32 w-full bg-gradient-to-t from-canvas to-transparent" aria-hidden="true" />
    </section>
  );
}
