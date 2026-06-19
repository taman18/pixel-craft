"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { staggerSlow, textRevealLine, fadeUp } from "@/lib/motion";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const HEADLINE_LINES = ["We Build", "Digital", "Experiences."];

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
        <div
          className="absolute inset-0 opacity-[0.15]"
          style={{ backgroundImage: "radial-gradient(circle, #888884 1px, transparent 1px)", backgroundSize: "40px 40px" }}
        />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_50%,transparent_30%,#0A0A0A_100%)]" />
        <div className="absolute -left-20 -top-20 h-[400px] w-[400px] rounded-full bg-volt opacity-[0.04] blur-[120px] md:-left-32 md:-top-32 md:h-[600px] md:w-[600px]" />
        <div className="absolute -bottom-20 -right-20 h-[300px] w-[300px] rounded-full bg-volt opacity-[0.03] blur-[100px] md:-bottom-32 md:-right-32 md:h-[500px] md:w-[500px]" />
      </motion.div>

      {/* Content */}
      <motion.div
        className="container-grid relative z-10 flex w-full flex-col items-start pt-28 pb-16 md:pt-40 md:pb-24"
        style={{ y: contentY }}
      >
        {/* Eyebrow */}
        <motion.p
          className="text-label mb-6 text-volt md:mb-8"
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          transition={{ delay: 0.2 }}
        >
          IT Services & Digital Studio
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
                  <>Experiences<span className="text-volt">.</span></>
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
          <p className="max-w-sm text-body-md text-ink-muted md:text-body-lg">
            PixelCraft turns complex ideas into{" "}
            <span className="text-ink">fast, beautiful products</span> — from strategy to shipped code.
          </p>

          {/* Buttons: stack on mobile, row on sm+ */}
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
            <MagneticButton variant="primary" strength={0.4} className="w-full sm:w-auto">
              Start a Project
            </MagneticButton>
            <MagneticButton variant="outline" strength={0.2} className="w-full sm:w-auto">
              See Our Work ↓
            </MagneticButton>
          </div>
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
      </motion.div>

      {/* Bottom fade */}
      <div className="pointer-events-none absolute bottom-0 left-0 z-10 h-32 w-full bg-gradient-to-t from-canvas to-transparent" aria-hidden="true" />
    </section>
  );
}
