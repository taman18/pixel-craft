"use client";

import { motion } from "framer-motion";
import { staggerSlow, textRevealLine, fadeUp } from "@/lib/motion";

export function ServicesHero() {
  return (
    <section className="relative bg-canvas pt-28 pb-12 md:pt-36 md:pb-20 lg:pt-48 lg:pb-32" aria-labelledby="services-page-heading">
      <div className="pointer-events-none absolute -top-20 left-1/2 h-[300px] w-[400px] -translate-x-1/2 rounded-full bg-volt opacity-[0.04] blur-[120px] md:h-[400px] md:w-[600px]" aria-hidden="true" />
      <div className="container-grid">
        <motion.p className="text-label mb-4 text-volt md:mb-6" variants={fadeUp} initial="hidden" animate="visible">
          What We Build
        </motion.p>
        <motion.h1
          id="services-page-heading"
          className="font-display text-display-2xl text-ink"
          variants={staggerSlow}
          initial="hidden"
          animate="visible"
        >
          {["Services That", "Drive Results."].map((line, i) => (
            <span key={i} className="clip-text block">
              <motion.span className="block" variants={textRevealLine}>{line}</motion.span>
            </span>
          ))}
        </motion.h1>
        <motion.p
          className="mt-4 max-w-xl text-body-md text-ink-muted md:mt-6 md:text-body-lg"
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          transition={{ delay: 0.6 }}
        >
          Every service we offer is engineered with one goal: grow your business. No bloat, no guesswork — just results.
        </motion.p>
      </div>
    </section>
  );
}
